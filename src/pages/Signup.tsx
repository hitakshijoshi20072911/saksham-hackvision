import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Heart } from 'lucide-react';
import { toast } from 'sonner';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    address: '',
    guardianName: '',
    category: '',
    mentalDisabilityDetails: '',
    isVictimOfViolence: false,
    stayAnonymous: false,
    email: '',
    password: '',
  });
  const [documents, setDocuments] = useState<FileList | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement signup logic
    toast.success('Welcome to Saksham, you are safe and supported.', {
      duration: 4000,
    });
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-soft hover:shadow-hover transition-all duration-300 animate-slide-up">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Heart className="h-12 w-12 text-accent fill-accent animate-float" />
              </div>
              <CardTitle className="text-3xl" style={{ fontFamily: 'Times New Roman, serif' }}>Join Saksham</CardTitle>
              <CardDescription style={{ fontFamily: 'Times New Roman, serif' }}>
                Create your account and become part of our supportive community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" style={{ fontFamily: 'Times New Roman, serif' }}>Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age" style={{ fontFamily: 'Times New Roman, serif' }}>Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      required
                      placeholder="Your age"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" style={{ fontFamily: 'Times New Roman, serif' }}>Address *</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    placeholder="Your address"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="guardianName" style={{ fontFamily: 'Times New Roman, serif' }}>Guardian Name *</Label>
                  <Input
                    id="guardianName"
                    value={formData.guardianName}
                    onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                    required
                    placeholder="Guardian's full name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" style={{ fontFamily: 'Times New Roman, serif' }}>Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="physically-disabled">Physically Disabled</SelectItem>
                      <SelectItem value="blind">Blind</SelectItem>
                      <SelectItem value="deaf">Deaf</SelectItem>
                      <SelectItem value="dumb">Dumb</SelectItem>
                      <SelectItem value="mental-disability">Mental Disability</SelectItem>
                      <SelectItem value="no-disability">No Disability</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.category === 'mental-disability' && (
                  <div className="space-y-2 animate-slide-up">
                    <Label htmlFor="mentalDisabilityDetails" style={{ fontFamily: 'Times New Roman, serif' }}>Please Specify Details *</Label>
                    <Input
                      id="mentalDisabilityDetails"
                      value={formData.mentalDisabilityDetails}
                      onChange={(e) => setFormData({ ...formData, mentalDisabilityDetails: e.target.value })}
                      required
                      placeholder="Provide details"
                    />
                  </div>
                )}

                <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="victimOfViolence"
                      checked={formData.isVictimOfViolence}
                      onCheckedChange={(checked) => setFormData({ ...formData, isVictimOfViolence: checked as boolean })}
                    />
                    <Label htmlFor="victimOfViolence" style={{ fontFamily: 'Times New Roman, serif' }} className="cursor-pointer">
                      Are you a victim of violence?
                    </Label>
                  </div>

                  {formData.isVictimOfViolence && (
                    <div className="space-y-4 animate-slide-up">
                      <div className="space-y-2">
                        <Label htmlFor="documents" style={{ fontFamily: 'Times New Roman, serif' }}>Upload FIR or Documents</Label>
                        <Input
                          id="documents"
                          type="file"
                          multiple
                          onChange={(e) => setDocuments(e.target.files)}
                          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="stayAnonymous"
                          checked={formData.stayAnonymous}
                          onCheckedChange={(checked) => setFormData({ ...formData, stayAnonymous: checked as boolean })}
                        />
                        <Label htmlFor="stayAnonymous" style={{ fontFamily: 'Times New Roman, serif' }} className="cursor-pointer">
                          Stay Anonymous
                        </Label>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" style={{ fontFamily: 'Times New Roman, serif' }}>Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" style={{ fontFamily: 'Times New Roman, serif' }}>Password *</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
                  Create Account
                </Button>

                <p className="text-center text-sm" style={{ fontFamily: 'Times New Roman, serif' }}>
                  Already have an account?{' '}
                  <Link to="/login" className="text-accent hover:underline">
                    Login here
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Signup;
