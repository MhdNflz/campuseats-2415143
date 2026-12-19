import { useCallback, useEffect, useMemo, useState } from "react"
import { CartContext } from "./cart-context"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { subscribeToFavourites, toggleFavourite } from "../services/favourite"
import { useAuth } from "../hooks/useAuth"

function CartProvider({ children }) {
    const { user } = useAuth()
    const [cart, setCart] = useLocalStorage('campuseats-cart', [])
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

    const toggleFav = useCallback(async (itemId) => {
        if (!user) return
        const isFav = favourite.includes(itemId)
        try {
            await toggleFavourite(user.uid, itemId, isFav)
        } catch (err) {
            console.error('Failed to update favourite:', err.message)
        }
    }, [user, favourite])

    const handleAddToCart = useCallback((item) => {
        setCart((prev) => {
            const existing = prev.find((line) => line.item.id === item.id)
            if (existing) {
                return prev.map((line) =>
                    line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
                )
            }
            return [...prev, { item, qty: 1 }]
        })
    }, [setCart])

    const changeQty = useCallback((itemId, delta) => {
        setCart((prev) =>
            prev
                .map((line) =>
                    line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
                )
                .filter((line) => line.qty > 0)
        )
    }, [setCart])

    const removeFromCart = useCallback((itemId) => {
        setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    }, [setCart])

    const clearCart = useCallback(() => {
        setCart([])
    }, [setCart])

    const value = useMemo(() => {
        const cartCount = cart.reduce((sum, line) => sum + line.qty, 0)
        const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
        return {
            cart,
            favourite,
            toggleFav,
            cartCount,
            total,
            handleAddToCart,
            changeQty,
            removeFromCart,
            clearCart,
        }
    }, [cart, favourite, toggleFav, handleAddToCart, changeQty, removeFromCart, clearCart])

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider