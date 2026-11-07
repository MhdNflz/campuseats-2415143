import { useEffect, useState } from 'react'

export function useVendors() {

    const [vendors, setVendor] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [reloadKey, setReloadKey] = useState(0)
    

    useEffect (() => {
        const controller = new AbortController()

        //for reset before every attempt
        setLoading(true)
        setError(null)

        fetch('/api/vendors.json', { signal: controller.signal})
        .then((res) => {  //to check res.ok
            if (!res.ok) throw new Error(`HTTP ${res.status}`) //``
            return res.json()
        })
        .then((data) => {
            setVendor(data)
            //setSelectedVendorId((current) => current ?? data[0]?.id ?? null) // to select first vendor when data arrives
        })
        .catch((err) => {
            if (err.name !== 'AbortError') setError(err.message)
        })
        .finally(() => {
            if (!controller.signal.aborted) setLoading(false)
        })

        return () => controller.abort()
    }, [reloadKey])

    const reload = () => setReloadKey((k) => k + 1)

    return {vendors, loading, error, reload}
}