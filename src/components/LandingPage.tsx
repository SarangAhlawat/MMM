import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Sparkles, Users, Target, TrendingUp, Star, Heart, Zap } from "lucide-react";
import { useState } from "react";
import { RitualModal } from "./RitualModal";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [ritualOpen, setRitualOpen] = useState(false);

  const steps = [
    {
      icon: Target,
      title: "Manifest Your Desire",
      description: "Set clear intentions and goals for your journey of growth",
      color: "from-[#fbbf24] to-[#f59e0b]",
    },
    {
      icon: Users,
      title: "Get Matched",
      description: "Connect with the perfect mentor or mentee aligned with your path",
      color: "from-[#7c3aed] to-[#6d28d9]",
    },
    {
      icon: TrendingUp,
      title: "Grow Together",
      description: "Learn, teach, and transform in sacred partnership",
      color: "from-[#14b8a6] to-[#0d9488]",
    },
  ];

  const testimonials = [
    {
      name: "Luna Martinez",
      role: "Creative Entrepreneur",
      text: "This platform helped me find a mentor who understood my vision. Within 3 months, I launched my dream business. The universe truly conspired in my favor.",
      stars: 5,
    },
    {
      name: "Kai Thompson",
      role: "Life Coach",
      text: "Being a mentor here has been as transformative for me as for my mentees. We create constellations of growth together.",
      stars: 5,
    },
    {
      name: "Aria Chen",
      role: "Tech Developer",
      text: "The 11:11 ritual changed everything. I manifested my goal and found someone who helped me achieve it. Pure magic.",
      stars: 5,
    },
  ];

  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-4xl"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="mb-8 inline-block"
          >
            <Sparkles className="w-16 h-16 text-[#fbbf24] mx-auto" />
          </motion.div>

          <h1 className="mb-6 bg-gradient-to-r from-[#fbbf24] via-[#7c3aed] to-[#14b8a6] bg-clip-text text-transparent text-5xl md:text-7xl">
            Manifest. Match. Mentor.
          </h1>

          <p className="mb-8 text-xl md:text-2xl text-[#f8f7ff]/80 max-w-2xl mx-auto">
            Align with your desires and meet someone who can help you grow. The universe is conspiring to help you. ✨
          </p>

          <Button
            onClick={() => onNavigate('register')}
            className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white shadow-2xl shadow-purple-500/50 px-8 py-6 text-lg"
          >
            🌌 Join the Portal
          </Button>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto max-w-6xl"
        >
          <h2 className="text-center mb-16 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-4xl md:text-5xl">
            Your Journey Awaits
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="relative overflow-hidden bg-gradient-to-b from-[#1a0d2e]/80 to-[#0a0118]/80 border-2 border-purple-500/30 hover:border-purple-500/60 transition-all p-8 text-center backdrop-blur-sm group hover:shadow-2xl hover:shadow-purple-500/30">
                  <motion.div
                    className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </motion.div>

                  <h3 className="mb-4 text-[#f8f7ff] text-xl">
                    {step.title}
                  </h3>

                  <p className="text-[#a78bfa]">
                    {step.description}
                  </p>

                  {/* Glowing orb effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 11:11 Ritual Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto max-w-4xl text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <h2 className="mb-6 text-4xl md:text-5xl bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
              The Sacred 11:11 Ritual
            </h2>
          </motion.div>

          <p className="mb-8 text-xl text-[#f8f7ff]/80">
            At this cosmic alignment, pause and set your intention to the universe
          </p>

          <Button
            onClick={() => setRitualOpen(true)}
            className="bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] hover:from-[#f59e0b] hover:to-[#0d9488] text-[#0a0118] shadow-2xl shadow-teal-500/50 px-8 py-6 text-lg"
          >
            ✨ Enter the 11:11 Portal
          </Button>
        </motion.div>
      </section>

      {/* Community Value Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto max-w-6xl"
        >
          <h2 className="text-center mb-6 text-4xl md:text-5xl bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
            You Are Not Alone in the Universe
          </h2>

          <p className="text-center mb-16 text-xl text-[#a78bfa] max-w-3xl mx-auto">
            Mentors and mentees form constellations of growth, supporting each other's journey through the cosmos of transformation
          </p>

          <div className="relative h-64 flex items-center justify-center">
            {/* Constellation visualization */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] rounded-full shadow-lg shadow-purple-500/50"
                style={{
                  left: `${30 + Math.cos((i * Math.PI * 2) / 12) * 40}%`,
                  top: `${50 + Math.sin((i * Math.PI * 2) / 12) * 40}%`,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
            
            <Heart className="w-12 h-12 text-[#7c3aed] z-10" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {[
              { icon: Zap, text: "Accelerated Growth", count: "500+" },
              { icon: Users, text: "Active Members", count: "1,200+" },
              { icon: Star, text: "Success Stories", count: "300+" },
            ].map((stat, index) => (
              <Card key={index} className="bg-gradient-to-b from-[#1a0d2e]/80 to-[#0a0118]/80 border-2 border-purple-500/30 p-6 text-center backdrop-blur-sm">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-[#fbbf24]" />
                <div className="text-3xl mb-2 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
                  {stat.count}
                </div>
                <div className="text-[#a78bfa]">{stat.text}</div>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Pricing/Premium Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-[#1a0d2e]/30 to-transparent">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto max-w-6xl"
        >
          <h2 className="text-center mb-4 text-4xl md:text-5xl bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
            Choose Your Cosmic Path
          </h2>
          <p className="text-center text-[#a78bfa] mb-12 max-w-2xl mx-auto">
            Start free and upgrade as you grow. All plans honor your journey.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-8 backdrop-blur-sm">
              <div className="mb-6">
                <h3 className="text-2xl text-[#f8f7ff] mb-2">Stargazer</h3>
                <div className="text-4xl mb-4">
                  <span className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] bg-clip-text text-transparent">Free</span>
                </div>
                <p className="text-[#a78bfa]">Perfect for beginning your cosmic journey</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Basic profile & manifestation wish",
                  "1 mentor match per month",
                  "Access to public events",
                  "Cosmic Lounge community",
                  "Basic growth tracking"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-[#f8f7ff]/90">
                    <Star className="w-4 h-4 text-[#7c3aed]" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button 
                onClick={() => onNavigate('register')}
                variant="outline"
                className="w-full border-purple-500/50 text-[#7c3aed] hover:bg-purple-500/10"
              >
                Start Free
              </Button>
            </Card>

            {/* Premium Tier */}
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-[#fbbf24]/50 p-8 backdrop-blur-sm shadow-2xl shadow-[#fbbf24]/20 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0a0118] px-4 py-1 rounded-full text-sm">
                Most Popular ✨
              </div>
              
              <div className="mb-6">
                <h3 className="text-2xl text-[#f8f7ff] mb-2">Cosmic Guide</h3>
                <div className="text-4xl mb-4">
                  <span className="bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">$12</span>
                  <span className="text-lg text-[#a78bfa]">/month</span>
                </div>
                <p className="text-[#a78bfa]">Unlock your full cosmic potential</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Stargazer",
                  "Unlimited mentor matches",
                  "Exclusive expert-led masterclasses",
                  "Personalized cosmic growth reports",
                  "Premium rituals & meditations",
                  "Priority support",
                  "Ad-free experience"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-[#f8f7ff]/90">
                    <Sparkles className="w-4 h-4 text-[#fbbf24]" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button 
                onClick={() => onNavigate('register')}
                className="w-full bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] hover:from-[#f59e0b] hover:to-[#0d9488] text-[#0a0118] shadow-lg shadow-[#fbbf24]/50"
              >
                Upgrade to Cosmic Guide
              </Button>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto max-w-6xl"
        >
          <h2 className="text-center mb-16 text-4xl md:text-5xl bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
            Cosmic Transformations
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="bg-gradient-to-b from-[#1a0d2e]/80 to-[#0a0118]/80 border-2 border-purple-500/30 hover:border-[#fbbf24]/60 transition-all p-6 backdrop-blur-sm h-full hover:shadow-2xl hover:shadow-purple-500/30">
                  <div className="flex mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#fbbf24] text-[#fbbf24]" />
                    ))}
                  </div>

                  <p className="text-[#f8f7ff]/90 mb-6 italic">
                    "{testimonial.text}"
                  </p>

                  <div className="border-t border-purple-500/30 pt-4">
                    <div className="text-[#fbbf24]">{testimonial.name}</div>
                    <div className="text-[#a78bfa] text-sm">{testimonial.role}</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-purple-500/20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-[#fbbf24]" />
                <span className="bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
                  Manifest. Match. Mentor.
                </span>
              </div>
              <p className="text-[#a78bfa] text-sm">
                A sacred digital sanctuary for cosmic growth and mentorship
              </p>
            </div>

            <div>
              <h4 className="text-[#f8f7ff] mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <div className="text-[#a78bfa] hover:text-[#fbbf24] cursor-pointer transition-colors">About</div>
                <div className="text-[#a78bfa] hover:text-[#fbbf24] cursor-pointer transition-colors">Events</div>
                <div 
                  onClick={() => onNavigate('leaderboard')}
                  className="text-[#a78bfa] hover:text-[#fbbf24] cursor-pointer transition-colors"
                >
                  Leaderboard
                </div>
                <div 
                  onClick={() => onNavigate('register')}
                  className="text-[#a78bfa] hover:text-[#fbbf24] cursor-pointer transition-colors"
                >
                  Register
                </div>
                <div 
                  onClick={() => onNavigate('login')}
                  className="text-[#a78bfa] hover:text-[#fbbf24] cursor-pointer transition-colors"
                >
                  Login
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-[#f8f7ff] mb-4">Connect</h4>
              <div className="flex gap-4">
                {[Star, Heart, Sparkles].map((Icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    className="cursor-pointer"
                  >
                    <Icon className="w-6 h-6 text-[#a78bfa] hover:text-[#fbbf24] transition-colors" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center text-[#a78bfa] text-sm border-t border-purple-500/20 pt-8">
            © 2025 Manifest. Match. Mentor. — Aligned with the cosmos ✨
          </div>
        </div>
      </footer>

      <RitualModal open={ritualOpen} onOpenChange={setRitualOpen} />
    </div>
  );
}
