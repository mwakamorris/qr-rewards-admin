import { useEffect, useState } from 'react'
import api from '../api'

export default function Rewards() {
  const [rewards, setRewards] = useState([])
  const [form, setForm] = useState({ name: '', description: '', required_score: 100 })
  const [message, setMessage] = useState('')

  const fetchRewards = () => {
    api.get('/user/rewards').then(res => setRewards(res.data)).catch(() => {})
  }

  useEffect(() => { fetchRewards() }, [])

  const handleAdd = async () => {
    if (!form.name) return
    try {
      await api.post('/user/rewards', form)
      setMessage('Reward added!')
      setForm({ name: '', description: '', required_score: 100 })
      fetchRewards()
    } catch {
      setMessage('Error adding reward')
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>🎁 Rewards</h1>

      {/* Add Form */}
      <div style={{ background: 'white', borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 12 }}>Add Reward</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            placeholder="Reward name (e.g. Free Soda)"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            style={input}
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            style={input}
          />
          <input
            type="number"
            placeholder="Points required"
            value={form.required_score}
            onChange={e => setForm({ ...form, required_score: parseInt(e.target.value) })}
            style={{ ...input, width: 140 }}
          />
          <button onClick={handleAdd} style={btnRed}>Add Reward</button>
        </div>
        {message && <p style={{ marginTop: 10, color: 'green' }}>{message}</p>}
      </div>

      {/* Rewards List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rewards.map(reward => (
          <div key={reward.id} style={{
            background: 'white', borderRadius: 12, padding: '16px 20px',
            display: 'flex', alignItems: 'center', gap: 16,
            border: '1px solid #eee',
          }}>
            <span style={{ fontSize: 32 }}>🎁</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', fontSize: 16 }}>{reward.name}</div>
              <div style={{ color: '#888', fontSize: 13 }}>{reward.description}</div>
            </div>
            <div style={{
              background: '#c0392b', color: 'white',
              padding: '6px 14px', borderRadius: 20, fontWeight: 'bold'
            }}>
              {reward.required_score} pts
            </div>
          </div>
        ))}
        {rewards.length === 0 && <p style={{ color: '#888' }}>No rewards yet. Add one above!</p>}
      </div>
    </div>
  )
}

const input = { padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, flex: 1 }
const btnRed = { padding: '10px 20px', background: '#c0392b', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }
