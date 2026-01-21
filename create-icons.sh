#!/bin/bash

# Simple script to create placeholder PWA icons
# These are basic icons - you can replace with custom ones later

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo "ImageMagick is not installed. Please install it or use the generate-icons.html file."
    echo ""
    echo "Option 1: Install ImageMagick:"
    echo "  brew install imagemagick"
    echo ""
    echo "Option 2: Use the HTML generator:"
    echo "  Open generate-icons.html in a browser and save the icons manually"
    exit 1
fi

cd public

# Create 512x512 icon
convert -size 512x512 gradient:'#667eea'-'#764ba2' \
    -bordercolor white -border 0 \
    \( -size 230x310 xc:white -draw "roundrectangle 0,0,230,310,12,12" \) \
    -gravity center -composite \
    -draw "fill rgba(102,126,234,0.3) roundrectangle 160,140,352,152,6,6" \
    -draw "fill rgba(102,126,234,0.3) roundrectangle 160,180,352,192,6,6" \
    -draw "fill rgba(102,126,234,0.3) roundrectangle 160,220,310,232,6,6" \
    -draw "fill rgba(102,126,234,0.3) roundrectangle 160,260,352,272,6,6" \
    -draw "fill rgba(102,126,234,0.3) roundrectangle 160,300,330,312,6,6" \
    -draw "fill rgba(102,126,234,0.3) roundrectangle 160,340,352,352,6,6" \
    icon-512.png

# Create 192x192 icon
convert icon-512.png -resize 192x192 icon-192.png

# Create general icon.png
cp icon-512.png icon.png

echo "Icons created successfully in the public directory!"
echo "  - icon.png (512x512)"
echo "  - icon-192.png (192x192)"
echo "  - icon-512.png (512x512)"
