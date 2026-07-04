import { motion } from "framer-motion";
import portfolioData from "../data/portfolioData";

const FeaturedProject = () => {
  const project = portfolioData.projects[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-16"
    >
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-10 text-white shadow-2xl">

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
            🚀 Featured Project
          </span>

          <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-200">
            🟢 {project.status}
          </span>
        </div>

        <h2 className="mt-6 text-4xl font-bold">
          {project.name}
        </h2>

        <p className="mt-2 text-blue-200 font-medium">
  📅 {project.duration}
</p>

        <p className="mt-2 text-lg font-semibold text-blue-100">
          {project.role}
        </p>

        <p className="mt-2 text-xl text-blue-100">
          {project.tagline}
        </p>

        <p className="mt-6 max-w-4xl leading-8 text-blue-50">
          {project.shortDescription}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">

  <div className="rounded-xl bg-white/10 p-4 text-center">
    <h3 className="text-2xl font-bold">15+</h3>
    <p className="mt-1 text-sm text-blue-100">
      Features Built
    </p>
  </div>

  <div className="rounded-xl bg-white/10 p-4 text-center">
    <h3 className="text-2xl font-bold">20+</h3>
    <p className="mt-1 text-sm text-blue-100">
      REST APIs
    </p>
  </div>

  <div className="rounded-xl bg-white/10 p-4 text-center">
    <h3 className="text-2xl font-bold">JWT</h3>
    <p className="mt-1 text-sm text-blue-100">
      Secure Authentication
    </p>
  </div>

  <div className="rounded-xl bg-white/10 p-4 text-center">
    <h3 className="text-2xl font-bold">Redis</h3>
    <p className="mt-1 text-sm text-blue-100">
      Performance Caching
    </p>
  </div>

</div>

        <div className="mt-10">
          <h3 className="mb-5 text-2xl font-semibold">
            Key Features
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="rounded-xl bg-white/10 p-4 transition hover:bg-white/20"
              >
                ✅ {feature}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
  <h3 className="mb-5 text-2xl font-semibold">
    Engineering Highlights
  </h3>

  <div className="grid gap-4 md:grid-cols-2">
    <div className="rounded-xl bg-white/10 p-4">
      🔐 Implemented secure JWT-based authentication and protected APIs.
    </div>

    <div className="rounded-xl bg-white/10 p-4">
      ⚡ Improved application performance using Redis caching.
    </div>

    <div className="rounded-xl bg-white/10 p-4">
      🌍 Built intelligent smart link routing with configurable rules.
    </div>

    <div className="rounded-xl bg-white/10 p-4">
      📊 Designed a scalable analytics dashboard for link insights.
    </div>
  </div>
</div>

        <div className="mt-10">
          <h3 className="mb-4 text-xl font-semibold">
            Technology Stack
          </h3>

          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-white px-4 py-2 font-semibold text-blue-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">

          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-6 py-3 font-bold text-blue-700 transition hover:scale-105"
            >
              🌐 Live Demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white px-6 py-3 font-bold text-white transition hover:bg-white hover:text-blue-700"
            >
              💻 GitHub
            </a>
          )}

        </div>

      </div>
    </motion.section>
  );
};

export default FeaturedProject;