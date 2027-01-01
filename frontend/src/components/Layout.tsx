import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router";

// Task Interface
export interface Task {
    id: number;
    title: string;
    priority: string;
    status: string;
    dueDate: string;
    category: string;
}

// Task Context Interface
export interface TaskContext {
    tasks: Task[];

    addTask: (
        title: string,
        priority: string,
        dueDate: string,
        category: string
    ) => void;

    editTask: (id: number, newTitle: string) => void;

    deleteTask: (id: number) => void;

    updateStatus: (id: number, newStatus: string) => void;
}

// API URL
const API_URL = import.meta.env.VITE_API_URL || "https://todoflow-backend-sdkc.onrender.com";

function Layout() {

    const [tasks, setTasks] = useState<Task[]>([]);

    // Fetch Tasks
    useEffect(() => {

        async function fetchTasks() {

            try {

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Failed to fetch tasks");
                }

                const data = await response.json();

                setTasks(
                    data.map((task: Task) => ({
                        ...task,
                        dueDate: task.dueDate || "",
                        category: task.category || "Other"
                    }))
                );

            } catch (error) {

                console.error("Error fetching tasks:", error);

            }
        }

        fetchTasks();

    }, []);

    // Add Task
    async function addTask(
        title: string,
        priority: string,
        dueDate: string,
        category: string
    ) {

        try {

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title,
                    priority,
                    status: "Pending",
                    dueDate,
                    category
                })

            });

            if (!response.ok) {
                throw new Error("Failed to add task");
            }

            const newTask = await response.json();

            setTasks((previousTasks) => [
                ...previousTasks,
                {
                    ...newTask,
                    dueDate: newTask.dueDate || "",
                    category: newTask.category || "Other"
                }
            ]);

        } catch (error) {

            console.error("Error adding task:", error);

            alert("Unable to add task. Please try again.");

        }
    }

    // Edit Task
    async function editTask(id: number, newTitle: string) {

        try {

            const response = await fetch(`${API_URL}/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: newTitle
                })

            });

            if (!response.ok) {
                throw new Error("Failed to update task");
            }

            const updatedTask = await response.json();

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task.id === id
                        ? {
                            ...updatedTask,
                            dueDate: updatedTask.dueDate || "",
                            category: updatedTask.category || "Other"
                        }
                        : task
                )
            );

        } catch (error) {

            console.error("Error editing task:", error);

            alert("Unable to edit task.");

        }
    }

    // Delete Task
    async function deleteTask(id: number) {

        try {

            const response = await fetch(`${API_URL}/${id}`, {

                method: "DELETE"

            });

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            setTasks((previousTasks) =>
                previousTasks.filter((task) => task.id !== id)
            );

        } catch (error) {

            console.error("Error deleting task:", error);

            alert("Unable to delete task.");

        }
    }

    // Update Task Status
    async function updateStatus(id: number, newStatus: string) {

        try {

            const response = await fetch(`${API_URL}/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: newStatus
                })

            });

            if (!response.ok) {
                throw new Error("Failed to update status");
            }

            const updatedTask = await response.json();

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task.id === id
                        ? {
                            ...updatedTask,
                            dueDate: updatedTask.dueDate || "",
                            category: updatedTask.category || "Other"
                        }
                        : task
                )
            );

        } catch (error) {

            console.error("Error updating status:", error);

            alert("Unable to update task status.");

        }
    }

    return (

        <div className="app">

            <Sidebar />

            <main className="main-content">

                <Header />

                <Outlet
                    context={{
                        tasks,
                        addTask,
                        editTask,
                        deleteTask,
                        updateStatus
                    }}
                />

            </main>

        </div>
    );
}

export default Layout;