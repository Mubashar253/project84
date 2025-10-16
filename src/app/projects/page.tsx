export default function ProjectsPage() {
  const projects = [
    {
      title: "AI Assistant",
      link: "https://your-ai-project-link-1.com",
    },
    {
      title: "Machine Learning Dashboard",
      link: "https://your-ai-project-link-2.com",
    },
    {
      title: "Smart Vision App",
      link: "https://your-ai-project-link-3.com",
    },
    {
      title: "AI SaaS Platform",
      link: "https://your-ai-project-link-4.com",
    },
  ];

  return (
    <section className="space-y-8">
      <h1 className="text-4xl font-bold text-blue-700">Our Projects</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="block bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition hover:-translate-y-1"
          >
            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              {project.title}
            </h2>
            <p className="text-gray-600 underline">View Project →</p>
          </a>
        ))}
      </div>
    </section>
  );
}
