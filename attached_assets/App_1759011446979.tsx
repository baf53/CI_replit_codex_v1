import React, { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import {
  CheckCircle,
  Target,
  DollarSign,
  Home,
  Upload,
  MatchStick,
  Clock,
  Users,
  MessageCircle,
} from "lucide-react";
import collectiveImpactLogo from "figma:asset/bacb736da877f899ff1267b1fc5f8bb07a1aa31e.png";
import heroImage1 from "figma:asset/b2502c72ebc6efd13b72c343ae10a8de5da2ead6.png";
import heroImage2 from "figma:asset/67a1c92d5f6eb63ee58cb0e5eef40393b4173391.png";
import InteractiveWalkthrough from "./components/InteractiveWalkthrough";

export default function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = [heroImage1, heroImage2];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prev) => (prev + 1) % heroImages.length,
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToMap = () => {
    const mapSection = document.getElementById(
      "interactive-map",
    );
    if (mapSection) {
      mapSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src={collectiveImpactLogo}
                alt="Collective Impact"
                className="h-10 w-auto"
              />
            </div>

            {/* Navigation Menu */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                About Us
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                Contact
              </a>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6">
                Product Demo
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Photo Slideshow Background */}
      <section className="relative h-screen overflow-hidden pt-16">
        {/* Rotating Background Images */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            >
              <img
                src={image}
                alt={`Community development scene ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="relative z-20 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="flex items-center justify-center h-full">
              {/* Centered Hero Text Content */}
              <div className="text-left space-y-6 max-w-4xl">
                <h1 className="text-left space-y-2 md:space-y-3">
                  <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                    <div className="relative inline-block">
                      Your vision.
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-teal-400/60 transform -skew-x-12 -translate-y-1"></div>
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                    <div className="relative inline-block">
                      Our tools.
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-teal-400/60 transform -skew-x-12 -translate-y-1"></div>
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                    <div className="relative inline-block">
                      Stronger neighborhoods.
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-teal-400/60 transform -skew-x-12 -translate-y-1"></div>
                    </div>
                  </div>
                </h1>

                <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                  Want to make a change in your neighborhood?
                  Join local changemakers already accelerating
                  their community goals with Collective Impact.
                </p>

                <p className="text-lg text-white/80 leading-relaxed max-w-2xl">
                  We give local experts the tools to navigate
                  funding, compliance, and planning, all in one
                  place.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    size="lg"
                    className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg"
                  >
                    Request a Demo
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold bg-white/10 backdrop-blur-sm"
                    onClick={scrollToMap}
                  >
                    See How It Works
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
          <div className="flex space-x-3">
            {heroImages.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? "bg-white scale-125 shadow-lg"
                    : "bg-white/60 hover:bg-white/80"
                }`}
                onClick={() => setCurrentImageIndex(index)}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                The Challenge
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                A local nonprofit wins a federal grant—but now
                juggles spreadsheets, deadlines, and unclear
                roles. The team's overwhelmed, progress stalls,
                and community goals fall behind.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-80 bg-stone-100 rounded-lg shadow-lg flex items-center justify-center p-8">
                <svg
                  className="w-full h-full max-w-sm max-h-64 text-gray-700"
                  viewBox="0 0 400 300"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Community Houses */}
                  <rect
                    x="50"
                    y="150"
                    width="80"
                    height="100"
                    fill="currentColor"
                    opacity="0.8"
                    rx="4"
                  />
                  <polygon
                    points="50,150 90,120 130,150"
                    fill="currentColor"
                    opacity="0.9"
                  />
                  <rect
                    x="65"
                    y="180"
                    width="15"
                    height="20"
                    fill="white"
                  />
                  <rect
                    x="100"
                    y="170"
                    width="12"
                    height="12"
                    fill="white"
                  />
                  <rect
                    x="100"
                    y="190"
                    width="12"
                    height="12"
                    fill="white"
                  />

                  <rect
                    x="150"
                    y="140"
                    width="90"
                    height="110"
                    fill="currentColor"
                    opacity="0.7"
                    rx="4"
                  />
                  <polygon
                    points="150,140 195,110 240,140"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="170"
                    y="180"
                    width="18"
                    height="25"
                    fill="white"
                  />
                  <rect
                    x="200"
                    y="160"
                    width="15"
                    height="15"
                    fill="white"
                  />
                  <rect
                    x="200"
                    y="185"
                    width="15"
                    height="15"
                    fill="white"
                  />
                  <rect
                    x="220"
                    y="160"
                    width="15"
                    height="15"
                    fill="white"
                  />
                  <rect
                    x="220"
                    y="185"
                    width="15"
                    height="15"
                    fill="white"
                  />

                  <rect
                    x="260"
                    y="160"
                    width="75"
                    height="90"
                    fill="currentColor"
                    opacity="0.8"
                    rx="4"
                  />
                  <polygon
                    points="260,160 297.5,135 335,160"
                    fill="currentColor"
                    opacity="0.9"
                  />
                  <rect
                    x="275"
                    y="190"
                    width="12"
                    height="18"
                    fill="white"
                  />
                  <rect
                    x="300"
                    y="180"
                    width="10"
                    height="10"
                    fill="white"
                  />
                  <rect
                    x="300"
                    y="200"
                    width="10"
                    height="10"
                    fill="white"
                  />

                  {/* Trees */}
                  <circle
                    cx="40"
                    cy="180"
                    r="20"
                    fill="currentColor"
                    opacity="0.4"
                  />
                  <rect
                    x="37"
                    y="180"
                    width="6"
                    height="25"
                    fill="currentColor"
                    opacity="0.6"
                  />

                  <circle
                    cx="350"
                    cy="190"
                    r="25"
                    fill="currentColor"
                    opacity="0.4"
                  />
                  <rect
                    x="347"
                    y="190"
                    width="6"
                    height="30"
                    fill="currentColor"
                    opacity="0.6"
                  />

                  {/* Roads/Paths */}
                  <rect
                    x="0"
                    y="240"
                    width="400"
                    height="20"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <rect
                    x="140"
                    y="0"
                    width="15"
                    height="300"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <rect
                    x="250"
                    y="0"
                    width="15"
                    height="300"
                    fill="currentColor"
                    opacity="0.3"
                  />

                  {/* Community Elements */}
                  <rect
                    x="180"
                    y="90"
                    width="40"
                    height="30"
                    fill="currentColor"
                    opacity="0.5"
                    rx="2"
                  />
                  <text
                    x="200"
                    y="108"
                    textAnchor="middle"
                    fontSize="8"
                    fill="white"
                  >
                    PARK
                  </text>
                </svg>
              </div>
              <div className="absolute -top-2 -right-2 bg-red-500 text-white p-2 rounded-full transform rotate-12">
                <span className="text-xs font-bold">!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution & Value Prop Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              One place to organize, track, and act fast
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Automates Compliance
              </h3>
              <p className="text-gray-600">
                AI templates & reminders keep you on track
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Unlocks Funding
              </h3>
              <p className="text-gray-600">
                Match projects to grants faster
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Home className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Accelerates Housing Initiatives
              </h3>
              <p className="text-gray-600">
                Reduce delays and deliver results
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600">
              Built for community development organizations and
              local governments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold">1</span>
              </div>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Upload className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Upload your project or goal
              </h3>
              <p className="text-gray-600">
                Start with your housing development plans or
                community objectives
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold">2</span>
              </div>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Target className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Match with funding & compliance templates
              </h3>
              <p className="text-gray-600">
                AI identifies relevant grants and creates
                compliance checklists
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold">3</span>
              </div>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Clock className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Track progress and meet deadlines automatically
              </h3>
              <p className="text-gray-600">
                Stay on top of requirements with automated
                reminders and progress tracking
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Walkthrough Section */}
      <section
        id="interactive-map"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Interactive Walkthrough */}
        <div className="absolute inset-0">
          <InteractiveWalkthrough />
        </div>
      </section>

      {/* Product Vision Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-50/50 to-orange-50/50"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-white/80 backdrop-blur-sm p-12 rounded-2xl shadow-lg">
            <blockquote className="text-2xl lg:text-3xl font-semibold text-gray-900 italic mb-8">
              "As natural as talking to a trusted mentor—so
              leaders feel confident, not overwhelmed."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-teal-600" />
                </div>
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-orange-600" />
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Home className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-gray-600">
                Trusted by community leaders nationwide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Comparison */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Transform Your Workflow
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-red-800 mb-6">
                  Before
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-red-700">
                      Fragmented systems
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-red-700">
                      Limited administrative capacity
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-red-700">
                      Failure to collect data for reporting
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-red-700">
                      Funding Instability
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-green-800 mb-6">
                  After
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-green-700">
                      Centralized operations
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-green-700">
                      Expanded capacity
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-green-700">
                      Accurate, timely reporting
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-green-700">
                      Stable, predictable funding
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Breathe new life into every block.
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Your vision plan deserves more than a shelf, make it
            a dynamic roadmap for real results.
          </p>
          <Button
            size="lg"
            className="bg-white text-teal-700 hover:bg-gray-100 px-12 py-4 text-lg font-semibold"
          >
            Start Today
          </Button>
        </div>
      </section>
    </div>
  );
}