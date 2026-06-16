import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Star, 
  Clock, 
  Award, 
  Search,
  Filter,
  MessageCircle,
  Sparkles
} from "lucide-react";
import { useState } from "react";

interface MentorBrowserProps {
  onNavigate: (page: string) => void;
  userSkillsToLearn?: string[];
}

export function MentorBrowser({ onNavigate, userSkillsToLearn = [] }: MentorBrowserProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [skillFilter, setSkillFilter] = useState("all");
  const [requestedMentors, setRequestedMentors] = useState<number[]>([]);

  const mentors = [
    {
      id: 1,
      name: "Kai Thompson",
      title: "AI & ML Specialist",
      bio: "Helping aspiring developers understand machine learning through cosmic clarity. 5 years guiding minds through the AI universe.",
      skills: ["Machine Learning", "AI Ethics", "Python", "Deep Learning"],
      availability: "Weekends",
      cosmicBadge: "Stardust Mentor",
      badgeLevel: 3,
      rating: 4.9,
      mentees: 12,
      verified: true,
    },
    {
      id: 2,
      name: "River Martinez",
      title: "Public Speaking Coach",
      bio: "Transform your voice into a cosmic force. I've spoken at 100+ events and helped shy speakers become confident leaders.",
      skills: ["Public Speaking", "Leadership", "Communication", "Storytelling"],
      availability: "Flexible",
      cosmicBadge: "Cosmic Connector",
      badgeLevel: 2,
      rating: 4.8,
      mentees: 18,
      verified: true,
    },
    {
      id: 3,
      name: "Nova Chen",
      title: "Photography Artist",
      bio: "Capture the universe through your lens. Specialized in landscape, portrait, and cosmic event photography.",
      skills: ["Photography", "Photo Editing", "Lightroom", "Visual Storytelling"],
      availability: "Weekdays",
      cosmicBadge: "Rising Star",
      badgeLevel: 1,
      rating: 4.7,
      mentees: 8,
      verified: true,
    },
    {
      id: 4,
      name: "Atlas Greene",
      title: "Business Strategy Guide",
      bio: "Manifested 3 successful startups. Now helping cosmic entrepreneurs turn visions into reality through strategic planning.",
      skills: ["Business Strategy", "Entrepreneurship", "Marketing", "Scaling"],
      availability: "Online Only",
      cosmicBadge: "Growth Guardian",
      badgeLevel: 3,
      rating: 5.0,
      mentees: 15,
      verified: true,
    },
    {
      id: 5,
      name: "Sage Williams",
      title: "Mindfulness & Wellness",
      bio: "Certified meditation teacher and wellness coach. Creating sacred space for inner transformation.",
      skills: ["Mindfulness", "Meditation", "Wellness Coaching", "Breathwork"],
      availability: "Flexible",
      cosmicBadge: "Zen Master",
      badgeLevel: 2,
      rating: 4.9,
      mentees: 22,
      verified: true,
    },
    {
      id: 6,
      name: "Phoenix Lee",
      title: "Creative Director",
      bio: "Award-winning designer with 10 years experience. Teaching design thinking and creative problem-solving.",
      skills: ["UX Design", "Creative Direction", "Design Thinking", "Branding"],
      availability: "Weekends",
      cosmicBadge: "Creative Constellation",
      badgeLevel: 2,
      rating: 4.8,
      mentees: 14,
      verified: true,
    },
  ];

  const handleRequestMentorship = (mentorId: number) => {
    setRequestedMentors([...requestedMentors, mentorId]);
  };

  const getBadgeColor = (level: number) => {
    if (level === 3) return "from-[#fbbf24] to-[#f59e0b]";
    if (level === 2) return "from-[#7c3aed] to-[#4c1d95]";
    return "from-[#14b8a6] to-[#0d9488]";
  };

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSkill = skillFilter === "all" || mentor.skills.includes(skillFilter);
    return matchesSearch && matchesSkill;
  });

  return (
    <div className="relative z-10 min-h-screen px-4 py-24">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-12 h-12 text-[#fbbf24] mx-auto" />
          </motion.div>
          
          <h1 className="mb-4 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-4xl md:text-5xl">
            Find Your Cosmic Guide
          </h1>
          <p className="text-[#a78bfa] text-lg max-w-2xl mx-auto">
            Browse mentors who align with your journey. Choose who resonates with your cosmic energy.
          </p>
        </motion.div>

        {/* Filters */}
        <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a78bfa]" />
              <Input
                placeholder="Search by name or skill..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
              />
            </div>
            
            <Select value={skillFilter} onValueChange={setSkillFilter}>
              <SelectTrigger className="md:w-64 bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] focus:border-[#fbbf24] focus:ring-[#fbbf24]/30">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by skill" />
              </SelectTrigger>
              <SelectContent className="bg-[#1a0d2e] border-purple-500/30 text-[#f8f7ff]">
                <SelectItem value="all">All Skills</SelectItem>
                <SelectItem value="Machine Learning">Machine Learning</SelectItem>
                <SelectItem value="Public Speaking">Public Speaking</SelectItem>
                <SelectItem value="Photography">Photography</SelectItem>
                <SelectItem value="UX Design">UX Design</SelectItem>
                <SelectItem value="Business Strategy">Business Strategy</SelectItem>
                <SelectItem value="Mindfulness">Mindfulness</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              onClick={() => onNavigate('dashboard')}
              variant="outline"
              className="border-purple-500/50 text-[#fbbf24] hover:bg-purple-500/10"
            >
              Skip for Now
            </Button>
          </div>
        </Card>

        {/* Mentor Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 hover:border-[#fbbf24]/60 transition-all p-6 backdrop-blur-sm h-full flex flex-col hover:shadow-2xl hover:shadow-purple-500/20">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-16 h-16 border-2 border-[#fbbf24]">
                    <AvatarFallback className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] text-white text-xl">
                      {mentor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[#f8f7ff]">{mentor.name}</h3>
                      {mentor.verified && (
                        <Badge className="bg-gradient-to-r from-[#14b8a6]/30 to-[#0d9488]/30 text-[#14b8a6] border-teal-500/50 px-2 py-0">
                          ✓
                        </Badge>
                      )}
                    </div>
                    <p className="text-[#a78bfa] text-sm">{mentor.title}</p>
                  </div>
                </div>

                {/* Cosmic Badge */}
                <div className="mb-4">
                  <Badge className={`bg-gradient-to-r ${getBadgeColor(mentor.badgeLevel)} text-white border-0`}>
                    <Award className="w-3 h-3 mr-1" />
                    {mentor.cosmicBadge}
                  </Badge>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1 text-[#fbbf24]">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{mentor.rating}</span>
                  </div>
                  <div className="text-[#a78bfa]">
                    {mentor.mentees} mentees
                  </div>
                  <div className="flex items-center gap-1 text-[#14b8a6]">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs">{mentor.availability}</span>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-[#f8f7ff]/80 text-sm mb-4 flex-1">
                  {mentor.bio}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {mentor.skills.slice(0, 3).map((skill, i) => (
                    <Badge 
                      key={i}
                      className="bg-purple-500/20 text-[#a78bfa] border-purple-500/50 text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {mentor.skills.length > 3 && (
                    <Badge className="bg-purple-500/20 text-[#a78bfa] border-purple-500/50 text-xs">
                      +{mentor.skills.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Action Button */}
                {requestedMentors.includes(mentor.id) ? (
                  <Button
                    disabled
                    className="w-full bg-gradient-to-r from-[#14b8a6]/50 to-[#0d9488]/50 text-white cursor-not-allowed"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Request Sent ✓
                  </Button>
                ) : (
                  <Button
                    onClick={() => handleRequestMentorship(mentor.id)}
                    className="w-full bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Request Mentorship
                  </Button>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Continue Button */}
        {requestedMentors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-[#fbbf24]/50 p-6 backdrop-blur-sm inline-block">
              <p className="text-[#f8f7ff] mb-4">
                You've requested {requestedMentors.length} mentor{requestedMentors.length > 1 ? 's' : ''}! 
                They'll be notified and can accept your request.
              </p>
              <Button
                onClick={() => onNavigate('dashboard')}
                className="bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] hover:from-[#f59e0b] hover:to-[#0d9488] text-[#0a0118]"
              >
                Continue to Dashboard →
              </Button>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
