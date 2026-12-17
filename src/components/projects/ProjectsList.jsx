
import { useProjects } from "../../hooks/useProjects";


function ProjectsList() {
  const {
    data: projects = [],
    isLoading,
    isError,
    error,
  } = useProjects();

  if (isLoading) {
    return <p>Loading projects...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h2>Projects</h2>

      {projects.length === 0 ? (
        <p>No projects found yet.</p>
      ) : (
        projects.map((project) => (
          <div key={project.id}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p>{project.status}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ProjectsList;
