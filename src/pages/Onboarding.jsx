import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

function Onboarding() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Upload ID Proof", completed: false },
    { id: 2, title: "Upload Degree Certificate", completed: false },
    { id: 3, title: "Accept Company Policies", completed: false },
    { id: 4, title: "Install Required Tools", completed: false },
    { id: 5, title: "Complete Pre-Joining Training", completed: false },
  ]);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const progress = Math.round(
    (completedCount / tasks.length) * 100
  );

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-8">
        Onboarding Checklist
      </h1>

      <div className="bg-white p-8 rounded-xl shadow-lg max-w-3xl">

        {/* Progress Section */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="font-semibold">
              Progress
            </span>
            <span>{progress}%</span>
          </div>

          <div className="w-full bg-gray-200 h-4 rounded-full">
            <div
              className="bg-green-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between border p-4 rounded-lg"
            >
              <span
                className={`${
                  task.completed
                    ? "line-through text-gray-500"
                    : ""
                }`}
              >
                {task.title}
              </span>

              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-5 h-5"
              />
            </div>
          ))}
        </div>

        {/* Completion Message */}
        {progress === 100 && (
          <div className="mt-8 bg-green-100 p-4 rounded-lg text-green-700 font-semibold text-center">
            🎉 Onboarding Completed Successfully!
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default Onboarding;
