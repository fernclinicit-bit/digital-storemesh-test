import { useState, useEffect } from 'react'

function App() {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchStatus = () => {
    setLoading(true)
    setError(null)
    fetch('/api/status/')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then((data) => {
        setStatus(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error("Failed to connect to Django API:", err)
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchStatus()
  }, [])

  return (
    <div>
      <div className="logo-container">
        {/* Simple Unicode / SVG-based logo representation for demonstration */}
        <span style={{ fontSize: '5rem', filter: 'drop-shadow(0 0 1rem rgba(99,102,241,0.5))' }}>🌐</span>
      </div>

      <h1>Digital Storemesh</h1>
      <p className="subtitle">IT Infrastructure Developer Qualification Demo</p>

      <div className="card">
        <h2>Backend Connectivity Status</h2>
        
        {/* 1. Initial Loading State (when there is no status data and no error yet) */}
        {loading && !status && !error && (
          <div className="status-badge connecting">
            Connecting to Django API...
          </div>
        )}

        {/* 2. Success State (always remains static and stable during background refresh) */}
        {status && !error && (
          <div>
            <div className="status-badge connected">
              🟢 Connected Successfully
            </div>
            <p><strong>API Message:</strong> {status.message}</p>
            <p><strong>Database Status:</strong> {status.database}</p>
          </div>
        )}

        {/* 3. Error State (only shown when not loading, or if we have an active error) */}
        {error && !loading && (
          <div>
            <div className="status-badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
              🔴 Connection Failed
            </div>
            <p style={{ color: '#f87171', marginTop: '1rem' }}>
              Could not communicate with the backend. Ensure Nginx and Django are running properly.
            </p>
            <p><small>Error: {error}</small></p>
          </div>
        )}

        <div style={{ marginTop: '1.5rem' }}>
          <button 
            onClick={fetchStatus}
            disabled={loading}
            style={{
              padding: '0.6rem 1.5rem',
              backgroundColor: loading ? '#4f46e5' : '#6366f1',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s',
              opacity: loading ? 0.8 : 1,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              minWidth: '175px', // Fixed size to prevent button width from jumping
              margin: '0 auto'
            }}
            onMouseOver={(e) => { if(!loading) e.target.style.backgroundColor = '#4f46e5' }}
            onMouseOut={(e) => { if(!loading) e.target.style.backgroundColor = '#6366f1' }}
          >
            {loading && <span className="button-spinner"></span>}
            {loading ? 'Checking...' : 'Check Connection'}
          </button>
        </div>
      </div>

      <div className="grid">
        <div className="grid-item">
          <h3>🐳 Docker Compose</h3>
          <p>Orchestrates 4 services in isolated container networks: Nginx, React.js, Django, and PostgreSQL.</p>
        </div>
        <div className="grid-item">
          <h3>⚡ Nginx Proxy</h3>
          <p>Acts as a Reverse Proxy. Routes <code>/</code> to Frontend and <code>/api/</code> to Backend container.</p>
        </div>
        <div className="grid-item">
          <h3>🐘 PostgreSQL 15.2</h3>
          <p>Database service with data volume persistence. Automatically migrated upon startup.</p>
        </div>
      </div>
    </div>
  )
}

export default App
