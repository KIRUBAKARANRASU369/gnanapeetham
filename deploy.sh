
#!/bin/bash

echo "Starting deployment..."

# Stage all changes
git add .

# Commit changes
git commit -m "Auto update: $(date '+%Y-%m-%d %H:%M:%S')"

# Push to GitHub
git push origin main

echo "Changes pushed successfully!"
