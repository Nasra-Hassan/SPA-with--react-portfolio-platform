import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Portfolio Website",
      description: "Modern React portfolio",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  // Add new project
  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  // Filter projects dynamically
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="max-w-6xl mx-auto p-6">
        <ProjectForm addProject={addProject} />

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <ProjectList projects={filteredProjects} />
      </div>
    </div>
  );
}

export default App;