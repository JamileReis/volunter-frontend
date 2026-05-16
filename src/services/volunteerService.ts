import { api } from '../lib/api'

export const volunteerService = {
  async getAll() {
    const { data } = await api.get('/voluntarios')
    return data
  },

  async create(payload: any) {
    const { data } = await api.post('/voluntarios', payload)
    return data
  }
}
