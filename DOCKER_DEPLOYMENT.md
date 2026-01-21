# Docker Deployment Guide

Deploy your Flatmate Goals Board using Docker for easy, consistent deployments anywhere!

## Prerequisites

- Docker installed ([Get Docker](https://docs.docker.com/get-docker/))
- Docker Compose installed (included with Docker Desktop)
- Firebase project set up (see [FIREBASE_QUICKSTART.md](./FIREBASE_QUICKSTART.md))

## Quick Start

### 1. Configure Firebase

Before building, update your Firebase configuration in `src/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  // ... rest of your config
};
```

### 2. Build and Run with Docker Compose

```bash
# Build and start the container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

The app will be available at **http://localhost:3000**

### 3. Build Docker Image Manually

```bash
# Build the image
docker build -t flatmate-goals-board .

# Run the container
docker run -d -p 3000:80 --name flatmate-goals flatmate-goals-board

# View logs
docker logs -f flatmate-goals

# Stop and remove
docker stop flatmate-goals
docker rm flatmate-goals
```

## Configuration

### Change Port

Edit `docker-compose.yml`:

```yaml
ports:
  - "8080:80"  # Change 8080 to your desired port
```

Or with docker run:

```bash
docker run -d -p 8080:80 flatmate-goals-board
```

### Environment Variables

Add environment variables in `docker-compose.yml`:

```yaml
environment:
  - NODE_ENV=production
  - VITE_API_URL=https://your-api.com
```

## Production Deployment

### Deploy to Cloud Platforms

**Docker Hub:**

```bash
# Tag your image
docker tag flatmate-goals-board your-dockerhub-username/flatmate-goals-board:latest

# Push to Docker Hub
docker push your-dockerhub-username/flatmate-goals-board:latest
```

**AWS ECS:**

```bash
# Install AWS CLI and configure
aws configure

# Create ECR repository
aws ecr create-repository --repository-name flatmate-goals-board

# Tag and push
docker tag flatmate-goals-board:latest aws_account_id.dkr.ecr.region.amazonaws.com/flatmate-goals-board:latest
docker push aws_account_id.dkr.ecr.region.amazonaws.com/flatmate-goals-board:latest
```

**Google Cloud Run:**

```bash
# Install gcloud CLI
gcloud auth login

# Build and push
gcloud builds submit --tag gcr.io/PROJECT-ID/flatmate-goals-board

# Deploy
gcloud run deploy flatmate-goals-board \
  --image gcr.io/PROJECT-ID/flatmate-goals-board \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

**DigitalOcean App Platform:**

1. Push your code to GitHub
2. Connect GitHub repo to DigitalOcean
3. Select Dockerfile build method
4. Deploy!

### Deploy with Docker Swarm

```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.yml flatmate-goals

# List services
docker stack services flatmate-goals

# Remove stack
docker stack rm flatmate-goals
```

### Deploy with Kubernetes

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: flatmate-goals-board
spec:
  replicas: 3
  selector:
    matchLabels:
      app: flatmate-goals
  template:
    metadata:
      labels:
        app: flatmate-goals
    spec:
      containers:
      - name: flatmate-goals
        image: flatmate-goals-board:latest
        ports:
        - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: flatmate-goals-service
spec:
  selector:
    app: flatmate-goals
  ports:
    - protocol: TCP
      port: 80
      targetPort: 80
  type: LoadBalancer
```

Deploy:

```bash
kubectl apply -f k8s-deployment.yaml
```

## SSL/HTTPS Setup

### Option 1: Nginx Reverse Proxy with Let's Encrypt

Create `docker-compose-ssl.yml`:

```yaml
version: '3.8'

services:
  app:
    build: .
    networks:
      - web

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx-ssl.conf:/etc/nginx/conf.d/default.conf
      - ./certbot/conf:/etc/letsencrypt
      - ./certbot/www:/var/www/certbot
    networks:
      - web

  certbot:
    image: certbot/certbot
    volumes:
      - ./certbot/conf:/etc/letsencrypt
      - ./certbot/www:/var/www/certbot
    command: certonly --webroot --webroot-path=/var/www/certbot --email your-email@example.com --agree-tos --no-eff-email -d your-domain.com

networks:
  web:
    driver: bridge
```

### Option 2: Traefik Reverse Proxy

```yaml
version: '3.8'

services:
  traefik:
    image: traefik:v2.9
    command:
      - --api.insecure=true
      - --providers.docker=true
      - --entrypoints.web.address=:80
      - --entrypoints.websecure.address=:443
      - --certificatesresolvers.myresolver.acme.tlschallenge=true
      - --certificatesresolvers.myresolver.acme.email=your-email@example.com
      - --certificatesresolvers.myresolver.acme.storage=/letsencrypt/acme.json
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - ./letsencrypt:/letsencrypt

  app:
    build: .
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.app.rule=Host(`your-domain.com`)"
      - "traefik.http.routers.app.entrypoints=websecure"
      - "traefik.http.routers.app.tls.certresolver=myresolver"
```

## Monitoring & Logs

### View Logs

```bash
# Follow logs
docker-compose logs -f

# Last 100 lines
docker-compose logs --tail=100

# Specific service
docker-compose logs flatmate-goals
```

### Health Check

```bash
# Check health status
docker-compose ps

# Manual health check
curl http://localhost:3000/health
```

### Monitoring with Prometheus

Add to `docker-compose.yml`:

```yaml
services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml

  grafana:
    image: grafana/grafana
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
```

## Troubleshooting

### Container won't start

```bash
# Check logs
docker-compose logs

# Inspect container
docker inspect flatmate-goals-board

# Check if port is in use
lsof -i :3000
```

### Build fails

```bash
# Clean build
docker-compose build --no-cache

# Remove old images
docker system prune -a
```

### App not accessible

```bash
# Check container is running
docker-compose ps

# Check nginx config
docker exec flatmate-goals-board nginx -t

# Restart container
docker-compose restart
```

### Firebase not connecting

1. Verify Firebase config in `src/firebase.js`
2. Check browser console for errors
3. Ensure Firestore rules are set correctly
4. Rebuild image: `docker-compose up -d --build`

## Optimization

### Multi-stage Build Benefits

The Dockerfile uses multi-stage builds:
- **Builder stage:** Compiles the app with Node.js
- **Production stage:** Serves with lightweight Nginx
- **Result:** 90% smaller image (~25MB vs ~250MB)

### Image Size

```bash
# Check image size
docker images flatmate-goals-board

# Optimize further (already optimized)
# - Using Alpine Linux base images
# - Multi-stage builds
# - .dockerignore to exclude unnecessary files
```

### Performance

Nginx configuration includes:
- Gzip compression
- Static file caching
- Service worker support
- Security headers
- SPA routing

## Updating the App

```bash
# Pull latest code
git pull

# Rebuild and restart
docker-compose up -d --build

# Or with zero downtime (Docker Swarm)
docker service update --image flatmate-goals-board:latest flatmate-goals
```

## Backup Strategy

### Backup Firebase Data

Firebase data is in the cloud, but you can export:

```bash
# Install Firebase tools
npm install -g firebase-tools

# Login
firebase login

# Export Firestore data
firebase firestore:export backup-folder/
```

### Backup Docker Volumes

```bash
# If using volumes (not in this setup)
docker run --rm -v flatmate-data:/data -v $(pwd):/backup alpine tar czf /backup/backup.tar.gz /data
```

## Security Best Practices

1. **Never commit Firebase credentials** to git
2. **Use environment variables** for sensitive data
3. **Enable HTTPS** in production
4. **Update dependencies** regularly:
   ```bash
   npm update
   docker-compose build --no-cache
   ```
5. **Scan for vulnerabilities**:
   ```bash
   docker scan flatmate-goals-board
   ```

## Resource Limits

Add to `docker-compose.yml`:

```yaml
services:
  flatmate-goals:
    # ... other config
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
        reservations:
          cpus: '0.25'
          memory: 256M
```

## Useful Commands

```bash
# Shell into container
docker exec -it flatmate-goals-board sh

# Copy files from container
docker cp flatmate-goals-board:/usr/share/nginx/html ./exported

# View container stats
docker stats flatmate-goals-board

# Restart container
docker-compose restart

# Remove everything and start fresh
docker-compose down -v
docker system prune -a
docker-compose up -d --build
```

## Production Checklist

- [ ] Firebase config updated in `src/firebase.js`
- [ ] PWA icons generated and in `public` folder
- [ ] Firestore security rules set
- [ ] Docker image built successfully
- [ ] Container runs without errors
- [ ] App accessible at http://localhost:3000
- [ ] Login works
- [ ] Can add goals
- [ ] Week navigation works
- [ ] PWA install prompt appears
- [ ] SSL/HTTPS configured (production)
- [ ] Domain name configured (production)
- [ ] Monitoring set up (optional)
- [ ] Backup strategy in place (optional)

---

Your Flatmate Goals Board is now containerized and ready to deploy anywhere! 🐳🚀
