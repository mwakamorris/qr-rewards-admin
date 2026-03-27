import axios from 'axios'

const api = axios.create({
  baseURL: 'https://qr-rewards-backend-production.up.railway.app/api',
})

export default api
