// src/app/components/sections/Projects.tsx
import Card3D from '../ui/Card3D';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration',
    technologies: ['Next.js', 'Stripe', 'MongoDB'],
    image: '/project1.jpg',
    link: '#',
  },
  // Add more projects
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <Card3D
            key={project.id}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <h3 className="text-xl font-semibold mt-4">{project.title}</h3>
            <p className="text-gray-600 mt-2">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href={project.link}
              className="block mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
            >
              View Project →
            </a>
          </Card3D>
        ))}
      </div>
    </section>
  );
}
