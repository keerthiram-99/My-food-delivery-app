import React from "react";

function App() {
  const foods = [
    { id: 1, name: "Pizza", price: 199, emoji: "🍕" },
    { id: 2, name: "Burger", price: 149, emoji: "🍔" },
    { id: 3, name: "Fried Rice", price: 179, emoji: "🍚" },
    { id: 4, name: "Sandwich", price: 129, emoji: "🥪" },
    { id: 5, name: "Noodles", price: 159, emoji: "🍜" },
    { id: 6, name: "Ice Cream", price: 99, emoji: "🍨" },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#ff5722",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>🍔 Foodie App</h2>

        <div>
          <span style={{ marginRight: "20px" }}>Home</span>
          <span style={{ marginRight: "20px" }}>Menu</span>
          <span style={{ marginRight: "20px" }}>Contact</span>
          <span>🛒 Cart (0)</span>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          padding: "40px",
          backgroundColor: "#fff3e0",
        }}
      >
        <h1>Welcome to Foodie App</h1>
        <p>Order Delicious Food Online</p>

        <button
          style={{
            backgroundColor: "#ff5722",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
          }}
        >
          Order Now
        </button>
      </div>

      {/* Food Cards */}
      <h2 style={{ textAlign: "center", marginTop: "30px" }}>
        Popular Foods
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          padding: "20px",
        }}
      >
        {foods.map((food) => (
          <div
            key={food.id}
            style={{
              width: "220px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <h1>{food.emoji}</h1>
            <h3>{food.name}</h3>
            <p>₹{food.price}</p>

            <button
              style={{
                backgroundColor: "#ff5722",
                color: "white",
                border: "none",
                padding: "10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      {/* Login Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "40px",
        }}
      >
        <div
          style={{
            width: "320px",
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <input
            type="password"
            placeholder="Enter Password"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <button
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#ff5722",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Login
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#333",
          color: "white",
          textAlign: "center",
          padding: "15px",
          marginTop: "40px",
        }}
      >
        <p>© 2026 Foodie App. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;