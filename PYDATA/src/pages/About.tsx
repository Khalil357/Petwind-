import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="w-full bg-black py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 border border-yellow-400/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-yellow-400/15 rounded-lg rotate-45 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-2 h-40 bg-gradient-to-b from-yellow-400/20 to-transparent animate-ping"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8">
            <span className="text-white">About</span>
            <br />
            <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text">
              PyData Tanzania
            </span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-300 mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Empowering Tanzania's data community through collaboration, education, and open-source innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
              <h3 className="text-3xl font-bold text-yellow-400 mb-6">Our Identity</h3>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                PyData Tanzania is part of the global PyData network, fostering a vibrant community of data scientists, engineers, and enthusiasts who collaborate, learn, and share open-source knowledge.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We bridge the gap between theoretical knowledge and practical application, creating opportunities for professionals and beginners alike to grow in the field of data science.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
              <h3 className="text-3xl font-bold text-yellow-400 mb-6">Our Mission</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Our mission is to grow the African data community, provide accessible learning opportunities, and encourage meaningful contributions to open-source data projects that address local and global challenges.
              </p>
            </div>
          </motion.div>

          {/* Visual Elements */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                {/* Community Stats */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-yellow-400/20 to-yellow-500/10 p-6 rounded-xl text-center border border-yellow-400/30"
                >
                  <div className="text-4xl font-black text-yellow-400 mb-2">500+</div>
                  <div className="text-gray-300 font-medium">Community Members</div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-yellow-400/20 to-yellow-500/10 p-6 rounded-xl text-center border border-yellow-400/30"
                >
                  <div className="text-4xl font-black text-yellow-400 mb-2">24+</div>
                  <div className="text-gray-300 font-medium">Events Hosted</div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-yellow-400/20 to-yellow-500/10 p-6 rounded-xl text-center border border-yellow-400/30"
                >
                  <div className="text-4xl font-black text-yellow-400 mb-2">15+</div>
                  <div className="text-gray-300 font-medium">Projects</div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-yellow-400/20 to-yellow-500/10 p-6 rounded-xl text-center border border-yellow-400/30"
                >
                  <div className="text-4xl font-black text-yellow-400 mb-2">10+</div>
                  <div className="text-gray-300 font-medium">Partners</div>
                </motion.div>
              </div>
              
              {/* Values */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center">Our Values</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 text-yellow-400 rounded-full text-sm font-medium border border-yellow-400/30"
                  >
                    Collaboration
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 text-yellow-400 rounded-full text-sm font-medium border border-yellow-400/30"
                  >
                    Open Source
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 text-yellow-400 rounded-full text-sm font-medium border border-yellow-400/30"
                  >
                    Education
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 text-yellow-400 rounded-full text-sm font-medium border border-yellow-400/30"
                  >
                    Innovation
                  </motion.span>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-yellow-400/10 rounded-full blur-xl"></div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-4xl md:text-5xl font-black text-white mb-8">Join Our Community</h3>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Whether you're a seasoned data professional or just starting your journey, there's a place for you in our community.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-xl rounded-2xl shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300"
          >
            Get Involved
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}