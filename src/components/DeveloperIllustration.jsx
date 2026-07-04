import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGithub,
} from "react-icons/fa";

import {
  SiMongodb,
  SiJavascript,
} from "react-icons/si";

import { motion } from "framer-motion";

const techs = [
  {
    icon: <FaReact />,
    name: "React",
    top: "5%",
    left: "50%",
    color: "text-cyan-500",
  },
  {
    icon: <FaNodeJs />,
    name: "Node.js",
    top: "30%",
    right: "0%",
    color: "text-green-600",
  },
  {
    icon: <SiMongodb />,
    name: "MongoDB",
    bottom: "20%",
    right: "10%",
    color: "text-green-700",
  },
  {
    icon: <FaDocker />,
    name: "Docker",
    bottom: "5%",
    left: "55%",
    color: "text-blue-500",
  },
  {
    icon: <SiJavascript />,
    name: "JavaScript",
    bottom: "28%",
    left: "5%",
    color: "text-yellow-500",
  },
  {
    icon: <FaGithub />,
    name: "GitHub",
    top: "30%",
    left: "0%",
    color: "text-gray-700",
  },
];

const DeveloperIllustration = () => {
  return (
    <div className="relative flex items-center justify-center w-[380px] h-[380px]">

      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="w-60 h-60 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center shadow-2xl"
      >
        <span className="text-7xl">💻</span>
      </motion.div>

      {techs.map((tech) => (
        <motion.div
          key={tech.name}
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
          style={{
            position: "absolute",
            ...tech,
          }}
          className={`text-4xl ${tech.color}`}
        >
          {tech.icon}
        </motion.div>
      ))}
    </div>
  );
};

export default DeveloperIllustration;