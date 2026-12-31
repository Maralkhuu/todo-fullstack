"use server";

const url = process.env.BACKEND_URL;

export const getTasks = async () => {
  const response = await fetch(`${url}/tasks`, {
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Failed to fetch tasks");

  const data = await response.json();

  return data.tasks.map(
    (task: { id: string; name: string; completed: boolean }) => ({
      id: String(task.id),
      title: String(task.name),
      completed: Boolean(task.completed),
    }),
  );
};

export const createNewTask = async (title: string) => {
  const response = await fetch(`${url}/tasks`, {
    headers: { "Content-Type": "application/json" },
    method: "POST",
    body: JSON.stringify({ name: title }),
  });

  if (!response.ok) throw new Error("Failed to create task");

  return await response.json();
};

export const updateTask = async (id: string, completed: boolean) => {
  const response = await fetch(`${url}/tasks/${id}`, {
    headers: { "Content-Type": "application/json" },
    method: "PATCH",
    body: JSON.stringify({ completed }),
  });

  if (!response.ok) throw new Error("Update failed");

  return await response.json();
};

export const deleteTask = async (id: string) => {
  const response = await fetch(`${url}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Delete failed");

  return { success: true };
};
