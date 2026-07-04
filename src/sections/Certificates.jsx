import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";
import portfolioData from "../data/portfolioData";

const Certificates = () => {
  const { certificates } = portfolioData;

  const courseCertificates = certificates.filter(
    (certificate) => certificate.category === "Course"
  );

  const achievementCertificates = certificates.filter(
    (certificate) => certificate.category === "Achievement"
  );

  return (
    <section
      id="certificates"
      className="py-24 bg-white transition-colors duration-300 dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            title="Certifications"
            subtitle="Verified certifications, technical learning, workshops, publications, and achievements."
          />
        </motion.div>

        {/* Course Certifications */}
        <div className="mb-16">
          <h3 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
            🎓 Professional Certifications
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {courseCertificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <Card className="h-full">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {certificate.title}
                  </h3>

                  <p className="mt-2 font-semibold text-blue-600 dark:text-blue-400">
                    {certificate.issuer}
                  </p>

                  {certificate.credentialUrl && (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
                    >
                      Verify Credential
                    </a>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
            🏆 Achievements & Participation
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {achievementCertificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <Card className="h-full">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {certificate.title}
                  </h3>

                  <p className="mt-2 font-semibold text-blue-600 dark:text-blue-400">
                    {certificate.issuer}
                  </p>

                  {certificate.credentialUrl && (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
                    >
                      View Certificate
                    </a>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certificates;