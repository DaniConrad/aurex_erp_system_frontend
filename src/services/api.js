import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
})

export async function testConnection() {
  const { data } = await api.get('/')
  return data
}

export default api

