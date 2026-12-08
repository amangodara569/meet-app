
import { Outlet } from 'react-router-dom'

const protectedRoutes = () => {
  return <Outlet />
}
//what does outlet do? it is used to render the child routes of a parent route. It acts as a placeholder for the child routes to be rendered in the parent route's component. In this case, the protectedRoutes component is used as a parent route for the private routes, and the Outlet component will render the child routes (i.e., the private routes) when they are accessed.

export default protectedRoutes