import { useEffect, useState } from "react"
import { useVendors } from "../hooks/useVendors";
import { useCart } from "../hooks/useCart";
import { subscribeToMenu } from "../services/vendors"
import { Loading, ErrorMessage } from "../components/Status"
import MenuItemCard from "../components/MenuItemCard";

function FavPage() {
    const {vendors, loading, error } = useVendors()
    const { favourite, handleAddToCart, toggleFav } = useCart()
    const [menusByVendor, setMenusByVendor] = useState({})
    const [menuError, setMenuError] = useState(null)

    useEffect(() => {
        if (vendors.length === 0) return

        const unsubscribes = vendors.map((vendor) =>
            subscribeToMenu(
                vendor.id,
                (items) => {
                    const withVendor = items.map((item) => ({
                        ...item,
                        vendorName: vendor.name,
                    }))
                    setMenusByVendor((prev) => ({ ...prev, [vendor.id]: withVendor }))
                },
                (err) => setMenuError(err.message),
            )
        )

        return () => unsubscribes.forEach((unsub) => unsub())
    }, [vendors])

    if (loading) return <Loading />
    if (error || menuError) {
        return <ErrorMessage message={error || menuError} onRetry={() => window.location.reload()} />
    }

    const allItems = Object.values(menusByVendor).flat()
    const favItems = allItems.filter((item) => favourite.includes(item.id))

    if (favItems.length === 0) {
        return (
            <div className="card">
                <h2>My Favourites</h2>
                <p className="muted">You have no favourites item yet.</p>
            </div>
        )
    }

    return (
        <section>
            <h2 className="section-title">My Favourite Dishes ({favItems.length})</h2>
            <div className="grid">
                {favItems.map((item) => (
                    <MenuItemCard
                        key={item.id}
                        item={item}
                        onAdd={handleAddToCart}
                        isFav={favourite.includes(item.id)}
                        onToggleFav={toggleFav}
                    />
                ))}
            </div>
        </section>
    )
}

export default FavPage