import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Sparkles, Heart, Target, CheckCircle } from "lucide-react";
import { useState } from "react";

interface OnboardingFlowProps {
  onComplete: () => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [firstWish, setFirstWish] = useState("");
  const [introduction, setIntroduction] = useState("");

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const canProceed = () => {
    if (step === 2 && !firstWish.trim()) return false;
    if (step === 3 && !introduction.trim()) return false;
    return true;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0118]/95 backdrop-blur-md flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-2xl w-full"
          >
            <Card className="bg-gradient-to-b from-[#1a0d2e] to-[#0a0118] border-2 border-purple-500/50 p-8 md:p-12 text-center backdrop-blur-sm shadow-2xl shadow-purple-500/30">
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity }
                }}
                className="mb-6"
              >
                <Sparkles className="w-20 h-20 text-[#fbbf24] mx-auto" />
              </motion.div>

              <h1 className="mb-4 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-4xl md:text-5xl">
                Welcome to the Cosmos ✨
              </h1>

              <p className="text-[#f8f7ff]/90 text-lg mb-8 max-w-xl mx-auto">
                You've entered a sacred space of growth, connection, and manifestation. 
                Let's begin your cosmic journey together.
              </p>

              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white shadow-lg shadow-purple-500/50 px-8 py-6 text-lg"
              >
                Begin My Journey →
              </Button>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="max-w-2xl w-full"
          >
            <Card className="bg-gradient-to-b from-[#1a0d2e] to-[#0a0118] border-2 border-purple-500/50 p-8 md:p-12 backdrop-blur-sm shadow-2xl shadow-purple-500/30">
              <div className="mb-6">
                <Target className="w-16 h-16 text-[#fbbf24] mx-auto mb-4" />
                <h2 className="mb-2 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-3xl md:text-4xl text-center">
                  Set Your First Cosmic Wish
                </h2>
                <p className="text-[#a78bfa] text-center">
                  What do you wish to manifest in your journey?
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <Textarea
                  value={firstWish}
                  onChange={(e) => setFirstWish(e.target.value)}
                  placeholder="I manifest... (e.g., mastering web development, building meaningful connections, launching my creative business)"
                  className="min-h-32 bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                />
                <p className="text-[#14b8a6] text-sm text-center italic">
                  The universe is listening... ✨
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1 border-purple-500/50 text-[#a78bfa] hover:bg-purple-500/10"
                >
                  ← Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="flex-1 bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white shadow-lg shadow-purple-500/50 disabled:opacity-50"
                >
                  Continue →
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="max-w-2xl w-full"
          >
            <Card className="bg-gradient-to-b from-[#1a0d2e] to-[#0a0118] border-2 border-purple-500/50 p-8 md:p-12 backdrop-blur-sm shadow-2xl shadow-purple-500/30">
              <div className="mb-6">
                <Heart className="w-16 h-16 text-[#14b8a6] mx-auto mb-4" />
                <h2 className="mb-2 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-3xl md:text-4xl text-center">
                  Introduce Yourself to the Cosmos
                </h2>
                <p className="text-[#a78bfa] text-center">
                  Share a bit about yourself with the community
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <Textarea
                  value={introduction}
                  onChange={(e) => setIntroduction(e.target.value)}
                  placeholder="Tell us about your journey, what you're passionate about, and what you hope to achieve in this community..."
                  className="min-h-32 bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1 border-purple-500/50 text-[#a78bfa] hover:bg-purple-500/10"
                >
                  ← Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="flex-1 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] hover:from-[#f59e0b] hover:to-[#0d9488] text-[#0a0118] shadow-lg shadow-teal-500/50 disabled:opacity-50"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Complete Onboarding
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${
              i === step
                ? 'bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] w-8'
                : i < step
                ? 'bg-[#14b8a6]'
                : 'bg-purple-500/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
