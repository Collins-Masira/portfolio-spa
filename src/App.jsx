import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import Footer from "./components/Footer";

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Portfolio Website",
      description: "Built using React and CSS",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      link: "https://github.com/Collins-Masira/portfolio.git"
    },
    {
      id: 2,
      title: "E-commerce App",
      description: "Online shopping application",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
      link: "https://example.com"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  function addProject(project) {
    const newProject = {
      ...project,
      id: Date.now()
    };

    setProjects([...projects, newProject]);
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <Header />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProjectForm addProject={addProject} />

      <ProjectList projects={filteredProjects} />

      <Footer />
    </div>
  );
}

export default App;