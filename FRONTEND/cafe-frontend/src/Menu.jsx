import { useEffect, useState } from "react";

function Menu() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/menu")
      .then(res => res.json())
      .then(data => setMenu(data));
  }, []);

  return (
    <div style={{ padding: "10px" }}>
      <h2>☕ Cafe Menu</h2>

      {menu.map(item => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px"
          }}
        >
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Menu;
