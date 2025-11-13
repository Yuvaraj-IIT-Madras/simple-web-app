const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3001;

// Mock database for storing users
let users = {
  'demo@example.com': { password: 'demo123', name: 'Demo User' }
};
let sessions = {}; // Store session tokens

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Helper function to generate simple token
function generateToken() {
  return Math.random().toString(36).substr(2) + Date.now().toString(36);
}

// Helper function to check if user is authenticated
function isAuthenticated(req) {
  const token = req.cookies ? Object.keys(req.cookies)[0] : null;
  return sessions[token] ? true : false;
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/signin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'signin.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// API: Sign Up
app.post('/api/signup', (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (users[email]) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  users[email] = { password, name };
  return res.json({ message: 'Signup successful. Please sign in.' });
});

// API: Sign In
app.post('/api/signin', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = users[email];
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = generateToken();
  sessions[token] = { email, name: user.name };

  res.json({ 
    message: 'Sign in successful', 
    token,
    user: { email, name: user.name }
  });
});

// API: Get User Data (for dashboard)
app.get('/api/user', (req, res) => {
  const token = req.query.token;
  
  if (!token || !sessions[token]) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  res.json({ user: sessions[token] });
});

// API: Sign Out
app.post('/api/signout', (req, res) => {
  const { token } = req.body;
  if (token) {
    delete sessions[token];
  }
  res.json({ message: 'Signed out successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Test credentials: demo@example.com / demo123`);
});
