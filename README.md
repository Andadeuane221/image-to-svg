# Image to Multi‑Color SVG Vectorizer

A web application that converts raster images (PNG, JPG, WEBP) into high‑quality, multi‑color SVG vector files using [vtracer](https://github.com/visioncortex/vtracer).  
The frontend provides real‑time parameter controls and a before/after preview. Color preservation is achieved through adjustable precision and custom palettes.

## Features
- Drag‑and‑drop image upload
- Automatic palette extraction
- Adjustable settings:
  - Color precision (1‑6 bits)
  - Gaussian blur (noise reduction)
  - Corner threshold (path sharpness)
  - Minimum patch size (speckle removal)
- Side‑by‑side raster vs. SVG preview
- One‑click SVG download

## Tech Stack
**Backend:** FastAPI (Python) + vtracer CLI  
**Frontend:** React (Vite) + Tailwind CSS  
**Libraries:** Pillow (image preprocessing), axios, react-dropzone

## Prerequisites
- Python 3.9+ with `pip`
- Node.js 18+ with `npm`
- Rust toolchain (or prebuilt `vtracer` binary) → [install vtracer](https://github.com/visioncortex/vtracer)
- For Windows: build tools may be required for Pillow (normally precompiled wheels are sufficient)

## Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd image-to-svg
```
### 2. Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
```
Make sure vtracer is available in your PATH. Test with vtracer --version.

### 3. Frontend
```bash
cd frontend
npm install
```

## Running the Application
### 1. Start the backend server
```bash
cd backend
uvicorn main:app --reload --port 8000
```
The API will be available at http://localhost:8000/docs.

### 2. Start the frontend dev server
```bash
cd frontend
npm run dev
```
Open http://localhost:5173 in your browser.

### 3. Usage
- Drag an image onto the drop zone.
- Adjust the sliders to fine‑tune the vectorization.
- Click Vectorize Image.
- Compare the original and the resulting SVG side by side.
- Click Download SVG to save the file.

## Troubleshooting
- vtracer not found: Ensure the binary is in your PATH. You can install it via cargo install vtracer or download a prebuilt release.

- Backend 500 errors: Check the terminal logs for detailed vtracer error messages. Ensure you are using vtracer version ≥ 0.6.5 and the flags match (--color_precision, --filter_speckle, etc.).

- Frontend dependency issues: Run npm install again; if color-thief fails, the project uses a custom canvas‑based palette extractor instead.