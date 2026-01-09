# Deploying to GitHub Pages

I have already configured your project for deployment!

## Prerequisites
1. You need a GitHub account.
2. You need to create a **new empty repository** on GitHub.

## Steps to Deploy

Open your terminal in `d:/Codes/WEB_DEV/portfolio` (or use the VS Code terminal) and run these commands:

### 1. Initialize Git (if you haven't already)
```bash
git init
git add .
git commit -m "Initial commit"
```

### 2. Connect to GitHub
Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual details.
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 3. Deploy
Run the deployment script I added:
```bash
npm run deploy
```

This command will:
1. Build your project automatically.
2. Push the build to a `gh-pages` branch on your GitHub repo.

## Access Your Site
After a few minutes, your site will be live at:
`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

*Note: Make sure to go to your GitHub Repo Settings > Pages, and verify that the source is set to `gh-pages` branch.*
