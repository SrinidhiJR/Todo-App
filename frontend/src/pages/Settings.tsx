import { useState, useEffect } from "react";

function Settings() {

    const [userName, setUserName] = useState(
        localStorage.getItem("userName") || "TaskFlow User"
    );

    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("darkMode") === "true"
    );

    const [notifications, setNotifications] = useState(
        localStorage.getItem("notifications") !== "false"
    );

    const [defaultPriority, setDefaultPriority] = useState(
        localStorage.getItem("defaultPriority") || "Medium"
    );

    // Automatically save settings whenever they change

    useEffect(() => {

        localStorage.setItem("userName", userName);
        localStorage.setItem("darkMode", String(darkMode));
        localStorage.setItem("notifications", String(notifications));
        localStorage.setItem("defaultPriority", defaultPriority);

        // Apply dark mode immediately

        document.body.classList.toggle("dark-mode", darkMode);

    }, [userName, darkMode, notifications, defaultPriority]);

    return (

        <div className="settings-page">

            <h1>Settings</h1>

            <p className="settings-subtitle">
                Customize your TaskFlow application preferences.
            </p>

            {/* Profile Settings */}

            <div className="settings-card">

                <h2>Profile Settings</h2>

                <div className="settings-item">

                    <div>
                        <h3>User Name</h3>
                        <p>Change your display name.</p>
                    </div>

                    <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Enter your name"
                    />

                </div>

            </div>

            {/* Appearance Settings */}

            <div className="settings-card">

                <h2>Appearance</h2>

                <div className="settings-item">

                    <div>
                        <h3>Dark Mode</h3>
                        <p>Enable or disable dark mode.</p>
                    </div>

                    <label className="settings-switch">

                        <input
                            type="checkbox"
                            checked={darkMode}
                            onChange={(e) => setDarkMode(e.target.checked)}
                        />

                        <span className="settings-slider"></span>

                    </label>

                </div>

            </div>

            {/* Task Preferences */}

            <div className="settings-card">

                <h2>Task Preferences</h2>

                <div className="settings-item">

                    <div>
                        <h3>Default Task Priority</h3>
                        <p>Select the default priority for new tasks.</p>
                    </div>

                    <select
                        value={defaultPriority}
                        onChange={(e) => setDefaultPriority(e.target.value)}
                    >

                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>

                    </select>

                </div>

            </div>

            {/* Notification Settings */}

            <div className="settings-card">

                <h2>Notifications</h2>

                <div className="settings-item">

                    <div>
                        <h3>Enable Notifications</h3>
                        <p>Manage your notification preference.</p>
                    </div>

                    <label className="settings-switch">

                        <input
                            type="checkbox"
                            checked={notifications}
                            onChange={(e) => setNotifications(e.target.checked)}
                        />

                        <span className="settings-slider"></span>

                    </label>

                </div>

            </div>

            {/* About TaskFlow */}

            <div className="settings-card">

                <h2>About TaskFlow</h2>

                <p>
                    TaskFlow helps you organize, manage and track
                    your daily tasks efficiently.
                </p>

                <p className="app-version">
                    Version 1.0.0
                </p>

            </div>

        </div>

    );

}

export default Settings;