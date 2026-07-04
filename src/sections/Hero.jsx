import { motion } from "framer-motion";
import Button from "../components/Button";
import DeveloperIllustration from "../components/DeveloperIllustration";
import portfolioData from "../data/portfolioData";

const Hero = () => {
  const { personal } = portfolioData;

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gray-50 transition-colors duration-300 dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto grid items-center gap-16 px-6 py-20 md:grid-cols-2">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-lg font-semibold text-blue-600">
            👋 Hello, I'm
          </p>

          <h1 className="mt-3 text-5xl font-extrabold leading-tight text-gray-900 md:text-6xl dark:text-white">
            {personal.name}
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-700 md:text-3xl dark:text-gray-200">
            {personal.title}
          </h2>

          <h3 className="mt-3 text-xl text-blue-600 dark:text-blue-400">
            {personal.subtitle}
          </h3>

          {/* Availability Badge */}
          <div className="mt-5 inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
            <span className="mr-2 h-2.5 w-2.5 rounded-full bg-green-500"></span>
            Available for Full-Time Software Engineering Opportunities
          </div>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            {personal.description}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">
            <a href="#projects">
              <Button
                text="🚀 Explore My Projects"
                variant="primary"
              />
            </a>
            <a
             href={personal.socials.resume}
             download 
             target="_blank"
             rel="noopener noreferrer"
            />

            <Button
              text="📄 Download Resume"
              variant="secondary"
            />
          </div>

          {/* Tech Highlights */}
          <div className="mt-10 flex flex-wrap gap-3">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
              ⚛️ React
            </span>

            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-300">
              🟢 Node.js
            </span>

            <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
              🚀 SaaS
            </span>

            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">
              🤖 AI
            </span>

            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
              🔒 Backend
            </span>

          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <DeveloperIllustration />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;