import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <PageHeader 
        title="About Us" 
        subtitle="Dedicated to excellence in dentistry and patient care."
        image="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80"
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80" 
                  alt="Modern Clinic" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block max-w-xs">
                <h3 className="font-display font-bold text-4xl text-primary mb-2">15+</h3>
                <p className="text-muted-foreground font-medium">Years of experience in creating beautiful smiles.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">Our Mission & Vision</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At Lumina Dental, our mission is to deliver the highest quality dental care in a comfortable, relaxing environment. We believe that everyone deserves a healthy, beautiful smile, and we strive to make exceptional dentistry accessible to our community.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Patient-first approach in everything we do",
                  "Utilizing cutting-edge dental technology",
                  "Commitment to ongoing education and training",
                  "Strict adherence to safety and hygiene protocols"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                    <span className="font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-blue-900 font-medium italic">
                  "Our goal is to change the way people feel about visiting the dentist. We replace anxiety with comfort and fear with trust."
                </p>
                <p className="mt-4 font-bold text-primary">— Dr. Sarah Jenkins, Lead Dentist</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
