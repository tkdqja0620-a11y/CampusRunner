import { Button } from "@/components/ui/button";

interface HeroProps {
  onCreateClick: () => void;
  onViewRunsClick: () => void;
}

export default function Hero({ onCreateClick, onViewRunsClick }: HeroProps) {
  return (
    <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/70" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDQyYzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-20" />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
          캠퍼스러너
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8" data-testid="text-hero-subtitle">
          대학 캠퍼스에서 함께 달려요
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 border-2 border-white"
            onClick={onCreateClick}
            data-testid="button-create-run"
          >
            러닝 개설하기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto bg-white/10 text-white border-2 border-white/50 hover:bg-white/20 backdrop-blur-sm"
            onClick={onViewRunsClick}
            data-testid="button-view-runs"
          >
            참여 가능한 러닝 보기
          </Button>
        </div>
      </div>
    </section>
  );
}
