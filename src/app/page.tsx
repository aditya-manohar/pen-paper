"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Edit, Users, BarChart, Sparkles, BookOpen, Star, Zap, ChevronDown } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useRef, useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

// Particle background component for enhanced visuals
const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;
    const particleColor = theme === 'dark' ? '129, 140, 248' : '79, 70, 229';

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random() * 0.5 + 0.1,
        direction: Math.random() * Math.PI * 2
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${particle.opacity})`;
        ctx.fill();

        particle.x += Math.cos(particle.direction) * particle.speed;
        particle.y += Math.sin(particle.direction) * particle.speed;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [theme]);

  return <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />;
};

export default function LandingPage() {
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const { theme } = useTheme();

  return (
    <main className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 md:px-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321165247-7d89b010f9d3')] bg-cover bg-center opacity-10 dark:opacity-5" />
        <ParticleBackground />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 to-background/90" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 max-w-5xl"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary">The Ultimate Writing Experience</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold leading-tight tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="block"
            >
              Pen & Paper:
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 dark:from-indigo-400 dark:via-purple-500 dark:to-indigo-600 bg-clip-text text-transparent bg-300% animate-gradient"
            >
              Craft Your Story
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-body leading-relaxed"
          >
            A premium workspace for writers to create, refine, and share their work. Start your journey today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row justify-center gap-6"
          >
            <Button asChild size="lg" className="relative overflow-hidden group bg-primary text-primary-foreground text-lg px-8 py-4 rounded-lg shadow-2xl hover:shadow-primary/30 transition-all duration-300">
              <Link href="/write">
                <span className="relative z-10">Start Writing</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-indigo-600 dark:to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 dark:from-indigo-700 dark:to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="relative overflow-hidden group border-border text-foreground hover:text-foreground px-8 py-4 rounded-lg transition-all duration-300 hover:border-primary/70 hover:bg-accent"
            >
              <span className="relative z-10">Explore Community</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 flex flex-col items-center"
        >
          <span className="text-sm text-muted-foreground mb-2">Scroll to explore</span>
          <ChevronDown className="h-6 w-6 text-muted-foreground animate-bounce" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative bg-background py-24 px-6 md:px-16 max-w-screen-xl mx-auto">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            Unleash Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-indigo-400 dark:to-purple-500 bg-clip-text text-transparent">Creative Potential</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to bring your stories to life and connect with a community of passionate writers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: Edit,
              title: "Write Freely",
              description: "A distraction-free editor to bring your stories to life with advanced formatting tools.",
              color: "from-blue-500 to-cyan-500",
              delay: 0.2
            },
            {
              icon: Users,
              title: "Connect & Collaborate",
              description: "Join a thriving community of writers to share, critique, and grow together.",
              color: "from-purple-500 to-pink-500",
              delay: 0.4
            },
            {
              icon: BarChart,
              title: "Track Progress",
              description: "Monitor your writing habits, set goals, and watch your skills improve over time.",
              color: "from-amber-500 to-orange-500",
              delay: 0.6
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay, duration: 0.6 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              onHoverStart={() => setHoveredFeature(index)}
              onHoverEnd={() => setHoveredFeature(null)}
              className="relative p-8 rounded-2xl bg-card border border-border shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-accent group-hover:bg-accent/70 transition-colors duration-300 mb-6">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <AnimatePresence>
                {hoveredFeature === index && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/5 rounded-2xl"
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-20 border-t border-border"
        >
          {[
            { value: "50K+", label: "Active Writers" },
            { value: "200K+", label: "Stories Created" },
            { value: "1M+", label: "Words Daily" },
            { value: "98%", label: "Satisfaction" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-indigo-400 dark:to-purple-500 bg-clip-text text-transparent"
              >
                {stat.value}
              </motion.div>
              <div className="text-muted-foreground mt-2">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 md:px-16 bg-gradient-to-br from-accent to-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Ready to Begin Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-indigo-400 dark:to-purple-500 bg-clip-text text-transparent">Writing Journey</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of writers who have already discovered their voice with Pen & Paper.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <Button asChild size="lg" className="relative overflow-hidden group bg-primary text-primary-foreground text-lg px-8 py-4 rounded-lg shadow-2xl hover:shadow-primary/30 transition-all duration-300">
              <Link href="/write">
                <span className="relative z-10">Get Started Free</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-indigo-600 dark:to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="relative overflow-hidden group border-border text-foreground hover:text-foreground px-8 py-4 rounded-lg transition-all duration-300 hover:border-primary/70 hover:bg-accent"
            >
              <span className="relative z-10">View Demo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
          </motion.div>
        </div>
      </section>

      <footer className="bg-accent text-muted-foreground py-12 text-center border-t border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <div className="text-2xl font-heading font-bold text-foreground mb-2">Pen & Paper</div>
            <p className="font-body">Craft your story with elegance and precision</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center gap-8 mb-8"
          >
            <a href="/privacy" className="hover:text-foreground font-body transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-foreground font-body transition-colors">Terms</a>
            <a href="/contact" className="hover:text-foreground font-body transition-colors">Contact</a>
            <a href="/blog" className="hover:text-foreground font-body transition-colors">Blog</a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-sm text-muted-foreground"
          >
            © {new Date().getFullYear()} Pen & Paper. All rights reserved.
          </motion.p>
        </div>
      </footer>
    </main>
  );
}