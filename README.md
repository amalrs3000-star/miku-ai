# Miku AI

Miku AI is a creative studio for generating images and videos from text prompts. It connects a React interface to a FastAPI service using WaveSpeed AI and stores generation history in SQLite.

## Features

- Text to image and text to video generation
- Generation status, previews, and library
- Visual templates with ready-to-use prompts
- Server-side WaveSpeed authentication

## Technology

React, TypeScript, Vite, FastAPI, Python, SQLite, and WaveSpeed AI.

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
