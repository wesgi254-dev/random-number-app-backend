## Random Number Backend

This is the backend server for the Random Number App. It provides a simple API endpoint that returns a random number between 0 and 99.

### Features

- Express.js server
- CORS enabled
- Single API endpoint: `/api/number`

### Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the server:**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000` by default.

### API

#### GET `/api/number`

Returns a random number between 0 and 99.

**Response:**

```json
{
  "number": 42
}
```

### Environment Variables

- `PORT` (optional): Set a custom port for the server.

### Project Structure

- `server.js` - Main server file
- `package.json` - Project metadata and scripts

---

For the frontend, see the `../frontend` folder.
