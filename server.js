const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Store registrations in memory (in production, use a database)
let registrations = [];
let registrationCounter = 0;

// Serve the registration form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Handle form submission
app.post('/api/register', (req, res) => {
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
