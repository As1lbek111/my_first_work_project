import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <PageHeader 
        title="Contact Us" 
        subtitle="We're here to help you smile."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Info Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Our Location</h3>
                <p className="text-muted-foreground text-sm">123 Smile Avenue, Suite 400<br/>New York, NY 10001</p>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Phone Number</h3>
                <p className="text-muted-foreground text-sm">+1 (800) 123-4567<br/>Emergencies: (800) 999-0000</p>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Email Address</h3>
                <p className="text-muted-foreground text-sm">hello@luminadental.com<br/>appointments@luminadental.com</p>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Working Hours</h3>
                <p className="text-muted-foreground text-sm">Mon - Fri: 8am - 6pm<br/>Saturday: 9am - 2pm</p>
              </div>
            </motion.div>

            {/* Large Map */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="h-full min-h-[400px] rounded-3xl overflow-hidden shadow-xl ring-1 ring-black/5"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
