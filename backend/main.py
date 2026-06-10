import os
import subprocess
import tempfile
from fastapi import FastAPI, File, UploadFile, Form
from fastapi.responses import PlainTextResponse
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageFilter

app = FastAPI(title="Image to SVG API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/trace")
async def trace_image(
    image: UploadFile = File(...),
    colorPrecision: int = Form(3),
    blurRadius: float = Form(0.0),
    cornerThreshold: float = Form(60.0),
    filterSpeckle: float = Form(4.0),
):
    tmp_in_path = None
    tmp_out_path = None

    try:
        # Save uploaded image to a temporary file
        suffix = os.path.splitext(image.filename)[1] if image.filename else ".png"
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp_in:
            tmp_in_path = tmp_in.name
            content = await image.read()
            with open(tmp_in_path, 'wb') as f:
                f.write(content)

        # Apply Gaussian blur if requested
        if blurRadius > 0:
            try:
                img = Image.open(tmp_in_path)
                img = img.filter(ImageFilter.GaussianBlur(radius=blurRadius))
                img.save(tmp_in_path)
            except Exception as e:
                return PlainTextResponse(content=f"Image preprocessing error: {e}", status_code=500)

        # Prepare integer arguments for vtracer
        corner_threshold_int = int(cornerThreshold)
        filter_speckle_int = int(filterSpeckle)

        # Create a temporary file for the output SVG
        with tempfile.NamedTemporaryFile(suffix=".svg", delete=False) as tmp_out:
            tmp_out_path = tmp_out.name

        # Build vtracer command
        cmd = [
            "vtracer",
            "--input", tmp_in_path,
            "--output", tmp_out_path,
            "--mode", "polygon",
            "--color_precision", str(colorPrecision),
            "--corner_threshold", str(corner_threshold_int),
            "--filter_speckle", str(filter_speckle_int),
        ]

        # Run vtracer
        subprocess.run(cmd, check=True, capture_output=True, text=True)

        # Read the generated SVG file
        with open(tmp_out_path, 'r') as f:
            svg_output = f.read()

        return PlainTextResponse(content=svg_output, media_type="image/svg+xml")

    except FileNotFoundError:
        return PlainTextResponse(content="vtracer CLI not found.", status_code=500)
    except subprocess.CalledProcessError as e:
        return PlainTextResponse(content=e.stderr, status_code=500)
    finally:
        # Clean up both temp files
        if tmp_in_path and os.path.exists(tmp_in_path):
            os.unlink(tmp_in_path)
        if tmp_out_path and os.path.exists(tmp_out_path):
            os.unlink(tmp_out_path)