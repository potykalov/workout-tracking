import { useState } from "react";
import { WorkoutForm } from "../WorkoutForm";
import { WorkoutTable } from "../WorkoutTable";
import "./WorkoutTracking.css";

export function WorkoutTracking() {
  const [workouts, setWorkouts] = useState([
    {
      date: "2019-07-20",
      distance: 5.7,
    },
    {
      date: "2019-07-19",
      distance: 14.2,
    },
    {
      date: "2019-07-18",
      distance: 3.4,
    },
  ]);

  const handleDeleteWorkout = (date) => {
    setWorkouts(workouts.filter((workout) => workout.date !== date));
  };

  return (
    <>
      <WorkoutForm />
      <WorkoutTable workouts={workouts} onDelete={handleDeleteWorkout} />
    </>
  );
}
