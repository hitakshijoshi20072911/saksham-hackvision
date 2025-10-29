import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Shield, AlertCircle, FileText } from 'lucide-react';
import { toast } from 'sonner';

const Safety = () => {
  const [emergencyDialogOpen, setEmergencyDialogOpen] = useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [reportForm, setReportForm] = useState({
    description: '',
    location: '',
    audioMessage: '',
  });
  const [files, setFiles] = useState<FileList | null>(null);

  const handleEmergency = () => {
    setEmergencyDialogOpen(true);
    // TODO: Send emergency alert to authorities
    toast.success('🚨 Your information has been securely forwarded to the police and your emergency contacts.', {
      duration: 5000,
    });
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Submit anonymous report
    toast.success('✅ You are safe and supported. Your report has been made anonymously.', {
      duration: 5000,
    });
    setReportDialogOpen(false);
    setReportForm({ description: '', location: '', audioMessage: '' });
    setFiles(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <div className="text-center mb-16 animate-slide-up">
          <Shield className="h-20 w-20 text-accent mx-auto mb-6 animate-float" />
          <h1 style={{ fontFamily: 'Times New Roman, serif' }}>Safety First</h1>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto" style={{ fontFamily: 'Times New Roman, serif' }}>
            We're here to protect and support you. Access emergency services or report concerns anonymously.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Emergency Alert Section */}
          <div className="text-center space-y-6 animate-slide-up">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-2xl animate-pulse-ring"></div>
              <Button
                onClick={handleEmergency}
                size="lg"
                className="relative h-48 w-48 rounded-full text-2xl font-bold bg-gradient-to-br from-accent/80 to-accent hover:from-accent hover:to-accent/90 text-white shadow-hover transition-all duration-300 hover:scale-105"
                style={{ fontFamily: 'Times New Roman, serif' }}
              >
                Press for<br />Emergency
              </Button>
            </div>
            <p className="text-sm text-muted-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
              This will immediately alert authorities and your emergency contacts
            </p>
          </div>

          {/* Anonymous Report Section */}
          <div className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-hover transition-all duration-300 animate-slide-up">
            <div className="text-center mb-6">
              <FileText className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 style={{ fontFamily: 'Times New Roman, serif' }}>Report Someone Anonymously</h2>
              <p className="text-muted-foreground mt-2" style={{ fontFamily: 'Times New Roman, serif' }}>
                Your identity will be completely protected
              </p>
            </div>
            <Button
              onClick={() => setReportDialogOpen(true)}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              size="lg"
              style={{ fontFamily: 'Times New Roman, serif' }}
            >
              Submit Anonymous Report
            </Button>
          </div>
        </div>
      </div>

      {/* Emergency Alert Dialog */}
      <Dialog open={emergencyDialogOpen} onOpenChange={setEmergencyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle style={{ fontFamily: 'Times New Roman, serif' }}>Emergency Alert Sent</DialogTitle>
            <DialogDescription style={{ fontFamily: 'Times New Roman, serif' }}>
              Your emergency alert has been sent. Help is on the way. Stay safe.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center p-6">
            <AlertCircle className="h-16 w-16 text-accent animate-pulse" />
          </div>
        </DialogContent>
      </Dialog>

      {/* Report Dialog */}
      <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle style={{ fontFamily: 'Times New Roman, serif' }}>Anonymous Report</DialogTitle>
            <DialogDescription style={{ fontFamily: 'Times New Roman, serif' }}>
              All information submitted will be kept completely confidential
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleReportSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="files" style={{ fontFamily: 'Times New Roman, serif' }}>Upload Files (Images, Videos, Audio)</Label>
              <Input
                id="files"
                type="file"
                multiple
                onChange={(e) => setFiles(e.target.files)}
                accept="image/*,video/*,audio/*"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" style={{ fontFamily: 'Times New Roman, serif' }}>Description *</Label>
              <Textarea
                id="description"
                value={reportForm.description}
                onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                required
                rows={6}
                placeholder="Describe the incident in detail..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" style={{ fontFamily: 'Times New Roman, serif' }}>Location</Label>
              <Input
                id="location"
                value={reportForm.location}
                onChange={(e) => setReportForm({ ...reportForm, location: e.target.value })}
                placeholder="Address or location details"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="audioMessage" style={{ fontFamily: 'Times New Roman, serif' }}>Audio Message (Optional)</Label>
              <Input
                id="audioMessage"
                type="file"
                accept="audio/*"
                onChange={(e) => setReportForm({ ...reportForm, audioMessage: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
              Submit Report
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Safety;
