import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs/promises';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Data storage file
const DATA_FILE = path.join(__dirname, 'workouts.json');

// Initialize data file if it doesn't exist
async function initializeDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ workouts: [] }, null, 2));
  }
}

// Helper function to read workouts
async function getWorkouts() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data).workouts;
  } catch (error) {
    console.error('Error reading workouts:', error);
    return [];
  }
}

// Helper function to save workouts
async function saveWorkouts(workouts) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify({ workouts }, null, 2));
  } catch (error) {
    console.error('Error saving workouts:', error);
    throw error;
  }
}

// GET all workouts
app.get('/api/workouts', async (req, res) => {
  try {
    const workouts = await getWorkouts();
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
});

// POST a new workout
app.post('/api/workouts', async (req, res) => {
  try {
    const { exercise, duration, calories, sets, reps, weight } = req.body;

    // Validation
    if (!exercise || !duration || !calories || !sets || !reps || !weight) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const workouts = await getWorkouts();

    const newWorkout = {
      id: Date.now(),
      exercise,
      duration: Number(duration),
      calories: Number(calories),
      sets: Number(sets),
      reps: Number(reps),
      weight: Number(weight),
      timestamp: new Date().toISOString(),
    };

    workouts.push(newWorkout);
    await saveWorkouts(workouts);

    res.status(201).json(newWorkout);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add workout' });
  }
});

// DELETE a workout by ID
app.delete('/api/workouts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let workouts = await getWorkouts();

    const initialLength = workouts.length;
    workouts = workouts.filter((workout) => String(workout.id) !== id);

    if (workouts.length === initialLength) {
      return res.status(404).json({ error: 'Workout not found' });
    }

    await saveWorkouts(workouts);
    res.json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete workout' });
  }
});

// GET workout statistics
app.get('/api/stats', async (req, res) => {
  try {
    const workouts = await getWorkouts();

    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
    const totalWorkouts = workouts.length;
    const totalSets = workouts.reduce((sum, w) => sum + w.sets, 0);
    const totalReps = workouts.reduce((sum, w) => sum + w.reps, 0);
    const totalWeight = workouts.reduce((sum, w) => sum + w.weight, 0);

    res.json({
      totalWorkouts,
      totalCalories,
      totalSets,
      totalReps,
      totalWeight,
      averageCaloriesPerWorkout:
        totalWorkouts > 0 ? (totalCalories / totalWorkouts).toFixed(2) : 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Start server
app.listen(PORT, async () => {
  await initializeDataFile();
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
