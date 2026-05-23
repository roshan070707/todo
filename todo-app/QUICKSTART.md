# 🚀 Quick Start Guide

Get your Todo App running in 5 minutes!

## Prerequisites

- Node.js installed ([Download](https://nodejs.org/))
- MongoDB running locally OR MongoDB Atlas account

## Step 1: Setup Backend

```bash
cd server
npm install
```

## Step 2: Start Backend Server

```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB successfully
🚀 Server is running on http://localhost:5000
```

## Step 3: Setup Frontend (in a NEW terminal)

```bash
cd client
npm install
```

## Step 4: Start Frontend

```bash
npm run dev
```

Your app opens at: http://localhost:5173

## ✅ Done!

You now have a fully functional todo app running!

### Next Steps

- **Add a task** - Type and click "+ Add"
- **Check it off** - Click the checkbox when done
- **Edit it** - Click the ✏️ icon
- **Delete it** - Click the 🗑️ icon

## 🆘 Having Issues?

### MongoDB Connection Failed?

1. **If using Local MongoDB:**
   - Open Command Prompt/Terminal separately
   - Run: `mongod`
   - Keep it open while using the app

2. **If using MongoDB Atlas (Cloud):**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create an account
   - Get your connection string
   - Update `server/.env`:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
     ```

### Server Won't Start?

- Check port 5000 is not in use
- Verify MongoDB is running
- Check error messages in terminal

### Frontend Won't Load?

- Make sure backend is running first
- Check browser console (F12) for errors
- Clear browser cache and reload

## 📖 Learn More

See [README.md](./README.md) for complete documentation.

---

Happy coding! 🎉
