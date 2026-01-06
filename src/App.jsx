import { useState } from 'react'
import FileUpload from './components/FileUpload'
import Dashboard from './components/Dashboard'
import { processCSVData } from './utils/dataProcessor'

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const handleFileLoaded = (csvText) => {
    try {
      const result = processCSVData(csvText)
      setData(result)
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleReset = () => {
    setData(null)
    setError(null)
  }

  return (
    <div className="min-h-screen gradient-bg">
      {!data ? (
        <FileUpload onFileLoaded={handleFileLoaded} error={error} />
      ) : (
        <Dashboard data={data} onReset={handleReset} />
      )}
    </div>
  )
}

export default App
