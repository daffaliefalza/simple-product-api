// CommonJS
// ESModule

// CommonJS By default
// require
// module.exports

const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let nextId = 6;
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 999.99,
    description: "14-inch ultrabook",
    stock: 25,
  },
  {
    id: 2,
    name: "Mouse",
    price: 29.99,
    description: "Wireless mouse",
    stock: 150,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 59.99,
    description: "Mechanical keyboard",
    stock: 80,
  },
  {
    id: 4,
    name: "Monitor",
    price: 349.99,
    description: "27-inch 4K display",
    stock: 30,
  },
  {
    id: 5,
    name: "Headphones",
    price: 79.99,
    description: "Noise-cancelling headphones",
    stock: 60,
  },
];

app.get("/", (req, res) => {
  res.send("Hello World from Server!!!!!!!!!!!!!!!!!!!!!!!!!!");
});

// Get All Product
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get Single Product
app.get("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const product = products.find((product) => product.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

// Create Product
app.post("/api/products", (req, res) => {
  const { name, price, description, stock } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
    description: description || "",
    stock: stock || 0,
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Update Product
app.put("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const product = products.find((product) => product.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found!!!!!!!!" });
  }

  const { name, price, description, stock } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  product.name = name;
  product.price = price;
  product.description = description || "";
  product.stock = stock || 0;
  res.json(product);
});

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
