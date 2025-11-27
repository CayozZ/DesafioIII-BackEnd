const express = require('express');
const cors = require('cors'); 
const app = express();
const PORT = 3001; // Porta padrão do Backend

// ==========================================================
// Simulação de Banco de Dados em Memória (CRUD)
// ==========================================================
// Itens iniciais de exemplo
let database = [
  { id: 1, name: "Notebook", description: "Laptop de alta performance para desenvolvimento.", price: 12000.00 },
  { id: 2, name: "Monitor 27'", description: "Monitor 4K com alta taxa de atualização.", price: 3500.00 },
];
// Encontra o maior ID ou começa em 1, se o banco estiver vazio
let nextId = database.length > 0 ? Math.max(...database.map(item => item.id)) + 1 : 1;

// ==========================================================
// Middlewares e Configuração
// ==========================================================
// Habilita o CORS para que o frontend (de outro endereço/porta) possa acessar
app.use(cors()); 
// Habilita o parsing de JSON no corpo das requisições
app.use(express.json()); 

// ROTA READ (GET /items) - Retorna todos os itens
app.get('/items', (req, res) => {
  setTimeout(() => {
    console.log(`[${new Date().toLocaleTimeString()}] GET /items - Retornando ${database.length} itens.`);
    res.status(200).json(database);
  }, 500); // Simula um pequeno delay de rede para teste
});

// ROTA CREATE (POST /items) - Cria um novo item
app.post('/items', (req, res) => {
  const newItem = req.body;
  // Validação básica dos campos obrigatórios
  if (!newItem.name || !newItem.description || newItem.price === undefined) {
    return res.status(400).json({ error: "Nome, descrição e preço são obrigatórios." });
  }
  const item = { 
    id: nextId++, 
    name: newItem.name, 
    description: newItem.description, 
    // Garante que o preço é um número
    price: parseFloat(newItem.price) || 0 
  };
  database.push(item);
  console.log(`[${new Date().toLocaleTimeString()}] POST /items - Item criado: ID ${item.id}`);
  // Retorna o item recém-criado com o ID
  res.status(201).json(item); 
});

// ROTA UPDATE (PUT /items/:id) - Atualiza um item
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updatedFields = req.body;
  const index = database.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Item não encontrado." });
  }

 
  const updatedItem = { 
    ...database[index], 
    ...updatedFields, 
  
    price: updatedFields.price !== undefined ? parseFloat(updatedFields.price) : database[index].price
  };
  database[index] = updatedItem;

  console.log(`[${new Date().toLocaleTimeString()}] PUT /items/${id} - Item atualizado.`);
  res.status(200).json(updatedItem);
});


app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = database.length;

  database = database.filter(item => item.id !== id);

  
  if (database.length === initialLength) {
    return res.status(404).json({ error: "Item não encontrado para exclusão." });
  }

  console.log(`[${new Date().toLocaleTimeString()}] DELETE /items/${id} - Item excluído com sucesso.`);
  
  res.status(204).send(); 
});


app.listen(PORT, () => {
  console.log(`Servidor Backend rodando em http://localhost:${PORT}`);
  console.log("------------------------------------------------------------------");
  console.log(">> MANTENHA ESTE TERMINAL RODANDO. <<");
});