function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {project.title}
        </h2>

        <p className="text-gray-600 mt-2">
          {project.description}
        </p>
      </div>
    </div>
  );
}

export default ProjectCard;