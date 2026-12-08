import { useUser,SignUp,SignIn } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";
const login = ( { mode = "login"}) => {
  const isRegister = mode === "register";
  const{ isLoaded, isSignedIn, userId } = useUser();
  if(isLoaded && isSignedIn && userId){
    return <Navigate to="/dashboard" replace />
  }
  return (
    <div>
      {isRegister ? (
        <SignUp routing = "path"  path="/register" signInUrl="/login" fallbackRedirectUrl="/dashboard"/>
      ) : (
        <SignIn routing = "path"  path="/login" signUpUrl="/register" fallbackRedirectUrl="/dashboard"/>
      )}
    </div>
  )
}

export default login

//for authentication we are going to use clerk, it is a service that provides authentication and user management for web and mobile applications. It is easy to use and integrate with react. It provides a simple way to handle user authentication, registration, and password management. It also provides a way to handle user sessions and access control. It is a great choice for building secure and scalable applications.
