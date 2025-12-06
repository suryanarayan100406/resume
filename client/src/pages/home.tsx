import { motion, useScroll, useTransform } from "framer-motion";
import { VideoCard } from "@/components/video-card";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

// Assets
import heroVideo from "@assets/generated_videos/dark_cinematic_car_tunnel_lights.mp4";
import liquidVideo from "@assets/generated_videos/abstract_liquid_metal_flowing.mp4";
import curveImage from "@assets/generated_images/abstract_automotive_curves_in_dark_environment.png";
import sphereImage from "@assets/generated_images/abstract_3d_motion_graphics_sphere.png";
import typeImage from "@assets/generated_images/neon_kinetic_typography_layout_abstract.png";

const projects = [
  {
    id: 1,
    title: "Liquid Metal",
    category: "R&D / Simulation",
    videoSrc: liquidVideo,
    imageSrc: sphereImage,
    size: "large"
  },
  {
    id: 2,
    title: "Night Run",
    category: "Automotive",
    videoSrc: heroVideo,
    imageSrc: curveImage,
    size: "regular"
  },
  {
    id: 3,
    title: "Kinetic Systems",
    category: "Typography",
    videoSrc: undefined, // Static for variety
    imageSrc: typeImage,
    size: "tall"
  },
  {
    id: 4,
    title: "Velocity Brand",
    category: "Identity",
    videoSrc: liquidVideo, // Reusing for demo
    imageSrc: curveImage,
    size: "regular"
  }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-white selection:text-black">
      <div className="noise" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xl font-display font-bold tracking-tighter"
        >
          VELOCITY
        </motion.div>
        
        <motion.button 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="hover:opacity-70 transition-opacity"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </motion.button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <video 
            src={heroVideo}
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-80"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-6">
          <motion.div 
            style={{ y: y1 }}
            className="flex flex-col items-center text-center"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[12vw] leading-[0.85] font-display font-black tracking-tighter text-white mix-blend-overlay"
            >
              MOTION
              <br />
              CRAFT
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex items-center gap-4"
            >
              <div className="h-[1px] w-12 bg-white/50" />
              <p className="font-mono text-sm tracking-widest uppercase text-white/80">
                Premium Digital Experiences
              </p>
              <div className="h-[1px] w-12 bg-white/50" />
            </motion.div>
          </motion.div>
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
            <h2 className="text-4xl font-display font-bold">Selected Works</h2>
            <span className="font-mono text-sm text-muted-foreground">2024 — 2025</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <VideoCard
                key={project.id}
                title={project.title}
                category={project.category}
                videoSrc={project.videoSrc}
                imageSrc={project.imageSrc}
                className={index === 0 ? "md:col-span-2 aspect-[21/9]" : ""}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services/Philosophy */}
      <section className="py-32 bg-secondary/20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-4">Philosophy</h3>
              <p className="text-3xl md:text-5xl font-display font-semibold leading-tight">
                We blend technical precision with cinematic storytelling to create motion that feels physical and expensive.
              </p>
            </div>
            <div className="flex flex-col justify-end">
              <ul className="space-y-4 font-mono text-lg">
                <li className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <span className="text-muted-foreground">01</span>
                  <span>Art Direction</span>
                </li>
                <li className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <span className="text-muted-foreground">02</span>
                  <span>3D Motion</span>
                </li>
                <li className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <span className="text-muted-foreground">03</span>
                  <span>Sound Design</span>
                </li>
                <li className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <span className="text-muted-foreground">04</span>
                  <span>Web Experiences</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-[10vw] font-display font-black leading-none tracking-tighter opacity-20 hover:opacity-40 transition-opacity cursor-default">
            VELOCITY
          </h2>
          <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-sm text-muted-foreground">
            <p>© 2025 Velocity Motion. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Email</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
