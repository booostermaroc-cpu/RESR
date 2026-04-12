const categorySelect = document.getElementById("category");
const productForm = document.getElementById("productForm");
const productTableBody = document.getElementById("productTableBody");

const API_BASE = "http://localhost:3000/api";

// charger categories
async function loadCategories() {
  try {
    const res = await fetch(`${API_BASE}/categories`);
    const categories = await res.json();

    categorySelect.innerHTML =
      '<option value="">Choisir une catégorie</option>';

    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category.id;
      option.textContent = category.name;
      categorySelect.appendChild(option);
    });
  } catch (error) {
    console.error("Erreur loadCategories:", error);
  }
}

// charger products
async function loadProducts() {
  try {
    const res = await fetch(`${API_BASE}/products`);
    const products = await res.json();

    productTableBody.innerHTML = "";

    products.forEach((product) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.price} DH</td>
        <td>${product.category_name}</td>
        <td>
          <button class="delete-btn" onclick="deleteProduct(${product.id})">Supprimer</button>
        </td>
      `;

      productTableBody.appendChild(tr);
    });
  } catch (error) {
    console.error("Erreur loadProducts:", error);
  }
}

// ajouter product
productForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value;
  const category_id = document.getElementById("category").value;

  try {
    const res = await fetch(`${API_BASE}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, category_id }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Erreur");
      return;
    }

    productForm.reset();
    loadProducts();
  } catch (error) {
    console.error("Erreur ajout produit:", error);
  }
});

// supprimer product
async function deleteProduct(id) {
  try {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Erreur");
      return;
    }

    loadProducts();
  } catch (error) {
    console.error("Erreur suppression produit:", error);
  }
}

loadCategories();
loadProducts();
