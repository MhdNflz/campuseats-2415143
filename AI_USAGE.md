# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): DeepSeek
- What I asked for: 
1. let say component name is Thing, to declare thing object with name and location do u use const?
2. what is nav?
- What I kept, changed or rejected, and why: none
- One thing the AI got wrong and how I fixed it: none

## Week 2
- Tool(s): DeepSeek
- What I asked for: 
1.  function handleAddToCart(item) {
    setCart((prevCart) => [...prevCart, item])   // a NEW array, never cart.push()}
    where to put this in App.jsx
- What I kept, changed or rejected, and why: 
1. function App() {
  const [selectedVendorId, setSelectedVendorId] = useState(vendors[0].id)
  const selectedVendor = vendors.find((v) => v.id === selectedVendorId)
  const [cart, setCart] = useState([])

// move the handleAddToCart function inside App function
  function handleAddToCart(item) {
    setCart((prevCart) => [...prevCart, item])
  }
  .
  .
}
- One thing the AI got wrong and how I fixed it: none

## Week 3
- Tool(s): DeepSeek, Gemini
- What I asked for: 
1. State: vendors ([]), loading (true), error (null). how to implement this
2. function validate(values) {
  const errors = {}
  if (values.name.trim().length < 3) errors.name = 'Enter your name (at least 3 characters).'
  if (name.MAHALLAHS( null)) errors.MAHALLAHS = 'Chose a Mahallah'
  // TODO: mahallah must be chosen
  // TODO: pickupTime must be between '07:00' and '22:00' (strings compare fine)
  return errors
}
is this correct for mahallah must be chosen
3. Error check all the code with Gemini
4. Lift favourites to App as an array of item ids; add a “Favourites only” toggle.
show how to do this with simple explaination

- What I kept, changed or rejected, and why:
2. change:  if (name.MAHALLAHS( null)) errors.MAHALLAHS = 'Chose a Mahallah' 
  into  --> if (!values.MAHALLAHS) {
              errors.MAHALLAHS = 'Choose a Mahallah'
            }
3. for <MenuList> the error is 
- items={displayMenu}
why: displayMenu is a ghost variable so to fix it is to point to selectedVendor.menu
- onSelect={selectedVendorId}
why: it didnt have an action to fix it is adding () => to turn it into action so it will be onSelect={() => setSelectedVendorId(vendor.id)}

- One thing the AI got wrong and how I fixed it: 

## Week 4
- Tool(s): DeepSeek, Gemini
- What I asked for: 
1) how to put the list of food in the order page
2) when click add to cart button it doesnt add to cart and the count cart still 0
3) error after try to run npm run dev:
react-router.js?v=81d879f0:700 Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to de

- What I kept, changed or rejected, and why: 
1.kept:
<ul className="cart-list">
  {order.items.map((line) => (
    <li key={line.item.id} className="cart-line">
      <span className="cart-name">{line.item.name}</span>
      <span className="muted">× {line.qty}</span>
      <span className="line-total">
        RM {(line.item.price * line.qty).toFixed(2)}
      </span>
    </li>
  ))}
</ul>

2. rejected: 
const value = {
  cart, orders, cartCount, cartTotal,
  addToCart: handleAddToCart,
  changeQty:  handleChangeQty,
  removeItem: handleRemove,
  placeOrder: handlePlaceOrder,
}
because there is an easy way to just make all the same rather than assign it to another name

- One thing the AI got wrong and how I fixed it: 
3. It said to try downgrades the react to React18 but the error still the same. Then I run the command 'npm ls react-dom' and see the problem was the react-router itself never installed. 

## Week 5
- Tool(s): Gemini
- What I asked for: check error on login feature and how to fix it
- What I kept, changed or rejected, and why: I kept all the guide given as it help fix the problem.
- One thing the AI got wrong and how I fixed it:-

## Week 6
- Tool(s): Gemini
- What I asked for: how to implement favourite feature 
- What I kept, changed or rejected, and why: 
create src/services/favourite.js and update CartProvider.jsx by replace useLocalStorage('campuseats-fav', []) state and local toggleFav with live Firestore listener.
- One thing the AI got wrong and how I fixed it:-

## Week 7
- Tool(s): Gemini
- What I asked for: 
  1.  Uncaught ReferenceError: 
      BecomeVendorPage is not defined at App (App.jsx:34:53)
  2. Check if there any error or bug
- What I kept, changed or rejected, and why: 
  1. Add the missing imports of RoleRoute, BecomeVendorPage, AdminPage, DashboardPage to App.jsx
  2. Fix small bug in VendorOrders.jsx where $ and {i.qty} split across two line and change it to ${i.qty}
- One thing the AI got wrong and how I fixed it:-

## Week 8
- Tool(s): Gemini
- What I asked for:
  Uncaught SyntaxError: Identifier 'DashboardPage' has already been declared
- What I kept, changed or rejected, and why: 
  Delete the old static import for SeedPage, AdminPage, and DashboardPage
- One thing the AI got wrong and how I fixed it:-
