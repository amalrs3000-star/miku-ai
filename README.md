<div align="center">
  <img src="public/miku-banner.svg" alt="Miku AI Creative Studio" width="100%" />
  <p><strong>Text to Image · Text to Video · Creative Templates</strong></p>
  <p>
    <img alt="React" src="https://img.shields.io/badge/React-202038?style=flat&logo=react&logoColor=71EAD6" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-302057?style=flat&logo=typescript&logoColor=white" />
    <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-174A46?style=flat&logo=fastapi&logoColor=white" />
    <img alt="SQLite" src="https://img.shields.io/badge/SQLite-302057?style=flat&logo=sqlite&logoColor=white" />
    <img alt="MIT" src="https://img.shields.io/badge/License-MIT-6845A3?style=flat" />
  </p>
</div>

## Demo

[**Open Miku AI Studio**](https://miku-ai-829p.onrender.com)

For local development, open http://localhost:5173 after starting both services.



## About

Miku AI is a full stack creative studio that turns text prompts into images and videos through WaveSpeed AI. The studio includes a visual template gallery and a library for reviewing generation results.

## Studio features

- **Text to image** with aspect ratio and seed controls
- **Text to video** with duration and frame options
- **Generation library** with status, previews, and playback
- **Visual templates** with reusable prompts
- **Backend integration** with server-side credentials and SQLite history

## Template gallery

<p>
  <img src="public/templates/neon.jpg" width="32%" alt="Neon Shinjuku" />
  <img src="public/templates/mountain.jpg" width="32%" alt="Alpine lake" />
  <img src="public/templates/flower.jpg" width="32%" alt="Flower macro" />
</p>
<p>
  <img src="public/templates/coffee.jpg" width="32%" alt="Morning coffee" />
  <img src="public/templates/dusk.jpg" width="32%" alt="Lake at dusk" />
  <img src="public/templates/earth.jpg" width="32%" alt="Earth from space" />
</p>

## Architecture

The React and Vite frontend calls the FastAPI backend. The backend submits requests to WaveSpeed, tracks prediction status, and saves history in SQLite.

## Run locally

Install Node.js and Python, then open two terminals from the repository root.

### Backend on Windows

    cd backend
    py -m venv .venv
    .\.venv\Scripts\Activate.ps1
    python -m pip install -r requirements.txt
    Copy-Item .env.example .env

Add your WaveSpeed key to the local `.env` file as `WAVESPEED_API_KEY`, then start the API.

    uvicorn app.main:app --reload

API documentation is available at http://127.0.0.1:8000/docs.

### Frontend

From the repository root in the second terminal run

    npm install
    npm run dev

Open http://localhost:5173. The frontend defaults to the API at http://127.0.0.1:8000/api/v1. You can override this with `VITE_API_BASE_URL` in a frontend environment file.

## Hosting

The live frontend is a Render static site built from the repository root with `npm install && npm run build`, publishing `dist`. The backend is a Render Python web service built from `backend` using the commands in `render.yaml`.

Set `WAVESPEED_API_KEY` and a long random `MIKU_ACCESS_TOKEN` in Render. Set `MIKU_REQUIRE_TOKEN=true` and `CORS_ORIGINS` to the frontend URL. Set `VITE_API_BASE_URL` on the static site to the backend URL followed by `/api/v1`, then redeploy. Configure a rewrite from `/*` to `/index.html` for client-side routes.

The hosted studio requires the owner token in Settings for generation and history. Free Render storage is temporary, so SQLite history can reset on restart.

## Configuration

The backend reads `backend/.env`. Keep your real key private. Generation uses your WaveSpeed account balance. SQLite creates the local database on startup.

## Checks

From the frontend root, run `npm run build` and `npm run lint`.

From the backend folder, run `python -m unittest discover -s tests -v`. Tests use mocked provider responses.

## Template image credits

Preview images are visual references from Wikimedia Commons. Image terms are listed on the source pages.

- [Neon Shinjuku](https://commons.wikimedia.org/wiki/File:Shinjuku_-_Shinjuku255.jpg) — CC0
- [Morning Coffee](https://commons.wikimedia.org/wiki/File:Coffee_in_a_mug.jpg) — Kurt Kaiser, CC0
- [Alpine Lake](https://commons.wikimedia.org/wiki/File:Lake_Mountain_Landscape.jpg) — Bonnie Moreland, CC0
- [Lake at Dusk](https://commons.wikimedia.org/wiki/File:Mountain_Lake_Dusk.jpg) — CC0
- [Flower Macro](https://commons.wikimedia.org/wiki/File:Flower_photo_normal.jpg) — LorelMan, CC0
- [Earth from Space](https://commons.wikimedia.org/wiki/File:Nasa_blue_marble.jpg) — NASA / GSFC / NOAA / USGS, public domain

## License

The project code is available under the MIT license. Preview images retain the terms listed above.
