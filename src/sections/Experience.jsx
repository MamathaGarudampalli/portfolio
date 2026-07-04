import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";
import portfolioData from "../data/portfolioData";

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="py-24 bg-white transition-colors duration-300 dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            title="Experience"
            subtitle="Professional experience and industry exposure in software engineering."
          />
        </motion.div>

        <div className="space-y-8">
          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >
              <Card>
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {item.role}
                    </h3>

                    <p className="mt-1 text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400 md:flex-row md:justify-between">
                    <span>📅 {item.duration}</span>

                    <span>🌍 Remote</span>
                  </div>

                  <p className="leading-8 text-gray-700 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;