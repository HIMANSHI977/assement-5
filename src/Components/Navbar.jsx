import { NavLink } from "react-router"
function Navbar() {
  return (
<nav>
    <NavLink 
    to="/"
    style={({isActive})=>({
        color:isActive ? "red":"black",
    })}
    >
Dashboard
    </NavLink>

</nav> 
 )
}

export default Navbar