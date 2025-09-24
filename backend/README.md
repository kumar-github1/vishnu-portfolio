# Portfolio Backend API

A Node.js/Express backend API for the portfolio website with MongoDB integration for managing projects and contact messages.

## Features

- **Projects Management**: CRUD operations for portfolio projects
- **Contact Messages**: API for handling contact form submissions
- **MongoDB Integration**: Persistent data storage
- **CORS Enabled**: Configured for frontend integration
- **RESTful API**: Well-structured endpoints

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Environment**: dotenv for configuration
- **Development**: nodemon for hot reloading

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB installed and running
- npm or yarn

### Installation Steps

1. **Clone and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file with:
   ```env
   MONGODB_URI=mongodb://localhost:27017/portfolio
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB** (if not running)
   ```bash
   sudo systemctl start mongod
   ```

5. **Seed the database** with initial project data
   ```bash
   npm run seed
   ```

6. **Start the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Projects Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/:id` | Get project by ID |
| POST | `/api/projects` | Create new project |
| PUT | `/api/projects/:id` | Update project by ID |
| DELETE | `/api/projects/:id` | Delete project by ID |

#### Project Data Structure
```json
{
  "id": 1,
  "title": "Project Title",
  "period": "September 2025",
  "technologies": ["Tech1", "Tech2"],
  "description": "Project description",
  "achievements": ["Achievement 1", "Achievement 2"],
  "problem": "Problem statement",
  "solution": "Solution approach",
  "impact": "Impact and results",
  "githubLink": "https://github.com/...",
  "liveLink": "#",
  "category": "Category"
}
```

### Contacts Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contact messages |
| GET | `/api/contacts/:id` | Get contact by ID |
| POST | `/api/contacts` | Create new contact message |
| PUT | `/api/contacts/:id/status` | Update contact status |
| DELETE | `/api/contacts/:id` | Delete contact message |

#### Contact Data Structure
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "subject": "Message Subject",
  "message": "Message content",
  "status": "unread"
}
```

## Scripts

```json
{
  "start": "node server.js",
  "dev": "nodemon server.js",
  "seed": "node seed.js"
}
```

## Database Schema

### Project Schema
- `id`: Unique project identifier
- `title`: Project title
- `period`: Development period
- `technologies`: Array of technologies used
- `description`: Brief project description
- `achievements`: Array of key achievements
- `problem`: Problem statement
- `solution`: Solution approach
- `impact`: Impact and results
- `githubLink`: GitHub repository URL
- `liveLink`: Live demo URL
- `category`: Project category
- `timestamps`: Created/updated timestamps

### Contact Schema
- `name`: Sender's name
- `email`: Sender's email
- `subject`: Message subject
- `message`: Message content
- `status`: Message status (unread/read/replied)
- `timestamps`: Created/updated timestamps

## Usage Examples

### Get all projects
```bash
curl http://localhost:5000/api/projects
```

### Create a new contact message
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "message": "Interested in your portfolio projects"
  }'
```

### Get a specific project
```bash
curl http://localhost:5000/api/projects/1
```

## Frontend Integration

The API is configured with CORS to accept requests from:
- Development: `http://localhost:5173` (Vite default)
- Production: Update the origin in server.js

## Error Handling

The API includes comprehensive error handling:
- 400: Bad Request
- 404: Resource Not Found
- 500: Server Error

## Security Notes

**Important**: In production, you should:
- Add authentication middleware for admin endpoints
- Validate and sanitize all inputs
- Use environment variables for sensitive data
- Enable rate limiting
- Add request logging

## Development

### Database Management

Clear database:
```bash
node clear-db.js
```

Seed database:
```bash
npm run seed
```

### Monitoring

Server logs include:
- Request/response information
- Database connection status
- Error tracking

The backend is now ready to serve your portfolio frontend with full CRUD operations for projects and contact management.