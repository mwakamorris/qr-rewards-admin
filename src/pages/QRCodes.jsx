import { useEffect, useState } from 'react'
import api from '../api'

export default function QRCodes() {
  const [codes, setCodes] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ code: '', score_value: 10 })
  const [message, setMessage] = useState('')

  const fetchCodes = () => {
    api.get('/qr/codes')
      .then(res => { setCodes(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  useEffect(() => { fetchCodes() }, [])

  const handleAdd = async () => {
    if (!form.code) return
    try {
      await api.post('/qr/add', form)
      setMessage('QR code added!')
      setForm({ code: '', score_value: 10 })
      fetchCodes()
    } catch {
      setMessage('Error adding code')
    }
  }

  const generateBulk = async () => {
    try {
      await api.post('/qr/bulk', { count: 10, score_value: 10 })
      setMessage('10 QR codes generated!')
      fetchCodes()
    } catch {
      setMessage('Error generating codes')
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>🔲 QR Codes</h1>

      {/* Add Form */}
      <div style={{ background: 'white', borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 12 }}>Add QR Code</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            placeholder="Code (e.g. COKE-001)"
            value={form.code}
            onChange={e => setForm({ ...form, code: e.target.value })}
            style={input}
          />
          <input
            type="number"
            placeholder="Points"
            value={form.score_value}
            onChange={e => setForm({ ...form, score_value: parseInt(e.target.value) })}
            style={{ ...input, width: 100 }}
          />
          <button onClick={handleAdd} style={btnRed}>Add Code</button>
          <button onClick={generateBulk} style={btnGray}>Generate 10 Random</button>
        </div>
        {message && <p style={{ marginTop: 10, color: 'green' }}>{message}</p>}
      </div>

      {/* Table */}
      {loading ? <p>Loading...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: 8, overflow: 'hidden' }}>
          <thead>
            <tr style={{ background: '#c0392b', color: 'white' }}>
              <th style={th}>Code</th>
              <th style={th}>Points</th>
              <th style={th}>Status</th>
              <th style={th}>Used At</th>
            </tr>
          </thead>
          <tbody>
            {codes.map(code => (
              <tr key={code.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={td}><code>{code.code}</code></td>
                <td style={td}>{code.score_value}</td>
                <td style={td}>
                  <span style={{
                    padding: '4px 10px', borderRadius: 20, fontSize: 12,
                    background: code.is_used ? '#fde8e8' : '#e8fde8',
                    color: code.is_used ? '#c0392b' : '#27ae60',
                  }}>
                    {code.is_used ? 'Used' : 'Available'}
                  </span>
                </td>
                <td style={td}>{code.used_at ? new Date(code.used_at).toLocaleString() : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

const th = { padding: '12px 16px', textAlign: 'left' }
const td = { padding: '12px 16px' }
const input = { padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, flex: 1 }
const btnRed = { padding: '10px 20px', background: '#c0392b', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }
const btnGray = { padding: '10px 20px', background: '#555', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }
