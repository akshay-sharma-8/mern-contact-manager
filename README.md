# Deploying MERN App to Vercel

The required files inside this folder define a unified full-stack application optimized specifically for **Vercel Deployment**. The backend logic is configured inside `/api` as Vercel Serverless Functions, while the frontend is a React application set up using Vite.

## Steps to Deploy

### 1. Push Code to GitHub
Because you do not have NodeJS installed to push locally, the easiest path is via GitHub:

1. Create a new repository on your GitHub account.
2. Under "Upload an existing file", drag and drop all the files from this folder (`/Users/akshaysharma/Documents/INGLU/`).
   *(Include `package.json`, `vercel.json`, `index.html`, `vite.config.js`, `api/`, `src/`)*
3. Commit and push the changes.

### 2. Connect to Vercel
1. Log into your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** -> **"Project"**.
3. Import your newly created GitHub repository.

### 3. Configure Database Environment Variables
1. During the Vercel configuration screen (before clicking "Deploy"), open the **Environment Variables** section.
2. Add a new variable:
   - **Name**: `MONGO_URI`
   - **Value**: Your MongoDB Atlas Connection String *(e.g. `mongodb+srv://<user>:<password>@cluster0.mongodb.net/contacts?retryWrites=true&w=majority`)*
3. Click **Deploy**.

Vercel will successfully build the Vite frontend (into `dist`) and map all serverless express endpoints to `/api/*` as designated in `vercel.json` and `api/index.js`. Your app will be instantly live on a public URL!
