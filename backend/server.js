const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// باش يخدم frontend مباشرة من backend
app.use(express.static(path.join(__dirname, "../frontend")));

// GET categories
app.get("/api/categories", (req, res) => {
  const sql = "SELECT * FROM categories ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Erreur lors de la récupération des catégories" });
    }
    res.json(results);
  });
});

// GET products مع category name
app.get("/api/products", (req, res) => {
  const sql = `
    SELECT 
      p.id,
      p.name,
      p.price,
      p.category_id,
      c.name AS category_name,
      p.created_at
    FROM products p
    INNER JOIN categories c ON p.category_id = c.id
    ORDER BY p.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Erreur lors de la récupération des produits" });
    }
    res.json(results);
  });
});

// POST add product
app.post("/api/products", (req, res) => {
  const { name, price, category_id } = req.body;

  if (!name || !price || !category_id) {
    return res.status(400).json({ error: "Tous les champs sont obligatoires" });
  }

  const sql = `
    INSERT INTO products (name, price, category_id)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, price, category_id], (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Erreur lors de l’ajout du produit" });
    }

    res.status(201).json({
      message: "Produit ajouté avec succès",
      id: result.insertId,
    });
  });
});

// DELETE product
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Erreur lors de la suppression du produit" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Produit introuvable" });
    }

    res.json({ message: "Produit supprimé avec succès" });
  });
});

// Route principale
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
