import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'
 
function CartPage() {

  const { cart,  cartTotal,  handleChangeQty,  handleRemove,  onPlaceOrder } = useCart()
  const navigate = useNavigate() 

  function handlePlaceOrder(details) {
    onPlaceOrder(details)
    navigate('/orders')
  }

  if (cart.length === 0) {
    return (
      <p className="muted">
        Your cart is empty. Pick something from a menu first.
      </p>
    );
  }
 
  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem 
              key={line.item.id} 
              line={line}
              onChangeQty={handleChangeQty} 
              onRemove={handleRemove} />
          ))}
        </ul>
        <p className="cart-total">Total: RM {cartTotal.toFixed(2)}</p>
      </div>
      <CheckoutForm onPlaceOrder={handlePlaceOrder} />
    </div>
  )
}
 
export default CartPage