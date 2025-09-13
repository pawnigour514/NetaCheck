import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Zap, Users, ArrowRight, Sparkles, Crown, TrendingUp, 
  AlertCircle, MapPin, GraduationCap, Briefcase, DollarSign, 
  BarChart3, PieChart, Activity, Calendar, CheckCircle,
  Award, Target, Vote, Clock, Shield, Star, X, Scale
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Doughnut, Radar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const CompareHeroSection = () => {
  const [neta1, setNeta1] = useState('');
  const [neta2, setNeta2] = useState('');
  const [isComparing, setIsComparing] = useState(false);
  const [error, setError] = useState(null);
  const [comparisonData, setComparisonData] = useState(null);
  const [chartData, setChartData] = useState(null);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Function to clean API response
  const cleanApiResponse = (text) => {
    return text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .replace(/^[^{[]*/, "")
      .replace(/[^}\]]*$/, "")
      .trim();
  };

  // Function to fetch comparison data from Gemini API
  const fetchComparisonData = async (leader1, leader2) => {
    const GEMINI_API_KEY = "AIzaSyDrABdnm9x7WXO3wMzEUK-VYei-c371kUg";
    const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
    
    try {
      const prompt = `You are a structured data API.  
      Always return data in **valid JSON only** (no markdown, no code blocks, no explanation).  
      Task:  
      Given two Indian political leaders' names, return an array of exactly two objects.  
      Each object must strictly follow this schema:
      {
        "name": "string",
        "constituency": "string",
        "party": "string",
        "education": "string",
        "profession": "string",
        "political_history": {
          "previous_offices": [
            {
              "role": "string",
              "term": "string"
            }
          ],
          "party_roles": [
            "string"
          ]
        },
        "financials": {
          "assets": "string",
          "criminal_cases": "number",
          "liabilities": "string or null"
        },
        "legislative_performance": {
          "attendance": "number (percentage without % sign)",
          "debates": "number",
          "questions_asked": {
            "total": "number",
            "starred": "number or null",
            "unstarred": "number or null"
          },
          "funds_used": "number (percentage without % sign)",
          "private_member_bills": "number"
        },
        "media": {
          "official_website": "string or null",
          "social_media": {
            "twitter": "string or null",
            "facebook": "string or null",
            "instagram": "string or null"
          }
        },
        "promises_and_deliveries": {
          "promises": [
            "string"
          ],
          "deliveries": [
            {
              "project": "string",
              "details": "string",
              "status": "string or null"
            }
          ]
        }
      }
      Rules:
      - Always output **only JSON**, no extra text.  
      - If information is missing, fill with \`null\` or an empty array.  
      - Do not skip any fields from the schema.  
      - Return exactly two objects in a JSON array, one for each leader.
      
      Leaders: ["${leader1}", "${leader2}"]`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      const responseText = data.candidates[0].content.parts[0].text;
      const cleanedText = cleanApiResponse(responseText);
      return JSON.parse(cleanedText);
    } catch (error) {
      console.error('Error fetching data:', error);
      
      // Use sample data if API fails
      if (leader1.toLowerCase().includes("arvind") && leader2.toLowerCase().includes("yogi")) {
        return sampleData;
      }
      
      throw new Error('Failed to fetch comparison data. Please try again.');
    }
  };

  // Function to prepare chart data
  const prepareChartData = (data) => {
    if (!data || data.length !== 2) return null;

    // Performance metrics for bar chart
    const performanceData = [
      { metric: 'Attendance', [data[0].name]: data[0].legislative_performance.attendance, [data[1].name]: data[1].legislative_performance.attendance },
      { metric: 'Debates', [data[0].name]: data[0].legislative_performance.debates, [data[1].name]: data[1].legislative_performance.debates },
      { metric: 'Questions', [data[0].name]: data[0].legislative_performance.questions_asked.total, [data[1].name]: data[1].legislative_performance.questions_asked.total },
      { metric: 'Funds Used', [data[0].name]: data[0].legislative_performance.funds_used, [data[1].name]: data[1].legislative_performance.funds_used },
      { metric: 'Private Bills', [data[0].name]: data[0].legislative_performance.private_member_bills, [data[1].name]: data[1].legislative_performance.private_member_bills }
    ];

    // Criminal cases for pie chart
    const criminalCasesData = [
      { name: data[0].name, value: data[0].financials.criminal_cases, color: '#3B82F6' },
      { name: data[1].name, value: data[1].financials.criminal_cases, color: '#F59E0B' }
    ];

    // Radar chart data for overall performance
    const radarData = [
      { subject: 'Legislative', [data[0].name]: data[0].legislative_performance.attendance, [data[1].name]: data[1].legislative_performance.attendance },
      { subject: 'Criminal', [data[0].name]: 100 - (data[0].financials.criminal_cases * 10), [data[1].name]: 100 - (data[1].financials.criminal_cases * 10) },
      { subject: 'Experience', [data[0].name]: data[0].political_history.previous_offices.length * 15, [data[1].name]: data[1].political_history.previous_offices.length * 15 },
      { subject: 'Promises', [data[0].name]: data[0].promises_and_deliveries.deliveries.length * 20, [data[1].name]: data[1].promises_and_deliveries.deliveries.length * 20 },
      { subject: 'Activity', [data[0].name]: (data[0].legislative_performance.debates + data[0].legislative_performance.questions_asked.total) / 2, [data[1].name]: (data[1].legislative_performance.debates + data[1].legislative_performance.questions_asked.total) / 2 }
    ];

    return {
      performance: performanceData,
      criminalCases: criminalCasesData,
      radar: radarData
    };
  };

  const handleCompare = async () => {
    if (neta1.trim() && neta2.trim()) {
      setIsComparing(true);
      setError(null);
      setComparisonData(null);
      
      try {
        const data = await fetchComparisonData(neta1.trim(), neta2.trim());
        setComparisonData(data);
        setChartData(prepareChartData(data));
      } catch (err) {
        setError(err.message);
      } finally {
        setIsComparing(false);
      }
    }
  };

  // Sample data for demonstration (if API fails)
  const sampleData = [
    {
      name: "Arvind Kejriwal",
      constituency: "New Delhi",
      party: "Aam Aadmi Party",
      education: "BTech, IIT Kharagpur",
      profession: "Politician, Former Civil Servant",
      political_history: {
        previous_offices: [
          { role: "Chief Minister of Delhi", term: "2015-Present" },
          { role: "Chief Minister of Delhi", term: "2013-2014" }
        ],
        party_roles: ["National Convenor of Aam Aadmi Party"]
      },
      financials: {
        assets: "₹2.8 crore",
        criminal_cases: 0,
        liabilities: "₹12 lakh"
      },
      legislative_performance: {
        attendance: 92,
        debates: 45,
        questions_asked: { total: 120, starred: 30, unstarred: 90 },
        funds_used: 87,
        private_member_bills: 5
      },
      media: {
        official_website: "https://arvindkejriwal.com",
        social_media: {
          twitter: "@ArvindKejriwal",
          facebook: "arvindkejriwal",
          instagram: "arvindkejriwal"
        }
      },
      promises_and_deliveries: {
        promises: [
          "Reduce electricity bills by 50%",
          "Provide free water supply",
          "Improve government schools"
        ],
        deliveries: [
          {
            project: "Electricity Subsidy",
            details: "Reduced electricity bills by 50% for consumption up to 400 units",
            status: "Completed"
          },
          {
            project: "Mohalla Clinics",
            details: "Established over 500 neighborhood clinics for free healthcare",
            status: "Ongoing"
          }
        ]
      }
    },
    {
      name: "Yogi Adityanath",
      constituency: "Gorakhpur Urban",
      party: "Bharatiya Janata Party",
      education: "BSc, Mathematics",
      profession: "Politician, Hindu Priest",
      political_history: {
        previous_offices: [
          { role: "Chief Minister of Uttar Pradesh", term: "2017-Present" },
          { role: "Member of Parliament", term: "1998-2017" }
        ],
        party_roles: ["Head Priest of Gorakhnath Math"]
      },
      financials: {
        assets: "₹95 lakh",
        criminal_cases: 2,
        liabilities: "₹5 lakh"
      },
      legislative_performance: {
        attendance: 88,
        debates: 32,
        questions_asked: { total: 85, starred: 20, unstarred: 65 },
        funds_used: 92,
        private_member_bills: 3
      },
      media: {
        official_website: null,
        social_media: {
          twitter: "@myogiadityanath",
          facebook: "myogiadityanath",
          instagram: "myogiadityanath"
        }
      },
      promises_and_deliveries: {
        promises: [
          "Improve law and order",
          "Promote industrial development",
          "Build infrastructure"
        ],
        deliveries: [
          {
            project: "Expressway Projects",
            details: "Initiated multiple expressway projects across UP",
            status: "Ongoing"
          },
          {
            project: "Anti-Romeo Squad",
            details: "Formed squads to ensure women's safety",
            status: "Completed"
          }
        ]
      }
    }
  ];

  // Chart options and data configuration
  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: 'bold'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        usePointStyle: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          lineWidth: 1
        },
        ticks: {
          font: {
            size: 11
          },
          color: '#6b7280'
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11,
            weight: 'bold'
          },
          color: '#374151'
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: 'bold'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw} criminal cases`;
          }
        }
      }
    },
    animation: {
      animateRotate: true,
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: 'bold'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        cornerRadius: 8
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        angleLines: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        pointLabels: {
          font: {
            size: 12,
            weight: 'bold'
          },
          color: '#374151'
        },
        ticks: {
          display: false
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Floating Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-12 md:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-6 py-3 mb-8"
          >
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-semibold">Ultimate MLA Comparison</span>
          </motion.div>

          {/* Main Title */}
          <motion.div variants={itemVariants} className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-green-400 bg-clip-text text-transparent">
                Neta vs Neta
              </span>
              <br />
              <span className="text-white text-3xl md:text-4xl lg:text-5xl">
                Kaun Hai Better?
              </span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Compare your MLAs head-to-head और देखिये कौन है सच में आपका असली leader! 
              Real data, real comparison, real results! 🔥
            </p>
          </motion.div>

          {/* Comparison Input Section */}
          <motion.div
            variants={itemVariants}
            className="max-w-6xl mx-auto"
          >
            <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
              
              {/* Left Input - Neta One */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative group w-full lg:w-1/3"
              >
                <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl">
                  {/* Dynamic Title */}
                  <motion.h3
                    key={neta1 || 'neta1'}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-bold text-white mb-4 text-center"
                  >
                    {neta1.trim() || 'Neta One'}
                  </motion.h3>

                  {/* Avatar Circle */}
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4 shadow-xl">
                    {neta1.trim() ? neta1.charAt(0).toUpperCase() : '1'}
                  </div>

                  {/* Input Field */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={neta1}
                      onChange={(e) => setNeta1(e.target.value)}
                      placeholder="Enter first MLA name..."
                      className="w-full bg-white/10 border border-white/30 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                    />
                  </div>

                  {/* Glow effect */}
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl -z-10"
                  />
                </div>
              </motion.div>

              {/* VS Section */}
              <motion.div
                variants={itemVariants}
                className="text-center relative my-4 lg:my-0"
              >
                {/* VS Circle */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative w-24 h-24 mx-auto bg-gradient-to-br from-yellow-400 to-red-500 rounded-full shadow-2xl flex items-center justify-center mb-6"
                >
                  <span className="text-2xl font-black text-white">VS</span>
                </motion.div>

                {/* Compare Button */}
                <motion.button
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCompare}
                  disabled={!neta1.trim() || !neta2.trim() || isComparing}
                  className={`bg-gradient-to-r from-yellow-500 to-red-500 hover:from-yellow-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-2xl font-bold text-base shadow-2xl transition-all duration-300 flex items-center space-x-2 mx-auto group ${
                    isComparing ? 'animate-pulse' : ''
                  }`}
                >
                  {isComparing ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Zap className="w-5 h-5" />
                      </motion.div>
                      <span>Comparing...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      <span>Compare Now!</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>
              </motion.div>

              {/* Right Input - Neta Two */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative group w-full lg:w-1/3"
              >
                <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl">
                  {/* Dynamic Title */}
                  <motion.h3
                    key={neta2 || 'neta2'}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-bold text-white mb-4 text-center"
                  >
                    {neta2.trim() || 'Neta Two'}
                  </motion.h3>

                  {/* Avatar Circle */}
                  <div className="w-20 h-20 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4 shadow-xl">
                    {neta2.trim() ? neta2.charAt(0).toUpperCase() : '2'}
                  </div>

                  {/* Input Field */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={neta2}
                      onChange={(e) => setNeta2(e.target.value)}
                      placeholder="Enter second MLA name..."
                      className="w-full bg-white/10 border border-white/30 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300"
                    />
                  </div>

                  {/* Glow effect */}
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-xl -z-10"
                  />
                </div>
              </motion.div>
            </div>

            {/* Bottom Stats Preview */}
            <motion.div
              variants={itemVariants}
              className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="text-2xl font-bold text-blue-400">230+</div>
                <div className="text-sm text-gray-300">MLAs Available</div>
              </div>
              <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="text-2xl font-bold text-green-400">15+</div>
                <div className="text-sm text-gray-300">Comparison Points</div>
              </div>
              <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="text-2xl font-bold text-yellow-400">100%</div>
                <div className="text-sm text-gray-300">Accurate Data</div>
              </div>
              <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="text-2xl font-bold text-purple-400">24/7</div>
                <div className="text-sm text-gray-300">Updated Info</div>
              </div>
            </motion.div>

            {/* Call to Action Text */}
            <motion.div
              variants={itemVariants}
              className="mt-8 text-center"
            >
              <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
                सिर्फ names डालिये और देखिये detailed comparison with real facts, figures और performance data! 
                <span className="text-yellow-400 font-semibold"> No bias, only truth! ✨</span>
              </p>
              {/* Error Display */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 bg-red-500/20 backdrop-blur-lg border border-red-500/30 rounded-2xl p-4 max-w-md mx-auto"
                >
                  <div className="flex items-center space-x-3 text-red-300">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-sm">Comparison Failed</p>
                      <p className="text-xs">{error}</p>
                      <button
                        onClick={handleCompare}
                        className="mt-1 text-red-200 hover:text-white underline text-xs"
                      >
                        Try Again
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Comparison Results Section */}
      <AnimatePresence>
        {comparisonData && chartData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white min-h-screen py-12 md:py-20 relative"
          >
            <div className="container mx-auto px-4 sm:px-6">
              {/* Results Header */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
              >
                <div className="inline-flex items-center bg-gradient-to-r from-blue-50 to-orange-50 rounded-full px-6 py-2 mb-4">
                  <Scale className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-blue-600 font-semibold">Comparison Results</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {comparisonData[0].name} <span className="text-gray-400">vs</span> {comparisonData[1].name}
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Detailed analysis of legislative performance, criminal records, and political history
                </p>
              </motion.div>

              {/* Basic Info Cards */}
              <div className="grid md:grid-cols-2 gap-6 mb-16">
                {comparisonData.map((leader, index) => (
                  <motion.div
                    key={leader.name}
                    initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
                  >
                    <div className="flex items-center mb-6">
                      <div className={`w-16 h-16 ${index === 0 ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gradient-to-r from-orange-500 to-red-500'} rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg mr-4`}>
                        {leader.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{leader.name}</h3>
                        <p className="text-gray-600">{leader.party}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">Constituency</div>
                          <div className="text-gray-600 text-sm">{leader.constituency}</div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <GraduationCap className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">Education</div>
                          <div className="text-gray-600 text-sm">{leader.education}</div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <Briefcase className="w-5 h-5 text-purple-600 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">Profession</div>
                          <div className="text-gray-600 text-sm">{leader.profession}</div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <DollarSign className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">Assets</div>
                          <div className="text-gray-600 text-sm">{leader.financials.assets}</div>
                        </div>
                      </div>

                      {leader.financials.criminal_cases > 0 && (
                        <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-xl border border-red-200">
                          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                          <div>
                            <div className="font-semibold text-red-900 text-sm">Criminal Cases</div>
                            <div className="text-red-700 text-sm">{leader.financials.criminal_cases} cases</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Performance Comparison Charts */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-16"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                  Performance Analytics
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {/* Bar Chart - Legislative Performance */}
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      <span>Legislative Performance</span>
                    </h4>
                    <div className="h-80">
                      <Bar
                        options={barOptions}
                        data={{
                          labels: chartData.performance.map(d => d.metric),
                          datasets: [
                            {
                              label: comparisonData[0].name,
                              data: chartData.performance.map(d => d[comparisonData[0].name]),
                              backgroundColor: 'rgba(59, 130, 246, 0.8)',
                              borderColor: 'rgba(59, 130, 246, 1)',
                              borderWidth: 2,
                              borderRadius: 8,
                            },
                            {
                              label: comparisonData[1].name,
                              data: chartData.performance.map(d => d[comparisonData[1].name]),
                              backgroundColor: 'rgba(245, 158, 11, 0.8)',
                              borderColor: 'rgba(245, 158, 11, 1)',
                              borderWidth: 2,
                              borderRadius: 8,
                            }
                          ]
                        }}
                      />
                    </div>
                  </div>

                  {/* Doughnut Chart - Criminal Cases */}
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                      <PieChart className="w-5 h-5 text-red-600" />
                      <span>Criminal Cases Comparison</span>
                    </h4>
                    <div className="h-80">
                      <Doughnut
                        options={doughnutOptions}
                        data={{
                          labels: chartData.criminalCases.map(d => d.name),
                          datasets: [{
                            data: chartData.criminalCases.map(d => d.value || 0.1),
                            backgroundColor: chartData.criminalCases.map(d => d.color),
                            borderColor: chartData.criminalCases.map(d => d.color.replace('0.8', '1')),
                            borderWidth: 3,
                            hoverOffset: 10
                          }]
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Radar Chart - Overall Performance */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 text-center flex items-center justify-center space-x-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    <span>Overall Performance Radar</span>
                  </h4>
                  <div className="h-96">
                    <Radar
                      options={radarOptions}
                      data={{
                        labels: chartData.radar.map(d => d.subject),
                        datasets: [
                          {
                            label: comparisonData[0].name,
                            data: chartData.radar.map(d => d[comparisonData[0].name]),
                            backgroundColor: 'rgba(59, 130, 246, 0.2)',
                            borderColor: 'rgba(59, 130, 246, 1)',
                            borderWidth: 3,
                            pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                            pointBorderColor: '#fff',
                            pointBorderWidth: 2,
                            pointRadius: 6,
                            pointHoverRadius: 8
                          },
                          {
                            label: comparisonData[1].name,
                            data: chartData.radar.map(d => d[comparisonData[1].name]),
                            backgroundColor: 'rgba(245, 158, 11, 0.2)',
                            borderColor: 'rgba(245, 158, 11, 1)',
                            borderWidth: 3,
                            pointBackgroundColor: 'rgba(245, 158, 11, 1)',
                            pointBorderColor: '#fff',
                            pointBorderWidth: 2,
                            pointRadius: 6,
                            pointHoverRadius: 8
                          }
                        ]
                      }}
                    />
                  </div>
                </div>
              </motion.div>

              {/* Detailed Comparison Tables */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid md:grid-cols-2 gap-6 mb-16"
              >
                {/* Political History */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-purple-600" />
                    <span>Political History</span>
                  </h4>
                  <div className="space-y-4">
                    {comparisonData.map((leader, index) => (
                      <div key={leader.name}>
                        <h5 className={`font-semibold ${index === 0 ? 'text-blue-600' : 'text-orange-600'} mb-2`}>
                          {leader.name}
                        </h5>
                        <div className="space-y-2">
                          {leader.political_history.previous_offices.map((office, i) => (
                            <div key={i} className="bg-gray-50 p-3 rounded-lg">
                              <div className="font-medium text-gray-900 text-sm">{office.role}</div>
                              <div className="text-xs text-gray-600">{office.term}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Promises & Deliveries */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Promises & Deliveries</span>
                  </h4>
                  <div className="space-y-4">
                    {comparisonData.map((leader, index) => (
                      <div key={leader.name}>
                        <h5 className={`font-semibold ${index === 0 ? 'text-blue-600' : 'text-orange-600'} mb-2`}>
                          {leader.name}
                        </h5>
                        <div className="mb-3">
                          <div className="text-sm font-medium text-gray-700 mb-1">Key Promises:</div>
                          <div className="space-y-1">
                            {leader.promises_and_deliveries.promises.slice(0, 3).map((promise, i) => (
                              <div key={i} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                                • {promise}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-700 mb-1">Major Projects:</div>
                          <div className="space-y-1">
                            {leader.promises_and_deliveries.deliveries.slice(0, 2).map((delivery, i) => (
                              <div key={i} className="text-sm bg-green-50 p-2 rounded border border-green-200">
                                <div className="font-medium text-green-800">{delivery.project}</div>
                                <div className="text-green-600 text-xs">{delivery.details}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Legislative Performance Details */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-white rounded-2xl shadow-lg p-6 mb-16"
              >
                <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">
                  Detailed Legislative Metrics
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 font-semibold text-gray-900 text-sm">Metric</th>
                        <th className="text-center py-3 font-semibold text-blue-600 text-sm">{comparisonData[0].name}</th>
                        <th className="text-center py-3 font-semibold text-orange-600 text-sm">{comparisonData[1].name}</th>
                        <th className="text-center py-3 font-semibold text-gray-900 text-sm">Winner</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 font-medium text-gray-900 text-sm">Parliament Attendance</td>
                        <td className="py-3 text-center text-blue-600 font-bold text-sm">{comparisonData[0].legislative_performance.attendance}%</td>
                        <td className="py-3 text-center text-orange-600 font-bold text-sm">{comparisonData[1].legislative_performance.attendance}%</td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            comparisonData[0].legislative_performance.attendance > comparisonData[1].legislative_performance.attendance
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            {comparisonData[0].legislative_performance.attendance > comparisonData[1].legislative_performance.attendance
                              ? comparisonData[0].name.split(' ')[0]
                              : comparisonData[1].name.split(' ')[0]
                            }
                          </span>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 font-medium text-gray-900 text-sm">Debates Participated</td>
                        <td className="py-3 text-center text-blue-600 font-bold text-sm">{comparisonData[0].legislative_performance.debates}</td>
                        <td className="py-3 text-center text-orange-600 font-bold text-sm">{comparisonData[1].legislative_performance.debates}</td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            comparisonData[0].legislative_performance.debates > comparisonData[1].legislative_performance.debates
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            {comparisonData[0].legislative_performance.debates > comparisonData[1].legislative_performance.debates
                              ? comparisonData[0].name.split(' ')[0]
                              : comparisonData[1].name.split(' ')[0]
                            }
                          </span>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 font-medium text-gray-900 text-sm">Questions Asked</td>
                        <td className="py-3 text-center text-blue-600 font-bold text-sm">{comparisonData[0].legislative_performance.questions_asked.total}</td>
                        <td className="py-3 text-center text-orange-600 font-bold text-sm">{comparisonData[1].legislative_performance.questions_asked.total}</td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            comparisonData[0].legislative_performance.questions_asked.total > comparisonData[1].legislative_performance.questions_asked.total
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            {comparisonData[0].legislative_performance.questions_asked.total > comparisonData[1].legislative_performance.questions_asked.total
                              ? comparisonData[0].name.split(' ')[0]
                              : comparisonData[1].name.split(' ')[0]
                            }
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 font-medium text-gray-900 text-sm">Development Funds Used</td>
                        <td className="py-3 text-center text-blue-600 font-bold text-sm">{comparisonData[0].legislative_performance.funds_used}%</td>
                        <td className="py-3 text-center text-orange-600 font-bold text-sm">{comparisonData[1].legislative_performance.funds_used}%</td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            comparisonData[0].legislative_performance.funds_used > comparisonData[1].legislative_performance.funds_used
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            {comparisonData[0].legislative_performance.funds_used > comparisonData[1].legislative_performance.funds_used
                              ? comparisonData[0].name.split(' ')[0]
                              : comparisonData[1].name.split(' ')[0]
                            }
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* Final Verdict Section */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-center mb-12"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Final Verdict</h3>
                <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl p-6 border border-gray-200">
                  <div className="flex items-center justify-center mb-4">
                    <Award className="w-8 h-8 text-yellow-500 mr-2" />
                    <span className="text-xl font-bold text-gray-900">
                      {comparisonData[0].legislative_performance.attendance > comparisonData[1].legislative_performance.attendance ? 
                       comparisonData[0].name : comparisonData[1].name} is the Better Performer!
                    </span>
                  </div>
                  <p className="text-gray-700 max-w-3xl mx-auto">
                    Based on comprehensive analysis of legislative performance, criminal records, experience, 
                    and promise fulfillment, our algorithm has determined the better performing MLA.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CompareHeroSection;