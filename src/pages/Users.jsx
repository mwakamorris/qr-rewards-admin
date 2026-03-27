import { useEffect, useState } from 'react'
import api from '../api'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [userDetails, setUserDetails] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)

  useEffect(() => {
    api.get('/user/all-users').then(res => {
      setUsers(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const openUser = async (user) => {
    setSelected(user)
    setDetailLoading(true)
    try {
      const [scans, redemptions] = await Promise.all([
        api.get(`/user/user-scans/${user.id}`),
        api.get(`/user/user-redemptions/${user.id}`),
      ])
      setUserDetails({
        scans: scans.data,
        redemptions: redemptions.data,
      })
    } catch (e) {
      setUserDetails({ scans: [], redemptions: [] })
    }
    setDetailLoading(false)
  }

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>👥 Users</h1>

      {loading ? <p>Loading...</p> : (
        <table style={{
          width: '100%', borderCollapse: 'collapse',
          background: 'white', borderRadius: 8, overflow: 'hidden'
        }}>
          <thead>
            <tr style={{ background: '#c0392b', color: 'white' }}>
              <th style={th}>ID</th>
              <th style={th}>Name</th>
              <th style={th}>Email</th>
              <th style={th}>Phone</th>
              <th style={th}>Scanned Score</th>
              <th style={th}>Redeemable Pts</th>
              <th style={th}>Rank</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr
                key={user.id}
                style={{ borderBottom: '1px solid #eee', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = '#fef9f9'}
                onMouseLeave={e => e.currentTarget.style.background = 'white'}
                onClick={() => openUser(user)}
              >
                <td style={td}>{user.id}</td>
                <td style={td}>
                  <span style={{ color: '#c0392b', fontWeight: 'bold' }}>
                    {user.name}
                  </span>
                </td>
                <td style={td}>{user.email}</td>
                <td style={td}>{user.phone || '—'}</td>
                <td style={td}>
                  <span style={{
                    background: '#fde8e8', color: '#c0392b',
                    padding: '4px 10px', borderRadius: 20, fontWeight: 'bold'
                  }}>
                    {user.total_score} pts
                  </span>
                </td>
                <td style={td}>
                  <span style={{
                    background: '#e8fde8', color: '#27ae60',
                    padding: '4px 10px', borderRadius: 20, fontWeight: 'bold'
                  }}>
                    {user.redeemable_points} pts
                  </span>
                </td>
                <td style={td}>#{i + 1}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* User Detail Modal */}
      {selected && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
          onClick={() => { setSelected(null); setUserDetails(null) }}
        >
          <div style={{
            background: 'white', borderRadius: 16, padding: 30,
            width: '90%', maxWidth: 600, maxHeight: '80vh',
            overflowY: 'auto',
          }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div style={{
              display: 'flex', alignItems: 'center',
              gap: 16, marginBottom: 24,
              paddingBottom: 16, borderBottom: '1px solid #eee'
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: '#c0392b', color: 'white',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 24, fontWeight: 'bold'
              }}>
                {selected.name[0].toUpperCase()}
              </div>
              <div>
                <h2 style={{ margin: 0 }}>{selected.name}</h2>
                <p style={{ margin: 0, color: '#888', fontSize: 14 }}>{selected.email}</p>
                <p style={{ margin: 0, color: '#888', fontSize: 14 }}>{selected.phone || 'No phone'}</p>
              </div>
              <button
                onClick={() => { setSelected(null); setUserDetails(null) }}
                style={{
                  marginLeft: 'auto', border: 'none',
                  background: '#eee', borderRadius: 8,
                  padding: '8px 14px', cursor: 'pointer', fontSize: 16
                }}
              >✕</button>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              <div style={{
                flex: 1, background: '#fde8e8', borderRadius: 12,
                padding: 16, textAlign: 'center'
              }}>
                <div style={{ fontSize: 24, fontWeight: 'bold', color: '#c0392b' }}>
                  {selected.total_score}
                </div>
                <div style={{ fontSize: 12, color: '#888' }}>Scanned Score</div>
              </div>
              <div style={{
                flex: 1, background: '#e8fde8', borderRadius: 12,
                padding: 16, textAlign: 'center'
              }}>
                <div style={{ fontSize: 24, fontWeight: 'bold', color: '#27ae60' }}>
                  {selected.redeemable_points}
                </div>
                <div style={{ fontSize: 12, color: '#888' }}>Redeemable Pts</div>
              </div>
              <div style={{
                flex: 1, background: '#e8f0fe', borderRadius: 12,
                padding: 16, textAlign: 'center'
              }}>
                <div style={{ fontSize: 24, fontWeight: 'bold', color: '#3498db' }}>
                  {userDetails?.scans?.length || 0}
                </div>
                <div style={{ fontSize: 12, color: '#888' }}>Total Scans</div>
              </div>
            </div>

            {detailLoading ? <p>Loading details...</p> : userDetails && (
              <>
                {/* Scan History */}
                <h3 style={{ marginBottom: 12 }}>📷 Scan History</h3>
                {userDetails.scans.length === 0 ? (
                  <p style={{ color: '#888', marginBottom: 20 }}>No scans yet</p>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 24 }}>
                    <thead>
                      <tr style={{ background: '#f5f5f5' }}>
                        <th style={th}>Code</th>
                        <th style={th}>Points</th>
                        <th style={th}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userDetails.scans.map((scan, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                          <td style={td}><code>{scan.code}</code></td>
                          <td style={td}>
                            <span style={{ color: '#c0392b', fontWeight: 'bold' }}>
                              +{scan.score_awarded} pts
                            </span>
                          </td>
                          <td style={td}>
                            {new Date(scan.scanned_at).toLocaleDateString('en-GB', {
                              day: '2-digit', month: 'short', year: 'numeric'
                            })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {/* Redemption History */}
                <h3 style={{ marginBottom: 12 }}>🎁 Redemption History</h3>
                {userDetails.redemptions.length === 0 ? (
                  <p style={{ color: '#888' }}>No redemptions yet</p>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#f5f5f5' }}>
                        <th style={th}>Reward</th>
                        <th style={th}>Points Spent</th>
                        <th style={th}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userDetails.redemptions.map((r, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                          <td style={td}>{r.reward_name}</td>
                          <td style={td}>
                            <span style={{ color: '#c0392b', fontWeight: 'bold' }}>
                              -{r.points_spent} pts
                            </span>
                          </td>
                          <td style={td}>
                            {new Date(r.redeemed_at).toLocaleDateString('en-GB', {
                              day: '2-digit', month: 'short', year: 'numeric'
                            })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const th = { padding: '12px 16px', textAlign: 'left' }
const td = { padding: '12px 16px' }
