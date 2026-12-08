
import { Outlet } from 'react-router-dom'
import Navbar from './navbar.jsx'
import Footer from './footer.jsx'
const protectedLayout = () => {
  return (<>
    <Navbar />
    <Outlet /> {/* protected content , this will be rendered inside the layout , same format for all protected routes*/}
    <Footer />
  </>)
}

export default protectedLayout