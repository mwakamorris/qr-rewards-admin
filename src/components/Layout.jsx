import { Outlet, NavLink } from 'react-router-dom'

export default function Layout() {
  const links = [
    { to: '/users', label: '👥 Users' },
    { to: '/leaderboard', label: '🏆 Leaderboard' },
    { to: '/qrcodes', label: '🔲 QR Codes' },
    { to: '/rewards', label: '🎁 Rewards' },
    { to: '/print', label: '🖨️ Print QR' },
    { to: '/redemptions', label: '🎁 Winnings' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{
        width: 220, background: '#c0392b', color: 'white',
        padding: '20px 0', display: 'flex', flexDirection: 'column'
      }}>
        <div style={{ padding: '0 20px 30px', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
          <h2 style={{ fontSize: 18 }}>🔲 QR Rewards</h2>
          <p style={{ fontSize: 12, opacity: 0.7 }}>Admin Dashboard</p>
        </div>
        <nav style={{ marginTop: 20 }}>
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                display: 'block', padding: '12px 20px',
                color: 'white', textDecoration: 'none',
                background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                borderLeft: isActive ? '4px solid white' : '4px solid transparent',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: 30, overflowY: 'auto' }}>
        <Outlet />
      </div>
    </div>
  )
}
