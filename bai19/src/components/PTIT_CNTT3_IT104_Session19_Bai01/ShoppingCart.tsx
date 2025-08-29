import React, { useMemo } from 'react'

export default function ShoppingCart() {
    const cartItems = [
  { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
  { id: 2, name: "Sản phẩm B", price: 200000, quantity: 1 },
];
    const totalPrice = useMemo(() => {
        let total = 0;
        cartItems.forEach(item => {
            total += item.price * item.quantity;
        })
        return total;
    }, [cartItems])


  return (
    <div>
      {totalPrice}
      <div>
        {cartItems.map(item => (
          <div key={item.id}>
            <p>{item.name}</p>
            <p>{item.price}</p>
            <p>{item.quantity}</p>
          </div>
        ))}
      </div>

    </div>
  )
}
