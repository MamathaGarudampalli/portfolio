import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import FeaturedProject from "../components/FeaturedProject";
import FlowCoreShowcase from "../components/FlowCoreShowcase";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 bg-gray-50 transition-colors duration-300 dark:bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            title="Projects"
            subtitle="Software products and platforms I've designed, engineered, and continuously improved."
          />
        </motion.div>

        {/* LinkZip */}
        <FeaturedProject />

        {/* FlowCore AI */}
        <FlowCoreShowcase />

      </div>
    </section>
  );
};

export default Projects;