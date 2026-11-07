import { useParams } from "react-router"
import { useVendors } from "../hooks/useVendors"
import MenuList from "../components/MenuList"



function VendorPage() {
    const {id} = useParams()
    const {vendors, loading, error} = useVendors()

    if (loading) return <p>Loading menu...</p>
    if (error) return <p>Error loading menu: {error} </p>
    
    const vendor = vendors.find((v) => String(v.id) === String(id))
    if (!vendor) return <p>Vendor not found</p>

    return (
        <section>
            <h2 className="section-title">Menu: {vendor.name}</h2>
            <MenuList 
                items={vendor.menu}
            />
        </section>
    )
}
export default VendorPage
