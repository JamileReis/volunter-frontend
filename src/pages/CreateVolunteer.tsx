import { useNavigate } from 'react-router-dom'

import { useForm } from 'react-hook-form'

import { useCreateVolunteer } from '../hooks/useVolunteers'

export function CreateVolunteer() {
  const navigate = useNavigate()

  const mutation = useCreateVolunteer()

  const {
    register,
    handleSubmit
  } = useForm()

  async function onSubmit(data: any) {
    await mutation.mutateAsync({
      ...data,
      status: 'ativo'
    })

    navigate('/')
  }

  return (
    <div className='min-h-screen bg-zinc-950 p-10'>
      <div className='max-w-3xl mx-auto bg-white rounded-2xl p-8'>
        <h1 className='text-3xl font-bold mb-8'>
          Novo Voluntário
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className='grid grid-cols-2 gap-4'
        >
          <input
            {...register('nome')}
            placeholder='Nome'
            className='border p-3 rounded-xl'
          />

          <input
            {...register('email')}
            placeholder='Email'
            className='border p-3 rounded-xl'
          />

          <input
            {...register('telefone')}
            placeholder='Telefone'
            className='border p-3 rounded-xl'
          />

          <input
            {...register('cargo_pretendido')}
            placeholder='Cargo'
            className='border p-3 rounded-xl'
          />

          <select
            {...register('disponibilidade')}
            className='border p-3 rounded-xl col-span-2'
          >
            <option>Manhã</option>
            <option>Tarde</option>
            <option>Noite</option>
          </select>

          <button
            type='submit'
            className='bg-violet-600 text-white py-3 rounded-xl col-span-2'
          >
            Salvar
          </button>
        </form>
      </div>
    </div>
  )
}
