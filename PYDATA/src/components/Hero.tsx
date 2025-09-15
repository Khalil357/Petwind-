import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black/95 to-black/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        
        
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-yellow-400/20 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-yellow-400/30 rounded-lg rotate-45 animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-yellow-400/25 rounded-full animate-ping"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border border-yellow-400/20 rounded-lg rotate-12 animate-pulse"></div>
        
        {/* Data visualization patterns */}
        <div className="absolute top-1/4 right-1/4 w-2 h-32 bg-gradient-to-b from-yellow-400/40 to-transparent animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-2 h-24 bg-gradient-to-t from-yellow-400/30 to-transparent animate-bounce"></div>
        <div className="absolute top-1/2 left-10 w-2 h-16 bg-gradient-to-b from-yellow-400/50 to-transparent animate-ping"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 md:px-12 lg:px-24">
        
        {/* Logo/Brand */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-white">Py</span>
            <span className="text-yellow-400">Data TANZANIA</span>
          </div>
          <div className="text-2xl md:text-3xl font-bold text-yellow-400 tracking-wider">
            2025
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
        >
          <span className="text-white">The Future of</span>
          <br />
          <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text">
            Data Science
          </span>
          <br />
          <span className="text-white">in Africa</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl leading-relaxed"
        >
          Join leading data scientists, engineers, and innovators for an immersive 
          <span className="text-yellow-400 font-semibold"> 2-day conference</span> featuring 
          cutting-edge workshops, inspiring talks, and unparalleled networking opportunities.
        </motion.p>

        {/* Event Info Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col md:flex-row gap-6 mb-12"
        >
          <div className="group bg-gradient-to-r from-yellow-400/10 to-yellow-500/10 backdrop-blur-sm border border-yellow-400/30 px-8 py-6 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
            <div className="text-3xl mb-2">📅</div>
            <div className="text-yellow-400 font-bold text-lg">August 15-16</div>
            <div className="text-gray-300 text-sm">2025</div>
          </div>
          
          <div className="group bg-gradient-to-r from-yellow-400/10 to-yellow-500/10 backdrop-blur-sm border border-yellow-400/30 px-8 py-6 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
            <div className="text-3xl mb-2">📍</div>
            <div className="text-yellow-400 font-bold text-lg">Dar es Salaam</div>
            <div className="text-gray-300 text-sm">Tanzania</div>
          </div>
          
          <div className="group bg-gradient-to-r from-yellow-400/10 to-yellow-500/10 backdrop-blur-sm border border-yellow-400/30 px-8 py-6 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/20">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-yellow-400 font-bold text-lg">500+</div>
            <div className="text-gray-300 text-sm">Attendees</div>
          </div>
        </motion.div>

        {/* Call-to-Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <motion.a
            href="#register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-12 py-5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-lg rounded-2xl shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Register Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.a>
          
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-12 py-5 bg-transparent border-2 border-yellow-400 text-yellow-400 font-bold text-lg rounded-2xl hover:bg-yellow-400 hover:text-black transition-all duration-300"
          >
            Learn More
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-yellow-400 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-yellow-400 rounded-full mt-2"
            ></motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
