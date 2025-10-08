import { useState, useRef } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RunningCard from "@/components/RunningCard";
import RunningForm from "@/components/RunningForm";
import JoinDialog from "@/components/JoinDialog";

// todo: remove mock functionality
const mockRuns = [
  {
    id: 1,
    location: "중앙도서관 앞",
    runningTime: "2024-10-15 18:00",
    currentParticipants: 2,
    maxParticipants: 5,
    distance: "5km",
    duration: "30분",
    status: "모집중",
    chatLink: "https://open.kakao.com/example1"
  },
  {
    id: 2,
    location: "운동장 정문",
    runningTime: "2024-10-16 07:00",
    currentParticipants: 3,
    maxParticipants: 4,
    distance: "3km",
    duration: "20분",
    status: "모집중",
    chatLink: "https://open.kakao.com/example2"
  },
  {
    id: 3,
    location: "학생회관 앞",
    runningTime: "2024-10-17 19:00",
    currentParticipants: 1,
    maxParticipants: 6,
    distance: "7km",
    duration: "40분",
    status: "모집중",
    chatLink: "https://open.kakao.com/example3"
  }
];

export default function Home() {
  const [joinDialogOpen, setJoinDialogOpen] = useState(false);
  const [selectedRun, setSelectedRun] = useState<number | null>(null);
  const runsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const handleJoinClick = (id: number) => {
    setSelectedRun(id);
    setJoinDialogOpen(true);
  };

  const handleCreateClick = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewRunsClick = () => {
    runsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (data: any) => {
    console.log('Form submitted:', data);
  };

  const selectedRunData = mockRuns.find(run => run.id === selectedRun);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <Hero 
        onCreateClick={handleCreateClick}
        onViewRunsClick={handleViewRunsClick}
      />
      
      <section ref={runsRef} className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2" data-testid="text-runs-title">
              참여 가능한 러닝
            </h2>
            <p className="text-sm text-muted-foreground" data-testid="text-runs-filter">
              모집중인 러닝만 표시됩니다
            </p>
          </div>
          
          {mockRuns.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockRuns.map((run) => (
                <RunningCard
                  key={run.id}
                  {...run}
                  onJoinClick={handleJoinClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground" data-testid="text-empty-state">
                아직 모집중인 러닝이 없어요
              </p>
            </div>
          )}
        </div>
      </section>
      
      <div ref={formRef}>
        <RunningForm onSubmit={handleFormSubmit} />
      </div>
      
      <JoinDialog
        open={joinDialogOpen}
        onOpenChange={setJoinDialogOpen}
        runId={selectedRun}
        chatLink={selectedRunData?.chatLink}
      />
    </div>
  );
}
