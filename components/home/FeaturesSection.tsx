import { motion } from 'framer-motion';
import { Code, Globe, BookOpen } from 'lucide-react';

const features = [
  {
    icon: <Code className="w-8 h-8 text-white" />,
    title: 'Practical Coding',
    desc: 'Hands-on projects with real-world tech stacks.',
  },
  {
    icon: <Globe className="w-8 h-8 text-white" />,
    title: 'Study Abroad Support',
    desc: 'Complete guidance for SOP, visa, and applications.',
  },
  {
    icon: <BookOpen className="w-8 h-8 text-white" />,
    title: 'Research Opportunities',
    desc: 'Publish papers and collaborate with experts.',
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">Why Choose GradLeap?</h2>
          <p className="text-gray-500 mt-4">
            Bridging academic theory with industry reality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              whileHover={{ y: -5 }}
              className="p-8 bg-gray-50 rounded-2xl hover:shadow-xl transition"
            >
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-500">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
