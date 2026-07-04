import { motion } from "framer-motion";
import portfolioData from "../data/portfolioData";

const Footer = () => {
  const { personal } = portfolioData;

  const socialLinks = [
    {
      name: "GitHub",
      url: personal.socials.github,
    },
    {
      name: "LinkedIn",
      url: personal.socials.linkedin,
    },
    {
      name: "LeetCode",
      url: personal.socials.leetcode,
    },
    {
      name: "HackerRank",
      url: personal.socials.hackerrank,
    },
  ];

  return (
    <motion.footer
      className="mt-20 border-t border-slate-800 bg-slate-950 py-12 text-white"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 md:flex-row">

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">
            {personal.name}
          </h2>

          <p className="mt-2 text-gray-400">
            Software Development Engineer (Aspiring) • Full Stack Developer • Backend Engineer
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gray-400 transition duration-300 hover:text-blue-400"
            >
              {link.name}
            </a>
          ))}
        </div>

      </div>

      <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {personal.name}. All Rights Reserved.
        <br />
        Designed & Developed with React, Tailwind CSS, and ❤️
      </div>
    </motion.footer>
  );
};

export default Footer;