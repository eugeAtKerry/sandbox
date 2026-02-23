const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Rate limiting to prevent abuse
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});

const registrationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 registrations per 15 minutes
    message: 'Too many registration attempts. Please try again later.'
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use('/api/', limiter); // Apply rate limiting to all API routes

// Store registrations in memory (in production, use a database)
// Note: This is a demo application. In production:
// - Use a proper database (PostgreSQL, MongoDB, etc.)
// - Add authentication/authorization for the /api/registrations endpoint
// - Implement proper error handling and logging
// - Use a queue mechanism for file writes to prevent race conditions
let registrations = [];
let registrationCounter = 0;

// Serve the registration form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Handle form submission with stricter rate limiting
app.post('/api/register', registrationLimiter, (req, res) => {
    registrationCounter++;
    const registration = {
        id: `${Date.now()}-${registrationCounter}`,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        phone: req.body.phone,
        eventName: req.body.eventName,
        attendeeType: req.body.attendeeType,
        dietaryRestrictions: req.body.dietaryRestrictions,
        timestamp: new Date().toISOString()
    };

    // Basic validation
    if (!registration.firstName || !registration.lastName || !registration.email) {
        return res.status(400).json({ 
            success: false, 
            message: 'First name, last name, and email are required' 
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(registration.email)) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please provide a valid email address' 
        });
    }

    registrations.push(registration);
    
    // Save to file (async for better performance)
    fs.writeFile(
        path.join(__dirname, 'registrations.json'),
        JSON.stringify(registrations, null, 2),
        (err) => {
            if (err) {
                console.error('Error saving registration:', err);
            }
        }
    );

    res.json({ 
        success: true, 
        message: 'Registration successful!',
        registrationId: registration.id
    });
});

// Get all registrations (for admin purposes)
app.get('/api/registrations', (req, res) => {
    res.json({ 
        success: true, 
        count: registrations.length,
        registrations: registrations 
    });
});

// Load existing registrations on startup
if (fs.existsSync(path.join(__dirname, 'registrations.json'))) {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'registrations.json'), 'utf8');
        registrations = JSON.parse(data);
        registrationCounter = registrations.length;
        console.log(`Loaded ${registrations.length} existing registrations`);
    } catch (err) {
        console.error('Error loading registrations:', err);
    }
}

app.listen(PORT, () => {
    console.log(`Event Registration Server running on http://localhost:${PORT}`);
});
