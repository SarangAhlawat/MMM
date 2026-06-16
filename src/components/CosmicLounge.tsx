import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  MessageCircle, 
  Send, 
  Star, 
  Palette, 
  Heart,
  Sparkles,
  TrendingUp,
  Users
} from "lucide-react";
import { useState } from "react";

export function CosmicLounge() {
  const [newPost, setNewPost] = useState("");
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Luna Starweaver",
      room: "Career Constellation 🌟",
      content: "Just landed my first client after months of preparation! The mentorship from Kai has been transformational. Remember: the universe rewards preparation meeting opportunity. ✨",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      badge: "Stardust Mentor"
    },
    {
      id: 2,
      author: "River Martinez",
      room: "Creative Galaxy 🎨",
      content: "Working on a cosmic-themed design project. Would love feedback! Also, anyone here working with motion design? Looking to connect and learn.",
      timestamp: "4 hours ago",
      likes: 18,
      comments: 12,
      badge: "Cosmic Connector"
    },
    {
      id: 3,
      author: "Nova Chen",
      room: "Wellness Nebula 💖",
      content: "Morning meditation ritual complete! Today's affirmation: 'I am open to receiving abundance in all forms.' How are you nurturing your cosmic energy today?",
      timestamp: "6 hours ago",
      likes: 31,
      comments: 15,
      badge: "Zen Master"
    },
    {
      id: 4,
      author: "Kai Thompson",
      room: "Career Constellation 🌟",
      content: "Pro tip for aspiring developers: Start with projects that excite you, not what you think will look good on your resume. Passion creates momentum, momentum creates results. 🚀",
      timestamp: "8 hours ago",
      likes: 45,
      comments: 20,
      badge: "Stardust Mentor"
    },
  ]);

  const rooms = [
    { name: "Career Constellation 🌟", members: 342, active: 45 },
    { name: "Creative Galaxy 🎨", members: 289, active: 38 },
    { name: "Wellness Nebula 💖", members: 456, active: 62 },
    { name: "Tech Universe 💻", members: 198, active: 28 },
  ];

  const handlePost = () => {
    if (!newPost.trim()) return;
    
    const post = {
      id: posts.length + 1,
      author: "You",
      room: "Career Constellation 🌟",
      content: newPost,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      badge: "Rising Star"
    };
    
    setPosts([post, ...posts]);
    setNewPost("");
  };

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
            Cosmic Lounge
          </h1>
          <p className="text-[#a78bfa]">Connect, share, and grow with the community ✨</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
              <h3 className="text-[#f8f7ff] mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#fbbf24]" />
                Share Your Journey
              </h3>
              
              <Textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What's on your mind? Share insights, ask questions, celebrate wins..."
                className="mb-4 bg-[#0a0118]/50 border-purple-500/30 text-[#f8f7ff] placeholder:text-purple-300/50 focus:border-[#fbbf24] focus:ring-[#fbbf24]/30 min-h-24"
              />
              
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <Badge className="bg-purple-500/20 text-[#a78bfa] border-purple-500/50 cursor-pointer hover:bg-purple-500/30">
                    Career Constellation 🌟
                  </Badge>
                </div>
                <Button
                  onClick={handlePost}
                  disabled={!newPost.trim()}
                  className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white disabled:opacity-50"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Post
                </Button>
              </div>
            </Card>

            {/* Feed Tabs */}
            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="bg-[#1a0d2e]/90 border border-purple-500/30">
                <TabsTrigger 
                  value="all"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
                >
                  All Posts
                </TabsTrigger>
                <TabsTrigger 
                  value="following"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
                >
                  Following
                </TabsTrigger>
                <TabsTrigger 
                  value="trending"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7c3aed] data-[state=active]:to-[#4c1d95] data-[state=active]:text-white"
                >
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Trending
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {posts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm hover:border-purple-500/50 transition-all">
                      <div className="flex items-start gap-4 mb-4">
                        <Avatar className="w-12 h-12 border-2 border-[#7c3aed]">
                          <AvatarFallback className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] text-white">
                            {post.author.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-[#f8f7ff]">{post.author}</h4>
                            <Badge className="bg-gradient-to-r from-[#fbbf24]/30 to-[#f59e0b]/30 text-[#fbbf24] border-yellow-500/50 text-xs">
                              {post.badge}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-[#a78bfa]">
                            <span>{post.room}</span>
                            <span>•</span>
                            <span>{post.timestamp}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-[#f8f7ff]/90 mb-4">
                        {post.content}
                      </p>

                      <div className="flex items-center gap-6 text-sm">
                        <button className="flex items-center gap-2 text-[#a78bfa] hover:text-[#fbbf24] transition-colors">
                          <Heart className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-[#a78bfa] hover:text-[#14b8a6] transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.comments}</span>
                        </button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>

              <TabsContent value="following" className="text-center py-12 text-[#a78bfa]">
                Follow community members to see their posts here ✨
              </TabsContent>

              <TabsContent value="trending" className="text-center py-12 text-[#a78bfa]">
                Most engaged posts from the past week will appear here 🌟
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Rooms */}
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm sticky top-24">
              <h3 className="text-[#f8f7ff] mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-[#fbbf24]" />
                Cosmic Rooms
              </h3>
              
              <div className="space-y-3">
                {rooms.map((room, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="w-full text-left p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 hover:border-[#fbbf24]/50 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[#f8f7ff] group-hover:text-[#fbbf24] transition-colors">
                        {room.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#a78bfa]">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {room.members}
                      </span>
                      <span className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        {room.active} active
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>

              <Button 
                className="w-full mt-4 bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white"
              >
                Explore All Rooms
              </Button>
            </Card>

            {/* Community Stats */}
            <Card className="bg-gradient-to-b from-[#1a0d2e]/90 to-[#0a0118]/90 border-2 border-purple-500/30 p-6 backdrop-blur-sm">
              <h3 className="text-[#f8f7ff] mb-4">Community Pulse</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#a78bfa]">Active Members</span>
                    <span className="text-[#fbbf24]">1,234</span>
                  </div>
                  <div className="h-2 bg-purple-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] w-[78%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#a78bfa]">Posts This Week</span>
                    <span className="text-[#14b8a6]">342</span>
                  </div>
                  <div className="h-2 bg-purple-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] w-[65%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#a78bfa]">New Connections</span>
                    <span className="text-[#7c3aed]">156</span>
                  </div>
                  <div className="h-2 bg-purple-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#14b8a6] to-[#0d9488] w-[52%]" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
