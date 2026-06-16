import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { useState } from "react";

interface RitualModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RitualModal({ open, onOpenChange }: RitualModalProps) {
  const [wish, setWish] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      onOpenChange(false);
      setTimeout(() => {
        setSubmitted(false);
        setWish("");
      }, 500);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gradient-to-b from-[#1a0d2e] to-[#0a0118] border-2 border-purple-500/50 shadow-2xl shadow-purple-500/30 max-w-2xl">
        {!submitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-center bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent flex items-center justify-center gap-2">
                <Sparkles className="w-6 h-6 text-[#fbbf24]" />
                The 11:11 Portal
                <Sparkles className="w-6 h-6 text-[#14b8a6]" />
              </DialogTitle>
            </DialogHeader>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 py-6"
            >
              <div className="text-center space-y-4 text-[#f8f7ff]/90">
                <p className="italic">Pause. Breathe deeply.</p>
                <p>Feel your connection to the infinite.</p>
                <p>Visualize your highest self living your dream reality.</p>
                <p className="bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
                  The Universe is listening. ✨
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-center text-[#a78bfa]">
                  Make your sacred wish:
                </label>
                <Textarea
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  placeholder="I manifest..."
                  className="min-h-32 bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                />
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!wish.trim()}
                className="w-full bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white shadow-lg shadow-purple-500/50"
              >
                🙏 I Have Made My Wish
              </Button>
            </motion.div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 text-center space-y-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-16 h-16 mx-auto text-[#fbbf24]" />
            </motion.div>
            <p className="text-xl bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
              Your wish has been sent to the cosmos ✨
            </p>
            <p className="text-[#f8f7ff]/70">
              It is already manifesting...
            </p>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
