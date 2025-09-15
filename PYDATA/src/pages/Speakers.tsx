import { motion } from "framer-motion";

interface Speaker {
  name: string;
  title: string;
  company: string;
  image: string;
  bio: string;
  topics: string[];
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

const speakers: Speaker[] = [
  { 
    name: "Dr. Amina Juma", 
    title: "Chief Data Scientist", 
    company: "African Data Institute", 
    image: "/assets/amina.jpg",
    bio: "Leading expert in machine learning applications for African markets with 15+ years of experience in data science and AI.",
    topics: ["Machine Learning", "AI Ethics", "Data Governance"],
    social: {
      twitter: "@amina_juma",
      linkedin: "amina-juma",
      github: "amina-juma"
    }
  },
  { 
    name: "Samuel Tekle", 
    title: "Senior ML Engineer", 
    company: "Tech Innovation Hub", 
    image: "/assets/samuel.jpg",
    bio: "Specialist in deep learning and computer vision with extensive experience in building scalable ML systems.",
    topics: ["Deep Learning", "Computer Vision", "MLOps"],
    social: {
      twitter: "@samuel_tekle",
      linkedin: "samuel-tekle",
      github: "samuel-tekle"
    }
  },
  { 
    name: "Grace Mwambene", 
    title: "Data Visualization Expert", 
    company: "Visual Analytics Co.", 
    image: "/assets/grace.jpg",
    bio: "Award-winning data visualization designer who transforms complex data into compelling visual stories.",
    topics: ["Data Visualization", "Storytelling", "Design"],
    social: {
      twitter: "@grace_mwambene",
      linkedin: "grace-mwambene",
      github: "grace-mwambene"
    }
  },
  { 
    name: "Dr. Michael Chen", 
    title: "Research Director", 
    company: "AI Research Lab", 
    image: "/assets/michael.jpg",
    bio: "Renowned researcher in natural language processing and computational linguistics with numerous publications.",
    topics: ["NLP", "Computational Linguistics", "Research"],
    social: {
      twitter: "@michael_chen",
      linkedin: "michael-chen",
      github: "michael-chen"
    }
  },
  { 
    name: "Fuad Habib", 
    title: "Data Engineering Lead", 
    company: "Cloud Solutions Ltd", 
    image: "/assets/sarah.jpg",
    bio: "Expert in big data processing and cloud architecture, specializing in building robust data pipelines.",
    topics: ["Data Engineering", "Cloud Computing", "Big Data"],
    social: {
      twitter: "@sarah_kimani",
      linkedin: "sarah-kimani",
      github: "sarah-kimani"
    }
  },
  { 
    name: "Prof. Noah ", 
    title: "Professor of Statistics", 
    company: "University of Nairobi", 
    image: "/assets/david.jpg",
    bio: "Distinguished professor and researcher in statistical methods and their applications in African contexts.",
    topics: ["Statistics", "Research Methods", "Education"],
    social: {
      twitter: "@david_mwangi",
      linkedin: "david-mwangi",
      github: "david-mwangi"
    }
  },
];

export default function Speakers() {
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
            <span className="text-white">Our</span>
            <br />
            <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text">
              Speakers
            </span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-300 mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Meet the industry leaders, researchers, and innovators who will share their expertise and insights at PyData Tanzania 2025.
          </p>
        </motion.div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {speakers.map((speaker, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300"
            >
              {/* Speaker Image */}
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 border-4 border-yellow-400/30 flex items-center justify-center">
                  <div className="text-4xl font-bold text-yellow-400">
                    {speaker.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-black text-sm">⭐</span>
                </div>
              </div>

              {/* Speaker Info */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{speaker.name}</h3>
                <p className="text-yellow-400 font-semibold text-lg mb-1">{speaker.title}</p>
                <p className="text-gray-300 text-sm">{speaker.company}</p>
              </div>

              {/* Bio */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 text-center">
                {speaker.bio}
              </p>

              {/* Topics */}
              <div className="mb-6">
                <h4 className="text-yellow-400 font-semibold mb-3 text-center">Expertise</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {speaker.topics.map((topic, topicIdx) => (
                    <span 
                      key={topicIdx}
                      className="px-3 py-1 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 text-yellow-400 rounded-full text-xs font-medium border border-yellow-400/30"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-4">
                {speaker.social.twitter && (
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={`https://twitter.com/${speaker.social.twitter.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 border border-yellow-400/30 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-yellow-400/30 hover:to-yellow-500/20 transition-all duration-300"
                  >
                    <span className="text-yellow-400 text-sm">🐦</span>
                  </motion.a>
                )}
                {speaker.social.linkedin && (
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={`https://linkedin.com/in/${speaker.social.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 border border-yellow-400/30 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-yellow-400/30 hover:to-yellow-500/20 transition-all duration-300"
                  >
                    <span className="text-yellow-400 text-sm">💼</span>
                  </motion.a>
                )}
                {speaker.social.github && (
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={`https://github.com/${speaker.social.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 border border-yellow-400/30 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-yellow-400/30 hover:to-yellow-500/20 transition-all duration-300"
                  >
                    <span className="text-yellow-400 text-sm">⚡</span>
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <h3 className="text-4xl md:text-5xl font-black text-white mb-8">Want to Speak?</h3>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            We're always looking for passionate speakers to share their knowledge and experiences with our community.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-xl rounded-2xl shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300"
          >
            Submit Your Talk
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
