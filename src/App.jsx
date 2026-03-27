import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Users from './pages/Users'
import Leaderboard from './pages/Leaderboard'
import QRCodes from './pages/QRCodes'
import Rewards from './pages/Rewards'
import PrintQR from './pages/PrintQR'
import Redemptions from './pages/Redemptions'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/users" />} />
        <Route path="users" element={<Users />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="qrcodes" element={<QRCodes />} />
        <Route path="rewards" element={<Rewards />} />
        <Route path="print" element={<PrintQR />} />
        <Route path="redemptions" element={<Redemptions />} />
      </Route>
    </Routes>
  )
}
