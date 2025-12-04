#!/bin/bash

# Blanco Build Script for Linux
# This script builds the Wails application for Linux distribution

set -e  # Exit on error

echo "🚀 Building Blanco Application..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check if wails is installed
echo -e "${BLUE}📦 Checking Wails installation...${NC}"
if ! command -v wails &> /dev/null; then
    echo -e "${YELLOW}⚠️  Wails CLI not found. Installing...${NC}"
    go install github.com/wailsapp/wails/v2/cmd/wails@latest
fi

# Step 2: Install frontend dependencies
echo -e "${BLUE}📥 Installing frontend dependencies...${NC}"
cd frontend
pnpm install
cd ..

# Step 3: Build the application
echo -e "${BLUE}🔨 Building application...${NC}"
wails build

# Step 4: Check if build was successful
if [ -f "build/bin/blanco" ]; then
    echo ""
    echo -e "${GREEN}✅ Build successful!${NC}"
    echo ""
    echo -e "${GREEN}📁 Executable location: $(pwd)/build/bin/blanco${NC}"
    echo ""
    echo -e "${YELLOW}📝 To run the application:${NC}"
    echo -e "   ./build/bin/blanco"
    echo ""
    echo -e "${YELLOW}📦 To distribute:${NC}"
    echo -e "   Copy the entire 'build/bin' directory or just the 'blanco' executable"
    echo ""
else
    echo -e "${YELLOW}⚠️  Build completed but executable not found in expected location${NC}"
    echo -e "   Check the build/bin directory manually"
fi
