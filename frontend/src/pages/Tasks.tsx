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

    // Priority
    const [newPriority, setNewPriority] = useState("Medium");

    // Due Date
    const [newDueDate, setNewDueDate] = useState("");

    // Category
    const [newCategory, setNewCategory] = useState("Study");

    // Loading State
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Edit Task
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editedTitle, setEditedTitle] = useState("");

    // Search
    const [search, setSearch] = useState("");

    // Filter
    const [filter, setFilter] = useState("All");

    // Sorting
    const [sortBy, setSortBy] = useState("default");

    // =====================================
    // ADD TASK
    // =====================================

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (newTask.trim().length < 3) {
            alert("Task name must contain at least 3 characters!");
            return;
        }

        if (newDueDate === "") {
            alert("Please select a due date!");
            return;
        }

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        try {
            const success = await addTask(
                newTask.trim(),
                newPriority,
                newDueDate,
                newCategory
            );

            if (success) {
                setNewTask("");
                setNewPriority("Medium");
                setNewDueDate("");
                setNewCategory("Study");

                alert("Task added successfully!");
            } else {
                alert("Unable to save task. Please try again.");
            }

        } catch (error) {
            console.error("Error adding task:", error);
            alert("Something went wrong while adding the task.");

        } finally {
            setIsSubmitting(false);
        }
    }

    // =====================================
    // START EDITING
    // =====================================

    function startEditing(id: number, title: string) {
        setEditingId(id);
        setEditedTitle(title);
    }

    // =====================================
    // SAVE EDITED TASK
    // =====================================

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

    // =====================================
    // CANCEL EDITING
    // =====================================

    function cancelEditing() {
        setEditingId(null);
        setEditedTitle("");
    }

    // =====================================
    // SEARCH AND FILTER
    // =====================================

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || task.status === filter;

        return matchesSearch && matchesFilter;
    });

    // =====================================
    // SORT TASKS
    // =====================================

    const sortedTasks = [...filteredTasks].sort((a, b) => {
        if (sortBy === "name") {
            return a.title.localeCompare(b.title);
        }

        if (sortBy === "priority") {
            const priorityOrder: Record<string, number> = {
                High: 1,
                Medium: 2,
                Low: 3
            };

            return (
                (priorityOrder[a.priority] ?? 4) -
                (priorityOrder[b.priority] ?? 4)
            );
        }

        if (sortBy === "date") {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;

            return a.dueDate.localeCompare(b.dueDate);
        }

        return 0;
    });

    // =====================================
    // JSX
    // =====================================

    return (
        <div className="task-page">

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
                <button
                    type="button"
                    onClick={() => setFilter("All")}
                >
                    All
                </button>

                <button
                    type="button"
                    onClick={() => setFilter("Pending")}
                >
                    Pending
                </button>

                <button
                    type="button"
                    onClick={() => setFilter("In Progress")}
                >
                    In Progress
                </button>

                <button
                    type="button"
                    onClick={() => setFilter("Completed")}
                >
                    Completed
                </button>
            </div>

            {/* Sorting */}

            <div className="sort-section">
                <label>Sort Tasks:</label>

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

            <form
                className="add-task-section"
                onSubmit={handleSubmit}
            >
                <input
                    type="text"
                    placeholder="Enter a new task"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    disabled={isSubmitting}
                />

                <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                    disabled={isSubmitting}
                >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>

                <input
                    type="date"
                    value={newDueDate}
                    min={new Date().toLocaleDateString("en-CA")}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    disabled={isSubmitting}
                />

                <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    disabled={isSubmitting}
                >
                    <option value="Study">Study</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Other">Other</option>
                </select>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Saving..." : "Add Task"}
                </button>
            </form>

            {/* Task Count */}

            <h2>
                {filter === "All" ? "All Tasks" : `${filter} Tasks`}
                {" "}({sortedTasks.length})
            </h2>

            {/* Display Tasks */}

            {sortedTasks.length === 0 ? (
                <div className="empty-state">
                    <h2>No Matching Tasks Found!</h2>
                    <p>Try changing your search or filter.</p>
                </div>
            ) : (
                <div className="task-list">

                    {sortedTasks.map((task) => (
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

                                    <button
                                        type="button"
                                        onClick={saveTask}
                                    >
                                        Save
                                    </button>

                                    <button
                                        type="button"
                                        onClick={cancelEditing}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <h3>{task.title}</h3>
                            )}

                            <p>
                                <strong>Priority:</strong> {task.priority}
                            </p>

                            <p>
                                <strong>Due Date:</strong>{" "}
                                {task.dueDate || "Not set"}
                            </p>

                            <p>
                                <strong>Category:</strong>{" "}
                                {task.category || "Other"}
                            </p>

                            <p>
                                <strong>Status:</strong>
                            </p>

                            {/* Update Status */}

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
                                            startEditing(
                                                task.id,
                                                task.title
                                            )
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
                    ))}

                </div>
            )}

        </div>
    );
}

export default Tasks;