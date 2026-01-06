import { useRef, useState } from 'react'

export default function FileUpload({ onFileLoaded, error }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleFile = (file) => {
    if (!file.name.endsWith('.csv')) {
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      onFileLoaded(e.target.result)
    }
    reader.readAsText(file, 'UTF-8')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">🚗 Vehicle Market Dashboard</h1>
          <p className="text-blue-100">Upload your sales data CSV to view insights</p>
        </div>

        <div
          className={`upload-zone rounded-2xl p-12 text-center bg-white/90 backdrop-blur cursor-pointer ${
            isDragging ? 'dragover' : ''
          }`}
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".csv"
            onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
          />
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {isDragging ? 'Drop your file here!' : 'Drop CSV file here or click to browse'}
          </h3>
          <p className="text-gray-500 text-sm">Supports Korean vehicle market data format (2-row headers)</p>

          {error && <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}
        </div>

        <div className="mt-6 text-center text-blue-100 text-sm">
          <p>Expected format: CSV with 2 header rows (Year / Month)</p>
        </div>
      </div>
    </div>
  )
}
