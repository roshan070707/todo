# 💡 Development Tips & Tricks

## Running Frontend and Backend Simultaneously

### Option 1: Use Two Terminals (Recommended for Learning)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Option 2: Use Concurrently Package (Advanced)

Install concurrently in root:
```bash
npm install -D concurrently
```

Add to root package.json:
```json
{
  "scripts": {
    "dev": "concurrently \"cd server && npm run dev\" \"cd client && npm run dev\""
  }
}
```

Then run:
```bash
npm run dev
```

## Code Editor Tips

### VS Code Extensions Recommended

- **ES7+ React/Redux/React-Native snippets** - Code shortcuts
- **Prettier** - Auto-format code
- **ESLint** - Find code issues
- **MongoDB for VS Code** - Query MongoDB
- **REST Client** - Test API endpoints

### Useful Keyboard Shortcuts

- `F12` - Open browser DevTools
- `Ctrl+Shift+C` - Inspect element
- `Ctrl+K Ctrl+0` - Fold all code
- `Ctrl+K Ctrl+J` - Unfold all code
- `Ctrl+/` - Toggle comment

## Testing the API

### Using curl (Command Line)

Get all tasks:
```bash
curl http://localhost:5000/api/tasks
```

Add a task:
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\": \"My first task\"}"
```

### Using Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create requests for each endpoint
3. Save as collection for reuse

### Using Browser Console

```javascript
// Get all tasks
fetch('http://localhost:5000/api/tasks').then(r => r.json()).then(d => console.log(d))

// Add a task
fetch('http://localhost:5000/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Learn APIs' })
}).then(r => r.json()).then(d => console.log(d))
```

## Debugging

### Frontend Issues

**Browser DevTools (F12):**
- **Console** - JavaScript errors
- **Network** - API call failures
- **Application** - Local storage
- **Sources** - Step through code

### Backend Issues

**Check Terminal Output:**
- Connection errors
- Validation errors
- Route errors
- Database errors

**Add Logging:**
```javascript
console.log('🔍 Debugging:', variableName);
console.error('❌ Error:', errorMessage);
console.warn('⚠️ Warning:', warningMessage);
```

## Common Development Tasks

### Clear MongoDB Database

```bash
# From MongoDB CLI
use todo-app
db.tasks.deleteMany({})
```

### Reset to Fresh State

```bash
# Backend
cd server
npm install
# Delete .env and recreate from .env.example

# Frontend
cd client
npm install
```

### View MongoDB Data

**Using MongoDB Compass:**
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Browse collections in `todo-app` database

## Performance Optimization Tips

### Frontend

- Use React DevTools Profiler
- Check bundle size with `npm run build`
- Lazy load images if adding them
- Avoid unnecessary re-renders

### Backend

- Add database indexes for common queries
- Use pagination for large datasets
- Cache frequently accessed data
- Monitor response times

## Scaling Suggestions

### Add Authentication
```javascript
// Add user model
// Implement JWT tokens
// Require auth on protected routes
```

### Add Categories
```javascript
// Add category field to Task model
// Create category routes
// Filter tasks by category in UI
```

### Add Due Dates
```javascript
// Add dueDate field to schema
// Sort by date
// Show overdue tasks
```

### Add Search/Filter
```javascript
// Add search query to API
// Filter tasks in database
// Show filtered results
```

## Git Commands

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Full-stack todo app"

# Add remote (if using GitHub)
git remote add origin https://github.com/YOUR_USERNAME/todo-app.git

# Push
git push -u origin main
```

## Deployment

### Frontend - Netlify

```bash
cd client
npm run build
# Deploy dist/ folder to Netlify
```

### Backend - Heroku

```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_connection_string

# Deploy
git push heroku main
```

## Environment Variables

**Development (.env):**
```
MONGODB_URI=mongodb://localhost:27017/todo-app
PORT=5000
NODE_ENV=development
```

**Production (.env):**
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/todo-app
PORT=5000
NODE_ENV=production
```

## NPM Commands Reference

```bash
# Install dependencies
npm install

# Install specific package
npm install package-name

# Install as dev dependency
npm install --save-dev package-name

# Uninstall package
npm uninstall package-name

# Update packages
npm update

# Check for security issues
npm audit

# Run dev server
npm run dev

# Build for production
npm run build
```

## VS Code Settings (settings.json)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "javascript.updateImportsOnFileMove.enabled": "always",
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

## Useful Resources

**Documentation:**
- React: https://react.dev
- Express: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Mongoose: https://mongoosejs.com

**Tutorials:**
- MDN Web Docs: https://developer.mozilla.org
- FreeCodeCamp: https://www.freecodecamp.org
- Dev.to: https://dev.to

**Tools:**
- Postman: https://www.postman.com
- MongoDB Compass: https://www.mongodb.com/products/compass
- VS Code: https://code.visualstudio.com

## Troubleshooting Checklist

- [ ] MongoDB is running (mongod)
- [ ] Server is running on port 5000
- [ ] Frontend is running on port 5173
- [ ] .env file exists in server folder
- [ ] npm install run in both client and server
- [ ] No typos in API URLs
- [ ] Browser console shows no errors (F12)
- [ ] Server terminal shows no errors

## When Stuck

1. **Check the error message** - It usually tells you what's wrong
2. **Check the documentation** - Most errors have solutions
3. **Search Google** - Chances are someone had the same issue
4. **Use logging** - Add console.log statements to understand flow
5. **Ask for help** - Reddit, Stack Overflow, Discord communities

---

Keep experimenting and learning! 🚀
