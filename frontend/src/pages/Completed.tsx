import { useOutletContext, useNavigate } from "react-router";
import type { TaskContext } from "../components/Layout";

function Completed() {
    const navigate = useNavigate();

    const { tasks } = useOutletContext<TaskContext>();

    // Get only completed tasks
    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    );

    return (
        <div className="task-page">

            {/* Page Heading */}
            <div className="task-page-header">
                <h1>Completed Tasks</h1>
                <p>Great work! Here are the tasks you have completed.</p>
            </div>

            {/* Task Count */}
            <div className="task-count-card">
                <h2>{completedTasks.length}</h2>
                <p>Total Completed Tasks</p>
            </div>

            {/* Empty State */}
            {completedTasks.length === 0 ? (

                <div className="empty-state">

                    <div className="empty-state-icon">
                        🎯
                    </div>

                    <h2>No Completed Tasks Yet!</h2>

                    <p>
                        You haven't completed any tasks yet.
                    </p>

                    <p>
                        Complete a task to see it here.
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

                /* Display Completed Tasks */
                <div className="task-list">

                    {completedTasks.map((task) => (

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

                            <span className="task-status completed">
                                ✓ {task.status}
                            </span>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Completed;