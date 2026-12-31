# The Jewel by Ajay storefront

This is a self-contained React + Vite and Node + Express project. The `frontend/` and `backend/` folders are separate; both are managed by this folder's npm workspace.

From this folder, run `npm install`, then `npm run dev`. Open http://localhost:5174. The API listens on http://localhost:4001.

Appointment requests, newsletter subscriptions, and homepage banners are stored in MongoDB. Set `MONGODB_URI` in the environment (including the Vercel project settings) to your MongoDB connection string. Optionally set `MONGODB_DB` to choose a database; otherwise the database in the URI is used.

The `/admin` page requires an `ADMIN_PASSWORD` environment variable of at least 16 characters. Banner image uploads use the server-side `CLOUDINARY_URL`; images are uploaded directly from the browser to the Cloudinary `homepage-banners` folder using short-lived signed upload parameters. Never expose the Cloudinary secret in frontend code.

Run `npm run build` for a production frontend build, or `npm start` to start the API alone.

The storefront uses public image assets from the Harry Winston media site. Appointment, assistance, and newsletter forms save submissions to the configured MongoDB database; they do not submit to Harry Winston.
