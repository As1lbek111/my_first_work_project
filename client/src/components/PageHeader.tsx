import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  image?: string;
}

export function PageHeader({ title, subtitle, image = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80" }: PageHeaderProps) {
  return (
    <div className="relative py-24 lg:py-32 overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={image} alt="Background" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-primary/80 mix-blend-multiply" />
      </div>
      
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
        >
          {title}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg md:text-xl text-blue-50"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
