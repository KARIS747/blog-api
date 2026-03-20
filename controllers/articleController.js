const Article = require('../models/article');

exports.createArticle = (req, res) => {
  const { title, content, author, category, tags } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({ error: 'Titre, contenu et auteur sont obligatoires' });
  }

  const date = new Date().toISOString().split('T')[0];
  const article = { title, content, author, date, category, tags: tags || '' };

  Article.create(article, (err, id) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id, ...article });
  });
};

exports.getAllArticles = (req, res) => {
  const filters = {};
  if (req.query.category) filters.category = req.query.category;
  if (req.query.author) filters.author = req.query.author;
  if (req.query.date) filters.date = req.query.date;

  Article.findAll(filters, (err, articles) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(articles);
  });
};

exports.getArticleById = (req, res) => {
  const id = parseInt(req.params.id);
  Article.findById(id, (err, article) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!article) return res.status(404).json({ error: 'Article non trouvé' });
    res.json(article);
  });
};

exports.updateArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content, category, tags } = req.body;

  Article.update(id, { title, content, category, tags }, (err, changes) => {
    if (err) return res.status(500).json({ error: err.message });
    if (changes === 0) return res.status(404).json({ error: 'Article non trouvé' });
    res.json({ message: 'Article mis à jour', id });
  });
};

exports.deleteArticle = (req, res) => {
  const id = parseInt(req.params.id);
  Article.remove(id, (err, changes) => {
    if (err) return res.status(500).json({ error: err.message });
    if (changes === 0) return res.status(404).json({ error: 'Article non trouvé' });
    res.json({ message: 'Article supprimé', id });
  });
};

exports.searchArticles = (req, res) => {
  const query = req.query.query;
  if (!query) return res.status(400).json({ error: 'Paramètre query requis' });

  Article.search(query, (err, articles) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(articles);
  });
};
