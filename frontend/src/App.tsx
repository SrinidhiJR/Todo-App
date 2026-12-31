import { BrowserRouter, Routes, Route } from "react-router";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import InProgress from "./pages/InProgress";
import Completed from "./pages/Completed";
import Settings from "./pages/Settings";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Layout />}>

                    <Route index element={<Dashboard />} />

                    <Route path="tasks" element={<Tasks />} />

                    <Route path="in-progress" element={<InProgress />} />

                    <Route path="completed" element={<Completed />} />

                    <Route path="settings" element={<Settings />} />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;