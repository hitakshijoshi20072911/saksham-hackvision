import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, MessageCircle, Repeat2, Share, Image, Smile } from 'lucide-react';

const communities = [
  {
    name: 'Drishtant',
    hindi: 'दृष्टांत',
    color: 'linear-gradient(135deg, #E8DFFB, #F8C8DC)',
    icon: '👁️',
    tagline: 'Seeing the world through courage and connection.',
  },
  {
    name: 'Suno Dil Se',
    hindi: 'सुनो दिल से',
    color: 'linear-gradient(135deg, #B9E3E3, #F7C2CC)',
    icon: '🎧',
    tagline: 'Where silence speaks volumes.',
  },
  {
    name: 'Awaaz',
    hindi: 'आवाज़',
    color: 'linear-gradient(135deg, #FFD6C9, #F4A8C1)',
    icon: '✋',
    tagline: 'Every gesture is a voice here.',
  },
  {
    name: 'Udaan',
    hindi: 'उड़ान',
    color: 'linear-gradient(135deg, #FFF6B7, #F2A2B0)',
    icon: '🦋',
    tagline: 'Your spirit knows no boundaries.',
  },
  {
    name: 'Sukoon',
    hindi: 'सुकून',
    color: 'linear-gradient(135deg, #C9F2D3, #F6B5C0)',
    icon: '🌿',
    tagline: 'A haven for hearts and minds.',
  },
  {
    name: 'Saksham Samuh',
    hindi: 'सक्षम समूह',
    color: 'linear-gradient(135deg, #FADADD, #E75480)',
    icon: '🤝',
    tagline: 'Different strengths, one community.',
  },
];

const Community = () => {
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);

  const handleSelectCommunity = (communityName: string) => {
    setSelectedCommunity(communityName);
  };

  if (selectedCommunity) {
    const community = communities.find(c => c.name === selectedCommunity);
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-32 pb-16 max-w-7xl">
          <Button
            onClick={() => setSelectedCommunity(null)}
            variant="outline"
            className="mb-6 bg-card/90"
          >
            ← Back to Communities
          </Button>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <Card className="bg-card/95 backdrop-blur-sm border-accent/30 shadow-hover">
                <CardContent className="p-6">
                  <h2 className="text-3xl font-bold gradient-text mb-2">{community?.name}</h2>
                  <p className="text-muted-foreground">{community?.tagline}</p>
                </CardContent>
              </Card>

              {/* Post Input */}
              <Card className="bg-card/95 backdrop-blur-sm border-accent/30 shadow-hover">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Avatar>
                      <AvatarFallback className="bg-accent text-accent-foreground">You</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <textarea 
                        placeholder="What's happening?"
                        className="w-full bg-transparent border-none outline-none resize-none text-foreground/90 min-h-[80px]"
                      />
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex gap-2">
                          <Button size="icon" variant="ghost" className="hover:bg-accent/10">
                            <Image className="h-5 w-5 text-accent" />
                          </Button>
                          <Button size="icon" variant="ghost" className="hover:bg-accent/10">
                            <Smile className="h-5 w-5 text-accent" />
                          </Button>
                        </div>
                        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Post</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Sample Posts */}
              {[1, 2, 3].map((post) => (
                <Card key={post} className="bg-card/95 backdrop-blur-sm border-accent/30 shadow-hover hover:shadow-soft transition-all">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Avatar>
                        <AvatarFallback className="bg-accent/20">U{post}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-foreground/90">Community Member</span>
                          <span className="text-muted-foreground text-sm">• 2h ago</span>
                        </div>
                        <p className="text-foreground/80 mb-4">
                          Sharing my journey and experiences in the {community?.name} community. Together we're stronger!
                        </p>
                        <div className="flex items-center gap-6 text-muted-foreground">
                          <button className="flex items-center gap-2 hover:text-accent transition-colors">
                            <MessageCircle className="h-5 w-5" />
                            <span className="text-sm">12</span>
                          </button>
                          <button className="flex items-center gap-2 hover:text-accent transition-colors">
                            <Repeat2 className="h-5 w-5" />
                            <span className="text-sm">5</span>
                          </button>
                          <button className="flex items-center gap-2 hover:text-accent transition-colors">
                            <Heart className="h-5 w-5" />
                            <span className="text-sm">28</span>
                          </button>
                          <button className="flex items-center gap-2 hover:text-accent transition-colors">
                            <Share className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Community Info */}
              <Card className="bg-card/95 backdrop-blur-sm border-accent/30 shadow-hover">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 gradient-text">About</h3>
                  <p className="text-sm text-foreground/80 mb-4">
                    A safe space for sharing experiences, finding support, and building connections.
                  </p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Members</span>
                      <span className="font-semibold text-foreground">2.5K</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Posts</span>
                      <span className="font-semibold text-foreground">15.2K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trending */}
              <Card className="bg-card/95 backdrop-blur-sm border-accent/30 shadow-hover">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 gradient-text">Trending Topics</h3>
                  <div className="space-y-4">
                    {['#Empowerment', '#SupportGroup', '#Inspiration'].map((tag) => (
                      <div key={tag} className="hover:bg-accent/5 p-2 rounded-lg cursor-pointer transition-colors">
                        <p className="font-semibold text-accent">{tag}</p>
                        <p className="text-xs text-muted-foreground">1.2K posts</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Active Members */}
              <Card className="bg-card/95 backdrop-blur-sm border-accent/30 shadow-hover">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 gradient-text">Active Members</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((member) => (
                      <div key={member} className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-accent/20">M{member}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-foreground/90">Member {member}</p>
                          <p className="text-xs text-muted-foreground">Active now</p>
                        </div>
                        <Button size="sm" variant="outline" className="border-accent/30 hover:bg-accent hover:text-accent-foreground">
                          Follow
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <div className="text-center mb-12 animate-slide-up">
          <h1 style={{ fontFamily: 'Times New Roman, serif' }}>Find Your Community</h1>
          <p className="text-xl text-muted-foreground mt-4" style={{ fontFamily: 'Times New Roman, serif' }}>
            Select a community that resonates with you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {communities.map((community, index) => (
            <Card
              key={index}
              className="overflow-hidden shadow-hover animate-slide-up cursor-pointer transition-transform hover:scale-105 border-4"
              style={{
                background: `linear-gradient(135deg, ${community.color.match(/hsl\([^)]+\)|#[a-fA-F0-9]{6}|rgba?\([^)]+\)/g)?.[0] || '#E8DFFB'} 0%, ${community.color.match(/hsl\([^)]+\)|#[a-fA-F0-9]{6}|rgba?\([^)]+\)/g)?.[1] || '#F8C8DC'} 100%)`,
                minHeight: '350px',
                animationDelay: `${index * 0.1}s`,
                borderColor: 'hsl(340 77% 48%)',
                opacity: 0.95,
              }}
              onClick={() => handleSelectCommunity(community.name)}
            >
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4 h-full bg-gradient-to-br from-white/20 to-transparent backdrop-blur-sm">
                <div className="text-6xl mb-2 animate-float drop-shadow-lg">{community.icon}</div>
                <h2 className="text-foreground text-2xl font-bold drop-shadow-md" style={{ fontFamily: 'Times New Roman, serif', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                  {community.name}
                </h2>
                <p className="text-foreground/90 text-xl drop-shadow" style={{ fontFamily: 'Times New Roman, serif', textShadow: '0 1px 3px rgba(0,0,0,0.2)' }}>
                  {community.hindi}
                </p>
                <p className="text-foreground/80 text-base font-medium drop-shadow" style={{ fontFamily: 'Times New Roman, serif', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                  {community.tagline}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Community;
