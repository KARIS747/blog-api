const express = require('express');
const swaggerUi = require('swagger-ui-express');
const specs = require('./swagger');
const articleRoutes = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Routes API
app.use('/api/articles', articleRoutes);

// Middleware 404 pour les routes non trouvées
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
  console.log(`Documentation Swagger : http://localhost:${PORT}/api-docs`);
});
