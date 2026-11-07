import { useVendors } from "../hooks/useVendors"
import VendorCard from "../components/VendorCard"

function HomePage() {
    const {vendors, loading, error, reload} = useVendors()

    if (loading) return <p>Loading vendors...</p>
    if (error) return <p>Error: {error} <button onClick={reload}>Retry</button></p>
    
    return (
        <section>
            <h2 className="section-title">All Vendors</h2>
            <div className="vendor-grid">
                {vendors.map((v) => (
                    <VendorCard key={v.id} vendor={v}/>
                ))}
            </div>
        </section>
    )
}

export default HomePage