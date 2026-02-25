import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "James Wilson",
    date: "2 months ago",
    text: "I used to be terrified of the dentist, but Dr. Jenkins and her team completely changed that. The clinic is beautiful, the staff is incredibly warm, and my root canal was genuinely painless. Highly recommend!",
    rating: 5
  },
  {
    name: "Sarah Martinez",
    date: "1 month ago",
    text: "Got my Invisalign done here. The process was smooth from start to finish. They explained everything clearly and the payment plans were very reasonable. Love my new smile!",
    rating: 5
  },
  {
    name: "David Thompson",
    date: "3 weeks ago",
    text: "Brought my 5-year-old in for her first checkup. Dr. Emily was amazing! She made it feel like a game and my daughter actually wants to go back. A huge relief for parents.",
    rating: 5
  },
  {
    name: "Amanda Clark",
    date: "4 months ago",
    text: "The best teeth cleaning I've ever had. Very thorough but gentle. The hygienist gave me great tips for maintaining my gums without making me feel guilty.",
    rating: 5
  },
  {
    name: "Robert Lewis",
    date: "1 week ago",
    text: "Needed an emergency extraction on a Saturday. They fit me in within an hour. Professional, swift, and saved my weekend. Thank you Lumina Dental!",
    rating: 5
  },
  {
    name: "Jennifer Lee",
    date: "5 months ago",
    text: "From the front desk to the dental chair, everyone is a professional. The office is spotless and uses the latest tech. They even let you watch Netflix during procedures!",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <PageHeader 
        title="Patient Reviews" 
        subtitle="Don't just take our word for it."
        image="https://images.unsplash.com/photo-1598256989800-fea5ce5146c1?w=1920&q=80"
      />

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 relative"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-slate-100" />
                <div className="flex gap-1 mb-4 relative z-10">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed mb-6 relative z-10 text-lg">
                  "{review.text}"
                </p>
                <div className="border-t pt-4 relative z-10">
                  <p className="font-bold text-slate-800">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
