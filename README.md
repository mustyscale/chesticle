<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1jkhk4afCX3K_YRJoWHWnn_zNIhbx-ukP

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Cloudflare Pages

This project is configured for deployment on Cloudflare Pages. Follow these steps:

1. **Connect your GitHub repository to Cloudflare Pages:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to **Pages** → **Create a project**
   - Select **Connect to Git**
   - Authorize Cloudflare to access your GitHub account
   - Select the repository: `mustyscale/chesticle`
   - Select the branch: `master`

2. **Configure build settings:**
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (leave as default)

3. **Environment variables (if needed):**
   - If your app requires `GEMINI_API_KEY`, add it in the Cloudflare Pages environment variables section
   - Go to **Settings** → **Environment variables** → **Add variable**

4. **Deploy:**
   - Click **Save and Deploy**
   - Cloudflare will automatically build and deploy your site
   - Your site will be available at `https://your-project-name.pages.dev`

5. **Custom domain (optional):**
   - In your Cloudflare Pages project, go to **Custom domains**
   - Add your custom domain and follow the DNS configuration instructions

The repository is already set up with:
- `wrangler.toml` - Cloudflare configuration
- `_headers` - Security headers
- `_redirects` - SPA routing support
