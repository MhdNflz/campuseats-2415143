import { CartContext } from "./cart-context";
import { useLocalStorage } from "../hooks/useLocalStorage"; 

function CartProvider({children}) {

    const [cart, setCart] = useLocalStorage('campuseats-cart', [])
    const [orders, setOrders] = useLocalStorage('campuseats-orders', [])

    const cartCount = cart.reduce((sum,line) => sum + line.qty, 0)
    const cartTotal = cart.reduce((sum,line) => sum + line.item.price * line.qty, 0)

    const [favourite, setFavourite] = useLocalStorage('campuseats-fav', [])

    const toggleFav = (itemId) => {
        setFavourite((prev) =>
            prev.includes(itemId) ? prev.filter((x) => x !== itemId) : [...prev,itemId]
        )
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

    function handleChangeQty(itemId, delta) {
        setCart((prev) => {
            return prev
            .map((line) =>
                line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
            )
            .filter((line) => line.qty > 0)
        })
    }

    function handleRemove(itemId) {
        setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    }

    function onPlaceOrder(details) {
        const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0) 
        const order = {
            ...details,
            id: Date.now(),
            total,
            items: cart,
        }
        setOrders((prev) => [...prev, order])
        setCart([])
    }

    const value = {cart, orders, favourite, toggleFav, cartCount, cartTotal, handleAddToCart, handleChangeQty, handleRemove, onPlaceOrder}
    return <CartContext.Provider value={value}>
        {children}
    </CartContext.Provider>
}
export default CartProvider