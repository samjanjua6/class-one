import { NavLink  } from "react-router-dom"

function ErrorPage(){
  return (
    <div>
      <h1>404 Error: Page Not Found</h1>
      <NavLink to={'/'}>Home</NavLink>
    </div>
  )
}

export default ErrorPage