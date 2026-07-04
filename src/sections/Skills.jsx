import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";
import portfolioData from "../data/portfolioData";
import techIcons from "../utils/techIcons";

const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: "Programming Languages",
      items: skills.languages,
    },
    {
      title: "Frontend",
      items: skills.frontend,
    },
    {
      title: "Backend",
      items: skills.backend,
    },
    {
      title: "Databases",
      items: skills.databases,
    },
    {
      title: "DevOps & Tools",
      items: skills.devops,
    },
    {
      title: "Problem Solving",
      items: skills.problemSolving,
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-gray-50 dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies, frameworks, tools, and engineering practices I use to build scalable production-ready software."
        />

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: categoryIndex * 0.1,
              }}
            >
              <h3 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
                {category.title}
              </h3>

              <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                {category.items.map((skill, index) => {
                  const Icon = techIcons[skill];

                  return (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.05,
                      }}
                    >
                      <Card className="flex flex-col items-center justify-center gap-3 hover:-translate-y-2 transition-transform duration-300">
                        {Icon ? (
                          <Icon className="text-4xl text-blue-600" />
                        ) : (
                          <div className="text-2xl">⚙️</div>
                        )}

                        <h4 className="text-center font-semibold text-gray-800 dark:text-white">
                          {skill}
                        </h4>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;