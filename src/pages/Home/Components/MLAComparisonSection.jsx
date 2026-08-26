import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, TrendingUp, Award, ChevronRight, Sparkles, Crown, Target } from 'lucide-react';

const MLAComparisonSection = () => {
  const [hoveredSide, setHoveredSide] = useState(null);

  // Mock data for demonstration
  const mla1 = {
    name: "राजेश शर्मा",
    englishName: "Rajesh Sharma",
    party: "भारतीय जनता पार्टी",
    constituency: "इंदौर-1",
    experience: "12 वर्ष",
    rating: 4.2,
    promises: 85,
    projects: 23,
    avatar: "RS"
  };

  const mla2 = {
    name: "प्रिया गुप्ता",
    englishName: "Priya Gupta",
    party: "भारतीय राष्ट्रीय कांग्रेस",
    constituency: "इंदौर-2", 
    experience: "8 वर्ष",
    rating: 3.8,
    promises: 78,
    projects: 19,
    avatar: "PG"
  };

  // Floating particles
  const FloatingIcon = ({ icon: Icon, delay = 0, side = "left" }) => (
    <motion.div
      className={`absolute text-2xl ${side === 'left' ? 'text-blue-400' : 'text-orange-400'}`}
      animate={{
        y: [-10, -30, -10],
        x: side === 'left' ? [-5, 5, -5] : [5, -5, 5],
        rotate: [0, 360, 0],
        opacity: [0.6, 1, 0.6]
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
        ease: "easeInOut"
      }}
      style={{
        top: `${Math.random() * 80 + 10}%`,
        [side]: `${Math.random() * 30 + 10}%`
      }}
    >
      <Icon className="w-6 h-6" />
    </motion.div>
  );

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-100/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Floating icons */}
      <FloatingIcon icon={Award} delay={0} side="left" />
      <FloatingIcon icon={TrendingUp} delay={1} side="right" />
      <FloatingIcon icon={Target} delay={2} side="left" />
      <FloatingIcon icon={Crown} delay={3} side="right" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-orange-500/10 border border-blue-500/20 rounded-full px-6 py-3 mb-6">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-blue-800 font-semibold">Head-to-Head Comparison</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
              Battle of Leaders
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Compare your MLAs side by side and see who truly represents your interests better
          </p>
        </motion.div>

        {/* Main Comparison Arena */}
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            
            {/* Left MLA */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onHoverStart={() => setHoveredSide('left')}
              onHoverEnd={() => setHoveredSide(null)}
              className="relative group"
            >
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden"
              >
                {/* Background pattern */}
                {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div> */}
                
                {/* Champion badge */}
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 rounded-full p-3 shadow-lg"
                >
                  <Crown className="w-6 h-6" />
                </motion.div>

                {/* Avatar */}
                <div className="text-center mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-32 h-32 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-4 shadow-xl"
                  >
                    {mla1.avatar}
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-2">{mla1.name}</h3>
                  <p className="text-blue-100 text-lg mb-1">{mla1.englishName}</p>
                  <p className="text-blue-200">{mla1.party}</p>
                </div>

                {/* Stats */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100">Constituency:</span>
                    <span className="font-semibold">{mla1.constituency}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100">Experience:</span>
                    <span className="font-semibold">{mla1.experience}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100">Rating:</span>
                    <div className="flex items-center space-x-1">
                      <span className="font-semibold">{mla1.rating}</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-3 h-3 rounded-full ${
                              i < Math.floor(mla1.rating) ? 'bg-yellow-400' : 'bg-white/30'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100">Promises Kept:</span>
                    <span className="font-semibold">{mla1.promises}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100">Projects:</span>
                    <span className="font-semibold">{mla1.projects}</span>
                  </div>
                </div>

                {/* Power indicator */}
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mt-6 bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
                >
                  <div className="text-2xl font-bold">💪</div>
                  <div className="text-sm">CHALLENGER</div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* VS Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center relative"
            >
              {/* Lightning effects */}
              {/* <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-orange-500/20 rounded-full blur-xl"
              ></motion.div> */}

              <div className="relative bg-white rounded-full w-32 h-32 mx-auto flex items-center justify-center shadow-2xl border-4 border-gray-100">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotateZ: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl font-black bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent"
                >
                  VS
                </motion.div>
              </div>

              {/* Energy rings */}
              {/* {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                  className="absolute inset-0 border-2 border-gradient-to-r from-blue-500 to-orange-500 rounded-full"
                  style={{
                    width: `${120 + i * 20}px`,
                    height: `${120 + i * 20}px`,
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              ))} */}

              {/* Compare button */}
              <motion.button
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl transition-all duration-300 flex items-center space-x-2 mx-auto group cursor-pointer z-30"
              >
                <Zap className="w-6 h-6" />
                <span>Compare MLAs</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>

            {/* Right MLA */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              onHoverStart={() => setHoveredSide('right')}
              onHoverEnd={() => setHoveredSide(null)}
              className="relative group"
            >
              <motion.div
                whileHover={{ scale: 1.05, rotateY: -5 }}
                className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden"
              >
                {/* Background pattern */}
                {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div> */}
                
                {/* Rising star badge */}
                <motion.div
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 -left-4 bg-green-400 text-green-900 rounded-full p-3 shadow-lg"
                >
                  <TrendingUp className="w-6 h-6" />
                </motion.div>

                {/* Avatar */}
                <div className="text-center mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="w-32 h-32 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-4 shadow-xl"
                  >
                    {mla2.avatar}
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-2">{mla2.name}</h3>
                  <p className="text-orange-100 text-lg mb-1">{mla2.englishName}</p>
                  <p className="text-orange-200">{mla2.party}</p>
                </div>

                {/* Stats */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-orange-100">Constituency:</span>
                    <span className="font-semibold">{mla2.constituency}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-orange-100">Experience:</span>
                    <span className="font-semibold">{mla2.experience}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-orange-100">Rating:</span>
                    <div className="flex items-center space-x-1">
                      <span className="font-semibold">{mla2.rating}</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-3 h-3 rounded-full ${
                              i < Math.floor(mla2.rating) ? 'bg-yellow-400' : 'bg-white/30'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-orange-100">Promises Kept:</span>
                    <span className="font-semibold">{mla2.promises}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-orange-100">Projects:</span>
                    <span className="font-semibold">{mla2.projects}</span>
                  </div>
                </div>

                {/* Power indicator */}
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="mt-6 bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
                >
                  <div className="text-2xl font-bold">🚀</div>
                  <div className="text-sm">RISING STAR</div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Stats Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20"
          >
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              ⚡ Quick Comparison
            </h3>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{mla1.experience}</div>
                <div className="text-sm text-gray-600">vs</div>
                <div className="text-3xl font-bold text-orange-600">{mla2.experience}</div>
                <div className="text-gray-700 font-medium mt-2">Experience</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{mla1.rating}/5</div>
                <div className="text-sm text-gray-600">vs</div>
                <div className="text-3xl font-bold text-orange-600">{mla2.rating}/5</div>
                <div className="text-gray-700 font-medium mt-2">Rating</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{mla1.promises}%</div>
                <div className="text-sm text-gray-600">vs</div>
                <div className="text-3xl font-bold text-orange-600">{mla2.promises}%</div>
                <div className="text-gray-700 font-medium mt-2">Promises</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{mla1.projects}</div>
                <div className="text-sm text-gray-600">vs</div>
                <div className="text-3xl font-bold text-orange-600">{mla2.projects}</div>
                <div className="text-gray-700 font-medium mt-2">Projects</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MLAComparisonSection;