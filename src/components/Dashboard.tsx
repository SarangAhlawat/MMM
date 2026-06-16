import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { 
  User, 
  Edit, 
  Sparkles, 
  Users, 
  BookOpen, 
  Calendar,
  MessageCircle,
  Star,
  Award,
  TrendingUp,
  Target,
  Clock,
  Zap,
  Crown,
  Lock
} from "lucide-react";
import { useState } from "react";
import { RitualModal } from "./RitualModal";
import { NotificationBanner } from "./NotificationBanner";

interface DashboardProps {
  onNavigate?: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [ritualOpen, setRitualOpen] = useState(false);

  // Mock data
  const userProfile = {
    name: "Luna Starweaver",
    email: "luna@cosmos.com",
    skillsToTeach: ["Web Development", "UX Design", "Mindfulness"],
    skillsToLearn: ["Machine Learning", "Public Speaking", "Photography"],
    manifestation: "Building a thriving creative community",
    badges: ["Stardust Mentor", "Cosmic Connector", "Growth Guardian"],
  };

  const matches = [
    {
      name: "Kai Thompson",
      role: "Mentor",
      skills: ["Machine Learning", "AI Ethics"],
      availability: "Weekends",
      match: 95,
    },
    {
      name: "Aria Chen",
      role: "Mentee",
      skills: ["Wants to learn UX Design", "Creative Direction"],
      availability: "Flexible",
      match: 88,
    },
    {
      name: "River Martinez",
      role: "Mentor",
      skills: ["Public Speaking", "Leadership"],
      availability: "Weekdays",
      match: 82,
    },
  ];

  const rituals = [
    "I manifest authentic connections that elevate my creative vision",
    "I am open to receiving wisdom from unexpected sources",
    "My growth inspires others to pursue their highest potential",
  ];

  const events = [
    {
      title: "New Moon Manifestation Circle",
      date: "Oct 10, 2025",
      time: "7:00 PM PST",
      type: "Virtual",
    },
    {
      title: "Mentor Matching Ceremony",
      date: "Oct 15, 2025",
      time: "6:00 PM PST",
      type: "In-Person",
    },
    {
      title: "Full Moon Gratitude Workshop",
      date: "Oct 24, 2025",
      time: "8:00 PM PST",
      type: "Virtual",
    },
  ];

  return (
    <div className="relative z-10 min-h-screen px-4 py-24">
      <div className="container mx-auto max-w-7xl">
        {/* Header with Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="mb-2 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-4xl md:text-5xl">
                Your Cosmic Dashboard
              </h1>
              <p className="text-[#a78bfa]">Welcome back, {userProfile.name} ✨</p>
            </div>
            
            <Button
              onClick={() => onNavigate?.('lounge')}
              className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Cosmic Lounge
            </Button>
          </div>

          {/* Growth Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-[#a78bfa]">Cosmic XP</div>
                  <div className="text-xl text-[#fbbf24]">2,450</div>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-[#a78bfa]">Goals Hit</div>
                  <div className="text-xl text-[#7c3aed]">7/10</div>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#14b8a6] to-[#0d9488] flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-[#a78bfa]">Mentor Hours</div>
                  <div className="text-xl text-[#14b8a6]">24h</div>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#ec4899] to-[#db2777] flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-[#a78bfa]">Connections</div>
                  <div className="text-xl text-[#ec4899]">18</div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Profile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm sticky top-24">
              <div className="text-center mb-6">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-2 border-[#fbbf24]">
                  <AvatarFallback className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] text-white text-2xl">
                    {userProfile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <h2 className="text-xl text-[#f8f7ff] mb-1">{userProfile.name}</h2>
                <p className="text-[#a78bfa] text-sm mb-4">{userProfile.email}</p>
                
                <Button 
                  variant="outline" 
                  className="w-full border-purple-500/50 text-[#fbbf24] hover:bg-purple-500/10"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-[#f8f7ff] mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#fbbf24]" />
                    I Can Teach
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.skillsToTeach.map((skill, i) => (
                      <Badge 
                        key={i} 
                        className="bg-gradient-to-r from-[#7c3aed]/30 to-[#4c1d95]/30 text-[#f8f7ff] border-purple-500/50"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[#f8f7ff] mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#14b8a6]" />
                    I Want to Learn
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.skillsToLearn.map((skill, i) => (
                      <Badge 
                        key={i}
                        className="bg-gradient-to-r from-[#14b8a6]/30 to-[#0d9488]/30 text-[#f8f7ff] border-teal-500/50"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[#f8f7ff] mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#fbbf24]" />
                    Cosmic Badges
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.badges.map((badge, i) => (
                      <Badge 
                        key={i}
                        className="bg-gradient-to-r from-[#fbbf24]/30 to-[#f59e0b]/30 text-[#f8f7ff] border-yellow-500/50"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Growth Progress */}
                <div className="pt-4 border-t border-purple-500/30">
                  <h3 className="text-[#f8f7ff] mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#14b8a6]" />
                    Growth Journey
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-[#a78bfa]">Level 5 → 6</span>
                        <span className="text-[#fbbf24]">80%</span>
                      </div>
                      <Progress value={80} className="h-2 bg-purple-500/20" />
                    </div>
                    <div className="text-xs text-[#a78bfa]">
                      450 XP until next level
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Tabs defaultValue="matches" className="space-y-6">
              <TabsList className="bg-[#1a0d2e]/90 border border-purple-500/30 grid grid-cols-4">
                <TabsTrigger 
                  value="matches"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Matches
                </TabsTrigger>
                <TabsTrigger 
                  value="rituals"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Rituals
                </TabsTrigger>
                <TabsTrigger 
                  value="growth"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Growth
                </TabsTrigger>
                <TabsTrigger 
                  value="events"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Events
                </TabsTrigger>
              </TabsList>

              <TabsContent value="matches" className="space-y-4">
                {matches.map((match, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm hover:border-[#fbbf24]/60 transition-all hover:shadow-xl hover:shadow-purple-500/20">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <Avatar className="w-12 h-12 border-2 border-[#14b8a6]">
                            <AvatarFallback className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] text-white">
                              {match.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="text-[#f8f7ff]">{match.name}</h3>
                            <p className="text-[#a78bfa] text-sm">{match.role}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-[#fbbf24] mb-1">
                            <Star className="w-4 h-4 fill-current" />
                            <span>{match.match}% Match</span>
                          </div>
                          <Badge className="bg-purple-500/20 text-[#a78bfa] border-purple-500/50">
                            {match.availability}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-[#f8f7ff]/80 mb-4">{match.skills.join(", ")}</p>
                      
                      <Button className="w-full bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Connect
                      </Button>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>

              <TabsContent value="rituals" className="space-y-4">
                <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
                  <h3 className="text-[#f8f7ff] mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#fbbf24]" />
                    My Manifestations
                  </h3>
                  
                  <div className="space-y-3 mb-6">
                    {rituals.map((ritual, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 bg-gradient-to-r from-purple-500/10 to-transparent border-l-2 border-[#fbbf24] rounded"
                      >
                        <p className="text-[#f8f7ff]/90 italic">"{ritual}"</p>
                      </motion.div>
                    ))}
                  </div>

                  <Button 
                    onClick={() => setRitualOpen(true)}
                    className="w-full bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] hover:from-[#f59e0b] hover:to-[#0d9488] text-[#0a0118]"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Create New Ritual
                  </Button>
                </Card>

                <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
                  <h3 className="text-[#f8f7ff] mb-2">Daily Cosmic Prompt</h3>
                  <p className="text-[#a78bfa] mb-4">
                    "What small action can you take today that aligns with your highest vision?"
                  </p>
                  <p className="text-[#14b8a6] text-sm">Reflect and manifest ✨</p>
                </Card>
              </TabsContent>

              <TabsContent value="growth" className="space-y-4">
                {/* Growth Tracking */}
                <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
                  <h3 className="text-[#f8f7ff] mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-[#fbbf24]" />
                    Skills Progress
                  </h3>
                  
                  <div className="space-y-4">
                    {[
                      { skill: "Machine Learning", progress: 65, mentor: "Kai Thompson" },
                      { skill: "Public Speaking", progress: 40, mentor: "River Martinez" },
                      { skill: "Photography", progress: 25, mentor: "Looking for mentor" }
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-[#f8f7ff]">{item.skill}</span>
                          <span className="text-[#14b8a6]">{item.progress}%</span>
                        </div>
                        <Progress value={item.progress} className="h-2 bg-purple-500/20 mb-1" />
                        <div className="text-xs text-[#a78bfa]">with {item.mentor}</div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Manifestation Journal */}
                <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
                  <h3 className="text-[#f8f7ff] mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#14b8a6]" />
                    Manifestation Journal
                  </h3>
                  
                  <div className="space-y-3 mb-4">
                    {[
                      { date: "Oct 1", entry: "Set intention to master ML basics by year end" },
                      { date: "Sep 28", entry: "Grateful for connection with Kai - his guidance is invaluable" },
                      { date: "Sep 25", entry: "Completed first ML project! The universe is supporting my growth ✨" }
                    ].map((item, i) => (
                      <div key={i} className="p-3 bg-gradient-to-r from-purple-500/10 to-transparent border-l-2 border-[#14b8a6] rounded">
                        <div className="text-xs text-[#a78bfa] mb-1">{item.date}</div>
                        <p className="text-[#f8f7ff]/90 text-sm">{item.entry}</p>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant="outline"
                    className="w-full border-purple-500/50 text-[#14b8a6] hover:bg-purple-500/10"
                  >
                    Add Journal Entry
                  </Button>
                </Card>

                {/* Weekly Check-in */}
                <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-[#fbbf24]/50 p-6 backdrop-blur-sm">
                  <h3 className="text-[#f8f7ff] mb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#fbbf24]" />
                    Weekly Cosmic Check-In
                  </h3>
                  <p className="text-[#a78bfa] text-sm mb-4">
                    Share your progress and reflections to earn XP and stay aligned!
                  </p>
                  <Button className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0a0118]">
                    Complete Check-In (+100 XP)
                  </Button>
                </Card>
              </TabsContent>

              <TabsContent value="events" className="space-y-4">
                {events.map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm hover:border-[#fbbf24]/60 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-[#f8f7ff] mb-2">{event.title}</h3>
                          <div className="flex items-center gap-4 text-[#a78bfa] text-sm">
                            <span>📅 {event.date}</span>
                            <span>🕐 {event.time}</span>
                          </div>
                        </div>
                        <Badge className="bg-gradient-to-r from-[#14b8a6]/30 to-[#0d9488]/30 text-[#14b8a6] border-teal-500/50">
                          {event.type}
                        </Badge>
                      </div>
                      <div className="flex gap-3">
                        <Button 
                          className="flex-1 bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white"
                        >
                          RSVP
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-purple-500/50 text-[#a78bfa] hover:bg-purple-500/10"
                        >
                          Details
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>

      <RitualModal open={ritualOpen} onOpenChange={setRitualOpen} />
      <NotificationBanner />
    </div>
  );
}
