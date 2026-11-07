import { useCart } from "../hooks/useCart";

function OrdersPage() {
    const {orders} = useCart()

    if (orders.length === 0) {
        return <p>No orders placed yet</p>
    }

    return (
        <section>
            <h2>My Orders</h2>
            {orders.map((order) => (
                <div key={order.id} className="card">
                    <h3>Order #{order.id}</h3>
                    <p><strong>Name: </strong> {order.name} </p>
                    <p><strong>Mahallah: </strong>{order.mahallah} </p>
                    <p><strong>Pickup time:</strong> {order.pickupTime}</p> 
                    <ul className="cart-list">
                        {order.items.map((line) => (
                            <li key={line.item.id} className="cart-line">
                                <span className="cart-name">{line.item.name}</span>
                                <span className="muted">x {line.qty}</span>
                                <span className="line-total">
                                    RM {(line.item.price * line.qty).toFixed(2)}
                                </span>
                            </li>
                        ))}
                        
                    </ul>
                    <p><strong>Total: RM {order.total.toFixed(2)}</strong></p>
                </div>
            ))}
        </section>
    )

}

export default OrdersPage