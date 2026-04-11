import { useEffect, useState } from 'react'
import { testConnection } from './services/api'
import './App.css'

function App() {
  const [status, setStatus] = useState('idle')
  const [response, setResponse] = useState(null)
  const [error, setError] = useState('')

  const runConnectionTest = async () => {
    setStatus('loading')
    setError('')

    try {
      const data = await testConnection()
      setResponse(data)
      setStatus('success')
    } catch (requestError) {
      setResponse(null)
      setStatus('error')
      setError(
        requestError.response?.data?.detail ||
          requestError.message ||
          'Unable to reach the backend.',
      )
    }
  }

  useEffect(() => {
    void runConnectionTest()
  }, [])

  return (
    <main className="app-shell">
      <section className="status-card">
        <p className="eyebrow">Aurex ERP</p>
        <h1>Backend connection check</h1>
        <p className="description">
          This screen confirms that the frontend can receive the backend message
          through <code>testConnection()</code>.
        </p>

        <div className="actions">
          <button
            type="button"
            className="primary-button"
            onClick={runConnectionTest}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Checking...' : 'Run testConnection'}
          </button>

          <span className={`status-badge ${status}`}>
            {status === 'success' && 'Connected'}
            {status === 'loading' && 'Loading'}
            {status === 'error' && 'Failed'}
            {status === 'idle' && 'Idle'}
          </span>
        </div>

        {response && (
          <div className="response-panel">
            <h2>Backend response</h2>
            <div className="message-box">
              <strong>Message:</strong> {response.message || 'No message returned'}
            </div>

            <div className="response-grid">
              <div>
                <span>Environment</span>
                <strong>{response.environment || 'n/a'}</strong>
              </div>
              <div>
                <span>Version</span>
                <strong>{response.version || 'n/a'}</strong>
              </div>
            </div>
          </div>
        )}

        {error && <p className="error-box">Error: {error}</p>}
      </section>
    </main>
  )
}

export default App
