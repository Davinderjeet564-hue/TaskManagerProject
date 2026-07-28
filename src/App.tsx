import { useState, useEffect, useRef } from "react";
import themeContext from "./themeContext";
import AuthModal from "./components/AuthModal";
import { useAuth } from "./context/AuthContext";
import { useTasks, type Task } from "./hooks/useTasks";
import { taskContext } from "./context/TaskContext";
import useRequireAuth from "./hooks/useRequireAuth";
import { Routes, Route, Navigate } from "react-router";
import HomePage from "./HomePage";
import AllTasks from "./AllTasksPage";

export type { Task };

function App() {
  const { user, isAuthModalOpen, setIsAuthModalOpen } = useAuth();
  const requireAuth = useRequireAuth();
  const { tasks, addTask, editTask, deleteTask, completeTask } = useTasks(user?.id);

  const [theme, setTheme] = useState<string>(
    localStorage.getItem("theme") || "light",
  );
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchedTasks, setSearchedTasks] = useState<Task[]>([]);
  const [searchValue, setSearchValue] = useState<string>("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.transition = "all 0.3s ease";

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const searchTasks = (value: string) => {
    setSearchedTasks(
      tasks.filter((task) =>
        task.title.toLowerCase().includes(value.toLowerCase()),
      ),
    );
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <themeContext.Provider value={{ theme, setTheme }}>
      <taskContext.Provider value={{ tasks, addTask, editTask, deleteTask, completeTask }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/allTasks"
            element={
              <AllTasks
                searchedTasks={searchedTasks}
                searchValue={searchValue}
                isSearching={isSearching}
                setIsSearching={setIsSearching}
                setSearchValue={setSearchValue}
                searchTasks={searchTasks}
                setIsAddTaskModalOpen={setIsModalOpen}
                onOpenAuthModal={() => setIsAuthModalOpen(true)}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
      </taskContext.Provider>
    </themeContext.Provider>
  );
}

export default App;