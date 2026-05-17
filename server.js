const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
const SECRET = 'meu-secret-dev';

// BUG: verificação de JWT copiada e colada em cada rota
app.get('/perfil', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ erro: 'Token ausente' });
  try {
    const payload = jwt.verify(token, SECRET, { algorithms: ['HS256'] });
    res.json({ userId: payload.userId, nome: 'Usuário' });
  } catch { res.status(401).json({ erro: 'Token inválido' }); }
});

app.get('/pedidos', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]; // duplicado!
  if (!token) return res.status(401).json({ erro: 'Token ausente' }); // duplicado!
  try {
    const payload = jwt.verify(token, SECRET, { algorithms: ['HS256'] }); // duplicado!
    res.json([{ id: 1, userId: payload.userId }]);
  } catch { res.status(401).json({ erro: 'Token inválido' }); } // duplicado!
});

app.delete('/conta', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]; // duplicado mais uma vez!
  if (!token) return res.status(401).json({ erro: 'Token ausente' });
  try {
    jwt.verify(token, SECRET, { algorithms: ['HS256'] });
    res.status(204).end();
  } catch { res.status(401).json({ erro: 'Token inválido' }); }
});

// Gera token para testes
app.post('/login', (req, res) => {
  const token = jwt.sign({ userId: 1 }, SECRET, { expiresIn: '1h', algorithm: 'HS256' });
  res.json({ token });
});

app.listen(3000);
