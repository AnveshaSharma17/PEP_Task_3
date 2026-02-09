import React, { useState } from 'react';

const ProductList = () => {
  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 },
    { id: 4, name: "Laptop", price: 45000 },
    { id: 5, name: "TV", price: 25000 }
  ];

  // State to track which products are in the cart
  const [cartItems, setCartItems] = useState([]);

  // Calculate total price
  const totalPrice = cartItems.reduce((sum, itemId) => {
    const product = products.find(p => p.id === itemId);
    return sum + (product ? product.price : 0);
  }, 0);

  // Toggle product in cart
  const toggleCart = (productId) => {
    if (cartItems.includes(productId)) {
      setCartItems(cartItems.filter(id => id !== productId));
    } else {
      setCartItems([...cartItems, productId]);
    }
  };

  // Check if product is in cart
  const isInCart = (productId) => {
    return cartItems.includes(productId);
  };

  return (
    <div className="dashboard">
      <h1 className="title">Product List</h1>
      
      <table className="product-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>₹{product.price.toLocaleString()}</td>
              <td>
                <button
                  className={isInCart(product.id) ? 'btn-remove' : 'btn-add'}
                  onClick={() => toggleCart(product.id)}
                >
                  {isInCart(product.id) ? 'Remove from Cart' : 'Add to Cart'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total-container">
        <h2 className="total-text">
          Total Price: ₹{totalPrice.toLocaleString()}
        </h2>
      </div>
    </div>
  );
};

export default ProductList;
