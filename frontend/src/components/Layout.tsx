import { useState, useEffect } from "react";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Header from "./Header";

// =================================
// TASK INTERFACE
// =================================

export interface Task {
    id: number;
    title: string;
    priority: string;
    status: string;
    dueDate: string;
    category: string;
}

// =================================
// TASK CONTEXT INTERFACE
// =================================

export interface TaskContext {
    tasks: Task[];

    addTask: (
        title: string,
        priority: string,
        dueDate: string,
        category: string
    ) => Promise<boolean>;

    editTask: (id: number, newTitle: string) => void;

    deleteTask: (id: number) => void;

    updateStatus: (id: number, newStatus: string) => void;

    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    inProgressTasks: number;
    progressPercentage: number;
}

// =================================
// BACKEND API URL
// =================================

const API_BASE_URL = (
    import.meta.env.VITE_API_URL ||
    "https://todoflow-backend-sdkc.onrender.com"
).replace(/\/+$/, "");

const API_URL = API_BASE_URL.endsWith("/tasks")
    ? API_BASE_URL
    : `${API_BASE_URL}/tasks`;

// =================================
// LAYOUT COMPONENT
// =================================

function Layout() {

    const [tasks, setTasks] = useState<Task[]>([]);

    // =================================
    // FETCH TASKS
    // =================================

    useEffect(() => {

        const fetchTasks = async () => {

            try {

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error(
                        `Failed to fetch tasks: ${response.status}`
                    );
                }

                const data: Task[] = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Invalid task data received");
                }

                setTasks(data);

            } catch (error) {

                console.error("Error fetching tasks:", error);

            }

        };

        fetchTasks();

    }, []);

    // =================================
    // ADD TASK
    // =================================

    const addTask = async (
        title: string,
        priority: string,
        dueDate: string,
        category: string
    ): Promise<boolean> => {

        try {

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    title,
                    priority,
                    dueDate,
                    category,
                    status: "Pending",
                }),

            });

            if (!response.ok) {

                const errorMessage = await response.text();

                throw new Error(
                    errorMessage || `Failed to add task: ${response.status}`
                );

            }

            const newTask: Task = await response.json();

            if (!newTask.id) {
                throw new Error("Invalid task response from server");
            }

            setTasks((previousTasks) => [
                ...previousTasks,
                newTask,
            ]);

            return true;

        } catch (error) {

            console.error("Error adding task:", error);

            return false;

        }

    };

    // =================================
    // EDIT TASK
    // =================================

    const editTask = async (
        id: number,
        newTitle: string
    ) => {

        try {

            const response = await fetch(`${API_URL}/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    title: newTitle,
                }),

            });

            if (!response.ok) {
                throw new Error("Failed to edit task");
            }

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task.id === id
                        ? { ...task, title: newTitle }
                        : task
                )
            );

        } catch (error) {

            console.error("Error editing task:", error);

        }

    };

    // =================================
    // DELETE TASK
    // =================================

    const deleteTask = async (id: number) => {

        try {

            const response = await fetch(`${API_URL}/${id}`, {

                method: "DELETE",

            });

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            setTasks((previousTasks) =>
                previousTasks.filter(
                    (task) => task.id !== id
                )
            );

        } catch (error) {

            console.error("Error deleting task:", error);

        }

    };

    // =================================
    // UPDATE TASK STATUS
    // =================================

    const updateStatus = async (
        id: number,
        newStatus: string
    ) => {

        try {

            const response = await fetch(`${API_URL}/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    status: newStatus,
                }),

            });

            if (!response.ok) {
                throw new Error("Failed to update task status");
            }

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task.id === id
                        ? { ...task, status: newStatus }
                        : task
                )
            );

        } catch (error) {

            console.error("Error updating task status:", error);

        }

    };

    // =================================
    // TASK STATISTICS
    // =================================

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    const progressPercentage =
        totalTasks === 0
            ? 0
            : Math.round(
                (completedTasks / totalTasks) * 100
            );

    // =================================
    // RETURN
    // =================================

    return (

        <div className="app">

            <Sidebar />

            <div className="main-content">

                <Header />

                <Outlet
                    context={{

                        tasks,

                        addTask,

                        editTask,

                        deleteTask,

                        updateStatus,

                        totalTasks,

                        completedTasks,

                        pendingTasks,

                        inProgressTasks,

                        progressPercentage,

                    }}
                />

            </div>

        </div>

    );

}

export default Layout;