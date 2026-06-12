import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isConnected, setIsConnected] = useState(false);

  // Fetch workouts on component mount
  useEffect(() => {
    fetchWorkouts();
    checkBackendConnection();
  }, []);

  // Check if backend is running
  const checkBackendConnection = async () => {
    try {
      const response = await fetch(`${API_URL}/health`);
      if (response.ok) {
        setIsConnected(true);
      }
    } catch (err) {
      setIsConnected(false);
      setError("⚠️ Backend server is not running. Start it with: npm run dev");
    }
  };

  // Fetch all workouts from backend
  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/workouts`);
      if (!response.ok) throw new Error("Failed to fetch workouts");
      const data = await response.json();
      setWorkouts(data);
      setError("");
    } catch (err) {
      setError("Failed to fetch workouts from server");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addWorkout = async () => {
    if (
      !exercise ||
      !duration ||
      !calories ||
      !sets ||
      !reps ||
      !weight
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/workouts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          exercise,
          duration: Number(duration),
          calories: Number(calories),
          sets: Number(sets),
          reps: Number(reps),
          weight: Number(weight),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add workout");
      }

      const newWorkout = await response.json();
      setWorkouts([...workouts, newWorkout]);
      setError("");

      // Clear form
      setExercise("");
      setDuration("");
      setCalories("");
      setSets("");
      setReps("");
      setWeight("");
    } catch (err) {
      setError(err.message || "Failed to add workout");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteWorkout = async (id) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/workouts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete workout");

      setWorkouts(workouts.filter((workout) => workout.id !== id));
      setError("");
    } catch (err) {
      setError("Failed to delete workout");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalCalories = workouts.reduce(
    (sum, workout) => sum + workout.calories,
    0
  );

  return (
    <div className="container">
      <h1>🏋️ Gym Workout Logger</h1>

      {!isConnected && (
        <div className="error-banner">
          ⚠️ Backend is not connected. Please start the backend server:
          <br />
          <code>cd backend && npm install && npm run dev</code>
        </div>
      )}

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      <div className="form">
        <input
          type="text"
          placeholder="Exercise Name"
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
          disabled={loading}
        />

        <input
          type="number"
          placeholder="Duration (minutes)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          disabled={loading}
        />

        <input
          type="number"
          placeholder="Calories Burned"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          disabled={loading}
        />

        <input
          type="number"
          placeholder="Sets"
          value={sets}
          onChange={(e) => setSets(e.target.value)}
          disabled={loading}
        />

        <input
          type="number"
          placeholder="Reps"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
          disabled={loading}
        />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          disabled={loading}
        />

        <button onClick={addWorkout} disabled={loading || !isConnected}>
          {loading ? "Adding..." : "Add Workout"}
        </button>
      </div>

      <h2>Workout History</h2>

      {loading && workouts.length === 0 ? (
        <p className="empty">Loading workouts...</p>
      ) : workouts.length === 0 ? (
        <p className="empty">No workouts added yet.</p>
      ) : (
        <div className="workouts-list">
          {workouts.map((workout, index) => (
            <div className="workout" key={workout.id || index}>
              <div className="workout-details">
                <strong>{workout.exercise}</strong>
                <p>Duration: {workout.duration} min</p>
                <p>Calories: {workout.calories}</p>
                <p>
                  Sets: {workout.sets} | Reps: {workout.reps} |
                  Weight: {workout.weight} kg
                </p>
                {workout.timestamp && (
                  <p className="timestamp">
                    {new Date(workout.timestamp).toLocaleString()}
                  </p>
                )}
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteWorkout(workout.id)}
                disabled={loading}
              >
                {loading ? "..." : "Delete"}
              </button>
            </div>
          ))}
        </div>
      )}

      <h3>Total Calories Burned: {totalCalories}</h3>
    </div>
  );
}

export default App;