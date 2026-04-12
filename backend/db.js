const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "simple_store",
});

connection.connect((err) => {
  if (err) {
    console.error("Erreur connexion MySQL:", err.message);
    return;
  }
  console.log("Connecté à MySQL");
});

module.exports = connection;
