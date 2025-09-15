import { motion } from "framer-motion";

interface Sponsor {
  name: string;
  logo: string;
  link: string;
  tier: "platinum" | "gold" | "silver" | "bronze";
  description: string;
}

const sponsors: Sponsor[] = [
  { 
    name: "TechCorp Africa", 
    logo: "/assets/techcorp.png", 
    link: "https://techcorp.africa", 
    tier: "platinum",
    description: "Leading technology solutions provider across Africa"
  },
  { 
    name: "DataFlow Solutions", 
    logo: "/assets/dataflow.png", 
    link: "https://dataflow.solutions", 
    tier: "gold",
    description: "Innovative data analytics and cloud computing services"
  },
  { 
    name: "AI Innovations Lab", 
    logo: "/assets/ailab.png", 
    link: "https://ailab.innovations", 
    tier: "gold",
    description: "Cutting-edge artificial intelligence research and development"
  },
  { 
    name: "CloudTech Systems", 
    logo: "/assets/cloudtech.png", 
    link: "https://cloudtech.systems", 
    tier: "silver",
    description: "Enterprise cloud infrastructure and managed services"
  },
  { 
    name: "Analytics Pro", 
    logo: "/assets/analyticspro.png", 
    link: "https://analytics.pro", 
    tier: "silver",
    description: "Business intelligence and data visualization experts"
  },
  { 
    name: "StartupHub Tanzania", 
    logo: "/assets/startuphub.png", 
    link: "https://startuphub.tz", 
    tier: "bronze",
    description: "Supporting the next generation of tech entrepreneurs"
  },
];

const getTierColor = (tier: string): string => {
  const colors: Record<string, string> = {
    platinum: "from-gray-300 to-gray-100",
    gold: "from-yellow-400 to-yellow-300",
    silver: "from-gray-400 to-gray-300",
    bronze: "from-orange-400 to-orange-300"
  };
  return colors[tier] || "from-gray-400 to-gray-300";
};

const getTierBorderColor = (tier: string): string => {
  const colors: Record<string, string> = {
    platinum: "border-gray-300/30",
    gold: "border-yellow-400/30",
    silver: "border-gray-400/30",
    bronze: "border-orange-400/30"
  };
  return colors[tier] || "border-gray-400/30";
};

export default function Sponsors() {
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
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8">
            <span className="text-white">Our</span>
            <br />
            <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text">
              Sponsors
            </span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-300 mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We're grateful to our amazing sponsors who make PyData Tanzania 2025 possible. 
            Their support helps us create an incredible experience for our community.
          </p>
        </motion.div>

        {/* Sponsorship Tiers */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Sponsorship Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {["platinum", "gold", "silver", "bronze"].map((tier) => (
              <motion.div
                key={tier}
                whileHover={{ scale: 1.05 }}
                className={`bg-gradient-to-br ${getTierColor(tier)}/10 backdrop-blur-sm border ${getTierBorderColor(tier)} p-6 rounded-2xl text-center`}
              >
                <div className={`text-2xl font-bold mb-2 capitalize bg-gradient-to-r ${getTierColor(tier)} bg-clip-text text-transparent`}>
                  {tier}
                </div>
                <div className="text-gray-300 text-sm">
                  {tier === "platinum" && "Premium visibility and exclusive benefits"}
                  {tier === "gold" && "High visibility and networking opportunities"}
                  {tier === "silver" && "Good visibility and community engagement"}
                  {tier === "bronze" && "Basic visibility and community support"}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sponsors Grid */}
        <div className="space-y-16">
          {/* Platinum Sponsors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-yellow-400 text-center mb-8">Platinum Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {sponsors.filter(s => s.tier === "platinum").map((sponsor, idx) => (
                <motion.a
                  key={idx}
                  href={sponsor.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300"
                >
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 border-4 border-yellow-400/30 rounded-full flex items-center justify-center">
                      <div className="text-3xl font-bold text-yellow-400">
                        {sponsor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-2">{sponsor.name}</h4>
                    <p className="text-gray-300">{sponsor.description}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Gold Sponsors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-yellow-400 text-center mb-8">Gold Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sponsors.filter(s => s.tier === "gold").map((sponsor, idx) => (
                <motion.a
                  key={idx}
                  href={sponsor.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-6 rounded-2xl hover:shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300"
                >
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 border-4 border-yellow-400/30 rounded-full flex items-center justify-center">
                      <div className="text-2xl font-bold text-yellow-400">
                        {sponsor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{sponsor.name}</h4>
                    <p className="text-gray-300 text-sm">{sponsor.description}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Silver & Bronze Sponsors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-yellow-400 text-center mb-8">Silver & Bronze Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sponsors.filter(s => s.tier === "silver" || s.tier === "bronze").map((sponsor, idx) => (
                <motion.a
                  key={idx}
                  href={sponsor.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="group bg-gradient-to-br from-yellow-400/10 to-yellow-500/5 backdrop-blur-sm border border-yellow-400/20 p-6 rounded-2xl hover:shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300"
                >
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-yellow-400/20 to-yellow-500/10 border-4 border-yellow-400/30 rounded-full flex items-center justify-center">
                      <div className="text-xl font-bold text-yellow-400">
                        {sponsor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{sponsor.name}</h4>
                    <p className="text-gray-300 text-sm">{sponsor.description}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <h3 className="text-4xl md:text-5xl font-black text-white mb-8">Become a Sponsor</h3>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Join our community of forward-thinking companies and help us make PyData Tanzania 2025 an unforgettable experience.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-xl rounded-2xl shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300"
          >
            View Sponsorship Packages
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
