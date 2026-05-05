#!/bin/bash

# Setup environment files for local development
set -e

echo "🔧 Setting up environment files..."

# Create development .env if doesn't exist
if [ ! -f .env.development ]; then
  echo "Creating .env.development..."
  cp .env.example .env.development
  echo "⚠️  Please update .env.development with your local values"
fi

# Create .env symlink for docker-compose
if [ ! -f .env ]; then
  ln -s .env.development .env
  echo "✅ Created .env symlink"
fi

echo "✅ Environment setup complete"
echo ""
echo "Next steps:"
echo "1. Update .env.development with your local database credentials"
echo "2. Run: docker-compose up"
echo "3. Visit: http://localhost:3000"
