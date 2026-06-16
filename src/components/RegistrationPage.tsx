import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Sparkles, Rocket } from "lucide-react";
import { useState } from "react";

interface RegistrationPageProps {
  onNavigate: (page: string) => void;
}

export function RegistrationPage({ onNavigate }: RegistrationPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    skillsToTeach: "",
    skillsToLearn: "",
    availability: "",
    manifestation: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to mentor browser after registration
    onNavigate('mentor-browser');
  };

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-12 h-12 text-[#fbbf24] mx-auto" />
          </motion.div>
          
          <h1 className="mb-4 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-4xl md:text-5xl">
            Begin Your Cosmic Journey
          </h1>
          
          <p className="text-[#a78bfa]">
            Enter your details to join the portal of transformation
          </p>
        </div>

        <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-8 backdrop-blur-sm shadow-2xl shadow-purple-500/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#f8f7ff]">Name</Label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                placeholder="Your cosmic name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#f8f7ff]">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                placeholder="Create a secure password"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skillsToTeach" className="text-[#f8f7ff]">
                Skills I Can Teach ✨
              </Label>
              <Textarea
                id="skillsToTeach"
                required
                value={formData.skillsToTeach}
                onChange={(e) => setFormData({ ...formData, skillsToTeach: e.target.value })}
                className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30 min-h-24"
                placeholder="Share your wisdom and expertise..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skillsToLearn" className="text-[#f8f7ff]">
                Skills/Goals I Want to Learn 🌱
              </Label>
              <Textarea
                id="skillsToLearn"
                required
                value={formData.skillsToLearn}
                onChange={(e) => setFormData({ ...formData, skillsToLearn: e.target.value })}
                className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30 min-h-24"
                placeholder="What do you wish to master..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="availability" className="text-[#f8f7ff]">
                Availability
              </Label>
              <Select
                value={formData.availability}
                onValueChange={(value) => setFormData({ ...formData, availability: value })}
              >
                <SelectTrigger className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] focus:border-[#fbbf24] focus:ring-[#fbbf24]/30">
                  <SelectValue placeholder="Select your availability" />
                </SelectTrigger>
                <SelectContent className="bg-[#1a0d2e] border-purple-500/30 text-[#f8f7ff]">
                  <SelectItem value="weekdays">Weekdays</SelectItem>
                  <SelectItem value="weekends">Weekends</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                  <SelectItem value="online">Online Only</SelectItem>
                  <SelectItem value="offline">In-Person</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manifestation" className="text-[#f8f7ff]">
                My Current Manifestation Wish 💫
              </Label>
              <Textarea
                id="manifestation"
                value={formData.manifestation}
                onChange={(e) => setFormData({ ...formData, manifestation: e.target.value })}
                className="bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30 min-h-24"
                placeholder="I manifest..."
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white shadow-lg shadow-purple-500/50 py-6 text-lg"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Launch My Journey
            </Button>

            <p className="text-center text-[#a78bfa] text-sm">
              Already part of the cosmos?{" "}
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-[#fbbf24] hover:text-[#14b8a6] transition-colors underline"
              >
                Login here
              </button>
            </p>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
