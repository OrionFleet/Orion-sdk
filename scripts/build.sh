#!/bin/bash
# Orion SDK Build Script

echo "Building Orion SDK..."
npm run clean
npm run build
echo "Build complete."
