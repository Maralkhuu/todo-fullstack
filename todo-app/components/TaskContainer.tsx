"use client";

import { useState, useTransition } from "react";

import type { Task, TaskFilter } from "@/types";

import { TaskList, TaskFilters, TaskForm } from "@/components";
import { createNewTask, updateTask, deleteTask } from "@/app/actions";

type TaskContainerProps = {
  initialTasks: Task[];
};

export default function TaskContainer({ initialTasks }: TaskContainerProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("All");

  const [isPending, startTransition] = useTransition();
  const addTask = async (title: string) => {
    const result = await createNewTask(title);

    const updatedTasks = result.tasks.map(
      (task: { id: string; name: string; completed: boolean }) => ({
        id: String(task.id),
        title: String(task.name),
        completed: Boolean(task.completed),
      }),
    );

    setTasks(updatedTasks);
  };

  const toggleTask = (id: string, completed: boolean) => {
    startTransition(async () => {
      await updateTask(id, completed);

      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, completed } : task)),
      );
    });
  };

  const handleDeleteTask = (id: string) => {
    startTransition(async () => {
      await deleteTask(id);

      setTasks((prev) => prev.filter((task) => task.id !== id));
    });
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "Active") return !task.completed;
    if (activeFilter === "Completed") return task.completed;

    return true;
  });

  return (
    <section className="pb-5 sm:pb-7">
      <TaskForm onAddTask={addTask} />

      <TaskFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        tasks={filteredTasks}
      />

      <TaskList
        tasks={filteredTasks}
        onToggle={(id) => {
          const task = tasks.find((task) => task.id === id);
          if (task) toggleTask(id, !task.completed);
        }}
        onDelete={handleDeleteTask}
        hasTask={tasks.length > 0}
      />

      {isPending && <p className="px-5 text-xs text-[#7A8881]">Updating...</p>}
    </section>
  );
}
