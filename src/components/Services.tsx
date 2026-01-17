import { motion } from "framer-motion";
import { 
  Search, 
  Share2, 
  PenTool, 
  BarChart3, 
  Mail, 
  Globe,
  ArrowUpRight
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Boost your visibility with data-driven SEO strategies that put you at the top of search results.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Engage your audience across all platforms with compelling content and targeted campaigns.",
    color: "from-pink-500 to-purple-500",
  },
  {
    icon: PenTool,
    title: "Content Creation",
    description: "Captivate your audience with premium content that tells your brand story and drives action.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Make informed decisions with comprehensive analytics and actionable business insights.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "Convert leads into loyal customers with personalized email campaigns that resonate.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Create stunning, high-performance websites that convert visitors into customers.",
    color: "from-indigo-500 to-purple-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-foreground mb-6">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Everything You Need to{" "}
            <span className="text-gradient">Dominate Digital</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From strategy to execution, we provide comprehensive digital marketing solutions 
            tailored to your unique business goals.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
              
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Arrow */}
              <div className="flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="mr-2">Learn More</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
