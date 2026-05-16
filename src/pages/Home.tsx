import { Link } from 'react-router-dom'
import { useVolunteers } from '../hooks/useVolunteers'

export function Home() {
  const { data, isLoading } = useVolunteers()

  if (isLoading) {
    return (
      <div className='text-white p-10'>
        Carregando...
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-zinc-950 p-10'>
      <div className='max-w-7xl mx-auto'>
        <div className='bg-gradient-to-r from-fuchsia-700 to-violet-600 rounded-2xl p-6 mb-8'>
          <h1 className='text-5xl font-bold text-white'>
            Desafio FullStack
          </h1>
        </div>

        <div className='bg-white rounded-2xl p-6'>
          <div className='flex items-center justify-between mb-6'>
            <div>
              <h2 className='text-3xl font-bold'>
                Gerenciamento de Voluntários
              </h2>

              <p className='text-zinc-500 mt-1'>
                Gerencie inscrições e voluntários
              </p>
            </div>

            <Link
              to='/novo'
              className='bg-violet-600 text-white px-5 py-3 rounded-xl'
            >
              Novo Voluntário
            </Link>
          </div>

          <table className='w-full'>
            <thead>
              <tr className='border-b'>
                <th className='text-left p-4'>Nome</th>
                <th className='text-left p-4'>Email</th>
                <th className='text-left p-4'>Telefone</th>
                <th className='text-left p-4'>Cargo</th>
                <th className='text-left p-4'>Disponibilidade</th>
              </tr>
            </thead>

            <tbody>
              {data?.map((volunteer: any) => (
                <tr
                  key={volunteer.id}
                  className='border-b'
                >
                  <td className='p-4'>
                    {volunteer.nome}
                  </td>

                  <td className='p-4'>
                    {volunteer.email}
                  </td>

                  <td className='p-4'>
                    {volunteer.telefone}
                  </td>

                  <td className='p-4'>
                    {volunteer.cargo_pretendido}
                  </td>

                  <td className='p-4'>
                    {volunteer.disponibilidade}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
