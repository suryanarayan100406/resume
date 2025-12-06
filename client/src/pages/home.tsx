import { motion, useScroll, useTransform } from "framer-motion";
import { VideoCard } from "@/components/video-card";
import { ArrowRight, Menu, X, Github, Linkedin, Instagram, ExternalLink, Server, Code, Database, Cpu } from "lucide-react";
import { useState } from "react";

// Assets
import m5Video from "@assets/generated_videos/aggressive_sports_sedan_headlights_in_dark_tunnel.mp4";
import aiTrackerImg from "@assets/generated_images/ai_health_scanning_interface.png";
import luxuryScanImg from "@assets/generated_images/luxury_authentication_digital_scan.png";
import backendImg from "@assets/generated_images/abstract_backend_architecture.png";

const projects = [
  {
    id: 1,
    title: "AI Calorie Tracker",
    category: "Artificial Intelligence / Web App",
    videoSrc: undefined,
    imageSrc: aiTrackerImg,
    link: "https://markx51.me/public/",
    description: "Intelligent nutrition tracking powered by AI analysis."
  },
  {
    id: 2,
    title: "Luxury Goods Verify",
    category: "Security / Hackathon Winner",
    videoSrc: undefined, 
    imageSrc: luxuryScanImg,
    link: "https://markx51.me/hackathon/",
    description: "Blockchain-based authenticity verification system."
  },
  {
    id: 3,
    title: "Backend Architecture",
    category: "System Design",
    videoSrc: undefined,
    imageSrc: backendImg,
    link: "#",
    description: "Scalable server solutions using Laravel & MySQL."
  }
];

const skills = [
  { name: "Backend Engineering", icon: Server, tools: ["PHP", "Laravel", "MySQL", "Node.js"] },
  { name: "Frontend Development", icon: Code, tools: ["React", "HTML5", "CSS3", "JavaScript"] },
  { name: "System Architecture", icon: Database, tools: ["Database Design", "API Development", "Security"] },
  { name: "Performance", icon: Cpu, tools: ["Optimization", "Scalability", "Caching"] }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-white selection:text-black font-sans">
      <div className="noise" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center text-white mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xl font-display font-bold tracking-tighter"
        >
          SN
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="flex items-center gap-6"
        >
          <a href="https://www.linkedin.com/in/suryaxnarayan/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
            <Linkedin size={20} />
          </a>
          <a href="https://www.instagram.com/exotic.suryaa_/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
            <Instagram size={20} />
          </a>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10" />
          <video 
            src={m5Video}
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-90 scale-105"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-6">
          <motion.div 
            style={{ y: y1 }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-6 inline-block px-3 py-1 border border-white/20 rounded-full backdrop-blur-md"
            >
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-white/80">Full Stack Engineer</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[10vw] md:text-[8vw] leading-[0.85] font-display font-black tracking-tighter text-white mix-blend-overlay uppercase"
            >
              Surya
              <br />
              Narayan
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex flex-col items-center gap-4"
            >
              <p className="font-mono text-sm md:text-base tracking-widest uppercase text-white/70 max-w-md text-center leading-relaxed">
                Architecting High-Performance Digital Solutions
                <br/>
                <span className="text-white/40 text-xs mt-2 block">PHP • Laravel • MySQL • React</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills / Tech Stack */}
      <section className="relative z-20 py-24 bg-background/95 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-6">
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 flex items-end justify-between pb-6 border-b border-white/10"
          >
            <h2 className="text-3xl font-display font-bold">Technical Arsenal</h2>
            <span className="font-mono text-xs text-muted-foreground hidden md:block">ENGINEERING EXCELLENCE</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 border border-white/5 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-500"
              >
                <skill.icon className="w-8 h-8 mb-6 text-white/80 group-hover:text-white transition-colors" />
                <h3 className="text-xl font-display font-bold mb-4">{skill.name}</h3>
                <ul className="space-y-2">
                  {skill.tools.map((tool, tIndex) => (
                    <li key={tIndex} className="font-mono text-sm text-white/50 flex items-center gap-2">
                      <div className="w-1 h-1 bg-white/50 rounded-full" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Grid */}
      <section className="relative z-20 py-32 px-6">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 flex items-end justify-between border-b border-white/10 pb-6"
          >
            <h2 className="text-4xl font-display font-bold">Selected Deployments</h2>
            <span className="font-mono text-sm text-muted-foreground">2024 — 2025</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <a 
                key={project.id} 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`block group ${index === 0 ? "lg:col-span-2" : ""}`}
              >
                <div className="relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-card border border-white/5">
                  <img
                    src={project.imageSrc}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium tracking-widest text-blue-400 uppercase">
                          {project.category}
                        </span>
                        <ExternalLink className="w-5 h-5 text-white/0 group-hover:text-white transition-all duration-300 transform translate-x-4 group-hover:translate-x-0" />
                      </div>
                      <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mb-2">
                        {project.title}
                      </h3>
                      <p className="text-white/60 font-mono text-sm max-w-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 bg-black">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-[12vw] font-display font-black leading-none tracking-tighter text-white/10 hover:text-white/20 transition-colors cursor-default select-none">
            SURYA
          </h2>
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 font-mono text-sm">
            <a 
              href="https://www.linkedin.com/in/suryaxnarayan/" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors px-4 py-2 border border-white/10 hover:border-white/30 rounded-full"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a 
              href="https://www.instagram.com/exotic.suryaa_/" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors px-4 py-2 border border-white/10 hover:border-white/30 rounded-full"
            >
              <Instagram size={16} />
              <span>Instagram</span>
            </a>
            <a 
              href="#" 
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors px-4 py-2 border border-white/10 hover:border-white/30 rounded-full"
            >
              <Code size={16} />
              <span>View Source</span>
            </a>
          </div>
          <p className="mt-12 text-white/30 text-xs font-mono">
            © 2025 Surya Narayan. Built with React & Tailwind.
          </p>
        </div>
      </footer>
    </div>
  );
}
