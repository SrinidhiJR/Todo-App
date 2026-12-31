import { useOutletContext } from "react-router";
import type { TaskContext } from "../components/Layout";

function Completed() {

    const { tasks } = useOutletContext<TaskContext>();

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    );

    return (
        <div>
            <h1>Completed Tasks</h1>

            <p>Total: {completedTasks.length}</p>

            {completedTasks.length === 0 ? (
                <p>No completed tasks.</p>
            ) : (
                completedTasks.map((task) => (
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

export default Completed;