import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { extractPalette } from './utils/extractPalette';
import ImageComparison from './ImageComparison';
import ParameterControls from './ParameterControls';

export default function App() {
  const [originalImage, setOriginalImage] = useState(null);
  const [svgData, setSvgData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [palette, setPalette] = useState([]);

  // Tracing parameters (matching vtracer options)
  const [colorPrecision, setColorPrecision] = useState(3); // 1-6 bits
  const [blurRadius, setBlurRadius] = useState(0.0);
  const [cornerThreshold, setCornerThreshold] = useState(60);
  const [filterSpeckle, setFilterSpeckle] = useState(4);

  const maxColors = 2 ** colorPrecision;

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setOriginalImage(objectUrl);
    setSvgData(null);

    // Extract palette based on the current max colors
    const img = new Image();
    img.onload = () => {
      const dominantColors = extractPalette(img, maxColors);
      setPalette(dominantColors);
    };
    img.src = objectUrl;
  }, [maxColors]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    multiple: false,
  });

  const handleTrace = async () => {
    if (!originalImage) return;
    setLoading(true);
    try {
      const response = await fetch(originalImage);
      const blob = await response.blob();
      const file = new File([blob], "image.png", { type: blob.type });

      const formData = new FormData();
      formData.append("image", file);
      formData.append("colorPrecision", colorPrecision);
      formData.append("blurRadius", blurRadius);
      formData.append("cornerThreshold", cornerThreshold);
      formData.append("filterSpeckle", filterSpeckle);
      //formData.append("colormap", JSON.stringify(palette));

      const res = await axios.post("http://localhost:8000/api/trace", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "text",
      });

      setSvgData(res.data);
    } catch (err) {
      console.error("Tracing failed:", err);
      alert("Tracing failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!svgData) return;
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vectorized.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Image to Multi-Color SVG Vectorizer
        </h1>

        {/* Dropzone */}
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
          }`}
        >
          <input {...getInputProps()} />
          {isDragActive ? (
            <p className="text-lg text-blue-600">Drop the image here ...</p>
          ) : (
            <p className="text-lg text-gray-500">
              Drag & drop a logo or image, or click to select
            </p>
          )}
          <p className="text-sm text-gray-400 mt-1">PNG, JPG, WEBP</p>
        </div>

        {/* Palette extraction display */}
        {palette.length > 0 && (
          <div className="mt-6 bg-white rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold text-gray-700 mb-2">Extracted Palette</h2>
            <div className="flex gap-2 flex-wrap">
              {palette.map((color, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded">
                  <div className="w-6 h-6 rounded border" style={{ backgroundColor: color }} />
                  <span className="text-sm font-mono">{color}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Parameter controls */}
        <ParameterControls
          colorPrecision={colorPrecision}
          setColorPrecision={setColorPrecision}
          blurRadius={blurRadius}
          setBlurRadius={setBlurRadius}
          cornerThreshold={cornerThreshold}
          setCornerThreshold={setCornerThreshold}
          filterSpeckle={filterSpeckle} setFilterSpeckle={setFilterSpeckle}
        />

        {/* Trace button */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={handleTrace}
            disabled={!originalImage || loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Tracing...' : 'Vectorize Image'}
          </button>
          {svgData && (
            <button
              onClick={handleDownload}
              className="px-6 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Download SVG
            </button>
          )}
        </div>

        {/* Before/After comparison */}
        {(originalImage || svgData) && (
          <ImageComparison
            originalImage={originalImage}
            svgData={svgData}
          />
        )}
      </div>
    </div>
  );
}