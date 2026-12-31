# MotionLab — Prompt to Video website prototype

## Run locally
1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Important: real video generation
This project contains the website UI and a server-side provider adapter. It does not include a video model or free GPU capacity. To generate actual videos, configure `VIDEO_PROVIDER_URL` (and optionally `VIDEO_PROVIDER_KEY`) in a private `.env.local` file. The endpoint must accept the JSON request and return `{ "videoUrl": "https://..." }`.

The UI sends the selected duration as 30, 60, 90, or 120 seconds. A provider must explicitly support those durations; many models only generate short clips and require stitching multiple clips for longer output. No unlimited-free provider is guaranteed.
