import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import api from '../api'

export default function PrintQR() {
  const [codes, setCodes] = useState([])
  const [loading, setLoading] = useState(true)
  const [qrImages, setQrImages] = useState({})

  useEffect(() => {
    api.get('/qr/codes').then(async res => {
      const available = res.data.filter(c => !c.is_used)
      setCodes(available)

      // Generate QR images
      const images = {}
      for (const code of available) {
        images[code.code] = await QRCode.toDataURL(code.code, { width: 150 })
      }
      setQrImages(images)
      setLoading(false)
    })
  }, [])

  const handlePrint = () => window.print()

  return (
    <div>
      <div className="no-print" style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>🖨️ Print QR Codes</h1>
        <button onClick={handlePrint} style={{
          padding: '10px 24px', background: '#c0392b',
          color: 'white', border: 'none', borderRadius: 8,
          cursor: 'pointer', fontSize: 15
        }}>
          🖨️ Print / Save PDF
        </button>
      </div>

      {loading ? <p>Generating QR codes...</p> : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}>
          {codes.map(code => (
            <div key={code.id} style={{
              background: 'white',
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: 16,
              textAlign: 'center',
              pageBreakInside: 'avoid',
            }}>
              {qrImages[code.code] && (
                <img src={qrImages[code.code]} alt={code.code} style={{ width: 120, height: 120 }} />
              )}
              <div style={{ fontSize: 11, marginTop: 6, color: '#555' }}>{code.code}</div>
              <div style={{
                marginTop: 4, background: '#c0392b',
                color: 'white', borderRadius: 10,
                padding: '2px 8px', fontSize: 11, display: 'inline-block'
              }}>
                {code.score_value} pts
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white; }
        }
      `}</style>
    </div>
  )
}
