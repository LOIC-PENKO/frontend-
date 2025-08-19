const mysql = require('mysql2');

// Configuration de la connexion
const connection = mysql.createConnection({
  host: 'localhost',      // ou l'IP de ton serveur MySQL
  user: 'root',           // ton utilisateur MySQL
  password: 'motdepasse', // ton mot de passe MySQL
  database: 'ma_base'     // le nom de ta base
});

// Connexion à MySQL
connection.connect((err) => {
  if (err) {
    console.error('❌ Erreur de connexion : ' + err.stack);
    return;
  }
  console.log('✅ Connecté à la base MySQL avec ID ' + connection.threadId);
});

module.exports = connection;
