import React, { useState, useEffect } from "react";
import {
  Users,
  Target,
  Eye,
  Heart,
  Shield,
  Zap,
  Award,
  Globe,
  Star,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  MapPin,
  Vote,
  BarChart3,
  MessageSquare,
  Lightbulb,
  Handshake
} from "lucide-react";

const AboutPage = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const features = [
    {
      icon: Users,
      title: "Political Transparency",
      description: "Track and compare all politicians from your city across different parties and positions.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Vote,
      title: "Democratic Voting",
      description: "Vote for your favorite politicians and see real-time rankings and leaderboards.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: BarChart3,
      title: "Live Rankings",
      description: "Dynamic leaderboards with live vote updates showing the most popular leaders.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: MessageSquare,
      title: "AI Assistant",
      description: "Get instant answers about politics, elections, and your local representatives.",
      color: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { number: "230+", label: "Politicians Tracked", icon: Users },
    { number: "34+", label: "Cities Covered", icon: MapPin },
    { number: "10K+", label: "Votes Cast", icon: Vote },
    { number: "95%", label: "User Satisfaction", icon: Star }
  ];

  const values = [
    {
      icon: Shield,
      title: "Transparency",
      description: "We believe in complete transparency in politics. Every vote, every ranking, every piece of information is open and accessible."
    },
    {
      icon: Heart,
      title: "Democracy",
      description: "Empowering citizens with information and tools to make informed decisions for a stronger democratic process."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Using cutting-edge technology and AI to revolutionize how people engage with politics and their representatives."
    },
    {
      icon: Handshake,
      title: "Unity",
      description: "Bringing people together across party lines to focus on what matters most - good governance and leadership."
    }
  ];

  const teamMembers = [
    {
      name: "राहुल शर्मा",
      role: "Founder & CEO",
      description: "Political enthusiast with 10+ years in civic technology",
      avatar: "🧑‍💼"
    },
    {
      name: "प्रिया पटेल",
      role: "Lead Developer",
      description: "Full-stack developer passionate about social impact",
      avatar: "👩‍💻"
    },
    {
      name: "अमित वर्मा",
      role: "Political Analyst",
      description: "Expert in Madhya Pradesh politics and governance",
      avatar: "👨‍🔬"
    },
    {
      name: "सुनीता देवी",
      role: "Community Manager",
      description: "Connecting citizens with their representatives",
      avatar: "👩‍🤝‍👨"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-24 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-12">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500/20 to-green-500/20 border border-orange-500/30 rounded-full px-6 py-3 text-lg font-medium">
              <Heart className="w-5 h-5 text-orange-500" />
              <span>About Our Mission</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-orange-400 via-white to-green-400 bg-clip-text text-transparent">
                  Apna Leader
                </span>
                <br />
                <span className="text-white">Jano!!</span>
              </h1>

              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
                Empowering citizens of Madhya Pradesh with complete transparency in politics. 
                Know your leaders, vote for change, and build a stronger democracy together.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Target className="w-8 h-8 text-orange-400" />
                <h2 className="text-2xl font-bold">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-200 leading-relaxed">
                To create a transparent, accessible, and democratic platform where every citizen of Madhya Pradesh 
                can know their political representatives, track their performance, and actively participate in 
                shaping the future of their state through informed voting and engagement.
              </p>
            </div>
          </div>
        </div>

        {/* Mouse follower effect */}
        <div
          className="fixed top-0 left-0 w-6 h-6 bg-gradient-to-r from-orange-400 to-green-400 rounded-full pointer-events-none z-50 mix-blend-screen"
          style={{
            transform: `translate(${mousePosition.x - 12}px, ${mousePosition.y - 12}px)`,
            transition: 'transform 0.1s ease-out'
          }}
        />
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-green-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              What Makes Us <span className="bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">Special</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're revolutionizing political engagement with innovative features designed for the modern citizen
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    activeFeature === index 
                      ? 'bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-200 shadow-lg' 
                      : 'bg-gray-50 border border-gray-200 hover:shadow-md'
                  }`}
                  onMouseEnter={() => setActiveFeature(index)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 shadow-xl">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${features[activeFeature].color} flex items-center justify-center mx-auto mb-6`}>
                    {React.createElement(features[activeFeature].icon, { className: "w-8 h-8 text-white" })}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
                    {features[activeFeature].title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {features[activeFeature].description}
                  </p>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Core Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do in building a better democracy
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-4">{value.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Vision Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-green-500 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-lg border border-white/30 rounded-full px-6 py-3">
              <Eye className="w-5 h-5" />
              <span className="font-medium">Our Vision</span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto">
              A Democracy Where Every Voice Matters
            </h2>

            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed max-w-4xl mx-auto">
              We envision a future where every citizen of Madhya Pradesh is informed, engaged, and empowered 
              to participate actively in the democratic process. Where transparency is the norm, 
              not the exception, and where technology bridges the gap between people and their representatives.
            </p>

            <div className="grid md:grid-cols-3 gap-8 pt-12">
              <div className="text-center">
                <Lightbulb className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Informed Citizens</h3>
                <p className="text-white/80">Providing accurate, unbiased information about political leaders</p>
              </div>
              <div className="text-center">
                <TrendingUp className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Active Participation</h3>
                <p className="text-white/80">Encouraging democratic engagement through innovative tools</p>
              </div>
              <div className="text-center">
                <Award className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Better Governance</h3>
                <p className="text-white/80">Supporting leaders who truly serve the people</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Make a <span className="bg-gradient-to-r from-orange-400 to-green-400 bg-clip-text text-transparent">Difference?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join thousands of citizens who are already using our platform to stay informed and engage with democracy
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-2xl transition-all duration-300 flex items-center space-x-2 group transform hover:scale-105">
              <span>Start Exploring</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="border-2 border-white/30 hover:border-white/50 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:bg-white/10">
              Learn More
            </button>
          </div>

          <div className="flex items-center justify-center space-x-8 mt-12 text-gray-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>100% Free</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>No Registration Required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Real-time Updates</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;