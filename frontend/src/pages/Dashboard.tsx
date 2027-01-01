import { useOutletContext, useNavigate } from "react-router";
import type { TaskContext } from "../components/Layout";

function Dashboard() {

    const navigate = useNavigate();

    const {
        tasks,
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        progressPercentage
    } = useOutletContext<TaskContext>();

    // Get the 5 most recently added tasks
    const recentTasks = [...tasks]
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

    return (

        <div className="dashboard">

            <h1>Dashboard</h1>

            <p>Welcome to TaskFlow!</p>

            {/* Task Statistics */}

            <div className="dashboard-stats">

                <div className="task-card total-card">
                    <h3>Total Tasks</h3>
                    <h2>{totalTasks}</h2>
                </div>

                <div className="task-card pending-card">
                    <h3>Pending Tasks</h3>
                    <h2>{pendingTasks}</h2>
                </div>

                <div className="task-card progress-card">
                    <h3>In Progress</h3>
                    <h2>{inProgressTasks}</h2>
                </div>

                <div className="task-card completed-card">
                    <h3>Completed</h3>
                    <h2>{completedTasks}</h2>
                </div>

            </div>

            {/* Progress Section */}

            <div className="progress-section">

                <h2>Task Completion Progress</h2>

                <p>{progressPercentage}% Completed</p>

                <div className="progress-bar">

                    <div
                        className="progress-fill"
                        style={{
                            width: `${progressPercentage}%`
                        }}
                    />

                </div>

                {/* Progress Summary */}

                <div className="progress-summary">

                    <span>
                        {completedTasks} out of {totalTasks} tasks completed
                    </span>

                    <span>
                        {totalTasks - completedTasks} remaining
                    </span>

                </div>

            </div>

            {/* Recent Tasks Section */}

            <div className="recent-tasks-section">

                <h2>Recent Tasks</h2>

                {recentTasks.length === 0 ? (

                    <p>No tasks available. Add your first task!</p>

                ) : (

                    <div className="recent-tasks-list">

                        {recentTasks.map((task) => (

                            <div
                                className="recent-task-card"
                                key={task.id}
                            >

                                <div>

                                    <h3>{task.title}</h3>

                                    <p>{task.category}</p>

                                </div>

                                <span
                                    className={`task-status ${task.status
                                        .toLowerCase()
                                        .replace(" ", "-")}`}
                                >
                                    {task.status}
                                </span>

                            </div>

                        ))}

                    </div>

                )}

                {/* View All Tasks Button */}

                <button
                    className="view-all-btn"
                    onClick={() => navigate("/tasks")}
                >
                    View All Tasks →
                </button>

            </div>

        </div>

    );

}

export default Dashboard;