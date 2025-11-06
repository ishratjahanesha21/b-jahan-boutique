# Cart System Documentation

## Overview
This is a complete shopping cart system for the B-jahan Boutique e-commerce platform. The cart uses React Context for state management and localStorage for persistence.

## How the Cart System Works

### 1. **Cart Context (lib/cart-context.tsx)**
The heart of the cart system is the CartContext which manages:

**State:**
- `items`: Array of CartItem objects in the cart

**Functions:**
- `addItem()`: Adds a product to cart or increases quantity if it already exists
- `removeItem()`: Removes a specific item variant (product + size + color combination)
- `updateQuantity()`: Updates quantity or removes item if quantity is 0
- `clearCart()`: Empties the entire cart
- `getCartTotal()`: Calculates total price of all items
- `getCartCount()`: Returns total number of items in cart

**Persistence:**
- Automatically saves cart to localStorage when items change
- Loads cart from localStorage on mount (hydration)
- This allows cart to persist between page refreshes and sessions

### 2. **CartItem Structure**
\`\`\`typescript
interface CartItem {
  id: number              // Product ID
  name: string            // Product name
  price: number           // Unit price
  quantity: number        // How many of this variant
  image: string           // Product image URL
  size: string            // Selected size (S, M, L, etc.)
  color: string           // Selected color
}
\`\`\`

**Key Feature:** Items are identified by `id + size + color` combination. This means:
- Same product with different sizes/colors = separate cart entries
- Same product with same size/color = quantity increases

### 3. **Provider Setup (app/layout.tsx)**
The CartProvider wraps the entire app:
\`\`\`tsx
<CartProvider>
  {children}
</CartProvider>
\`\`\`
This makes cart accessible to any component using the `useCart()` hook.

### 4. **Header Integration (components/header.tsx)**
- Imports `useCart` hook
- Calls `getCartCount()` to display dynamic badge
- Shopping bag icon links to `/cart`
- Cart count updates in real-time as items are added/removed

### 5. **Product Detail Page (components/product/product-detail.tsx)**
When user clicks "Add to Cart":
1. Collects product details: id, name, price, quantity
2. Gets selected size and color from RadioGroup state
3. Calls `addItem()` with complete CartItem object
4. Shows toast notification confirming addition
5. Resets quantity to 1

**Smart Logic:**
- If same product + size + color exists → quantity increases
- Otherwise → new entry is created

### 6. **Product Card Quick Add (components/shop/product-card.tsx)**
Hovering over product cards shows a shopping bag button:
- Quick adds product with default size/color
- Shows toast notification
- Redirecting to product detail page is optional

### 7. **Cart Page (app/cart/page.tsx & components/cart/cart-page-content.tsx)**
Complete cart management interface:

**Features:**
- View all items with images, sizes, colors
- Adjust quantities with +/- buttons
- Remove individual items with X button
- Real-time total calculation including tax and shipping
- Order summary section

**Calculations:**
- Subtotal: sum of (price × quantity) for all items
- Shipping: Fixed $10
- Tax: 8% of subtotal
- Total: Subtotal + Shipping + Tax

**Actions:**
- Proceed to Checkout button
- Continue Shopping link

### 8. **Checkout Integration**
The checkout page receives cart items via props in the old system, but can now be updated to use:
\`\`\`tsx
const { items, getCartTotal } = useCart()
\`\`\`

## Data Flow

\`\`\`
Product Card / Detail
       ↓
useCart() → addItem()
       ↓
Cart Context updates items state
       ↓
useEffect saves to localStorage
       ↓
Header re-renders showing new count
       ↓
Cart Page displays items
\`\`\`

## Usage Example

### Adding to Cart
\`\`\`tsx
const { addItem } = useCart()

addItem({
  id: 1,
  name: "Premium Cotton Shirt",
  price: 89,
  quantity: 1,
  image: "/product.jpg",
  size: "M",
  color: "white"
})
\`\`\`

### Using Cart Data
\`\`\`tsx
const { items, getCartTotal, getCartCount } = useCart()

// Get total number of items
const count = getCartCount() // 3

// Get total price
const total = getCartTotal() // 267.99

// Iterate through items
items.forEach(item => {
  console.log(`${item.name} - Size: ${item.size}, Color: ${item.color}`)
})
\`\`\`

## LocalStorage Structure
Cart is stored as JSON string:
\`\`\`json
[
  {
    "id": 1,
    "name": "Premium Cotton Shirt",
    "price": 89,
    "quantity": 2,
    "image": "/product.jpg",
    "size": "M",
    "color": "white"
  }
]
\`\`\`
Key: `"luxe-cart"`

## Key Benefits

1. **Persistent**: Survives page refreshes and browser restarts
2. **Real-time Updates**: Cart count in header updates instantly
3. **Variant Support**: Handles size/color combinations correctly
4. **Type-Safe**: TypeScript interfaces for all data
5. **Easy to Use**: Simple `useCart()` hook in any component
6. **Scalable**: Easy to connect to backend API later
7. **Toast Feedback**: Users see confirmation when adding items

## Future Enhancements

1. **API Integration**: Save cart to database instead of localStorage
2. **User Accounts**: Sync cart across devices
3. **Wishlist**: Add favorites feature
4. **Coupon Codes**: Apply discounts
5. **Stock Validation**: Check inventory before checkout
6. **Cart Recovery**: Recover abandoned carts
7. **Analytics**: Track user cart behavior

## Testing the Cart

1. Click "Add to Cart" on any product
2. See badge appear in header with count
3. Click shopping bag to see cart page
4. Adjust quantities, remove items
5. Refresh page - cart persists
6. Open DevTools → Application → localStorage → "luxe-cart" to see data
