import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";
import portfolioData from "../data/portfolioData";

const Contact = () => {
  const { personal } = portfolioData;

  const contactItems = [
    {
      title: "📧 Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
    },
    {
      title: "📍 Location",
      value: personal.location,
    },
    {
      title: "💼 LinkedIn",
      value: "Connect on LinkedIn",
      href: personal.socials.linkedin,
    },
    {
      title: "💻 GitHub",
      value: "View GitHub Profile",
      href: personal.socials.github,
    },
    {
      title: "🧩 LeetCode",
      value: "View LeetCode Profile",
      href: personal.socials.leetcode,
    },
    {
      title: "🏆 HackerRank",
      value: "View HackerRank Profile",
      href: personal.socials.hackerrank,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-gray-50 transition-colors duration-300 dark:bg-slate-950"
    >
      <div className="max-w-5xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            title="Contact Me"
            subtitle="Let's connect and discuss software engineering opportunities, collaborations, or innovative projects."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Card>
            <div className="space-y-10">

              <div className="text-center">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Let's Build Something Amazing 🚀
                </h3>

                <p className="mt-5 leading-8 text-gray-600 dark:text-gray-300">
                  I am actively seeking Software Development Engineer (SDE),
                  Full Stack Developer, and Backend Developer opportunities.
                  Whether you're hiring, collaborating, or discussing innovative
                  ideas, I'd be happy to connect.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {contactItems.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800"
                  >
                    <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {item.title}
                    </h4>

                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("mailto:") ? "_self" : "_blank"}
                        rel="noopener noreferrer"
                        className="mt-3 block break-all text-gray-700 transition hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-3 text-gray-700 dark:text-gray-300">
                        {item.value}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  Thank you for visiting my portfolio.
                  <br />
                  I look forward to connecting with you and building impactful software together.
                </p>
              </div>

            </div>
          </Card>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;