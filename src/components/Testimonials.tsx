import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO",
    company: "TechStart Inc.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    content: "Pixelwave transformed our online presence completely. Our organic traffic increased by 340% in just 6 months. Their data-driven approach and transparent reporting made the whole process seamless.",
    rating: 5,
    metric: "+340% Traffic",
  },
  {
    name: "James Rodriguez",
    role: "Marketing Director",
    company: "GrowthLabs",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content: "The ROI we've seen from working with Pixelwave has been incredible. They don't just run campaigns—they become true partners in your success. Highly recommend their social media strategies.",
    rating: 5,
    metric: "8x ROI",
  },
  {
    name: "Emily Chen",
    role: "Founder",
    company: "Bloom Beauty",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content: "As a small business, we needed a team that understood our budget constraints while still delivering results. Pixelwave exceeded every expectation. Our e-commerce sales doubled!",
    rating: 5,
    metric: "2x Sales",
  },
  {
    name: "Michael Foster",
    role: "VP of Sales",
    company: "CloudSync Pro",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content: "Their SEO expertise is unmatched. We went from page 5 to ranking #1 for our key terms. The qualified leads coming in now are exactly what we needed to scale.",
    rating: 5,
    metric: "#1 Rankings",
  },
  {
    name: "Amanda Peters",
    role: "CMO",
    company: "FinanceFlow",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
    content: "Pixelwave's content strategy helped us establish thought leadership in our industry. The quality of content and their understanding of our audience is exceptional.",
    rating: 5,
    metric: "500% Engagement",
  },
  {
    name: "David Kim",
    role: "Owner",
    company: "Urban Eats",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    content: "From our website redesign to ongoing digital marketing, Pixelwave handles everything. Our restaurant's online orders increased by 180% since partnering with them.",
    rating: 5,
    metric: "+180% Orders",
  },
];

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.6 }}
    className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-elevated transition-all duration-500 h-full flex flex-col"
  >
    {/* Quote icon */}
    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
      <Quote className="w-6 h-6 text-primary" />
    </div>

    {/* Rating */}
    <div className="flex gap-1 mb-4">
      {[...Array(testimonial.rating)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
      ))}
    </div>

    {/* Content */}
    <p className="text-muted-foreground leading-relaxed flex-grow mb-6">
      "{testimonial.content}"
    </p>

    {/* Metric badge */}
    <div className="inline-flex self-start px-4 py-2 bg-primary/10 rounded-full text-sm font-semibold text-primary mb-6">
      {testimonial.metric}
    </div>

    {/* Author */}
    <div className="flex items-center gap-4 pt-6 border-t border-border">
      <img
        src={testimonial.image}
        alt={testimonial.name}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <div className="font-semibold text-foreground">{testimonial.name}</div>
        <div className="text-sm text-muted-foreground">
          {testimonial.role}, {testimonial.company}
        </div>
      </div>
    </div>
  </motion.div>
);

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: "start",
    skipSnaps: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-foreground mb-6">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients have to say 
            about their experience working with Pixelwave.
          </p>
        </motion.div>

        {/* Desktop Grid (hidden on mobile) */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Mobile Carousel (hidden on desktop) */}
        <div className="lg:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="flex-[0_0_85%] min-w-0 sm:flex-[0_0_70%]">
                  <TestimonialCard testimonial={testimonial} index={0} />
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === selectedIndex
                    ? "w-8 bg-primary"
                    : "bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 pt-12 border-t border-border"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 text-muted-foreground">
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-foreground">4.9/5</div>
              <div className="text-sm">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-border hidden sm:block"></div>
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-foreground">150+</div>
              <div className="text-sm">Happy Clients</div>
            </div>
            <div className="w-px h-12 bg-border hidden sm:block"></div>
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-foreground">98%</div>
              <div className="text-sm">Client Retention</div>
            </div>
            <div className="w-px h-12 bg-border hidden sm:block"></div>
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-foreground">5+ Years</div>
              <div className="text-sm">Industry Experience</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
