# Express Auth Manager

A simple authentication manager for Express.js applications with OAuth2 support.

## Features

- User registration and login
- JWT token authentication
- OAuth2 integration with Google
- RESTful API endpoints
- Security middleware (Helmet, CORS)
- Environment configuration support

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
JWT_SECRET=your_jwt_secret
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration  
- `GET /auth/profile` - Get user profile

### OAuth2
- `GET /login/google` - Initiate Google OAuth2 login
- `GET /login/google/callback` - OAuth2 callback handler

## Example Requests

### Register User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login User
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## Security

This application implements various security measures:
- Helmet.js for security headers
- CORS configuration
- Input validation
- JWT token authentication

## License

MIT