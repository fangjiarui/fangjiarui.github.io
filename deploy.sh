#!/bin/bash
# Deployment script for personal website to GitHub Pages

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting deployment to GitHub Pages...${NC}"
echo ""

# Check if GIT_KEY environment variable is set
if [ -z "$GIT_KEY" ]; then
    echo -e "${RED}❌ Error: GIT_KEY environment variable is not set!${NC}"
    echo ""
    echo "Please set your GitHub Personal Access Token:"
    echo "  export GIT_KEY='your_github_token_here'"
    echo ""
    echo "To create a GitHub token:"
    echo "  1. Go to https://github.com/settings/tokens"
    echo "  2. Click 'Generate new token (classic)'"
    echo "  3. Select 'repo' scope"
    echo "  4. Generate and copy the token"
    echo ""
    exit 1
fi

# GitHub configuration
GITHUB_USERNAME="fangjiarui"
REPO_NAME="fangjiarui.github.io"
REPO_URL="https://fangjiarui:${GIT_KEY}@github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

echo -e "${YELLOW}📁 Configuration:${NC}"
echo "  Username: $GITHUB_USERNAME"
echo "  Repository: $REPO_NAME"
echo "  URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Error: git is not installed!${NC}"
    echo "Please install git:"
    echo "  sudo apt-get install git  # For Ubuntu/Debian"
    exit 1
fi

# Navigate to website directory
WEBSITE_DIR="/root/.openclaw/workspace/personal-website"
cd "$WEBSITE_DIR"

echo -e "${YELLOW}🔧 Preparing files...${NC}"

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    echo "  Initializing git repository..."
    git init
fi

# Configure git
git config user.email "deploy@example.com"
git config user.name "Deploy Bot"

# Create .gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    echo "  Creating .gitignore..."
    cat > .gitignore << 'EOF'
# Logs
logs/
*.log

# OS files
.DS_Store
Thumbs.db

# Editor files
.vscode/
.idea/
*.swp
*.swo
*~

# Temp files
*.tmp
*.temp
EOF
fi

echo -e "${YELLOW}📤 Committing files...${NC}"

# Add all files
git add .

# Commit
git commit -m "Deploy website - $(date '+%Y-%m-%d %H:%M:%S')" || echo "  Nothing to commit"

# Check if remote exists, if not add it
if ! git remote | grep -q "origin"; then
    echo "  Adding remote repository..."
    git remote add origin "$REPO_URL"
else
    # Update remote URL with token
    git remote set-url origin "$REPO_URL"
fi

# Push to GitHub
echo -e "${YELLOW}🚀 Pushing to GitHub...${NC}"
if git push -u origin main 2>/dev/null || git push -u origin master 2>/dev/null; then
    echo -e "${GREEN}✅ Successfully deployed!${NC}"
    echo ""
    echo -e "${GREEN}🌐 Your website is now live at:${NC}"
    echo -e "${GREEN}   https://$GITHUB_USERNAME.github.io${NC}"
    echo ""
    echo -e "${YELLOW}⏰ Note: It may take a few minutes for the site to be accessible.${NC}"
else
    echo -e "${RED}❌ Failed to push to GitHub${NC}"
    echo ""
    echo "Possible issues:"
    echo "  1. Invalid GIT_KEY - Check your GitHub Personal Access Token"
    echo "  2. Repository doesn't exist - Create https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo "  3. Network issues - Check your internet connection"
    echo ""
    echo "To debug, run:"
    echo "  GIT_KEY='your_token' bash -x $0"
    exit 1
fi

echo ""
echo -e "${GREEN}🎉 Deployment complete!${NC}"
