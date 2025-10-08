import { useState, useRef } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RunningCard from "@/components/RunningCard";
import RunningForm from "@/components/RunningForm";
import JoinDialog from "@/components/JoinDialog";
import AdvertisementForm from "@/components/AdvertisementForm";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { RunningSession } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [joinDialogOpen, setJoinDialogOpen] = useState(false);
  const [selectedRun, setSelectedRun] = useState<number | null>(null);
  const runsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { data: runs = [], isLoading } = useQuery<RunningSession[]>({
    queryKey: ["/api/runnings"],
  });

  const createRunMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/runnings", {
        ...data,
        runningDateTime: new Date(`${data.runningDate}T${data.runningTime}`).toISOString(),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/runnings"] });
      toast({
        title: "러닝 개설 완료",
        description: "새로운 러닝이 성공적으로 개설되었습니다.",
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    onError: () => {
      toast({
        title: "오류 발생",
        description: "러닝 개설에 실패했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const joinRunMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("POST", `/api/runnings/${id}/join`, {});
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/runnings"] });
      setJoinDialogOpen(true);
    },
    onError: (error: any) => {
      toast({
        title: "참여 실패",
        description: error.message || "러닝 참여에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const createAdMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/ads", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "광고 신청 완료",
        description: "광고 신청이 접수되었습니다. 담당자가 연락드리겠습니다.",
      });
    },
    onError: () => {
      toast({
        title: "오류 발생",
        description: "광고 신청에 실패했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const handleJoinClick = (id: number) => {
    setSelectedRun(id);
    joinRunMutation.mutate(id);
  };

  const handleCreateClick = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewRunsClick = () => {
    runsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (data: any) => {
    createRunMutation.mutate(data);
  };

  const handleAdSubmit = (data: any) => {
    createAdMutation.mutate(data);
  };

  const selectedRunData = runs.find(run => run.id === selectedRun);

  const formatDateTime = (date: string | Date) => {
    const d = new Date(date);
    return d.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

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
          
          {isLoading ? (
            <p className="text-center py-12 text-muted-foreground">로딩 중...</p>
          ) : runs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {runs.map((run) => (
                <RunningCard
                  key={run.id}
                  id={run.id}
                  location={run.location}
                  runningTime={formatDateTime(run.runningDateTime)}
                  currentParticipants={run.currentParticipants}
                  maxParticipants={run.maxParticipants}
                  distance={run.distance}
                  duration={run.duration}
                  status={run.status}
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
        <RunningForm 
          onSubmit={handleFormSubmit} 
          isSubmitting={createRunMutation.isPending}
        />
      </div>
      
      <AdvertisementForm 
        onSubmit={handleAdSubmit}
        isSubmitting={createAdMutation.isPending}
      />
      
      <JoinDialog
        open={joinDialogOpen}
        onOpenChange={setJoinDialogOpen}
        runId={selectedRun}
        chatLink={selectedRunData?.chatLink}
      />
    </div>
  );
}
