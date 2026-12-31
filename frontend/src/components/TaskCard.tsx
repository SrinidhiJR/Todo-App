import { useState } from "react";

interface TaskCardProps {
    id: number;
    title: string;
    priority: string;
    status: string;
    onDelete: (id: number) => void;
    onToggleComplete: (id: number) => void;
    onEdit: (id: number, newTitle: string) => void;
}

function TaskCard(props: TaskCardProps) {

    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(props.title);

    // Save Edited Task
    function saveTask() {

        if (editedTitle.trim() === "") {
            alert("Task name cannot be empty!");
            return;
        }

        props.onEdit(props.id, editedTitle.trim());
        setIsEditing(false);
    }

    // Start Editing
    function startEditing() {
        setEditedTitle(props.title);
        setIsEditing(true);
    }

    return (
        <div className="task-card">

            {/* Task Title */}
            {isEditing ? (

                <div>
                    <input
                        type="text"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                    />

                    <button onClick={saveTask}>
                        Save
                    </button>

                    <button onClick={() => setIsEditing(false)}>
                        Cancel
                    </button>
                </div>

            ) : (

                <h3>{props.title}</h3>

            )}

            <p>Priority: {props.priority}</p>

            <p>Status: {props.status}</p>

            {/* Mark Completed or Pending */}
            <button onClick={() => props.onToggleComplete(props.id)}>
                {props.status === "Completed"
                    ? "Mark Pending"
                    : "Mark Completed"}
            </button>

            {/* Edit Task */}
            <button onClick={startEditing}>
                Edit
            </button>

            {/* Delete Task */}
            <button
                onClick={() => props.onDelete(props.id)}
                className="delete-button"
            >
                Delete
            </button>

        </div>
    );
}

export default TaskCard;