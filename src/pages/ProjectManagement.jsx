import { useState } from "react";
import { Plus } from "lucide-react";
import Navbar from "../components/Navbar";
import ProjectsList from "../components/projects/ProjectsList";
import CreateProjectForm from "../components/projects/CreateProjectForm";

function ProjectManagement() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <Navbar />

      <div className="bg-main min-h-screen w-full p-6">
        <h1 className="relative top-2 text-white text-3xl font-bold">
          Project Management
        </h1>
         <p className="text-sm text-gray-200 relative top-3">
          Manage, assign and track your Projects.
        </p>

        <div className="flex justify-end">
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 border border-purple-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition relative bottom-8"
          >
            <Plus size={18} />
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
