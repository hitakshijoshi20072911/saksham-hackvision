import { Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function AIChatbotButton() {
  const { toast } = useToast();

  const handleClick = () => {
    toast({
      title: "AI Chatbot Coming Soon!",
      description: "This feature will be added soon to the web application.",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-float">
      <Button
        size="lg"
        onClick={handleClick}
        className="rounded-full w-16 h-16 shadow-hover bg-accent hover:bg-accent/90 group"
        aria-label="AI Chatbot - Coming Soon"
      >
        <Bot className="h-8 w-8 text-accent-foreground group-hover:scale-110 transition-transform" />
      </Button>
    </div>
  );
}
