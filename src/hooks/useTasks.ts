import { useEffect, useMemo, useState } from "react";
import loadStoredTasks from "../loadTasks";

export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

export function useTasks(userId?: string) {
  const [tasksByUser, setTasksByUser] = useState<Record<string, Task[]>>({});

  const tasks = useMemo(() => {
    if (!userId) {
      return [];
    }

    return tasksByUser[userId] ?? loadStoredTasks(userId);
  }, [tasksByUser, userId]);

  useEffect(() => {
    if (!userId) {
      return;
    }

    const currentTasks = tasksByUser[userId] ?? loadStoredTasks(userId);
    localStorage.setItem(`tasks_${userId}`, JSON.stringify(currentTasks));
  }, [tasks, tasksByUser, userId]);

  const updateTasksForCurrentUser = (updater: (prevTasks: Task[]) => Task[]) => {
    if (!userId) {
      return;
    }

    setTasksByUser((prevTasksByUser) => {
      const previousTasks = prevTasksByUser[userId] ?? loadStoredTasks(userId);
      const nextTasks = updater(previousTasks);

      return {
        ...prevTasksByUser,
        [userId]: nextTasks,
      };
    });
  };

  const addTask = (title: string, description: string, date: string) => {
    if (!userId) {
      console.warn("addTask rejected: User must be signed in to add tasks.");
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      date,
      completed: false,
    };

    updateTasksForCurrentUser((prevTasks) => [...prevTasks, newTask]);
  };

  const editTask = (
    id: string,
    newTitle: string,
    newDescription: string,
    newdate: string,
  ) => {
    if (!userId) {
      console.warn("editTask rejected: User must be signed in to edit tasks.");
      return;
    }

    updateTasksForCurrentUser((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: newTitle,
              description: newDescription,
              date: newdate,
            }
          : task,
      ),
    );
  };

  const deleteTask = (id: string) => {
    if (!userId) {
      console.warn("deleteTask rejected: User must be signed in to delete tasks.");
      return;
    }

    updateTasksForCurrentUser((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const completeTask = (id: string) => {
    if (!userId) {
      console.warn("completeTask rejected: User must be signed in to complete tasks.");
      return;
    }

    updateTasksForCurrentUser((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return {
    tasks,
    addTask,
    editTask,
    deleteTask,
    completeTask,
  };
}

export default useTasks;
