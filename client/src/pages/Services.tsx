import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Stethoscope, Sparkles, Smile, Activity, ShieldPlus, Baby } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "General Checkup",
    desc: "Comprehensive dental examinations, digital X-rays, and oral cancer screenings to maintain optimal oral health.",
    color: "text-blue-500",
    bg: "bg-blue-100"
  },
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    desc: "Professional teeth whitening treatments that safely and effectively remove stains for a brighter, more radiant smile.",
    color: "text-amber-500",
    bg: "bg-amber-100"
  },
  {
    icon: Smile,
    title: "Orthodontics",
    desc: "Traditional braces and clear aligners (Invisalign) to straighten teeth and correct bite issues for all ages.",
    color: "text-purple-500",
    bg: "bg-purple-100"
  },
  {
    icon: ShieldPlus,
    title: "Dental Implants",
    desc: "Permanent, natural-looking replacements for missing teeth that restore function and confidence.",
    color: "text-emerald-500",
    bg: "bg-emerald-100"
  },
  {
    icon: Activity,
    title: "Root Canal Therapy",
    desc: "Painless endodontic treatments to save infected or damaged teeth and relieve severe tooth pain.",
    color: "text-rose-500",
    bg: "bg-rose-100"
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    desc: "Gentle, specialized dental care for children in a fun and welcoming environment to build lifelong healthy habits.",
    color: "text-cyan-500",
    bg: "bg-cyan-100"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <PageHeader 
        title="Our Services" 
        subtitle="Comprehensive dental care for your entire family."
        image="https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?w=1920&q=80"
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full"
              >
                <div className={`w-14 h-14 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-6`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-800">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                  {service.desc}
                </p>
                <Button variant="outline" className="w-full rounded-xl hover:bg-primary hover:text-white transition-colors" asChild>
                  <Link href={`/book?service=${encodeURIComponent(service.title)}`}>Book {service.title}</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
