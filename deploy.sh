
#!/bin/bash

# Stop execution if any command fails
set -e

echo "🚀 Starting Gnanapeetham deployment..."

# Step 1: Build React application
echo "📦 Building project..."
npm run build

# Step 2: Stage all changes
echo "📝 Staging changes..."
git add .

# Step 3: Commit changes
echo "💾 Committing changes..."
git commit -m "Deploy Gnanapeetham frontend" || {
    echo "No new changes to commit."
}

# Step 4: Push to GitHub
echo "⬆️ Pushing to GitHub..."
git push origin main

echo "✅ Gnanapeetham deployment completed!"
echo "🌐 https://kirubakaranrasu369.github.io/gnanapeetham/"
