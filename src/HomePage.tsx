import React, { useContext, useRef } from 'react'
import { useAuth } from './context/AuthContext';
import useRequireAuth from './hooks/useRequireAuth';
import { type Task } from './hooks/useTasks';
import { taskContext } from './context/TaskContext';
import { useState } from 'react';
import PageShell from './components/PageShell';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ShowRecentTasks from './components/ShowRecentTasks';
import Footer from './components/Footer';
import EmptyState from './components/EmptyState';
import ModalForm from './components/ModalForm';


function HomePage() {
  const { user, isAuthModalOpen, setIsAuthModalOpen } = useAuth();
  const requireAuth = useRequireAuth();
  const { tasks } = useContext(taskContext);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchedTasks, setSearchedTasks] = useState<Task[]>([]);
  const [searchValue, setSearchValue] = useState<string>("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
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
          <PageShell>
            <Header onOpenAuthModal={() => setIsAuthModalOpen(true)} />
            <div className="flex flex-row justify-end items-center gap-5 mt-4 ">
              <div className="relative w-full max-w-md mx-auto mt-12 px-4">
                <SearchBar
                  inputRef={inputRef}
                  searchValue={searchValue}
                  setSearchValue={setSearchValue}
                  setIsSearching={setIsSearching}
                  searchTasks={searchTasks}
                />
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-5 mt-12 mb-8">
              <button
                onClick={() => {
                  requireAuth(() => setIsModalOpen(true));
                }}
                title="Add Task"
                className="w-32 text-md mt-4 ml-4 bg-blue-500 hover:bg-blue-700 text-white dark:text-gray-100 font-bold py-2 px-4 rounded-xl cursor-pointer transition-colors"
              >
                Add Task
              </button>
            </div>
            {user && isModalOpen && (
              <ModalForm
                editingTask={editingTask}
                taskId={editingTask?.id || ""}
                handleCloseModal={handleCloseModal}
              />
            )}

            {tasks.length > 0 ? (
              <ShowRecentTasks
                searchValue={searchValue}
                setEditingTask={setEditingTask}
                isSearching={isSearching}
                searchedTasks={searchedTasks}
                setIsModalOpen={setIsModalOpen}
                onOpenAuthModal={() => setIsAuthModalOpen(true)}
              />
            ) : user && editingTask ? (
              <ModalForm
                editingTask={editingTask}
                taskId={editingTask.id}
                handleCloseModal={handleCloseModal}
              />
            ) : (
              <EmptyState />
            )}
            <Footer />
          </PageShell>
  )
}

export default HomePage