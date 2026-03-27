import { useEffect, useState } from 'react'
import api from '../api'

export default function Redemptions() {
  const [redemptions, setRedemptions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/user/all-redemptions').then(res => {
      setRedemptions(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>🎁 User Winnings</h1>

      {loading ? <p>Loading...</p> : redemptions.length === 0 ? (
        <div style={{
          background: 'white', borderRadius: 12, padding: 40, textAlign: 'center'
        }}>
          <p style={{ fontSize: 40 }}>🎁</p>
          <p style={{ color: '#888' }}>No redemptions yet</p>
        </div>
      ) : (
        <table style={{
          width: '100%', borderCollapse: 'collapse',
          background: 'white', borderRadius: 8, overflow: 'hidden'
        }}>
          <thead>
            <tr style={{ background: '#c0392b', color: 'white' }}>
              <th style={th}>#</th>
              <th style={th}>User</th>
              <th style={th}>Reward</th>
              <th style={th}>Points Spent</th>
              <th style={th}>Date</th>
              <th style={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {redemptions.map((r, i) => (
              <tr key={r.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={td}>{i + 1}</td>
                <td style={td}>
                  <div style={{ fontWeight: 'bold' }}>{r.user_name}</div>
                  <div style={{ fontSize: 12, color: '#888' }}>{r.user_email}</div>
                </td>
                <td style={td}>
                  <span style={{
                    background: '#fde8e8', color: '#c0392b',
                    padding: '4px 10px', borderRadius: 20, fontSize: 13
                  }}>
                    🎁 {r.reward_name}
                  </span>
                </td>
                <td style={td}>
                  <span style={{ color: '#c0392b', fontWeight: 'bold' }}>
                    -{r.points_spent} pts
                  </span>
                </td>
                <td style={td}>
                  {new Date(r.redeemed_at).toLocaleDateString('en-GB', {
                    day: '2-digit', month: 'short', year: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                  })}
                </td>
                <td style={td}>
                  <span style={{
                    background: '#e8fde8', color: '#27ae60',
                    padding: '4px 10px', borderRadius: 20, fontSize: 12
                  }}>
                    ✅ Redeemed
                  </span>
                </td>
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
