import { NavLink } from "react-router"
import { useCart } from '../hooks/useCart'

function Header() {
const { cartCount } = useCart()

    return (
        <header className="header">
            <h1 className="logo">CampusEats</h1>
                <nav className="nav">
                    <NavLink to="/" end className="link">Vendors</NavLink>
                    <NavLink to={"/favourites"} className="link">Favourites</NavLink>
                    <NavLink to="/cart" className="link">
                        Cart <span className="badge">{cartCount}</span>
                    </NavLink>
                    <NavLink to="/orders" className="link">Orders</NavLink>
                </nav>
        </header>
    )
}

export default Header