import { motion } from "framer-motion";
import { useState } from "react";

// Define types for our agenda items
type EventType = "keynote" | "workshop" | "talk" | "panel" | "break" | "social";

interface AgendaItem {
  time: string;
  event: string;
  speaker: string;
  location: string;
  type: EventType;
  description?: string;
}

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState(0);

  const agenda: AgendaItem[] = [
    { 
      time: "09:00 AM - 10:00 AM", 
      event: "Opening Keynote: The Future of Data Science in Africa", 
      speaker: "Dr. Amina Juma",
      location: "Main Hall",
      type: "keynote",
      description: "Join us for an inspiring keynote that explores the transformative potential of data science across the African continent."
    },
    { 
      time: "10:30 AM - 12:00 PM", 
      event: "Hands-On Machine Learning Workshop", 
      speaker: "Samuel Tekle & Team",
      location: "Workshop Room A",
      type: "workshop",
      description: "Learn practical machine learning techniques with real-world datasets and hands-on coding sessions."
    },
    { 
      time: "12:00 PM - 01:00 PM", 
      event: "Lunch & Networking", 
      speaker: "",
      location: "Dining Hall",
      type: "break",
      description: "Connect with fellow attendees over delicious local cuisine and networking opportunities."
    },
    { 
      time: "01:30 PM - 02:30 PM", 
      event: "Data Visualization in Python: Beyond the Basics", 
      speaker: "Grace Mwambene",
      location: "Conference Room B",
      type: "talk",
      description: "Discover advanced visualization techniques and storytelling through data visualization."
    },
    { 
      time: "03:00 PM - 04:30 PM", 
      event: "Panel Discussion: Open Source Data Tools in Tanzanian Industry", 
      speaker: "Various Experts",
      location: "Main Hall",
      type: "panel",
      description: "Industry leaders discuss the adoption and impact of open-source data tools in Tanzanian businesses."
    },
    { 
      time: "05:00 PM - 07:00 PM", 
      event: "Networking Reception", 
      speaker: "",
      location: "Rooftop Terrace",
      type: "social",
      description: "Relax and network with speakers, sponsors, and fellow attendees in a beautiful rooftop setting."
    },
  ];

  const getTypeColor = (type: EventType): string => {
    const colors: Record<EventType, string> = {
      keynote: "bg-yellow-400/20 text-yellow-400 border-yellow-400/30",
      workshop: "bg-yellow-400/20 text-yellow-400 border-yellow-400/30",
      talk: "bg-yellow-400/20 text-yellow-400 border-yellow-400/30",
      panel: "bg-yellow-400/20 text-yellow-400 border-yellow-400/30",
      break: "bg-gray-500/20 text-gray-400 border-gray-500/30",
      social: "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
    };
    return colors[type];
  };

  const getTypeIcon = (type: EventType): string => {
    const icons: Record<EventType, string> = {
      keynote: "🎤",
      workshop: "🛠️",
      talk: "📊",
      panel: "💬",
      break: "🍴",
      social: "🥂"
    };
    return icons[type];
  };

  return (
    <section className="w-full bg-black py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-64 h-64 border border-yellow-400/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-yellow-400/15 rounded-lg rotate-45 animate-bounce"></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-40 bg-gradient-to-b from-yellow-400/20 to-transparent animate-ping"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8">
            <span className="text-white">Event</span>
            <br />
            <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text">
              Schedule
            </span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-300 mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Plan your day at PyData Tanzania 2025. All times are in East Africa Time (EAT).
          </p>
          
          {/* Date Selector */}
          <div className="mt-12 flex justify-center space-x-4">
            {["Day 1", "Day 2", "Day 3"].map((day, index) => (
              <motion.button 
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDay(index)}
                className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
                  index === selectedDay 
                    ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-black shadow-2xl shadow-yellow-400/30" 
                    : "bg-gradient-to-r from-yellow-400/10 to-yellow-500/5 text-yellow-400 border border-yellow-400/30 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:to-yellow-500/10"
                }`}
              >
                {day}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Schedule Timeline */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400 to-yellow-300 transform -translate-x-1/2 hidden md:block"></div>
          
          <ul className="space-y-8">
            {agenda.map((item, idx) => (
              <motion.li 
                key={idx} 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 border-4 border-black transform -translate-x-1/2 -translate-y-3 z-10 hidden md:block"></div>
                
                <div className="md:flex items-start">
                  {/* Time - Mobile */}
                  <div className="md:hidden mb-4 pl-14">
                    <span className="font-bold text-yellow-400 text-lg">{item.time}</span>
                  </div>
                  
                  {/* Time - Desktop */}
                  <div className="hidden md:block w-1/3 pr-12 text-right pt-1">
                    <span className="font-bold text-yellow-400 text-lg">{item.time}</span>
                  </div>
                  
                  {/* Event Card */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="md:w-2/3 bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="text-2xl font-bold text-white leading-tight">{item.event}</h3>
                      <span className={`text-sm px-4 py-2 rounded-full border font-medium ${getTypeColor(item.type)}`}>
                        {getTypeIcon(item.type)} {item.type.toUpperCase()}
                      </span>
                    </div>
                    
                    {item.description && (
                      <p className="text-gray-300 text-lg mb-6 leading-relaxed">{item.description}</p>
                    )}
                    
                    {item.speaker && (
                      <div className="flex items-center mb-4">
                        <svg className="w-6 h-6 text-yellow-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                        <span className="text-gray-300 text-lg font-medium">{item.speaker}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center">
                        <svg className="w-6 h-6 text-yellow-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        <span className="text-gray-300 text-lg font-medium">{item.location}</span>
                      </div>
                      
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-yellow-400 hover:text-yellow-300 flex items-center text-sm font-medium bg-gradient-to-r from-yellow-400/10 to-yellow-500/5 px-4 py-2 rounded-lg border border-yellow-400/30 transition-all duration-300"
                      >
                        Add to calendar
                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 text-lg mb-8">Schedule subject to change. Please check back for updates.</p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-yellow-400/10 to-yellow-500/5 hover:from-yellow-400/20 hover:to-yellow-500/10 text-yellow-400 rounded-2xl font-bold text-lg border border-yellow-400/30 transition-all duration-300"
          >
            Download Full Schedule (PDF)
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}