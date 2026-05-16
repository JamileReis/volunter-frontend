import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import { Home } from './pages/Home'
import { CreateVolunteer } from './pages/CreateVolunteer'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/novo' element={<CreateVolunteer />} />
      </Routes>
    </BrowserRouter>
  )
}
