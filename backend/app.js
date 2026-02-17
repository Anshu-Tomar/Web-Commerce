
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import jwt from 'jsonwebtoken';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const JWT_SECRET = 'dev_secret_change_me';

function read(file){
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}
function write(file, data){
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function authMiddleware(req, res, next){
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Missing token' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const users = read(USERS_FILE);
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '2h' });
  const { password: _pw, ...safe } = user;
  res.json({ token, user: safe });
});

app.get('/products', (req, res) => {
  res.json(read(PRODUCTS_FILE));
});
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const p = read(PRODUCTS_FILE).find(p => p.id === id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

app.get('/orders', authMiddleware, (req, res) => {
  const orders = read(ORDERS_FILE).filter(o => o.userId === req.user.id);
  res.json(orders);
});

app.post('/orders', authMiddleware, (req, res) => {
  const orders = read(ORDERS_FILE);
  const id = (orders.at(-1)?.id || 0) + 1;
  const order = {
    id,
    userId: req.user.id,
    items: req.body.items || [],
    total: req.body.total || 0,
    shippingAddress: req.body.shippingAddress || {},
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  write(ORDERS_FILE, orders);
  res.status(201).json(order);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('API listening on http://localhost:'+PORT));
