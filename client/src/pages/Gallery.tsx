import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";

const gallery = [
  {
    title: "Teeth Whitening",
    desc: "Professional ZOOM whitening treatment",
    before: "https://images.unsplash.com/photo-1590664216202-b258dd62ce81?w=600&q=80", 
    after: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80"
  },
  {
    title: "Invisalign",
    desc: "12 months clear aligner therapy",
    before: "https://images.unsplash.com/photo-1598256989800-fea5ce5146c1?w=600&q=80",
    after: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80"
  },
  {
    title: "Veneers",
    desc: "Upper arch porcelain veneers",
    before: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
    after: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80"
  }
];

export default function Gallery() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <PageHeader 
        title="Before & After" 
        subtitle="Real results from our real patients."
        image="https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?w=1920&q=80"
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {gallery.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
            >
              <div className="mb-8 text-center">
                <h3 className="text-3xl font-display font-bold text-slate-800">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Before */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] group">
                  <img src={item.before} alt="Before" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-4 py-1.5 rounded-full text-white font-medium text-sm">
                    Before
                  </div>
                </div>
                {/* After */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg ring-4 ring-primary/20">
                  <img src={item.after} alt="After" className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-primary px-4 py-1.5 rounded-full text-white font-medium text-sm shadow-md">
                    After
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
