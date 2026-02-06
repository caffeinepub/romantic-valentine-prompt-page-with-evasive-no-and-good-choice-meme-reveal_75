import { useState, useRef, useCallback } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoButton = useCallback(() => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe bounds (keep button fully visible)
    const maxX = container.width - button.width - 40;
    const maxY = container.height - button.height - 40;

    // Generate random position
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPosition({ x: newX, y: newY });
  }, []);

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-4">
        <div className="text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="space-y-4">
            <Heart className="w-20 h-20 mx-auto text-romantic-deep fill-romantic-deep animate-pulse" />
            <h1 className="text-5xl md:text-7xl font-bold text-romantic-deep">
              Yay! 💕
            </h1>
          </div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 shadow-2xl max-w-2xl mx-auto">
            <img
              src="/assets/generated/good-choice-meme.dim_1200x800.png"
              alt="Good choice meme"
              className="w-full h-auto rounded-2xl"
            />
          </div>

          <p className="text-2xl md:text-3xl text-romantic-deep font-semibold">
            I knew you'd make the right choice! 💖
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-8 relative overflow-hidden"
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romantic-accent/20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 space-y-8 border-4 border-romantic-accent/30">
          {/* Header */}
          <div className="text-center space-y-4">
            <Heart className="w-16 h-16 mx-auto text-romantic-deep fill-romantic-deep animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-bold text-romantic-deep leading-tight">
              Will You Be My Valentine?
            </h1>
            <p className="text-xl md:text-2xl text-romantic-medium font-medium">
              I have something special to ask you... 💕
            </p>
          </div>

          {/* Buttons container */}
          <div className="relative min-h-[200px] flex items-center justify-center">
            {/* Yes button - always centered with glow animation */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Button
                onClick={handleYesClick}
                size="lg"
                className="yes-button-glow text-2xl px-12 py-8 h-auto bg-romantic-deep hover:bg-romantic-deep/90 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 rounded-2xl font-bold"
              >
                Yes! 💖
              </Button>
            </div>

            {/* No button - moves on hover */}
            <button
              ref={noButtonRef}
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              className="absolute text-2xl px-12 py-8 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-2xl font-bold shadow-lg transition-all duration-200 cursor-pointer"
              style={{
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                transition: 'transform 0.3s ease-out',
              }}
            >
              No 😢
            </button>
          </div>

          {/* Hint text */}
          <p className="text-center text-romantic-medium/70 text-sm italic">
            (Hint: There's really only one right answer here... 😉)
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-romantic-deep/60 text-sm">
        © 2026. Built with <Heart className="inline w-4 h-4 fill-romantic-deep text-romantic-deep" /> using{' '}
        <a 
          href="https://caffeine.ai" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-romantic-deep transition-colors underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
