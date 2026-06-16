import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Crown, Star, Users, Zap, Award, TrendingUp } from "lucide-react";

export function Leaderboard() {
  const topMentors = [
    {
      rank: 1,
      name: "Sage Williams",
      title: "Mindfulness Guide",
      xp: 12450,
      mentees: 22,
      rating: 4.9,
      badge: "Zen Master",
      sessions: 156,
    },
    {
      rank: 2,
      name: "Kai Thompson",
      title: "AI & ML Specialist",
      xp: 11230,
      mentees: 12,
      rating: 4.9,
      badge: "Stardust Mentor",
      sessions: 142,
    },
    {
      rank: 3,
      name: "River Martinez",
      title: "Leadership Coach",
      xp: 10890,
      mentees: 18,
      rating: 4.8,
      badge: "Cosmic Connector",
      sessions: 138,
    },
    {
      rank: 4,
      name: "Phoenix Lee",
      title: "Creative Director",
      xp: 9560,
      mentees: 14,
      rating: 4.8,
      badge: "Creative Constellation",
      sessions: 121,
    },
    {
      rank: 5,
      name: "Atlas Greene",
      title: "Business Strategist",
      xp: 9120,
      mentees: 15,
      rating: 5.0,
      badge: "Growth Guardian",
      sessions: 118,
    },
  ];

  const risingStars = [
    {
      rank: 1,
      name: "Luna Starweaver",
      title: "UX Designer",
      xp: 2450,
      growth: "+850 this week",
      badge: "Rising Star",
    },
    {
      rank: 2,
      name: "Nova Chen",
      title: "Photographer",
      xp: 2120,
      growth: "+720 this week",
      badge: "Emerging Light",
    },
    {
      rank: 3,
      name: "Orion Blake",
      title: "Developer",
      xp: 1890,
      growth: "+680 this week",
      badge: "Code Voyager",
    },
  ];

  const communityHeroes = [
    {
      rank: 1,
      name: "River Martinez",
      contributions: 89,
      type: "Most Helpful Posts",
      icon: Star,
    },
    {
      rank: 2,
      name: "Sage Williams",
      contributions: 67,
      type: "Community Engagement",
      icon: Users,
    },
    {
      rank: 3,
      name: "Luna Starweaver",
      contributions: 54,
      type: "Knowledge Shared",
      icon: Zap,
    },
  ];

  const getRankColor = (rank: number) => {
    if (rank === 1) return "from-[#fbbf24] to-[#f59e0b]";
    if (rank === 2) return "from-[#cbd5e1] to-[#94a3b8]";
    if (rank === 3) return "from-[#d97706] to-[#b45309]";
    return "from-[#7c3aed] to-[#4c1d95]";
  };

  const getRankIcon = (rank: number) => {
    if (rank <= 3) return <Crown className="w-5 h-5" />;
    return <Star className="w-4 h-4" />;
  };

  return (
    <div className="relative z-10 min-h-screen px-4 py-24">
      <div className="container mx-auto max-w-6xl">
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
            <Crown className="w-12 h-12 text-[#fbbf24] mx-auto" />
          </motion.div>
          
          <h1 className="mb-4 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-4xl md:text-5xl">
            Cosmic Leaderboard
          </h1>
          <p className="text-[#a78bfa] text-lg">
            Celebrating our brightest stars and rising talents ✨
          </p>
        </motion.div>

        <Tabs defaultValue="mentors" className="space-y-6">
          <TabsList className="bg-[#1a0d2e]/90 border border-purple-500/30 grid grid-cols-3">
            <TabsTrigger 
              value="mentors"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
            >
              <Crown className="w-4 h-4 mr-2" />
              Top Mentors
            </TabsTrigger>
            <TabsTrigger 
              value="rising"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Rising Stars
            </TabsTrigger>
            <TabsTrigger 
              value="community"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
            >
              <Award className="w-4 h-4 mr-2" />
              Community
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mentors" className="space-y-4">
            {topMentors.map((mentor, index) => (
              <motion.div
                key={mentor.rank}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 ${
                  mentor.rank === 1 ? 'border-[#fbbf24]/60 shadow-2xl shadow-[#fbbf24]/20' : 'border-purple-500/30'
                } p-6 backdrop-blur-sm hover:border-[#fbbf24]/60 transition-all`}>
                  <div className="flex items-center gap-6">
                    {/* Rank */}
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${getRankColor(mentor.rank)} flex flex-col items-center justify-center flex-shrink-0`}>
                      {getRankIcon(mentor.rank)}
                      <span className="text-white mt-1">#{mentor.rank}</span>
                    </div>

                    {/* Avatar & Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <Avatar className="w-14 h-14 border-2 border-[#fbbf24]">
                        <AvatarFallback className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] text-white text-lg">
                          {mentor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-[#f8f7ff]">{mentor.name}</h3>
                          <Badge className="bg-gradient-to-r from-[#fbbf24]/30 to-[#f59e0b]/30 text-[#fbbf24] border-yellow-500/50 text-xs">
                            {mentor.badge}
                          </Badge>
                        </div>
                        <p className="text-[#a78bfa] text-sm">{mentor.title}</p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="hidden md:flex gap-8 text-center">
                      <div>
                        <div className="text-[#fbbf24] mb-1">{mentor.xp.toLocaleString()}</div>
                        <div className="text-xs text-[#a78bfa]">Cosmic XP</div>
                      </div>
                      <div>
                        <div className="text-[#14b8a6] mb-1">{mentor.mentees}</div>
                        <div className="text-xs text-[#a78bfa]">Mentees</div>
                      </div>
                      <div>
                        <div className="text-[#7c3aed] mb-1">{mentor.sessions}</div>
                        <div className="text-xs text-[#a78bfa]">Sessions</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#fbbf24] text-[#fbbf24]" />
                        <span className="text-[#fbbf24]">{mentor.rating}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="rising" className="space-y-4">
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm mb-6">
              <p className="text-[#a78bfa] text-center">
                <span className="text-[#14b8a6]">Rising Stars</span> are members showing the highest growth this week. Keep manifesting! 🌟
              </p>
            </Card>

            {risingStars.map((star, index) => (
              <motion.div
                key={star.rank}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm hover:border-[#14b8a6]/60 transition-all">
                  <div className="flex items-center gap-6">
                    {/* Rank */}
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#14b8a6] to-[#0d9488] flex items-center justify-center flex-shrink-0">
                      <span className="text-white">#{star.rank}</span>
                    </div>

                    {/* Avatar & Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <Avatar className="w-12 h-12 border-2 border-[#14b8a6]">
                        <AvatarFallback className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] text-white">
                          {star.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-[#f8f7ff]">{star.name}</h3>
                          <Badge className="bg-gradient-to-r from-[#14b8a6]/30 to-[#0d9488]/30 text-[#14b8a6] border-teal-500/50 text-xs">
                            {star.badge}
                          </Badge>
                        </div>
                        <p className="text-[#a78bfa] text-sm">{star.title}</p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="text-right">
                      <div className="text-[#14b8a6] mb-1">{star.xp.toLocaleString()} XP</div>
                      <div className="text-xs text-[#fbbf24]">{star.growth} 🔥</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="community" className="space-y-4">
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm mb-6">
              <p className="text-[#a78bfa] text-center">
                Honoring members who strengthen our cosmic community through engagement and support 💖
              </p>
            </Card>

            {communityHeroes.map((hero, index) => (
              <motion.div
                key={hero.rank}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm hover:border-purple-500/60 transition-all">
                  <div className="flex items-center gap-6">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] flex items-center justify-center flex-shrink-0">
                      <hero.icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <h3 className="text-[#f8f7ff] mb-1">{hero.name}</h3>
                      <p className="text-[#a78bfa] text-sm">{hero.type}</p>
                    </div>

                    {/* Stat */}
                    <div className="text-right">
                      <div className="text-2xl text-[#7c3aed] mb-1">{hero.contributions}</div>
                      <div className="text-xs text-[#a78bfa]">contributions</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
