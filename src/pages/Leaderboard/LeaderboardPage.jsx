import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Trophy,
  Medal,
  Award,
  Vote,
  User,
  MapIcon,
  Building,
  ThumbsUp,
  MessageSquare,
  Send,
  CheckCircle,
  TrendingUp,
  Crown,
  Star,
  Users,
  X
} from "lucide-react";

const LeaderboardPage = () => {
  const [selectedCity, setSelectedCity] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [mlaData, setMlaData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasVoted, setHasVoted] = useState(false);
  const [showVoteForm, setShowVoteForm] = useState(false);
  const [selectedMLA, setSelectedMLA] = useState(null);
  const [voteForm, setVoteForm] = useState({ name: "", aadhaar: "" });
  const [newComment, setNewComment] = useState("");

  // Cities data from Madhya Pradesh
  const cities = [
    { rank: 1, city: "Indore", district: "Indore District" },
    { rank: 2, city: "Bhopal", district: "Bhopal District" },
    { rank: 3, city: "Jabalpur", district: "Jabalpur District" },
    { rank: 4, city: "Gwalior", district: "Gwalior District" },
    { rank: 5, city: "Ujjain", district: "Ujjain District" },
    { rank: 6, city: "Sagar", district: "Sagar District" },
    { rank: 7, city: "Dewas", district: "Dewas District" },
    { rank: 8, city: "Satna", district: "Satna District" },
    { rank: 9, city: "Ratlam", district: "Ratlam District" },
    { rank: 10, city: "Rewa", district: "Rewa District" },
  ];

  // Dummy comments
  const [comments, setComments] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      text: "Great initiative! Finally we can track our leaders' performance.",
      time: "2 hours ago",
      likes: 12
    },
    {
      id: 2,
      name: "प्रिया शर्मा",
      text: "यह बहुत अच्छा प्लेटफॉर्म है। अब हम अपने नेताओं की तुलना कर सकते हैं।",
      time: "3 hours ago",
      likes: 8
    },
    {
      id: 3,
      name: "Amit Verma",
      text: "Voting system is smooth and transparent. Keep up the good work!",
      time: "5 hours ago",
      likes: 15
    },
    {
      id: 4,
      name: "सुनीता देवी",
      text: "हमारे क्षेत्र के MLA की जानकारी मिल गई। धन्यवाद!",
      time: "1 day ago",
      likes: 6
    }
  ]);

  const GEMINI_API_KEY = "AIzaSyD7aVF2Rx0i7KqT3u8gG8JPo8IeWUU0Izc";
  const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

  // Live vote updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setMlaData(prev => prev.map(mla => ({
        ...mla,
        votes: mla.votes + Math.floor(Math.random() * 3) - 1, // Random +2, +1, 0, -1
      })).filter(mla => mla.votes >= 0)); // Keep votes non-negative
    }, 3000);

    return () => clearInterval(interval);
  }, [mlaData]);

  const fetchMLAData = async (city) => {
    setLoading(true);
    setError("");
    setMlaData([]);

    const prompt = `Task:
Given a city name in India, return an array of politicians belonging to that city. 
Give me all the politicians in that city.
Each politicians should have the following fields only:
- politician_name (string): Full name of the politician
- area (string): Constituency or area the politician represents
- party (string): Political party of the politician
Do not include any extra explanation, text, or formatting. 
Respond ONLY with valid JSON.

City: ${city}`;

    try {
      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      });

      const data = await response.json();

      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const responseText = data.candidates[0].content.parts[0].text;
        const cleanedText = responseText
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        try {
          const jsonData = JSON.parse(cleanedText);
          const mlaWithVotes = jsonData.map((mla, index) => ({
            ...mla,
            id: index + 1,
            votes: Math.floor(Math.random() * 500) + 100, // Random initial votes
            rank: index + 1
          }));
          // Sort by votes initially
          const sortedMLA = mlaWithVotes.sort((a, b) => b.votes - a.votes);
          setMlaData(sortedMLA);
        } catch (parseError) {
          console.error("JSON Parse Error:", parseError, cleanedText);
          setError("Failed to parse response data");
        }
      } else {
        setError("No data received from API");
      }
    } catch (err) {
      console.error("API Error:", err);
      setError("Failed to fetch MLA data");
    } finally {
      setLoading(false);
    }
  };

  const handleVote = (mla) => {
    if (hasVoted) return;
    setSelectedMLA(mla);
    setShowVoteForm(true);
  };

  const submitVote = () => {
    if (!voteForm.name.trim() || !voteForm.aadhaar.trim()) {
      alert("Please fill all fields!");
      return;
    }
    
    // Update vote count
    setMlaData(prev => prev.map(mla => 
      mla.id === selectedMLA.id 
        ? { ...mla, votes: mla.votes + 1 }
        : mla
    ).sort((a, b) => b.votes - a.votes));
    
    setHasVoted(true);
    setShowVoteForm(false);
    setVoteForm({ name: "", aadhaar: "" });
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    
    const comment = {
      id: comments.length + 1,
      name: "You",
      text: newComment,
      time: "Just now",
      likes: 0
    };
    
    setComments(prev => [comment, ...prev]);
    setNewComment("");
  };

  const getRankIcon = (index) => {
    if (index === 0) return <Crown className="w-6 h-6 text-yellow-500" />;
    if (index === 1) return <Medal className="w-6 h-6 text-gray-400" />;
    if (index === 2) return <Award className="w-6 h-6 text-orange-500" />;
    return <Star className="w-5 h-5 text-blue-500" />;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - Dark Theme */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left Side - Text Content */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-white space-y-8"
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-full px-4 py-2 text-sm font-medium"
                >
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span>MLA Leaderboard & Voting</span>
                </motion.div>

                {/* Main Heading */}
                <div className="space-y-4">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-5xl lg:text-7xl font-bold leading-tight"
                  >
                    <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                      Champions
                    </span>
                    <br />
                    <span className="text-white">Arena</span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-xl"
                  >
                    Vote for your favorite MLAs and see live rankings. Your voice matters in shaping the leaderboard!
                  </motion.p>
                </div>

                {/* City Selector */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="space-y-4 pt-8"
                >
                  <div className="flex items-center space-x-2 text-gray-300">
                    <MapIcon className="w-5 h-5" />
                    <span className="font-medium">Choose Your Battleground</span>
                  </div>

                  <div className="relative max-w-md">
                    <button
                      onClick={() => setIsOpen(!isOpen)}
                      className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-4 text-left text-white font-medium hover:bg-white/15 transition-all duration-300 flex items-center justify-between group"
                    >
                      <span>{selectedCity || "Select your city..."}</span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        className="text-gray-400 group-hover:text-white transition-colors"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </button>

                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-50 max-h-64 overflow-y-auto"
                      >
                        {cities.map((city) => (
                          <button
                            key={city.rank}
                            onClick={() => {
                              setSelectedCity(city.city);
                              setIsOpen(false);
                              fetchMLAData(city.city);
                            }}
                            className="w-full text-left p-4 hover:bg-white/10 transition-all duration-200 text-white first:rounded-t-2xl last:rounded-b-2xl"
                          >
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-medium">{city.city}</div>
                                <div className="text-sm text-gray-400">{city.district}</div>
                              </div>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Side - Trophy Illustration */}
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                className="relative flex items-center justify-center"
              >
                <div className="relative">
                  {/* Main Trophy */}
                  <motion.div
                    animate={{
                      y: [0, -20, 0],
                      rotateY: [0, 5, 0, -5, 0],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative w-80 h-80 flex items-center justify-center"
                  >
                    <div className="text-9xl">🏆</div>
                    
                    {/* Floating trophies */}
                    <motion.div
                      animate={{
                        y: [0, -30, 0],
                        x: [0, -20, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                      }}
                      className="absolute -top-16 -left-16 text-4xl"
                    >
                      🥈
                    </motion.div>
                    
                    <motion.div
                      animate={{
                        y: [0, -25, 0],
                        x: [0, 20, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                      }}
                      className="absolute -top-16 -right-16 text-4xl"
                    >
                      🥉
                    </motion.div>
                    
                    {/* Medals around */}
                    <motion.div
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0"
                    >
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute text-2xl"
                          style={{
                            left: `${50 + 40 * Math.cos((i * 60 * Math.PI) / 180)}%`,
                            top: `${50 + 40 * Math.sin((i * 60 * Math.PI) / 180)}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                        >
                          🏅
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* Floating particles */}
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
                      animate={{
                        y: [0, -100],
                        x: [0, Math.random() * 100 - 50],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeOut",
                      }}
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: "100%",
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard Section - Light Theme */}
      <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen py-20">
        <div className="container mx-auto px-6 lg:px-12">
          {loading && (
            <div className="flex justify-center items-center py-20">
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"
                />
                <p className="text-gray-600 text-lg">Loading politicians...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="text-center py-20">
              <div className="bg-red-50 border border-red-200 rounded-2xl p-8 max-w-md mx-auto">
                <p className="text-red-600 font-medium">{error}</p>
                <button
                  onClick={() => fetchMLAData(selectedCity)}
                  className="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {mlaData.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 flex items-center justify-center space-x-4">
                  <Trophy className="w-12 h-12 text-yellow-500" />
                  <span>Live Leaderboard</span>
                  <TrendingUp className="w-10 h-10 text-green-500" />
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  MLAs from {selectedCity} ranked by live votes
                </p>
                {hasVoted && (
                  <div className="mt-4 inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
                    <CheckCircle className="w-5 h-5" />
                    <span>Thank you for voting!</span>
                  </div>
                )}
              </div>

              <div className="grid gap-6 max-w-4xl mx-auto">
                {mlaData.map((mla, index) => (
                  <motion.div
                    key={mla.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-white rounded-3xl shadow-lg border-2 p-6 ${
                      index === 0 ? 'border-yellow-300 bg-gradient-to-r from-yellow-50 to-orange-50' :
                      index === 1 ? 'border-gray-300 bg-gradient-to-r from-gray-50 to-blue-50' :
                      index === 2 ? 'border-orange-300 bg-gradient-to-r from-orange-50 to-red-50' :
                      'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-3">
                          {getRankIcon(index)}
                          <div className="text-3xl font-bold text-gray-600">
                            #{index + 1}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl ${
                            index === 0 ? 'bg-gradient-to-r from-yellow-400 to-orange-400' :
                            index === 1 ? 'bg-gradient-to-r from-gray-400 to-blue-400' :
                            index === 2 ? 'bg-gradient-to-r from-orange-400 to-red-400' :
                            'bg-gradient-to-r from-blue-400 to-purple-400'
                          }`}>
                            {mla.politician_name ? mla.politician_name.charAt(0).toUpperCase() : "M"}
                          </div>
                          
                          <div>
                            <div className="font-bold text-gray-900 text-xl">
                              {mla.politician_name || "Unknown"}
                            </div>
                            <div className="text-gray-600 flex items-center space-x-4">
                              <span className="flex items-center space-x-1">
                                <MapIcon className="w-4 h-4" />
                                <span>{mla.area || "Unknown Area"}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Building className="w-4 h-4" />
                                <span>{mla.party || "Independent"}</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <motion.div
                            key={mla.votes}
                            initial={{ scale: 1.2, color: "#10B981" }}
                            animate={{ scale: 1, color: "#374151" }}
                            className="text-3xl font-bold text-gray-700"
                          >
                            {mla.votes}
                          </motion.div>
                          <div className="text-sm text-gray-500">votes</div>
                        </div>
                        
                        <button
                          onClick={() => handleVote(mla)}
                          disabled={hasVoted}
                          className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                            hasVoted 
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                              : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                          }`}
                        >
                          <Vote className="w-5 h-5" />
                          <span>{hasVoted ? 'Voted' : 'Vote'}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Comments Section */}
      {mlaData.length > 0 && (
        <div className="bg-white py-20 border-t">
          <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center space-x-3">
                <MessageSquare className="w-8 h-8 text-blue-500" />
                <span>Community Comments</span>
              </h3>
              <p className="text-gray-600">Share your thoughts and opinions</p>
            </div>

            {/* Add Comment */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <div className="flex space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                  Y
                </div>
                <div className="flex-1">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write your comment here..."
                    className="w-full p-4 border border-gray-300 rounded-xl resize-none h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex justify-end mt-3">
                    <button
                      onClick={addComment}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center space-x-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Post Comment</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                      {comment.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-semibold text-gray-900">
                          {comment.name}
                        </span>
                        <span className="text-gray-500 text-sm">{comment.time}</span>
                      </div>
                      <p className="text-gray-700 mb-3">{comment.text}</p>
                      <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-sm">{comment.likes}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Vote Form Modal */}
      <AnimatePresence>
        {showVoteForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowVoteForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  <Vote className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Vote for {selectedMLA?.politician_name}
                </h3>
                <p className="text-gray-600">
                  Please fill in your details to cast your vote
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={voteForm.name}
                    onChange={(e) => setVoteForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aadhaar Number *
                  </label>
                  <input
                    type="text"
                    value={voteForm.aadhaar}
                    onChange={(e) => setVoteForm(prev => ({ ...prev, aadhaar: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your Aadhaar number"
                    maxLength={12}
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={() => setShowVoteForm(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitVote}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 font-semibold shadow-lg"
                  >
                    Submit Vote
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowVoteForm(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LeaderboardPage;