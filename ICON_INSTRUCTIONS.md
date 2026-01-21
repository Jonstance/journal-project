# PWA Icon Instructions

Your Flatmate Journal app needs icons to work as a PWA (Progressive Web App). You have two options:

## Option 1: Auto-Generate Icons (Quick & Easy)

1. Open `generate-icons.html` in your web browser
2. Right-click on each canvas image and select "Save image as..."
3. Save the icons to the `public` folder with these exact names:
   - `icon-192.png` (192x192 icon)
   - `icon-512.png` (512x512 icon)
   - `icon.png` (512x512 icon, same as icon-512.png)

## Option 2: Create Custom Icons

If you want to create your own custom icons:

1. Create three PNG images with these specifications:
   - **icon-192.png**: 192x192 pixels
   - **icon-512.png**: 512x512 pixels
   - **icon.png**: 512x512 pixels (can be same as icon-512.png)

2. Save them in the `public` folder

3. Recommended icon design:
   - Use your app's color scheme (#667eea to #764ba2 gradient)
   - Include a journal/book symbol
   - Make sure it looks good at small sizes (192px)
   - Use rounded corners for modern look

## Option 3: Use Placeholder Icons (Temporary)

For testing purposes, you can use simple colored placeholder icons:

1. Create any square PNG images (192x192 and 512x512)
2. Use a solid color or simple design
3. Save as icon-192.png, icon-512.png, and icon.png in the `public` folder

## After Creating Icons

Once you have the icons in place:

1. The PWA will automatically use them when users install the app
2. Test the installation by:
   - Running `npm run build`
   - Serving the build with `npm run preview`
   - Opening in Chrome and looking for the "Install" button in the address bar

## Current Icon Status

The `public/icon.svg` file is provided as a reference/template. You need to create the PNG versions using one of the options above.
