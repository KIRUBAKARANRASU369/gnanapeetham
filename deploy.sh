
# #!/bin/bash

<<<<<<< HEAD
# # Stop execution if any command fails
# set -e
=======
set -e
>>>>>>> origin/main

# echo "Starting Gnanapeetham deployment..."

# # Step 1: Build React application
# echo "Building project..."
# npm run build

# # Step 2: Stage all changes
# echo "Staging changes..."
# git add .

# # Step 3: Commit changes
# echo "Committing changes..."
# git commit -m "Deploy Gnanapeetham frontend" || {
#     echo "No new changes to commit."
# }

# # Step 4: Push to GitHub
# echo "Pushing to GitHub..."
# git push origin main

# echo "Gnanapeetham deployment completed!"
# echo "https://kirubakaranrasu369.github.io/gnanapeetham/"



$ErrorActionPreference = "Stop"

Write-Host "Starting Gnanapeetham deployment..." -ForegroundColor Cyan

# Step 1: Build React application
Write-Host "`nBuilding project..."
npm run build

<<<<<<< HEAD
if ($LASTEXITCODE -ne 0) {
    throw "Build failed. Deployment stopped."
}

# Step 2: Stage changes
Write-Host "`nStaging changes..."
git add -A

if ($LASTEXITCODE -ne 0) {
    throw "Git staging failed."
}

# Step 3: Review staged changes
git status --short

# Step 4: Commit changes
Write-Host "`nCommitting changes..."
git commit -m "Update Gnanapeetham website"

# Step 5: Push to GitHub
if ($LASTEXITCODE -ne 0) {
    Write-Host "No changes committed or commit failed. Check Git status."
    throw "Deployment stopped."
}

Write-Host "`nPushing to GitHub..."
git push origin main

if ($LASTEXITCODE -ne 0) {
    throw "Git push failed."
}

Write-Host "`nDeployment completed!" -ForegroundColor Green
Write-Host "https://kirubakaranrasu369.github.io/gnanapeetham/"

=======
# Step 2: Ensure main branch
echo "Switching to main branch..."
git branch -M main

# Step 3: Stage changes
echo "Staging changes..."
git add .

# Step 4: Commit changes
echo "Committing changes..."
git commit -m "Deploy Gnanapeetham frontend" || {
    echo "No new changes to commit."
}

# Step 5: Push to GitHub
echo "Pushing to GitHub..."
git push -u origin main

echo "Gnanapeetham deployment completed!"
echo "https://kirubakaranrasu369.github.io/gnanapeetham/"

# #!/bin/bash

# # Stop execution if any command fails
# set -e

# echo "Starting Gnanapeetham deployment..."

# # Step 1: Build React application
# echo "Building project..."
# npm run build

# # Step 2: Stage all changes
# echo "Staging changes..."
# git add .

# # Step 3: Commit changes
# echo "Committing changes..."
# git commit -m "Deploy Gnanapeetham frontend" || {
#     echo "No new changes to commit."
# }

# # Step 4: Push to GitHub
# echo "Pushing to GitHub..."
# git push origin main

# echo "Gnanapeetham deployment completed!"
# echo "https://kirubakaranrasu369.github.io/gnanapeetham/"
>>>>>>> origin/main
