import Hero from "../components/Hero";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="w-full bg-black">
      <Hero />

      {/* Intro Section */}
      <section className="relative bg-black py-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          {/* PyData Background Image */}
         

          <div className="absolute top-20 right-10 w-16 h-16 bg-yellow-400 rounded-full"></div>
          <div className="absolute bottom-20 left-10 w-12 h-12 bg-yellow-400 rotate-45"></div>


        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-8">
              <span className="text-white">Welcome to</span>
              <br />
              <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text">
                PyData Tanzania
              </span>
            </h2>
            
            <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-300 mx-auto mb-12"></div>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto mb-16">
              PyData Tanzania brings together a vibrant community of data enthusiasts,
              scientists, and developers to learn, collaborate, and share knowledge.
              <br />
              Join us for <span className="text-yellow-400 font-bold">workshops</span>,{" "}
              <span className="text-yellow-400 font-bold">talks</span>, and{" "}
              <span className="text-yellow-400 font-bold">networking opportunities</span>.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          >
            <div className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">Expert Talks</h3>
              <p className="text-gray-300">Learn from industry leaders and renowned data scientists sharing cutting-edge insights.</p>
            </div>
            
            <div className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
              <div className="text-5xl mb-4">🛠️</div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">Hands-on Workshops</h3>
              <p className="text-gray-300">Get practical experience with the latest tools and techniques in data science.</p>
            </div>
            
            <div className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">Networking</h3>
              <p className="text-gray-300">Connect with like-minded professionals and build lasting relationships.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative bg-gradient-to-br from-yellow-400/20 via-black to-yellow-400/10 py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-1/4 w-2 h-40 bg-gradient-to-b from-yellow-400/30 to-transparent animate-pulse"></div>
          <div className="absolute bottom-10 right-1/4 w-2 h-32 bg-gradient-to-t from-yellow-400/40 to-transparent animate-bounce"></div>
          <div className="absolute top-1/2 left-10 w-2 h-24 bg-gradient-to-b from-yellow-400/25 to-transparent animate-ping"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl md:text-6xl font-black mb-8">
              <span className="text-white">Be Part of the</span>
              <br />
              <span className="text-yellow-400">Data Revolution</span>
              <br />
              <span className="text-white">in Tanzania</span>
            </h3>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
              Register now and secure your spot at PyData Tanzania 2025!
              <br />
              <span className="text-yellow-400 font-semibold">Limited seats available</span>
            </p>
            
            <motion.a
              href="#register"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-12 py-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-xl rounded-2xl shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300"
            >
              Register Now
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
