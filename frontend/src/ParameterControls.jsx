export default function ParameterControls({
	colorPrecision, setColorPrecision,
	blurRadius, setBlurRadius,
	cornerThreshold, setCornerThreshold,
	filterSpeckle, setFilterSpeckle,
  }) {
	const maxColors = 2 ** colorPrecision;
	return (
	  <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
		<h2 className="text-xl font-semibold text-gray-800 mb-4">Tuning Parameters</h2>
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
		  {/* Color Precision */}
		  <div>
			<label className="block text-sm font-medium text-gray-600">
			  Color Precision: {colorPrecision} bits (≈ {maxColors} colors)
			</label>
			<input
			  type="range" min="1" max="6" step="1" value={colorPrecision}
			  onChange={(e) => setColorPrecision(Number(e.target.value))}
			  className="w-full mt-1"
			/>
			<p className="text-xs text-gray-400">Higher = more colors</p>
		  </div>
  
		  {/* Blur / Noise Reduction */}
		  <div>
			<label className="block text-sm font-medium text-gray-600">
			  Blur Radius: {blurRadius.toFixed(1)}
			</label>
			<input
			  type="range" min="0" max="5" step="0.1" value={blurRadius}
			  onChange={(e) => setBlurRadius(Number(e.target.value))}
			  className="w-full mt-1"
			/>
			<p className="text-xs text-gray-400">Removes JPEG artifacts (0 = none)</p>
		  </div>
  
		  {/* Path Smoothing / Tolerance */}
		<div>
			<label className="block text-sm font-medium text-gray-600">
				Corner Threshold: {cornerThreshold}
			</label>
			<input
				type="range" min="10" max="180" step="1" value={cornerThreshold}
				onChange={(e) => setCornerThreshold(Number(e.target.value))}
				className="w-full mt-1"
			/>
			<p className="text-xs text-gray-400">Higher = smoother, lower = sharper</p>
		</div>
  
		  {/* Filter Speckle */}
		<div>
			<label className="block text-sm font-medium text-gray-600">
				Min Patch Size (px): {filterSpeckle}
			</label>
			<input
				type="range" min="0" max="20" step="1" value={filterSpeckle}
				onChange={(e) => setFilterSpeckle(Number(e.target.value))}
				className="w-full mt-1"
			/>
			<p className="text-xs text-gray-400">Discard patches smaller than this (whole pixels)</p>
		</div>
		</div>
	  </div>
	);
  }