import { useOutletContext, useNavigate } from "react-router";
import type { TaskContext } from "../components/Layout";

function InProgress() {

    const navigate = useNavigate();

    const { tasks } = useOutletContext<TaskContext>();

    // Get only In Progress tasks
    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    );

    return (

        <div className="task-page">

            {/* Page Heading */}

            <div className="task-page-header">

                <h1>In Progress Tasks</h1>

                <p>Tasks that you are currently working on.</p>

            </div>

            {/* Task Count */}

            <div className="task-count-card">

                <h2>{inProgressTasks.length}</h2>

                <p>Total Tasks In Progress</p>

            </div>

            {/* Empty State */}

            {inProgressTasks.length === 0 ? (

                <div className="empty-state">

                    <div className="empty-state-icon">
                        📋
                    </div>

                    <h2>No Tasks in Progress!</h2>

                    <p>
                        You haven't started working on any tasks yet.
                    </p>

                    <p>
                        Go to My Tasks and change a task status
                        to In Progress.
                    </p>

                    <button
                        type="button"
                        className="empty-state-button"
                        onClick={() => navigate("/tasks")}
                    >
                        Go to My Tasks
                    </button>

                </div>

            ) : (

                /* Display In Progress Tasks */

                <div className="task-list">

                    {inProgressTasks.map((task) => (

                        <div className="task-card" key={task.id}>

                            <h3>{task.title}</h3>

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

                            <span className="task-status in-progress">
                                {task.status}
                            </span>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default InProgress;