import { useEffect, useState } from 'react'
import api from '../api'

export default function Leaderboard() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    api.get('/user/leaderboard').then(res => setUsers(res.data))
  }, [])

  const medals = ['🥇', '🥈', '🥉']

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>🏆 Leaderboard</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {users.map((user, i) => (
          <div key={user.id} style={{
            background: 'white', borderRadius: 12, padding: '16px 20px',
            display: 'flex', alignItems: 'center', gap: 16,
            boxShadow: i < 3 ? '0 2px 8px rgba(192,57,43,0.2)' : 'none',
            border: i < 3 ? '1px solid #c0392b' : '1px solid #eee',
          }}>
            <span style={{ fontSize: 28 }}>{medals[i] || `#${i + 1}`}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', fontSize: 16 }}>{user.name}</div>
            </div>
            <div style={{
              background: '#c0392b', color: 'white',
              padding: '6px 14px', borderRadius: 20, fontWeight: 'bold'
            }}>
              {user.total_score} pts
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
