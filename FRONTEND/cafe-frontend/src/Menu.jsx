



import { useEffect, useState } from "react";

function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch menu from backend
    fetch("https://qr-code-demo-eduj.onrender.com/api/menu")
    
      .then((res) => res.json())
      .then((data) => {
        setMenu(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching menu:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading menu...</p>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>☕ Cafe Menu</h2>

      {menu.length === 0 ? (
        <p style={{ textAlign: "center" }}>No items available.</p>
      ) : (
        menu.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px 0",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontWeight: "500" }}>{item.name}</span>
            <span style={{ fontWeight: "600" }}>₹{item.price}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default Menu;
