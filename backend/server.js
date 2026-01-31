const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// DEMO MENU DATA
const menu = [
  { id: 1, name: "Cold Coffee", price: 90 },
  { id: 2, name: "Cappuccino", price: 120 },
  { id: 3, name: "Veg Sandwich", price: 80 },
  { id: 4, name: "French Fries", price: 70 }
];

// API ROUTE
app.get("/api/menu", (req, res) => {
  res.json(menu);
});

// SERVER START
const PORT = 5000;
// app.listen(PORT, () => {
//   console.log("Backend running on port " + PORT);
// });

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
