# ✅ INSTALLATION VERIFICATION CHECKLIST

Run through this checklist to make sure everything is set up correctly.

## Prerequisites Check

- [ ] Node.js installed (check: `node --version`)
- [ ] npm installed (check: `npm --version`)
- [ ] MongoDB installed OR MongoDB Atlas account
- [ ] MongoDB running (`mongod` command in terminal)

## Backend Setup

### Files Present
- [ ] `server/server.js` exists
- [ ] `server/models/Task.js` exists
- [ ] `server/routes/tasks.js` exists
- [ ] `server/package.json` exists
- [ ] `server/.env` exists
- [ ] `server/.env.example` exists

### Dependencies Installed
```bash
cd server
npm install
```
Check:
- [ ] `server/node_modules/` folder exists
- [ ] `server/package-lock.json` exists

### Environment Configuration
- [ ] Open `server/.env` and verify:
  - [ ] `MONGODB_URI=mongodb://localhost:27017/todo-app` (or your connection string)
  - [ ] `PORT=5000`
  - [ ] `NODE_ENV=development`

### Server Startup Test
```bash
cd server
npm run dev
```
Verify output:
- [ ] "✅ Connected to MongoDB successfully"
- [ ] "🚀 Server is running on http://localhost:5000"

### API Health Check
In browser or curl:
```bash
curl http://localhost:5000/api/health
```
Should return:
```json
{
  "success": true,
  "message": "Server is running"
}
```
- [ ] Health check returns success

## Frontend Setup

### Files Present
- [ ] `client/src/App.jsx` exists
- [ ] `client/src/App.css` exists
- [ ] `client/src/index.css` exists
- [ ] `client/src/services/taskService.js` exists
- [ ] `client/package.json` exists

### Dependencies Installed
```bash
cd client
npm install
```
Check:
- [ ] `client/node_modules/` folder exists
- [ ] `client/package-lock.json` exists

### Frontend Startup Test
```bash
cd client
npm run dev
```
Verify output:
- [ ] "VITE v8.x.x  ready in xxx ms"
- [ ] "➜  Local:   http://localhost:5173/"

### Browser Test
- [ ] Open http://localhost:5173 in browser
- [ ] Page loads without errors
- [ ] Todo app UI is visible (dark theme)
- [ ] No console errors (F12)

## Feature Testing

Start both servers and test each feature:

### Add Task
- [ ] Type "Test Task" in input field
- [ ] Click "+ Add" button
- [ ] Task appears in list
- [ ] Input field clears

### Check Complete
- [ ] Click checkbox next to a task
- [ ] Task title gets strikethrough
- [ ] Completion counter increases

### Edit Task
- [ ] Click ✏️ icon on a task
- [ ] Input field appears with task text
- [ ] Edit the text
- [ ] Click "Save" button
- [ ] Task updates in list

### Delete Task
- [ ] Click 🗑️ icon on a task
- [ ] Confirm deletion
- [ ] Task is removed from list

### Progress Tracking
- [ ] Header shows "X of Y tasks completed"
- [ ] Counter updates as you complete tasks

### Responsive Design
- [ ] Resize browser window to 800px wide
- [ ] Layout still looks good
- [ ] Buttons are still clickable

## Database Testing

### Verify MongoDB Connection
```bash
# In MongoDB shell
use todo-app
db.tasks.find()
```
- [ ] Tasks collection exists
- [ ] Your added tasks are stored

### Check Task Data Structure
Each task should have:
- [ ] `_id` - unique MongoDB ID
- [ ] `title` - task text
- [ ] `completed` - boolean (true/false)
- [ ] `createdAt` - timestamp
- [ ] `updatedAt` - timestamp

## Error Handling

Test error scenarios:

### Empty Input
- [ ] Try adding empty task
- [ ] Error message appears
- [ ] App doesn't crash

### Server Down
- [ ] Stop the backend server
- [ ] Try adding a task
- [ ] Error message: "Failed to add task"
- [ ] No crash

### MongoDB Down
- [ ] Stop MongoDB
- [ ] Restart backend server
- [ ] Should see error: "Failed to connect"

## Documentation Check

- [ ] `README.md` exists and is readable
- [ ] `QUICKSTART.md` exists
- [ ] `CODE_GUIDE.md` exists
- [ ] `DEVELOPMENT.md` exists
- [ ] `SETUP.txt` exists (this file)
- [ ] `server/README.md` exists

## Final Verification

Run this complete test sequence:

1. **Start MongoDB**
   ```bash
   mongod
   ```

2. **Start Backend** (in new terminal)
   ```bash
   cd server
   npm run dev
   ```

3. **Start Frontend** (in another new terminal)
   ```bash
   cd client
   npm run dev
   ```

4. **Test in Browser**
   - Open http://localhost:5173
   - Add 3 tasks
   - Complete 2 tasks
   - Edit 1 task
   - Delete 1 task
   - Verify everything works

5. **Check Console**
   - Browser console (F12) - no errors
   - Server terminal - no errors
   - Both showing successful operations

## Troubleshooting

If something fails, follow this sequence:

### Issue: MongoDB Connection Error

**Solutions:**
1. Check if MongoDB is running: `mongod`
2. Verify MongoDB URI in `.env`
3. Check if port 27017 is open
4. If using Atlas, verify connection string
5. Check IP whitelist in Atlas if using cloud

### Issue: Server Won't Start

**Solutions:**
1. Check port 5000 isn't in use: `netstat -ano | findstr :5000`
2. Verify `.env` file exists and has correct values
3. Check all dependencies installed: `npm install`
4. Look for error messages in terminal
5. Try deleting `node_modules` and reinstalling

### Issue: Frontend Won't Load

**Solutions:**
1. Verify backend is running first
2. Check browser console for errors (F12)
3. Verify port 5173 is correct
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try hard refresh (Ctrl+Shift+R)

### Issue: API Calls Fail

**Solutions:**
1. Check backend is running on port 5000
2. Verify CORS is enabled in `server.js`
3. Check browser console Network tab
4. Test API with curl: `curl http://localhost:5000/api/tasks`
5. Check server terminal for error messages

### Issue: Database Not Saving

**Solutions:**
1. Verify MongoDB is running
2. Check connection string in `.env`
3. Verify Task.js model is correct
4. Check for validation errors in server logs
5. Use MongoDB Compass to inspect database

## Success Indicators

All of these should be true:
- ✅ Both servers start without errors
- ✅ Frontend loads in browser
- ✅ Can add, view, edit, and delete tasks
- ✅ Tasks persist after page refresh
- ✅ UI matches dark modern theme
- ✅ Responsive on mobile view
- ✅ No console errors
- ✅ API endpoints respond correctly

## Next Steps After Verification

Once everything is working:

1. **Explore the Code**
   - Read CODE_GUIDE.md
   - Study comments in each file
   - Understand how components connect

2. **Make Modifications**
   - Change colors in CSS
   - Add new UI elements
   - Modify validation rules

3. **Add Features**
   - Task categories
   - Due dates
   - Search functionality
   - Task sorting/filtering

4. **Learn More**
   - Read the documentation links
   - Practice with small changes
   - Build related projects

## File Checklist Summary

Backend:
- [ ] `server/server.js` ✓
- [ ] `server/routes/tasks.js` ✓
- [ ] `server/models/Task.js` ✓
- [ ] `server/package.json` ✓
- [ ] `server/.env` ✓

Frontend:
- [ ] `client/src/App.jsx` ✓
- [ ] `client/src/App.css` ✓
- [ ] `client/src/index.css` ✓
- [ ] `client/src/services/taskService.js` ✓
- [ ] `client/package.json` ✓

Documentation:
- [ ] `README.md` ✓
- [ ] `QUICKSTART.md` ✓
- [ ] `CODE_GUIDE.md` ✓
- [ ] `DEVELOPMENT.md` ✓
- [ ] `SETUP.txt` ✓

---

If you check all boxes, your Todo App is ready to use and learn from! 🎉

For help, refer to the documentation files or check the code comments.

Good luck! 🚀
