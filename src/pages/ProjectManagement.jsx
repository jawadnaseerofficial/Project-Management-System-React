import { useState } from "react";
import Navbar from "../components/Navbar";
import ProjectsList from "../components/projects/ProjectsList";
import CreateProjectForm from "../components/projects/CreateProjectForm";

function ProjectManagement() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <Navbar />

      <div className="bg-main min-h-screen w-full p-6">
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setShowForm(true)}
            className="font-bold text-white tracking-wider w-[9rem] h-[3rem] bg-purple-600 hover:bg-purple-700 text-[14px] shadow-md border border-purple-700 rounded-xl cursor-pointer"
          >
            New Project
          </button>
        </div>

        <ProjectsList />
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <CreateProjectForm onClose={() => setShowForm(false)} />
        </div>
      )}
    </>
  );
}

export default ProjectManagement;
