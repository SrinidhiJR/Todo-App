import { NavLink } from "react-router";

function Sidebar() {
    return (
        <aside className="sidebar">

            <h2>TaskFlow</h2>

            <nav>
                <ul>

                    <li>
                        <NavLink to="/" end>
                            Dashboard
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/tasks">
                            My Tasks
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/in-progress">
                            In Progress
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/completed">
                            Completed
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/settings">
                            Settings
                        </NavLink>
                    </li>

                </ul>
            </nav>

        </aside>
    );
}

export default Sidebar;