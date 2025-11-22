
# Aishalogy.com

## Netlify Deployment Instructions

1. **Build Command:**
	```
	npm run build
	```
2. **Publish Directory:**
	```
	dist
	```
3. **SPA Routing:**
	The `_redirects` file is automatically copied to `dist` during build to support client-side routing (e.g., React Router). No extra configuration is needed.

If you see a blank page after deployment, ensure the above settings are correct in your Netlify dashboard.
