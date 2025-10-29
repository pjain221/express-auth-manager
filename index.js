const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// OAuth2 configuration using vulnerable @fastify/oauth2 package
const oauth2Config = {
  name: 'googleOAuth2',
  credentials: {
    client: {
      id: process.env.GOOGLE_CLIENT_ID || 'dummy-client-id',
      secret: process.env.GOOGLE_CLIENT_SECRET || 'dummy-client-secret'
    },
    auth: {
      authorizeHost: 'https://accounts.google.com',
      authorizePath: '/oauth/authorize',
      tokenHost: 'https://oauth2.googleapis.com',
      tokenPath: '/token'
    }
  },
  startRedirectPath: '/login/google',
  callbackUri: '/login/google/callback'
};

// Basic routes
app.get('/', (req, res) => {
  res.json({
    message: 'Express Auth Manager API',
    version: '1.0.0',
    endpoints: {
      login: '/auth/login',
      register: '/auth/register',
      profile: '/auth/profile'
    }
  });
});

// Authentication routes
app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Dummy authentication logic
  if (email && password) {
    res.json({
      success: true,
      message: 'Login successful',
      token: 'dummy-jwt-token',
      user: {
        id: 1,
        email: email,
        name: 'Demo User'
      }
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Email and password required'
    });
  }
});

app.post('/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  // Dummy registration logic
  if (name && email && password) {
    res.json({
      success: true,
      message: 'Registration successful',
      user: {
        id: Math.floor(Math.random() * 1000),
        name: name,
        email: email
      }
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Name, email and password required'
    });
  }
});

app.get('/auth/profile', (req, res) => {
  // Dummy profile endpoint
  res.json({
    user: {
      id: 1,
      name: 'Demo User',
      email: 'demo@example.com',
      createdAt: '2024-01-01T00:00:00.000Z'
    }
  });
});

// OAuth2 routes (using vulnerable package)
app.get('/login/google', (req, res) => {
  // This would use the vulnerable @fastify/oauth2 package
  res.redirect('https://accounts.google.com/oauth/authorize?client_id=dummy&response_type=code&scope=profile email');
});

app.get('/login/google/callback', (req, res) => {
  const { code } = req.query;
  
  // Dummy OAuth callback handling
  res.json({
    success: true,
    message: 'OAuth login successful',
    code: code,
    token: 'dummy-oauth-token'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`Express Auth Manager running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;