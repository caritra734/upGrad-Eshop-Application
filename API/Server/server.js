const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Load environment variables from .env file

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
// CORS allows your React frontend (on a different port) to access this API
app.use(cors());
// This allows the app to parse application/json and application/x-www-form-urlencoded
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// --- Configuration (Simplified for Unprotected Routes) ---
// Note: AUTH_TOKEN_SECRET check is no longer strictly needed but kept for completeness
const AUTH_SECRET_TOKEN = process.env.AUTH_TOKEN_SECRET;

if (!AUTH_SECRET_TOKEN) {
    console.warn("WARNING: AUTH_TOKEN_SECRET not defined in .env file. Mock access token will be empty.");
}


// --- API Endpoints ---

// 1. UNPROTECTED Sign Up Endpoint (New Endpoint)
// This is the route you need for your form submission. It should be a POST request.
app.post('/api/signup', (req, res) => {
    // We expect 'name', 'email', and 'password' from the form body.
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required for signup.' });
    }

    // In a real application, you would:
    // 1. Check if the user already exists.
    // 2. Hash the password (e.g., using bcrypt).
    // 3. Save the new user record to the database.

    console.log(`*** SIGNUP SUCCESS (Simulated) ***`);
    console.log(`New User: ${name}, Email: ${email}`);

    // Send a 201 Created response
    res.status(201).json({
        message: 'User successfully registered (Mock Response).',
        user: { name: name, email: email }
    });
});


// 2. UNPROTECTED Login Endpoint (Modified from your original)
// A successful login returns the access token (the secret) to the client.
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }
    
    // In a real app, you would verify credentials here.
    // For this simulation, any provided email/password passes.
    console.log(`Login attempt for: ${email}`);

    // Return the dummy token for client-side use
    res.status(200).json({ 
        message: 'Login simulated successfully. Access token granted.',
        accessToken: AUTH_SECRET_TOKEN || 'MOCK_TOKEN_NOT_FROM_ENV', 
        userEmail: email
    });
});


// --- Server Startup ---

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Endpoints ready: /api/signup (POST) and /api/login (POST)');
});