import { useState } from "react";
import { motion } from "framer-motion";
import { projectsData } from "../../data/projectsData";
import ProjectCard from "./ProjectCard";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../ui/lightswind/dialog";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Map categories from data to filter options
  const categoryMap = {
    all: "all",
    frontend: "frontend",
    "full-stack": "full-stack",
    "in-progress": "in-progress",
  };

  // Filter out hidden projects first, then apply category filter
  const visibleProjects = projectsData.filter((p) => !p.hidden);
  const featuredProject =
    visibleProjects.find((p) => p.title === "IntellMeet") || visibleProjects[0];
  const gridProjects = visibleProjects
    .filter((p) => p !== featuredProject)
    .slice(0, 3);

  const filteredProjects = visibleProjects.filter((project) => {
    if (selectedCategory === "all") return true;
    return project.category === categoryMap[selectedCategory];
  });

  const categories = [
    { id: "all", label: "All" },
    { id: "full-stack", label: "Fullstack" },
    { id: "frontend", label: "Frontend" },
    { id: "in-progress", label: "In Progress" },
  ];

  return (
    <section id="projects" className="px-4 md:px-8 py-14 scroll-mt-24 border-t border-slate-200 dark:border-neutral-900">
      <div className="text-start mx-auto mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          My Projects
        </h2>
        <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 font-medium max-w-2xl">
          Here are some of the projects I'm proud of. Each one was a unique
          challenge and a great learning experience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {featuredProject && (
          <div className="md:col-span-2">
            <ProjectCard project={featuredProject} index={0} featured />
          </div>
        )}
        {gridProjects.map((project, index) => (
          <div key={project.title || index}>
            <ProjectCard project={project} index={index + 1} />
          </div>
        ))}
      </div>

      {/* Dialog modal*/}
      <div className="mt-10 w-full flex justify-center">
        <Dialog>
          {/* More Projects btn */}
          <DialogTrigger asChild>
            <button className="px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 rounded-lg border border-slate-300 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors duration-200 cursor-pointer">
              See more projects
            </button>
          </DialogTrigger>

          {/* ALL PROJECTS */}
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-neutral-100/80 dark:bg-neutral-800/80">
            <DialogHeader className="mb-4">
              <DialogTitle className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                MORE PROJECTS
              </DialogTitle>

              {/* Category Filters */}
              <div className="flex items-center justify-between border-b border-gray-500 dark:border-gray-400 pb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                        selectedCategory === category.id
                          ? "bg-blue-600 dark:bg-blue-500 text-white"
                          : "text-gray-900 dark:text-white hover:bg-slate-200 dark:hover:bg-neutral-700 border border-slate-300 dark:border-neutral-600"
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {filteredProjects.length} items
                </span>
              </div>
            </DialogHeader>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {filteredProjects.map((project, index) => (
                <div key={index}>
                  <ProjectCard project={project} index={index} />
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
