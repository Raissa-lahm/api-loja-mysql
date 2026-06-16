require('dotenv').config();

const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');
const db = require('./src/config/database');

const app = express();

// Conexão com MySQL
db.getConnection()
  .then(() => {
    console.log('✅ MySQL conectado com sucesso!');
  })
  .catch((erro) => {
    console.error('❌ Erro ao conectar ao MySQL:', erro);
  });

// Middleware para receber JSON
app.use(express.json());

// Swagger
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'Catálogo de Produtos - Docs',
    swaggerOptions: {
      persistAuthorization: true,
    },
  })
);

// Rota pública obrigatória da atividade
app.use('/api', require('./src/routes/apiRoutes'));

// Autenticação
app.use('/api/auth', require('./src/routes/authRoutes'));

// CRUD de Categorias
app.use('/api/categorias', require('./src/routes/categoriaRoutes'));

// Rota inicial
app.get('/', (req, res) => {
  res.json({
    message: 'API funcionando! Acesse /api-docs para a documentação.'
  });
});

// Inicialização do servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📄 Documentação: http://localhost:${PORT}/api-docs`);
});