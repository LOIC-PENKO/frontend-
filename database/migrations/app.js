const db = require('./db');

// Exemple de requête
db.query('SELECT * FROM utilisateurs', (err, results) => {
  if (err) throw err;
  console.log(results);
});
