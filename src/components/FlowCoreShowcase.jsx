import { motion } from "framer-motion";

const highlights = [
  "Multi-Tenant SaaS Architecture",
  "JWT Authentication & Secure APIs",
  "CRM & Customer Management",
  "Task Management System",
  "Rule-Based Workflow Automation Engine",
  "Background Job Processing",
  "Workflow Execution Logs",
  "Analytics Dashboard",
  "AI-Powered Workflow Optimization",
  "RESTful API Design",
  "Production-Ready Backend Architecture",
  "Scalable Database Design",
];

const techStack = [
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redis",
  "Docker",
  "JWT",
  "AI APIs",
];

const FlowCoreShowcase = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-16"
    >
      <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-xl">

        <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
          🚧 Active Development
        </span>

        <h2 className="mt-6 text-4xl font-bold text-gray-900">
          FlowCore AI
        </h2>

        <p className="mt-3 text-xl font-semibold text-blue-600">
          AI-Powered Workflow Automation SaaS Platform
        </p>

        <p className="mt-6 leading-8 text-gray-700">
          FlowCore AI is a multi-tenant SaaS platform that enables businesses
          to automate repetitive workflows using a rule-based automation engine.
          It combines CRM, task management, workflow automation, analytics,
          and AI-powered optimization into one scalable platform.
        </p>

        <div className="mt-8">
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            ⭐ Core Highlights
          </h3>

          <div className="grid gap-3 md:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-xl bg-gray-50 p-3"
              >
                ✅ {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Tech Stack
          </h3>

          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-xl bg-blue-50 p-6">
          <h3 className="text-xl font-bold text-blue-700">
            🚀 Current Status
          </h3>

          <p className="mt-3 leading-8 text-gray-700">
            FlowCore AI is currently under active development. The focus is on
            building a production-ready backend architecture with scalable SaaS
            capabilities, workflow automation, AI-powered optimization, and
            enterprise-grade engineering practices.
          </p>
        </div>

      </div>
    </motion.section>
  );
};

export default FlowCoreShowcase;