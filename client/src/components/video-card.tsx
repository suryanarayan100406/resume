import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

interface VideoCardProps {
  title: string;
  category: string;
  videoSrc?: string;
  imageSrc: string;
  className?: string;
}

export function VideoCard({ title, category, videoSrc, imageSrc, className = "" }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    if (videoSrc && videoRef.current) {
      setIsPlaying(true);
      videoRef.current.play().catch(() => {
        // Handle autoplay policies if needed, usually muted works fine
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoSrc && videoRef.current) {
      setIsPlaying(false);
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div
      className={`group relative aspect-[16/9] overflow-hidden bg-card cursor-pointer ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Media Container */}
      <div className="absolute inset-0 w-full h-full">
        {videoSrc && (
          <video
            ref={videoRef}
            src={videoSrc}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              isPlaying ? "opacity-100" : "opacity-0"
            }`}
            muted
            loop
            playsInline
          />
        )}
        <img
          src={imageSrc}
          alt={title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            isPlaying && videoSrc ? "opacity-0" : "opacity-100"
          }`}
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <motion.p 
            className="text-xs font-medium tracking-widest text-white/60 uppercase mb-2"
          >
            {category}
          </motion.p>
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-display font-bold text-white tracking-tight">
              {title}
            </h3>
            <div className={`w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center transform transition-all duration-500 ${isPlaying ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
              <Play className="w-4 h-4 fill-white text-white" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
