import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail } from "lucide-react";

const doctors = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Lead Dentist & Founder",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    bio: "With over 15 years of experience, Dr. Jenkins specializes in cosmetic dentistry and full mouth reconstruction. She is passionate about creating beautiful, functional smiles."
  },
  {
    name: "Dr. Michael Chen",
    role: "Orthodontist",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80",
    bio: "Dr. Chen is a board-certified orthodontist who loves helping both children and adults achieve perfect alignment. He is a premier provider of clear aligner therapies."
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Pediatric Dentist",
    image: "https://images.unsplash.com/photo-1594824436998-058b23c9121f?w=800&q=80",
    bio: "Dr. Emily has a magical touch with children. Her gentle approach and fun demeanor make dental visits a positive experience for our youngest patients."
  }
];

export default function Doctors() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <PageHeader 
        title="Meet Our Doctors" 
        subtitle="Expert hands, compassionate hearts."
        image="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1920&q=80"
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {doctors.map((doctor, i) => (
              <motion.div
                key={doctor.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative rounded-3xl overflow-hidden mb-6 aspect-[4/5] shadow-lg">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Social Links Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary transition-colors">
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-1">{doctor.name}</h3>
                <p className="text-primary font-medium mb-4">{doctor.role}</p>
                <p className="text-muted-foreground leading-relaxed">{doctor.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
