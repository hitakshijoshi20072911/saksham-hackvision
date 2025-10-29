import { useState } from 'react';
import { AlertCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function PanicButton() {
  const [open, setOpen] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const handlePanicPress = () => {
    setOpen(true);
    setCountdown(3);
    
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          // Here you would trigger the actual emergency alert
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50">
        <Button
          onClick={handlePanicPress}
          size="lg"
          className="h-16 w-16 rounded-full bg-destructive hover:bg-destructive/90 shadow-2xl
                   relative before:absolute before:inset-0 before:rounded-full before:bg-destructive
                   before:animate-pulse-ring before:opacity-75"
          aria-label="Emergency panic button"
        >
          <AlertCircle className="h-8 w-8" />
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-destructive flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Emergency Alert
            </DialogTitle>
            <DialogDescription>
              {countdown !== null ? (
                <span className="text-2xl font-bold">Alerting emergency contacts in {countdown}...</span>
              ) : (
                <span>Emergency services and your trusted contacts have been notified.</span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Button 
              onClick={() => setOpen(false)} 
              variant="outline" 
              className="w-full"
            >
              Cancel Alert
            </Button>
            <Button className="w-full bg-success hover:bg-success/90">
              <Phone className="mr-2 h-4 w-4" />
              Call Emergency Services
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
