import { useEffect, useState } from 'react'
import { subscribeToVendors } from '../services/vendors'

export function useVendors() {

    const [vendors, setVendors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [reloadKey, setReloadKey] = useState(0)
    

    useEffect (() => {

        //for reset before every attempt
        setLoading(true)
        setError(null)

        const unsubscribe = subscribeToVendors(
            (data) => { setVendors(data); setLoading(false)},
            (err) => { setError(err.message); setLoading(false)},
        )
        return unsubscribe
    }, [reloadKey])


    return {vendors, loading, error, reload: () => setReloadKey((k) => k + 1) }
}