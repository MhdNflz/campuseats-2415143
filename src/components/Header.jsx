import { NavLink, useNavigate } from "react-router"
import { useCart } from '../hooks/useCart'
import { useAuth } from "../hooks/useAuth"

function Header() {
  const { cartCount } = useCart()
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

    return (
    <header className="header">
      <NavLink to="/" className="logo-link"><h1 className="logo">CampusEats</h1></NavLink>
      <nav className="nav">
        <NavLink to="/" end>Vendors</NavLink>
        <NavLink to={"/favourites"} className="link">Favourites</NavLink>
        <NavLink to="/orders" className="link">Orders</NavLink>
        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{cartCount}</span>
        </NavLink>
        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
        {role === 'vendor' && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        {role === 'student' && <NavLink to="/become-vendor">Sell food</NavLink>}
      </nav>
    </header>
  )
}

export default Header