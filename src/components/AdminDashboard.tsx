import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { 
  Users, 
  Calendar,
  Sparkles,
  UserPlus,
  Settings,
  TrendingUp,
  Star,
  Search
} from "lucide-react";
import { useState } from "react";

export function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data
  const stats = [
    { label: "Total Members", value: "1,234", icon: Users, color: "from-[#7c3aed] to-[#4c1d95]" },
    { label: "Active Matches", value: "567", icon: Star, color: "from-[#fbbf24] to-[#f59e0b]" },
    { label: "Events This Month", value: "12", icon: Calendar, color: "from-[#14b8a6] to-[#0d9488]" },
    { label: "Growth Rate", value: "+23%", icon: TrendingUp, color: "from-[#10b981] to-[#059669]" },
  ];

  const members = [
    {
      name: "Luna Starweaver",
      email: "luna@cosmos.com",
      skillsToTeach: "Web Dev, UX",
      skillsToLearn: "ML, Photography",
      status: "Active",
      joined: "Sep 15, 2025",
    },
    {
      name: "Kai Thompson",
      email: "kai@cosmos.com",
      skillsToTeach: "ML, AI Ethics",
      skillsToLearn: "Creative Writing",
      status: "Active",
      joined: "Sep 20, 2025",
    },
    {
      name: "Aria Chen",
      email: "aria@cosmos.com",
      skillsToTeach: "Photography",
      skillsToLearn: "UX Design",
      status: "Active",
      joined: "Sep 28, 2025",
    },
    {
      name: "River Martinez",
      email: "river@cosmos.com",
      skillsToTeach: "Public Speaking",
      skillsToLearn: "Web Dev",
      status: "Pending",
      joined: "Oct 1, 2025",
    },
  ];

  const suggestedMatches = [
    {
      mentor: "Kai Thompson",
      mentee: "Luna Starweaver",
      skill: "Machine Learning",
      compatibility: 95,
    },
    {
      mentor: "Luna Starweaver",
      mentee: "Aria Chen",
      skill: "UX Design",
      compatibility: 88,
    },
    {
      mentor: "River Martinez",
      mentee: "Kai Thompson",
      skill: "Public Speaking",
      compatibility: 82,
    },
  ];

  const events = [
    {
      title: "New Moon Manifestation Circle",
      date: "Oct 10, 2025",
      attendees: 45,
      status: "Upcoming",
    },
    {
      title: "Mentor Matching Ceremony",
      date: "Oct 15, 2025",
      attendees: 67,
      status: "Upcoming",
    },
    {
      title: "Full Moon Gratitude Workshop",
      date: "Oct 24, 2025",
      attendees: 32,
      status: "Upcoming",
    },
  ];

  return (
    <div className="relative z-10 min-h-screen px-4 py-24">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent text-4xl md:text-5xl">
            Admin Portal
          </h1>
          <p className="text-[#a78bfa]">Manage the cosmic community ✨</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
                <div className={`w-12 h-12 mb-4 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl mb-1 bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-[#a78bfa] text-sm">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="bg-[#1a0d2e]/90 border border-purple-500/30">
            <TabsTrigger 
              value="users"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
            >
              <Users className="w-4 h-4 mr-2" />
              Members
            </TabsTrigger>
            <TabsTrigger 
              value="matches"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
            >
              <Star className="w-4 h-4 mr-2" />
              Matches
            </TabsTrigger>
            <TabsTrigger 
              value="events"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Events
            </TabsTrigger>
            <TabsTrigger 
              value="rituals"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Rituals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 backdrop-blur-sm">
              <div className="p-6 border-b border-purple-500/30">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl text-[#f8f7ff]">Member Management</h2>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a78bfa]" />
                      <Input
                        placeholder="Search members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30"
                      />
                    </div>
                    <Button className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white">
                      <UserPlus className="w-4 h-4 mr-2" />
                      Add Member
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-purple-500/30 hover:bg-transparent">
                      <TableHead className="text-[#fbbf24]">Name</TableHead>
                      <TableHead className="text-[#fbbf24]">Email</TableHead>
                      <TableHead className="text-[#fbbf24]">Can Teach</TableHead>
                      <TableHead className="text-[#fbbf24]">Wants to Learn</TableHead>
                      <TableHead className="text-[#fbbf24]">Status</TableHead>
                      <TableHead className="text-[#fbbf24]">Joined</TableHead>
                      <TableHead className="text-[#fbbf24]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members.map((member, index) => (
                      <TableRow key={index} className="border-purple-500/20 hover:bg-purple-500/5">
                        <TableCell className="text-[#f8f7ff]">{member.name}</TableCell>
                        <TableCell className="text-[#a78bfa]">{member.email}</TableCell>
                        <TableCell className="text-[#a78bfa]">{member.skillsToTeach}</TableCell>
                        <TableCell className="text-[#a78bfa]">{member.skillsToLearn}</TableCell>
                        <TableCell>
                          <Badge className={
                            member.status === "Active" 
                              ? "bg-green-500/20 text-green-400 border-green-500/50"
                              : "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
                          }>
                            {member.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-[#a78bfa]">{member.joined}</TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-[#fbbf24] hover:text-[#14b8a6]"
                          >
                            <Settings className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="matches">
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
              <h2 className="text-xl text-[#f8f7ff] mb-6">Suggested Matches</h2>
              
              <div className="space-y-4">
                {suggestedMatches.map((match, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 rounded-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[#f8f7ff]">{match.mentor}</span>
                          <span className="text-[#a78bfa]">→</span>
                          <span className="text-[#f8f7ff]">{match.mentee}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-[#a78bfa]">Skill: {match.skill}</span>
                          <Badge className="bg-gradient-to-r from-[#fbbf24]/30 to-[#f59e0b]/30 text-[#fbbf24] border-yellow-500/50">
                            {match.compatibility}% Match
                          </Badge>
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white">
                        Approve Match
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-[#f8f7ff]">Event Management</h2>
                <Button className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white">
                  <Calendar className="w-4 h-4 mr-2" />
                  Create Event
                </Button>
              </div>
              
              <div className="space-y-4">
                {events.map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 rounded-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-[#f8f7ff] mb-2">{event.title}</h3>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-[#a78bfa]">📅 {event.date}</span>
                          <span className="text-[#a78bfa]">👥 {event.attendees} registered</span>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                            {event.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline"
                          size="sm"
                          className="border-purple-500/50 text-[#fbbf24] hover:bg-purple-500/10"
                        >
                          Edit
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          className="border-purple-500/50 text-[#14b8a6] hover:bg-purple-500/10"
                        >
                          View
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="rituals">
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-[#f8f7ff]">Ritual Management</h2>
                <Button className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0a0118]">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Upload Guided Ritual
                </Button>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 rounded-lg">
                  <h3 className="text-[#f8f7ff] mb-2">11:11 Portal Ritual</h3>
                  <p className="text-[#a78bfa] text-sm mb-2">
                    Sacred manifestation ritual for cosmic alignment
                  </p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    Active
                  </Badge>
                </div>

                <div className="p-4 bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 rounded-lg">
                  <h3 className="text-[#f8f7ff] mb-2">New Moon Intention Setting</h3>
                  <p className="text-[#a78bfa] text-sm mb-2">
                    Monthly ritual for planting new seeds of intention
                  </p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    Active
                  </Badge>
                </div>

                <div className="p-4 bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 rounded-lg">
                  <h3 className="text-[#f8f7ff] mb-2">Full Moon Gratitude</h3>
                  <p className="text-[#a78bfa] text-sm mb-2">
                    Celebrate achievements and express cosmic gratitude
                  </p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    Active
                  </Badge>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
