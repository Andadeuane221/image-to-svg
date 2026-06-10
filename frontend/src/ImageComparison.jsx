export default function ImageComparison({ originalImage, svgData }) {
	const svgUrl = svgData
	  ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgData)}`
	  : null;
  
	return (
	  <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
		<h2 className="text-xl font-semibold text-gray-800 mb-4">Preview</h2>
		<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
		  {originalImage && (
			<div>
			  <h3 className="text-sm font-medium text-gray-500 mb-2">Original Raster</h3>
			  <div className="border rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center p-4" style={{ background: 'repeating-conic-gradient(#f0f0f0 0% 25%, transparent 0% 50%) 50% / 20px 20px' }}>
				<img src={originalImage} alt="Original" className="max-w-full max-h-80 object-contain" />
			  </div>
			</div>
		  )}
		  {svgUrl && (
			<div>
			  <h3 className="text-sm font-medium text-gray-500 mb-2">Vectorized SVG</h3>
			  <div className="border rounded-lg overflow-hidden bg-white flex items-center justify-center p-4" style={{ background: 'repeating-conic-gradient(#f0f0f0 0% 25%, transparent 0% 50%) 50% / 20px 20px' }}>
				<img src={svgUrl} alt="SVG" className="max-w-full max-h-80 object-contain" />
			  </div>
			</div>
		  )}
		</div>
		{svgData && (
		  <details className="mt-4">
			<summary className="cursor-pointer text-sm text-blue-600">Show raw SVG</summary>
			<pre className="text-xs bg-gray-100 p-4 mt-2 rounded overflow-auto max-h-60">
			  {svgData}
			</pre>
		  </details>
		)}
	  </div>
	);
  }