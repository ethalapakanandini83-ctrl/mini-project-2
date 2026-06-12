# 🏋️ Fitness Workout Logger - Setup Instructions

## ✅ What's Been Built

Your Fitness Workout Logger now has:

### Frontend Features
- ✅ **Exercise Form** - Input fields for exercise name, duration, calories, sets, reps, and weight
- ✅ **Workout History List** - Display all logged workouts with full details and timestamps
- ✅ **Delete Functionality** - Remove workouts from history
- ✅ **Total Calories Tracker** - Automatic calculation of total calories burned
- ✅ **Loading States** - UI feedback during API calls
- ✅ **Error Handling** - Clear error messages and backend connection status

### Backend Features
- ✅ **REST API** - Complete endpoints for CRUD operations
- ✅ **Persistent Storage** - JSON file-based data storage
- ✅ **Workout Logging** - Create, retrieve, and delete workout records
- ✅ **Statistics** - Calculate totals and averages
- ✅ **CORS Support** - Frontend can communicate with backend
- ✅ **Data Validation** - Server-side validation of input data

## 🚀 Quick Start (5 Minutes)

### Option 1: Automatic Setup (Windows)
Double-click `setup.bat` in the project root folder.

### Option 2: Manual Setup

**Step 1: Install Dependencies**

Open PowerShell in the project root and run:
```powershell
npm install
cd backend
npm install
cd ..
```

**Step 2: Start Backend Server**

Open a terminal and run:
```powershell
cd backend
npm run dev
```

You should see:
```
✅ Server is running on http://localhost:5000
```

**Step 3: Start Frontend Server**

Open another terminal and run:
```powershell
npm run dev
```

The app will open at `http://localhost:5173`

## 📋 API Reference

All endpoints are prefixed with `http://localhost:5000/api`

### Workouts Management

**GET /workouts**
- Returns all logged workouts
- Response: Array of workout objects

**POST /workouts**
- Create a new workout
- Body:
  ```json
  {
    "exercise": "Bench Press",
    "duration": 30,
    "calories": 250,
    "sets": 4,
    "reps": 8,
    "weight": 80
  }
  ```
- Returns: Created workout with ID and timestamp

**DELETE /workouts/:id**
- Delete a specific workout
- Returns: Success message

**GET /stats**
- Get workout statistics
- Returns:
  ```json
  {
    "totalWorkouts": 5,
    "totalCalories": 1250,
    "totalSets": 20,
    "totalReps": 160,
    "totalWeight": 400,
    "averageCaloriesPerWorkout": 250
  }
  ```

**GET /health**
- Health check endpoint
- Returns: `{ "status": "Backend is running" }`

## 📁 Project Structure

```
Fitness Workout Logger/
├── src/
│   ├── App.jsx                 # Main React component
│   ├── App.css                 # Component styles
│   ├── main.jsx               # React entry point
│   ├── index.css              # Global styles
│   └── assets/
├── backend/
│   ├── server.js              # Express server
│   ├── package.json           # Backend dependencies
│   ├── workouts.json          # Data storage (auto-created)
│   └── node_modules/
├── public/
├── package.json               # Frontend dependencies
├── vite.config.js             # Vite configuration
├── eslint.config.js           # ESLint configuration
├── setup.bat                  # Windows setup script
├── setup.sh                   # Unix/Mac setup script
└── README.md                  # Full documentation
```

## 🧪 Testing the Application

1. **Add a Workout**
   - Fill in all fields:
     - Exercise: "Bench Press"
     - Duration: 30 minutes
     - Calories: 250
     - Sets: 4
     - Reps: 8
     - Weight: 80 kg
   - Click "Add Workout"
   - See it appear in the history

2. **View History**
   - All workouts display with timestamp
   - Shows complete details (sets, reps, weight)
   - Total calories updates automatically

3. **Delete a Workout**
   - Click "Delete" button on any workout
   - Workout is removed from history
   - Total calories updates

## ⚠️ Troubleshooting

### "Backend is not connected" Error
**Solution:**
```powershell
cd backend
npm run dev
```

### Backend Port Already in Use
**Find and kill the process:**
```powershell
# Find process on port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F
```

### Frontend Port Already in Use
Vite will automatically use the next available port (5174, 5175, etc.)

### No Workouts Appearing After Adding
1. Check browser console for errors (F12)
2. Ensure both servers are running
3. Refresh the page (Ctrl+R)
4. Check that `backend/workouts.json` was created

### CORS Error
Make sure backend is running before starting frontend

## 📊 Data Storage

Workouts are stored in `backend/workouts.json`:
```json
{
  "workouts": [
    {
      "id": 1718169600000,
      "exercise": "Bench Press",
      "duration": 30,
      "calories": 250,
      "sets": 4,
      "reps": 8,
      "weight": 80,
      "timestamp": "2024-06-12T10:00:00.000Z"
    }
  ]
}
```

## 🔧 Advanced Setup

### Running Backend in Production
```powershell
cd backend
npm start
```

### Building Frontend for Production
```powershell
npm run build
```

Output: `dist/` folder

### Running Frontend Production Build
```powershell
npm run preview
```

## 📚 What Each File Does

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main React component with form and history |
| `src/App.css` | Styling for the workout logger UI |
| `backend/server.js` | Express server with API endpoints |
| `backend/workouts.json` | Data storage file (auto-created) |
| `package.json` | Frontend dependencies and scripts |
| `backend/package.json` | Backend dependencies and scripts |
| `vite.config.js` | Vite development server config |

## 🎯 Next Steps

1. ✅ Start both servers (backend + frontend)
2. ✅ Add some test workouts
3. ✅ Verify data persists after page refresh
4. ✅ Delete some workouts to test that functionality
5. 🚀 Deploy to production when ready

## 💡 Tips

- **Timestamps**: Every workout logs the time it was added (shown in history)
- **Numbers Only**: Duration, calories, sets, reps, and weight must be numbers
- **Auto-refresh**: History updates instantly after adding/deleting
- **Data Persistence**: All workouts are saved to disk and survive server restarts

## 🆘 Need Help?

1. Check the error message displayed in the app
2. Open browser DevTools (F12) to see detailed errors
3. Check backend terminal for server errors
4. Verify backend is running on port 5000
5. Ensure all dependencies are installed (`npm install`)

---

**Ready to start logging workouts!** 🏋️💪
