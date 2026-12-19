import { CartContext } from "./cart-context";
import { useLocalStorage } from "../hooks/useLocalStorage"; 
import { subscribeToFavourites, toggleFavourite } from "../services/favourite";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";

function CartProvider({children}) {

    const { user } = useAuth()
    const [cart, setCart] = useLocalStorage('campuseats-cart', [])

    const cartCount = cart.reduce((sum,line) => sum + line.qty, 0)
    const total = cart.reduce((sum,line) => sum + line.item.price * line.qty, 0)

    const [favourite, setFavourite] = useState([])

    useEffect(() => {
        if (!user) {
            setFavourite([])
            return
        }
        const unsubscribe = subscribeToFavourites(
            user.uid,
            (ids) => setFavourite(ids),
            (err) => console.error('Failed to load favourites:', err.message),
        )
        return unsubscribe
    }, [user])

    async function toggleFav(itemId) {
        if (!user) return
        const isFav = favourite.includes(itemId)
        try {
            await toggleFavourite(user.uid, itemId, isFav)
        } catch (err) {
            console.error('Failed to update favourite:', err.message)
        }
    }

    function handleAddToCart(item) {
        setCart((prev) => {
            const existing = prev.find((line) => line.item.id === item.id)
                if (existing) {
                    return prev.map((line) =>
                    line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
                    )
                }
            return [...prev, { item, qty: 1 }]
        })
    }

    function changeQty(itemId, delta) {
        setCart((prev) => {
            return prev
            .map((line) =>
                line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
            )
            .filter((line) => line.qty > 0)
        })
    }

    function removeFromCart(itemId) {
        setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    }

    function clearCart() {
        setCart([])
    }

    const value = {cart, favourite, toggleFav, cartCount, total, handleAddToCart, changeQty, removeFromCart, clearCart}
    return <CartContext.Provider value={value}>
        {children}
    </CartContext.Provider>
}
export default CartProvider