Project Setup Instructions
==========================
Download and install react and node

React version: 18.2.0
Node version: 18+
Wrangler version: 3+

-----------------------------
🖥️ FRONTEND (React)
-----------------------------
1. Open a terminal inside the project folder.
2. Navigate to the React app:
   cd tapis
3. Install dependencies:
   npm install
4. Start the development server:
   npm start
5. Open your browser and go to:
   http://localhost:3000
6. Deploying the project:
   npm run deploy

-----------------------------
⚙️ BACKEND (Cloudflare Worker)
-----------------------------
1. In another terminal, navigate to the worker directory:
   cd tapis-worker
2. Install dependencies:
   npm install
3. To preview locally:
   npx wrangler dev
   (or)
   npm run dev    # if defined in package.json
4. To publish to Cloudflare:
   npx wrangler publish

-----------------------------
Notes
-----------------------------
- Make sure you have Node 18+ installed.
- Install Wrangler globally if not yet available:
   npm install -g wrangler
- Update environment variables in tapis-worker/wrangler.toml if necessary.
- Do NOT include node_modules or .wrangler directories when zipping.