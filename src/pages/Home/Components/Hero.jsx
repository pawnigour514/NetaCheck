import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Search,
  ArrowRight,
  MapPin,
  Users,
  TrendingUp,
  Loader2,
  User,
  MapIcon,
  Building,
} from "lucide-react";

const HeroSection = () => {
  const [selectedCity, setSelectedCity] = useState("Indore");
  const [isOpen, setIsOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mlaData, setMlaData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
    { rank: 11, city: "Katni", district: "Katni District" },
    { rank: 12, city: "Singrauli", district: "Singrauli District" },
    { rank: 13, city: "Burhanpur", district: "Burhanpur District" },
    { rank: 14, city: "Khandwa", district: "Khandwa District" },
    { rank: 15, city: "Morena", district: "Morena District" },
    { rank: 16, city: "Bhind", district: "Bhind District" },
    { rank: 17, city: "Guna", district: "Guna District" },
    { rank: 18, city: "Shivpuri", district: "Shivpuri District" },
    { rank: 19, city: "Chhindwara", district: "Chhindwara District" },
    { rank: 20, city: "Vidisha", district: "Vidisha District" },
    { rank: 21, city: "Chhatarpur", district: "Chhatarpur District" },
    { rank: 22, city: "Mandsaur", district: "Mandsaur District" },
    { rank: 23, city: "Damoh", district: "Damoh District" },
    { rank: 24, city: "Neemach", district: "Neemuch District" },
    { rank: 25, city: "Pithampur", district: "Dhar District" },
    { rank: 26, city: "Narmadapuram", district: "Hoshangabad District" },
    { rank: 27, city: "Khargone", district: "Khargone District" },
    { rank: 28, city: "Itarsi", district: "Hoshangabad District" },
    { rank: 29, city: "Sehore", district: "Sehore District" },
    { rank: 30, city: "Betul", district: "Betul District" },
    { rank: 31, city: "Seoni", district: "Seoni District" },
    { rank: 32, city: "Datia", district: "Datia District" },
    { rank: 33, city: "Nagda", district: "Ujjain District" },
    { rank: 34, city: "Shajapur", district: "Shajapur District" },
  ];

  const GEMINI_API_KEY = "AIzaSyDrABdnm9x7WXO3wMzEUK-VYei-c371kUg";
  const GEMINI_API_URL =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

  useEffect(() => {
    fetchMLAData(selectedCity);
  }, [selectedCity]);

  const fetchMLAData = async (city) => {
    setLoading(true);
    setError("");
    setMlaData([]);

    const prompt = `Task:
Given a city name in India, return an array of MLAs belonging to that city. 
Give me the all MLAs in that city.
Each MLA should have the following fields only:
- mla_name (string): Full name of the MLA
- area (string): Constituency or area the MLA represents
- party (string): Political party of the MLA
Do not include any extra explanation, text, or formatting. 
Respond ONLY with valid JSON.
Example Input:
City: Indore
Example Output:
[
  {
    "mla_name": "Ramesh Mendola",
    "area": "Indore-2",
    "party": "Bharatiya Janata Party"
  },
  {
    "mla_name": "Sanjay Shukla",
    "area": "Indore-1",
    "party": "Indian National Congress"
  }
]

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

        // Clean Gemini’s output (remove ```json ... ``` wrappers)
        const cleanedText = responseText
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        try {
          const jsonData = JSON.parse(cleanedText);
          setMlaData(jsonData);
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

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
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
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500/20 to-green-500/20 border border-orange-500/30 rounded-full px-4 py-2 text-sm font-medium"
              >
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span>Madhya Pradesh Election Portal</span>
              </motion.div>

              {/* Main Heading */}
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl lg:text-7xl font-bold leading-tight"
                >
                  <span className="bg-gradient-to-r from-orange-400 via-white to-green-400 bg-clip-text text-transparent">
                    Apna Leader
                  </span>
                  <br />
                  <span className="text-white">Jano!!</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-xl"
                >
                  Compare your MLAs, track their performance, and make informed
                  decisions for a stronger democracy.
                </motion.p>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="grid grid-cols-3 gap-6 pt-8"
              >
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-orange-400">230+</div>
                  <div className="text-sm text-gray-400">MLAs Tracked</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-green-400">34+</div>
                  <div className="text-sm text-gray-400">Cities Covered</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-blue-400">100%</div>
                  <div className="text-sm text-gray-400">Transparency</div>
                </div>
              </motion.div>

              {/* City Selector */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="space-y-4 pt-8"
              >
                <div className="flex items-center space-x-2 text-gray-300">
                  <MapPin className="w-5 h-5" />
                  <span className="font-medium">Select Your City</span>
                </div>

                <div className="relative max-w-md">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-4 text-left text-white font-medium hover:bg-white/15 transition-all duration-300 flex items-center justify-between group"
                  >
                    <span className="flex items-center space-x-3">
                      <Search className="w-5 h-5 text-gray-400" />
                      <span>{selectedCity || "Choose your city..."}</span>
                    </span>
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
                          }}
                          className="w-full text-left p-4 hover:bg-white/10 transition-all duration-200 text-white first:rounded-t-2xl last:rounded-b-2xl"
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-medium">{city.city}</div>
                              <div className="text-sm text-gray-400">
                                {city.district}
                              </div>
                            </div>
                            <div className="text-xs text-orange-400 font-medium">
                              #{city.rank}
                            </div>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>

                {selectedCity && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-2xl transition-all duration-300 flex items-center space-x-2 group"
                    onClick={() => fetchMLAData(selectedCity)}
                  >
                    <span>Compare MLAs in {selectedCity}</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                )}
              </motion.div>
            </motion.div>

            {/* Right Side - Visual Element */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              className="relative flex items-center justify-center"
            >
              {/* Main silhouette with question mark */}
              <div className="relative">
                {/* Glowing backdrop */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-orange-500 to-green-500 rounded-full blur-3xl"
                ></motion.div>

                {/* Person silhouette */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative w-80 h-80 bg-gradient-to-b from-slate-700 to-slate-900 rounded-full shadow-2xl flex items-center justify-center border border-white/10"
                >
                  {/* Question mark */}
                  <motion.div
                    animate={{
                      rotateY: [0, 360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      rotateY: {
                        duration: 6,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      scale: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="text-8xl font-bold text-white/80"
                  >
                    ?
                  </motion.div>

                  {/* Floating particles around */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-3 h-3 bg-gradient-to-r from-orange-400 to-green-400 rounded-full"
                      animate={{
                        x: [0, Math.cos((i * 45 * Math.PI) / 180) * 150],
                        y: [0, Math.sin((i * 45 * Math.PI) / 180) * 150],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                      style={{
                        left: "50%",
                        top: "50%",
                        marginLeft: "-6px",
                        marginTop: "-6px",
                      }}
                    />
                  ))}
                </motion.div>

                {/* Info cards floating around */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-16 -left-16 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4 text-white"
                >
                  <Users className="w-6 h-6 text-orange-400 mb-2" />
                  <div className="text-sm font-medium">Track Performance</div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, 20, 0],
                    rotate: [0, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute -bottom-16 -right-16 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4 text-white"
                >
                  <TrendingUp className="w-6 h-6 text-green-400 mb-2" />
                  <div className="text-sm font-medium">Compare Leaders</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* MLA Data Table Section */}
      {(mlaData?.length > 0 || loading || error) && (
        <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  MLAs from {selectedCity}
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Discover and compare your local representatives
                </p>
              </div>

              {loading && (
                <div className="flex justify-center items-center py-20">
                  <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-orange-500 mx-auto mb-4" />
                    <p className="text-gray-600 text-lg">
                      Fetching MLA data...
                    </p>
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
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-orange-500 to-green-500 p-6">
                    <h3 className="text-2xl font-bold text-white flex items-center space-x-3">
                      <Users className="w-8 h-8" />
                      <span>
                        {mlaData.length} MLA{mlaData.length > 1 ? "s" : ""}{" "}
                        Found
                      </span>
                    </h3>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="text-left py-6 px-8 font-bold text-gray-900">
                            <div className="flex items-center space-x-2">
                              <User className="w-5 h-5" />
                              <span>MLA Name</span>
                            </div>
                          </th>
                          <th className="text-left py-6 px-8 font-bold text-gray-900">
                            <div className="flex items-center space-x-2">
                              <MapIcon className="w-5 h-5" />
                              <span>Constituency</span>
                            </div>
                          </th>
                          <th className="text-left py-6 px-8 font-bold text-gray-900">
                            <div className="flex items-center space-x-2">
                              <Building className="w-5 h-5" />
                              <span>Political Party</span>
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {mlaData.map((mla, index) => (
                          <motion.tr
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-orange-50 hover:to-green-50 transition-all duration-300 group"
                          >
                            <td className="py-6 px-8">
                              <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-green-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                  {mla.mla_name
                                    ? mla.mla_name.charAt(0).toUpperCase()
                                    : "M"}
                                </div>
                                <div>
                                  <div className="font-bold text-gray-900 text-lg group-hover:text-orange-600 transition-colors">
                                    {mla.mla_name || "Unknown"}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-6 px-8">
                              <div className="font-medium text-gray-700 text-lg">
                                {mla.area || "Unknown Area"}
                              </div>
                            </td>
                            <td className="py-6 px-8">
                              <div className="inline-flex items-center space-x-2">
                                <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                                <span className="font-medium text-gray-700 text-lg">
                                  {mla.party || "Independent"}
                                </span>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-gray-50 p-6 text-center">
                    <p className="text-gray-600">
                      Data fetched in real-time • Last updated:{" "}
                      {new Date().toLocaleTimeString()}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      )}

      {/* Mouse follower effect */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-gradient-to-r from-orange-400 to-green-400 rounded-full pointer-events-none z-50 mix-blend-screen"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{ type: "spring", damping: 50, stiffness: 500 }}
      />
    </div>
  );
};

export default HeroSection;
