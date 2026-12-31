import { useOutletContext } from "react-router";
import type { TaskContext } from "../components/Layout";

function InProgress() {

    const { tasks } = useOutletContext<TaskContext>();

    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    );

    return (
        <div>
            <h1>In Progress Tasks</h1>

            <p>Total: {inProgressTasks.length}</p>

            {inProgressTasks.length === 0 ? (
                <p>No tasks in progress.</p>
            ) : (
                inProgressTasks.map((task) => (
                    <div className="task-card" key={task.id}>
                        <h3>{task.title}</h3>
                        <p>Priority: {task.priority}</p>
                        <p>Status: {task.status}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default InProgress;