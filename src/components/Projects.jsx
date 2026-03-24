import { Github, ExternalLink } from 'lucide-react';
const projects = [
  {
    title: "Learning Management System",
    description:
      "A full-stack web application with role-based authentication for students and mentors. Built secure login using password hashing and session management.",
    tech: "PHP, MySQL, HTML, CSS",
    githubLink: "https://github.com/HariPriya-2004/php_project/tree/master",
    liveLink: "https://phpproject524.infinityfreeapp.com/",
  },
  {
    title: "Automated Data Pipeline",
    description:
      "An ETL pipeline to extract telecom data from Kaggle, process it using Pandas, and store it in PostgreSQL with automated workflow execution.",
    tech: "Python, Pandas, PostgreSQL, AWS S3",
    githubLink: "#",
    // no liveLink → fine
  },
];


const Projects = () => {
  return (
    <section id="projects" className="py-16 bg-white px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
          <div key={index} className="group bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-indigo-300 transition-all">
  
  <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-600 transition-colors">
    {project.title}
  </h3>

  <p className="text-gray-700 mb-2">
    {project.description}
  </p>

  <p className="text-sm text-indigo-600 mb-4">
    {project.tech}
  </p>

  <div className="flex gap-4">
    <a
      href={project.githubLink}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
    >
      <Github className="mr-2" size={18} /> Code
    </a>

    {project.liveLink && (
      <a
        href={project.liveLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-green-600 hover:text-green-800 font-medium"
      >
        <ExternalLink className="mr-2" size={18} /> Live
      </a>
    )}
  </div>

</div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;