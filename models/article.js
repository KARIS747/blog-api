const db = require('../database');

// Créer un article
const create = (article, callback) => {
  const { title, content, author, date, category, tags } = article;
  db.run(
    `INSERT INTO articles (title, content, author, date, category, tags) VALUES (?, ?, ?, ?, ?, ?)`,
    [title, content, author, date, category, tags],
    function (err) {
      callback(err, this.lastID);
    }
  );
};

// Récupérer tous les articles (avec filtres optionnels)
const findAll = (filters, callback) => {
  let sql = 'SELECT * FROM articles WHERE 1=1';
  const params = [];

  if (filters.category) {
    sql += ' AND category = ?';
    params.push(filters.category);
  }
  if (filters.author) {
    sql += ' AND author = ?';
    params.push(filters.author);
  }
  if (filters.date) {
    sql += ' AND date = ?';
    params.push(filters.date);
  }

  db.all(sql, params, (err, rows) => {
    callback(err, rows);
  });
};

// Récupérer un article par ID
const findById = (id, callback) => {
  db.get('SELECT * FROM articles WHERE id = ?', [id], (err, row) => {
    callback(err, row);
  });
};

// Mettre à jour un article
const update = (id, updates, callback) => {
  const { title, content, category, tags } = updates;
  db.run(
    `UPDATE articles SET title = COALESCE(?, title), content = COALESCE(?, content), category = COALESCE(?, category), tags = COALESCE(?, tags) WHERE id = ?`,
    [title, content, category, tags, id],
    function (err) {
      callback(err, this.changes);
    }
  );
};

// Supprimer un article
const remove = (id, callback) => {
  db.run('DELETE FROM articles WHERE id = ?', [id], function (err) {
    callback(err, this.changes);
  });
};

// Recherche par texte dans titre ou contenu
const search = (query, callback) => {
  const searchTerm = `%${query}%`;
  db.all(
    `SELECT * FROM articles WHERE title LIKE ? OR content LIKE ?`,
    [searchTerm, searchTerm],
    (err, rows) => {
      callback(err, rows);
    }
  );
};

module.exports = { create, findAll, findById, update, remove, search };
