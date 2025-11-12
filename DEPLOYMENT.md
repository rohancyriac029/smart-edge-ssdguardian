# Deployment Guide: Push to GitHub and Deploy to Vercel

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the "+" icon in the top-right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `smartedge-ssd-guardian` (or your preferred name)
   - **Description**: "AI-powered predictive maintenance system analysis for SSD failure prevention"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

## Step 2: Push Your Local Repository to GitHub

After creating the repository on GitHub, you'll see instructions. Use these commands:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/smartedge-ssd-guardian.git

# Push your code to GitHub
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/smartedge-ssd-guardian.git
git branch -M main
git push -u origin main
```

You'll be prompted to authenticate with GitHub.

## Step 3: Deploy to Vercel

### Method A: Via Vercel Dashboard (Recommended for First-Time Users)

1. Go to [Vercel](https://vercel.com)
2. Click "Sign Up" or "Log In" (you can use your GitHub account)
3. Click "Add New..." → "Project"
4. Click "Import Git Repository"
5. You'll see a list of your GitHub repositories
   - If you don't see your repository, click "Adjust GitHub App Permissions" to grant access
6. Click "Import" next to your `smartedge-ssd-guardian` repository
7. Configure your project:
   - **Framework Preset**: Next.js (should auto-detect)
   - **Root Directory**: ./
   - **Build Command**: `next build` (should be pre-filled)
   - **Output Directory**: Leave as default
   - **Install Command**: `npm install` (should be pre-filled)
8. Click "Deploy"
9. Wait 1-2 minutes for deployment to complete
10. You'll get a live URL like: `https://smartedge-ssd-guardian.vercel.app`

### Method B: Via Vercel CLI (For Advanced Users)

1. Install Vercel CLI globally:
```bash
npm i -g vercel
```

2. Run the deployment command:
```bash
vercel
```

3. Follow the interactive prompts:
   - "Set up and deploy?" → Yes
   - "Which scope?" → Select your account
   - "Link to existing project?" → No
   - "What's your project's name?" → smartedge-ssd-guardian
   - "In which directory is your code located?" → ./
   - Vercel will detect Next.js settings automatically
   
4. For production deployment:
```bash
vercel --prod
```

## Step 4: Verify Your Deployment

1. Visit the URL provided by Vercel
2. Check that all sections load correctly:
   - Executive Overview
   - Technical Architecture
   - Training Datasets
   - Market Analysis
   - Digital Twin Architecture
   - Technology Stack
   - Key Insights
   - Conclusion

## Step 5: Custom Domain (Optional)

If you want to use a custom domain:

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## Troubleshooting

### Build Fails on Vercel

If the build fails:
1. Check the build logs in Vercel dashboard
2. Make sure `next.config.js` has `output: 'export'`
3. Verify all dependencies are in `package.json`

### Page Not Loading

If the page loads but looks broken:
1. Check browser console for errors
2. Verify Tailwind CSS is compiling correctly
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

### Need to Update Content

To update the website:
1. Make changes locally
2. Commit: `git add . && git commit -m "Update content"`
3. Push: `git push`
4. Vercel will automatically redeploy!

## Environment Variables (If Needed Later)

If you need to add environment variables:
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add variables as needed
3. Redeploy your project

## Automatic Deployments

✅ Vercel automatically deploys when you push to your main branch
✅ Pull requests create preview deployments
✅ You can view deployment history in the Vercel dashboard

## Support

- Vercel Documentation: https://vercel.com/docs
- Next.js Documentation: https://nextjs.org/docs
- GitHub Documentation: https://docs.github.com

---

**Your website will be live at**: `https://smartedge-ssd-guardian.vercel.app`
(or your custom URL)

🎉 Congratulations! Your SmartEdge SSD Guardian analysis is now live!
