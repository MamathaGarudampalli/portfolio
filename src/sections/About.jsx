import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-white transition-colors duration-300 dark:bg-slate-900"
    >
      <motion.div
        className="max-w-7xl mx-auto px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <SectionTitle
          title="About Me"
          subtitle="Building scalable software with an engineering-first mindset."
        />

        <Card className="max-w-5xl mx-auto">
          <div className="space-y-7 text-lg leading-9 text-gray-700 dark:text-gray-300">

            <p>
              I am a <span className="font-semibold text-gray-900 dark:text-white">
                Computer Science Engineering graduate
              </span>{" "}
              passionate about designing scalable software systems, engineering
              reliable backend services, and building modern full-stack
              applications that solve real-world business problems. I enjoy
              transforming ideas into production-ready products with a strong
              emphasis on clean architecture, maintainability, performance, and
              security.
            </p>

            <p>
              My technical expertise includes{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                React, Node.js, Express.js, MongoDB, MySQL, REST APIs, JWT
                Authentication, Redis, Docker, and JavaScript
              </span>.
              Through projects like{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                LinkZip
              </span>{" "}
              and{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                FlowCore AI
              </span>
              , I have gained practical experience in SaaS architecture,
              authentication systems, workflow automation, analytics dashboards,
              backend engineering, and AI-powered application development.
            </p>

            <p>
              Beyond development, I continuously improve my{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                problem-solving skills, data structures & algorithms,
                system design fundamentals, and software engineering best
                practices
              </span>.
              I am actively seeking opportunities to contribute as a{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                Software Engineer
              </span>{" "}
              where I can collaborate with high-performing teams, solve
              challenging engineering problems, and build products that create
              meaningful impact for users at scale.
            </p>

          </div>
        </Card>
      </motion.div>
    </section>
  );
};

export default About;