import { motion } from "framer-motion";
import { CheckCircle2, Users, Award, TrendingUp } from "lucide-react";

const features = [
  "Data-driven marketing strategies",
  "Dedicated account managers",
  "Transparent reporting & analytics",
  "Proven track record of success",
];

const stats = [
  { icon: Users, value: "10K+", label: "Active Users" },
  { icon: Award, value: "50+", label: "Awards Won" },
  { icon: TrendingUp, value: "300%", label: "Avg. Growth" },
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-elevated">
                <div className="aspect-video bg-gradient-primary rounded-2xl flex items-center justify-center">
                  <div className="text-center text-primary-foreground">
                    <div className="text-6xl font-heading font-bold mb-2">8+</div>
                    <div className="text-lg opacity-90">Years of Excellence</div>
                  </div>
                </div>
              </div>

              {/* Floating stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute -bottom-6 -right-6 lg:-right-10 bg-card rounded-2xl p-6 shadow-elevated"
              >
                <div className="flex items-center gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center px-4 border-r border-border last:border-0">
                      <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="font-heading font-bold text-lg text-foreground">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-foreground mb-6">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
                We're Your Partner in{" "}
                <span className="text-gradient">Digital Success</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Pixelwave is a full-service digital marketing agency that combines creativity 
                with data-driven insights. We don't just market your brand—we transform it 
                into a digital powerhouse that stands out in today's competitive landscape.
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Our team of strategists, creatives, and analysts work together to deliver 
              integrated campaigns that drive real business results. From startups to 
              enterprise brands, we've helped businesses across industries achieve 
              unprecedented growth.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
