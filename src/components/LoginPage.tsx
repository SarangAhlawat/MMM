import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Sparkles } from "lucide-react";
import { useState } from "react";

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo - navigate to dashboard
    onNavigate('dashboard');
  };

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity }
            }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-12 h-12 text-[#fbbf24] mx-auto" />
          </motion.div>
          
          <h1 className="mb-4 text-4xl md:text-5xl">
            <span className="bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
              Re-Enter the Cosmos
            </span>
            <span className="ml-2">🌌</span>
          </h1>
          
          <p className="text-[#a78bfa]">
            Welcome back, cosmic traveler
          </p>
        </div>

        <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-8 backdrop-blur-sm shadow-2xl shadow-purple-500/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#f8f7ff]">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#f8f7ff]">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                placeholder="Enter your password"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white shadow-lg shadow-purple-500/50 py-6 text-lg"
            >
              ✨ Enter the Portal
            </Button>

            <p className="text-center text-[#a78bfa] text-sm">
              New to the cosmos?{" "}
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="text-[#fbbf24] hover:text-[#14b8a6] transition-colors underline"
              >
                Join here
              </button>
            </p>
          </form>
        </Card>

        {/* Demo admin link */}
        <div className="text-center mt-6">
          <button
            onClick={() => onNavigate('admin')}
            className="text-[#a78bfa] hover:text-[#fbbf24] transition-colors text-sm underline"
          >
            Admin Portal →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
