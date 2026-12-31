import { useOutletContext } from "react-router";
import type { TaskContext } from "../components/Layout";

function Dashboard() {

    const { tasks } = useOutletContext<TaskContext>();

    // Total Tasks
    const totalTasks = tasks.length;

    // Completed Tasks
    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    // Pending Tasks
    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    // In Progress Tasks
    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    // Calculate Completion Percentage
    const completionPercentage = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    return (

        <div>

            <h1>Dashboard</h1>

            <p>Welcome to TaskFlow!</p>

            {/* Task Statistics */}

            <div className="dashboard-stats">

                <div className="task-card">
                    <h3>Total Tasks</h3>
                    <h2>{totalTasks}</h2>
                </div>

                <div className="task-card">
                    <h3>Pending Tasks</h3>
                    <h2>{pendingTasks}</h2>
                </div>

                <div className="task-card">
                    <h3>In Progress</h3>
                    <h2>{inProgressTasks}</h2>
                </div>

                <div className="task-card">
                    <h3>Completed</h3>
                    <h2>{completedTasks}</h2>
                </div>

            </div>

            {/* Progress Section */}

            <div className="progress-section">

                <h2>Task Completion Progress</h2>

                <p>{completionPercentage}% Completed</p>

                <div className="progress-bar">

                    <div
                        className="progress-fill"
                        style={{
                            width: `${completionPercentage}%`
                        }}
                    >

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Dashboard;