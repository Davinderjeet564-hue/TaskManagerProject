import React, { useContext, useState } from 'react'
import Footer from './components/Footer'
import PageShell from './components/PageShell'
import Header from './components/Header'
import ShowAllTasks from './components/ShowAllTasks'
import ModalForm from './components/ModalForm'
import { useAuth } from './context/AuthContext'
import { type Task } from './hooks/useTasks'
import { taskContext } from './context/TaskContext'


interface AllTasksProps {
  searchedTasks: Task[];
  searchValue: string;
  isSearching: boolean;
  setIsSearching: (value: boolean) => void;
  setSearchValue: (value: string) => void;
  searchTasks: (value: string) => void;
  setIsAddTaskModalOpen: (value: boolean) => void;
  onOpenAuthModal?: () => void;
}

function AllTasks({searchedTasks, searchValue, isSearching, setIsSearching, setSearchValue, searchTasks, setIsAddTaskModalOpen, onOpenAuthModal}: AllTasksProps) {
    const {user, isAuthModalOpen, setIsAuthModalOpen} = useAuth()
    const {tasks} = useContext(taskContext)
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
    };
    return (
    
          <PageShell>
            <Header
              onOpenAuthModal={() => setIsAuthModalOpen(true)}
            />
            {user && isModalOpen && (
              <ModalForm
                editingTask={editingTask}
                taskId={editingTask?.id || ""}
                handleCloseModal={handleCloseModal}
              />
            )}
            <div className="flex flex-col items-center gap-5 mt-4 px-4 sm:px-6 w-full mx-auto">
              <ShowAllTasks
                searchedTasks={searchedTasks}
                searchValue={searchValue}
                setSearchValue={setSearchValue}
                isSearching={isSearching}
                setIsSearching={setIsSearching}
                searchTasks={searchTasks}
                setEditingTask={setEditingTask}
                setIsAddTaskModalOpen={setIsModalOpen}
                onOpenAuthModal={() => setIsAuthModalOpen(true)}
              />
              <Footer />
            </div>
          </PageShell>
        
)
}

export default AllTasks