# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
The difference is with imperative you need to handle every DOM change by hand which can be quite a hassle while with declarative you can change the only part you want to change without a need to touch the DOM. 

2. Why must a component name start with a capital letter?
The purpose is to differentiate between the custom component that we created with a real HTML tag.

3. What does a fragment <>...</> do, and why not just use a <div>?
Fragment <> function is kind of same with <div> which is group multiple element but the different is <div> a real DOM node where it create keeps in memory while <> is not. This mean <> can be use inside <ul>, <table> or flex container without breaking the layout while <div> will break it because of the extra box.

4. Name one benefit of splitting the UI into small components.
By split it into small component can make the component more reusable.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page.
Name the functions in your own code that run, and say why you never call setOrders yourself.
- When click Place order, in the CheckoutForm.jsx, the function handleSubmit will check the name, mahallah and pickup time using validate(values) and if nothing wrong it will call onPlaceOrder. Then in order.js, function placeOrders will splits cart by shop vendorId making each shop get its own order document that put all of them in one writeBatch, sending them to Firestore together with await batch.commit(). Each of the order start with status 'Received' and server timestamp order were taken. After Firestore saves it, CartPage will run clearCart() function that will emptied the cart and navigate user to the order page. In the OrdersPage.jsx, useMyOrders() function will call subscribeToMyOrders(user.uid, (data) => { setOrders(data); setLoading(false) },(err) => { setError(err.message); setLoading(false) },) which opens live listener watching only the user orders. So the Firestore sees the new order and push it automatically to the listener, which update the screen.
- You never call setOrders yourself as updated the screen manually might show something that wasnt actually saved. 

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
- orders at the top is to let student grab all their orders in one query, where('studentUid', '==', uid). It also to let the vendor to grab only their shop's order in one query, where('vendorId', '==', vendorId).
- each order copy vendorName and each item’s name and price instead of storing only IDs is to saves the receipt history. When the vendor suddenly want to change the price of the item after the user already order, it will show the old price instead of new price.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
- It save inside favourites/{uid} with one document one user and fields: itemIds where a list of the user favourite dish IDs.
- The line that reads it is in src/services/favourite.js:
onData(snap.exists() ? (snap.data().itemIds ?? []) : [])

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.
menu rule:
match /menu/{itemId} {
  allow read: if request.auth != null;
  allow create: if request.auth != null && request.resource.data.vendorId == request.auth.uid;
  allow update, delete: if request.auth != null && resource.data.vendorId == request.auth.uid;
}

allow read: anyone who log in can see the menu
allow create: can add food item only if the user log in and stamp own user ID as the owner
allow update, delete: can edit like change price and delete food item if only the user ID match the owner's ID that already saved on that item
condition that stops everyone else: that ID check vendorId == request.auth.uid . If student or another vendor tries to change price, their ID wont match the owner's ID and will be block immediately

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?
user = 
read: themselves or an admin
write: editing their own profile or an admin

vendors =
read: anyone who log in can see the stalls
write: only the vendors own stall or an admin

menu = 
read: anyone who log in can see the menu
write: only the vendor who owns that food item or an admin

orders =
read: student who order, vendor that make it or an admin
write: student create the order, vendor can update the status of the order while admin can do anything

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
- It is not enough because although you cant see the button, people can just open the browser's developer tools and send a command directly to the database to change thing. The Firestore's server will check their ID first to see if they arent the owner, it can refuses the change.

# Week 8 reflection
1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
3. One decision from Weeks 5–8 you would make differently now, and why.