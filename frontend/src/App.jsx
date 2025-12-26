import { Link, Route, BrowserRouter, Routes, useLocation} from "react-router-dom"
import Welcome from "./components/Welcome"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Navbar from "./components/Navbar"
import Login from "./pages/Login";
import Register from "./pages/register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute"
import Projects from "./pages/Projects";
import AddProject from "./pages/AddProject";
import EditProject from "./pages/EditProject";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import ProjectDetails from "./pages/ProjectDetails"
import { ToastContainer } from "react-toastify";

function AppContent() {
  const location = useLocation();

  const hideNavbar = location.pathname === "/dashboard";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/projects" element={
          <ProtectedRoute>
            <Projects />
          </ProtectedRoute>} />

          <Route path="/project/add" element={
          <ProtectedRoute>
            <AddProject />
          </ProtectedRoute>} />

          <Route path="/project/edit/:id" element={
          <ProtectedRoute>
            <EditProject />
          </ProtectedRoute>} />

          <Route path="/tasks" element={
          <ProtectedRoute>
            <Tasks />
          </ProtectedRoute>} />

          <Route path="/task/add" element={
          <ProtectedRoute>
            <AddTask />
          </ProtectedRoute>} />

          <Route path="/task/edit/:id" element={
          <ProtectedRoute>
            <EditTask />
          </ProtectedRoute>} />

          <Route path="/project-details/:id" element={
          <ProtectedRoute>
            <ProjectDetails />
          </ProtectedRoute>} />
      </Routes>

      <ToastContainer position="top-right" autoClose={4000} hiddenProgressBar />
    </>
  );
}


function App() {
  return (
    <>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </>
  )
}

export default App;

// Components are like div elements, which means they are block elements.
// <Welcome name="Elkhan" surname="Mammadov"/> 
// <Welcome name="Elkhan" surname="Mammadov"/>