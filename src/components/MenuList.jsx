import MenuItemCard from "./MenuItemCard.jsx"
import { useCart } from "../hooks/useCart.js"

function MenuList({ items = [] }) {
    const { handleAddToCart, favourite, toggleFav } = useCart()

    return (
        <div className="grid">
            {items.map((item) => (
                <MenuItemCard
                    key={item.id}
                    item={item}
                    onAdd={handleAddToCart}
                    isFav={favourite.includes(item.id)}
                    onToggleFav={toggleFav}
                />
            ))}
        </div>
    )
}

export default MenuList