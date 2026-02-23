# Event Registration Application

A web application for registering attendees for events. This application provides a user-friendly form to collect attendee information including personal details, event preferences, and dietary restrictions.

## Features

- **User-Friendly Interface**: Clean, modern design with responsive layout
- **Form Validation**: Client-side and server-side validation for data integrity
- **Data Persistence**: Registrations are saved to a JSON file
- **Real-time Feedback**: Instant validation and success/error messages
- **Multiple Attendee Types**: Support for regular attendees, speakers, sponsors, volunteers, and VIPs
- **Dietary Restrictions**: Field to capture special dietary needs

## Installation

1. Clone the repository:
```bash
git clone https://github.com/eugeAtKerry/sandbox.git
cd sandbox
```

2. Install dependencies:
```bash
npm install
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Fill out the registration form with the required information:
   - First Name (required)
   - Last Name (required)
   - Email Address (required)
   - Phone Number (optional)
   - Event Name
   - Attendee Type (required)
   - Dietary Restrictions (optional)

4. Click "Register for Event" to submit the form

## API Endpoints

### Register a new attendee
- **URL**: `/api/register`
- **Method**: `POST`
- **Body**: JSON object with registration data
- **Response**: Success/failure message with registration ID

### Get all registrations
- **URL**: `/api/registrations`
- **Method**: `GET`
- **Response**: List of all registrations

## File Structure

```
.
├── server.js              # Express server and API endpoints
├── public/
│   ├── index.html         # Registration form HTML
│   ├── styles.css         # CSS styling
│   └── script.js          # Client-side JavaScript
├── package.json           # Node.js dependencies and scripts
├── registrations.json     # Stored registrations (auto-generated)
└── README.md             # This file
```

## Technologies Used

- **Backend**: Node.js, Express
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Data Storage**: JSON file (for simplicity)

## Development

To run in development mode:
```bash
npm run dev
```

## Configuration

The server runs on port 3000 by default. To change the port, set the `PORT` environment variable:
```bash
PORT=8080 npm start
```

## License

ISC

