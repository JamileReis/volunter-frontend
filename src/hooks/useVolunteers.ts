import {
  useMutation,
  useQuery,
  useQueryClient
} from '@tanstack/react-query'

import { toast } from 'sonner'

import { volunteerService } from '../services/volunteerService'

export function useVolunteers() {
  return useQuery({
    queryKey: ['volunteers'],
    queryFn: volunteerService.getAll
  })
}

export function useCreateVolunteer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: volunteerService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['volunteers']
      })

      toast.success('Voluntário criado')
    },

    onError: () => {
      toast.error('Erro ao criar voluntário')
    }
  })
}
