import {Navigation} from './components/Navigation'
import { Outlet, NavLink } from 'react-router-dom'

export const Navigation = () => {

    const Layout = () => {
      const style = ({isActive}) => ({
        fontWeight: isActive ? "bold" : "normal"
  })}

    return (
    <>
      <h1>Router</h1>
      <nav>
        <NavLink to="/" style={style}>Home</NavLink> {" | "}
        <NavLink to="/post/:id" style={style}>Post</NavLink>
        <NavLink to="/create" style={style}>Create</NavLink>
      </nav>


      <main style={{border: "1px solid black", padding: "5rem 0", textAlign: "center"}}>
        <Outlet />
      </main>
    </>
  )  

}


export default Navigation