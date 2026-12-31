import { useState, type FormEvent } from "react";
import { useOutletContext } from "react-router";

import type { TaskContext } from "../components/Layout";

function Tasks() {

    const {
        tasks,
        addTask,
        editTask,
        deleteTask,
        updateStatus
    } = useOutletContext<TaskContext>();

    // New Task
    const [newTask, setNewTask] = useState("");

    // New Task Priority
    const [newPriority, setNewPriority] = useState("Medium");

    // New Task Due Date
    const [newDueDate, setNewDueDate] = useState("");

    // New Task Category
    const [newCategory, setNewCategory] = useState("Study");

    // Edit Task
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editedTitle, setEditedTitle] = useState("");

    // Search
    const [search, setSearch] = useState("");

    // Status Filter
    const [filter, setFilter] = useState("All");

    // Sorting
    const [sortBy, setSortBy] = useState("default");

    // Add Task
    function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        if (newTask.trim().length < 3) {
            alert("Task name must contain at least 3 characters!");
            return;
        }

        if (newDueDate === "") {
            alert("Please select a due date!");
            return;
        }

        addTask(
            newTask.trim(),
            newPriority,
            newDueDate,
            newCategory
        );

        setNewTask("");
        setNewPriority("Medium");
        setNewDueDate("");
        setNewCategory("Study");
    }

    // Start Editing
    function startEditing(id: number, title: string) {

        setEditingId(id);
        setEditedTitle(title);
    }

    // Save Edited Task
    function saveTask() {

        if (editedTitle.trim().length < 3) {
            alert("Task name must contain at least 3 characters!");
            return;
        }

        if (editingId !== null) {
            editTask(editingId, editedTitle.trim());
        }

        setEditingId(null);
        setEditedTitle("");
    }

    // Cancel Editing
    function cancelEditing() {

        setEditingId(null);
        setEditedTitle("");
    }

    // Search and Filter
    const filteredTasks = tasks.filter((task) => {

        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || task.status === filter;

        return matchesSearch && matchesFilter;
    });

    // Sort Tasks
    const sortedTasks = [...filteredTasks].sort((a, b) => {

        // Sort by Name
        if (sortBy === "name") {
            return a.title.localeCompare(b.title);
        }

        // Sort by Priority
        if (sortBy === "priority") {

            const priorityOrder: Record<string, number> = {
                High: 1,
                Medium: 2,
                Low: 3
            };

            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }

        // Sort by Due Date
        if (sortBy === "date") {

            // Tasks without dates go last
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;

            return a.dueDate.localeCompare(b.dueDate);
        }

        return 0;
    });

    return (

        <div>

            <h1>My Tasks</h1>

            {/* Search Tasks */}

            <div className="search-section">

                <input
                    type="text"
                    placeholder="Search your tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {/* Filter Tasks */}

            <div className="filter-section">

                <button type="button" onClick={() => setFilter("All")}>
                    All
                </button>

                <button type="button" onClick={() => setFilter("Pending")}>
                    Pending
                </button>

                <button type="button" onClick={() => setFilter("In Progress")}>
                    In Progress
                </button>

                <button type="button" onClick={() => setFilter("Completed")}>
                    Completed
                </button>

            </div>

            {/* Sorting */}

            <div className="sort-section">

                <label>Sort Tasks: </label>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >

                    <option value="default">Default</option>

                    <option value="name">Name (A-Z)</option>

                    <option value="priority">Priority (High-Low)</option>

                    <option value="date">Due Date (Earliest First)</option>

                </select>

            </div>

            {/* Add Task Form */}

            <form onSubmit={handleSubmit}>

                {/* Task Name */}

                <input
                    type="text"
                    placeholder="Enter a new task"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />

                {/* Priority */}

                <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>

                {/* Due Date */}

                <input
                    type="date"
                    value={newDueDate}
                    min={new Date().toLocaleDateString("en-CA")}
                    onChange={(e) => setNewDueDate(e.target.value)}
                />

                {/* Category */}

                <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                >
                    <option value="Study">Study</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Other">Other</option>
                </select>

                <button type="submit">
                    Add Task
                </button>

            </form>

            {/* Task Count */}

            <h2>
                {filter === "All" ? "All Tasks" : `${filter} Tasks`}
                {" "}({sortedTasks.length})
            </h2>

            {/* Display Tasks */}

            {sortedTasks.length === 0 ? (

                <p>No matching tasks found!</p>

            ) : (

                sortedTasks.map((task) => (

                    <div className="task-card" key={task.id}>

                        {/* Edit Task */}

                        {editingId === task.id ? (

                            <div>

                                <input
                                    type="text"
                                    value={editedTitle}
                                    onChange={(e) =>
                                        setEditedTitle(e.target.value)
                                    }
                                />

                                <button type="button" onClick={saveTask}>
                                    Save
                                </button>

                                <button type="button" onClick={cancelEditing}>
                                    Cancel
                                </button>

                            </div>

                        ) : (

                            <h3>{task.title}</h3>

                        )}

                        {/* Priority */}

                        <p>Priority: {task.priority}</p>

                        {/* Due Date */}

                        <p>Due Date: {task.dueDate || "Not set"}</p>

                        {/* Category */}

                        <p>Category: {task.category || "Other"}</p>

                        {/* Status */}

                        <p>Status:</p>

                        <select
                            value={task.status}
                            onChange={(e) =>
                                updateStatus(task.id, e.target.value)
                            }
                        >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>

                        {/* Edit and Delete */}

                        {editingId !== task.id && (

                            <>

                                <button
                                    type="button"
                                    onClick={() =>
                                        startEditing(task.id, task.title)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        deleteTask(task.id)
                                    }
                                >
                                    Delete
                                </button>

                            </>

                        )}

                    </div>

                ))

            )}

        </div>

    );
}

export default Tasks;