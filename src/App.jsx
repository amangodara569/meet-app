import { Navigate, Route, Routes} from 'react-router-dom'

import { Toaster } from 'react-hot-toast'
import Login from './pages/login.jsx'
import DashBoard from './pages/dashboard.jsx'
import Register from './pages/register.jsx'
import ProtectedRoute from './components/protectedRoute.jsx'
import Session from './pages/session.jsx'
import MeetingRoom from './pages/meetingRoom.jsx'
import Pricing from './pages/pricing.jsx'
import ProtectedLayout from './components/protectedLayout.jsx'
const App = () => {
  return (
    <>
        <Toaster />
        <Routes>

          {/* public route */}
            <Route path='/login' element={<Login mode="Login" />} />
            {/* what is this mode = "Login" or "Register" , it is a prop that will be passed to the component , will be used to determine the content of the component */}
            <Route path='/register' element={<Register mode="Register" />} />
            
          {/* private route */}
          {/* we have create nested routes so that we can have a common layout for all the protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<ProtectedLayout />}>
              <Route path='/dashboard' element={<DashBoard />} />
              <Route path='/session' element={<Session />} />
              <Route path='/pricing' element={<Pricing />} />
             
            </Route>
            <Route path='/meeting/:meetingId' element={<MeetingRoom />} />
          </Route>

          <Route path='/dashboard' element={<DashBoard />} />
          {/* other routes */}
          <Route path='*' element={<Navigate to="/dashboard" replace />} />
        </Routes>
    </>

    
  )
}

export default App