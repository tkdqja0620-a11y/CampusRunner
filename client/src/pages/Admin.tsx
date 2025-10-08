import { useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { RunningSession, Advertisement } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const { data: runs = [], isLoading: runsLoading } = useQuery<RunningSession[]>({
    queryKey: ["/api/runnings/all"],
    enabled: isLoggedIn,
  });

  const { data: ads = [], isLoading: adsLoading } = useQuery<Advertisement[]>({
    queryKey: ["/api/ads"],
    enabled: isLoggedIn,
  });

  const cancelMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(`/api/runnings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "취소됨" }),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/runnings/all"] });
      toast({
        title: "모임 취소 완료",
        description: "러닝 모임이 취소되었습니다.",
      });
    },
    onError: () => {
      toast({
        title: "오류 발생",
        description: "모임 취소에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "123456") {
      setIsLoggedIn(true);
    } else {
      toast({
        title: "로그인 실패",
        description: "아이디 또는 비밀번호가 올바르지 않습니다.",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  const handleCancel = (id: number) => {
    cancelMutation.mutate(id);
  };

  const formatDateTime = (date: string | Date) => {
    const d = new Date(date);
    return {
      date: d.toLocaleDateString('ko-KR'),
      time: d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
    };
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-16 px-4">
          <Card className="w-full max-w-md p-8">
            <h1 className="text-2xl font-bold mb-6 text-center" data-testid="text-admin-title">
              관리자 로그인
            </h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">아이디</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  data-testid="input-admin-username"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">비밀번호</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="123456"
                  data-testid="input-admin-password"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-admin-login">
                로그인
              </Button>
            </form>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">
            관리자 대시보드
          </h1>
          <Button variant="outline" onClick={handleLogout} data-testid="button-logout">
            로그아웃
          </Button>
        </div>

        <Tabs defaultValue="runs" className="space-y-4">
          <TabsList>
            <TabsTrigger value="runs" data-testid="tab-runs">러닝 관리</TabsTrigger>
            <TabsTrigger value="ads" data-testid="tab-ads">광고 신청</TabsTrigger>
          </TabsList>

          <TabsContent value="runs">
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">러닝 목록</h2>
                {runsLoading ? (
                  <p className="text-center py-8 text-muted-foreground">로딩 중...</p>
                ) : runs.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">등록된 러닝이 없습니다.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>날짜</TableHead>
                          <TableHead>시간</TableHead>
                          <TableHead>장소</TableHead>
                          <TableHead>인원</TableHead>
                          <TableHead>상태</TableHead>
                          <TableHead>개설자</TableHead>
                          <TableHead>액션</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {runs.map((run) => {
                          const { date, time } = formatDateTime(run.runningDateTime);
                          return (
                            <TableRow key={run.id} data-testid={`row-run-${run.id}`}>
                              <TableCell data-testid={`cell-date-${run.id}`}>{date}</TableCell>
                              <TableCell data-testid={`cell-time-${run.id}`}>{time}</TableCell>
                              <TableCell data-testid={`cell-location-${run.id}`}>{run.location}</TableCell>
                              <TableCell data-testid={`cell-participants-${run.id}`}>
                                {run.currentParticipants}/{run.maxParticipants}
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant={run.status === "모집중" ? "default" : "secondary"}
                                  data-testid={`badge-status-${run.id}`}
                                >
                                  {run.status}
                                </Badge>
                              </TableCell>
                              <TableCell data-testid={`cell-organizer-${run.id}`}>
                                {run.name} ({run.department})
                              </TableCell>
                              <TableCell>
                                {run.status === "모집중" && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleCancel(run.id)}
                                    disabled={cancelMutation.isPending}
                                    className="text-destructive hover:text-destructive"
                                    data-testid={`button-cancel-${run.id}`}
                                  >
                                    모임 취소
                                  </Button>
                                )}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="ads">
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">광고 신청 목록</h2>
                {adsLoading ? (
                  <p className="text-center py-8 text-muted-foreground">로딩 중...</p>
                ) : ads.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">광고 신청이 없습니다.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>기업명</TableHead>
                          <TableHead>대표자명</TableHead>
                          <TableHead>전화번호</TableHead>
                          <TableHead>이메일</TableHead>
                          <TableHead>신청일</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ads.map((ad) => (
                          <TableRow key={ad.id} data-testid={`row-ad-${ad.id}`}>
                            <TableCell data-testid={`cell-company-${ad.id}`}>{ad.companyName}</TableCell>
                            <TableCell data-testid={`cell-rep-${ad.id}`}>{ad.representativeName}</TableCell>
                            <TableCell data-testid={`cell-phone-${ad.id}`}>{ad.phone}</TableCell>
                            <TableCell data-testid={`cell-email-${ad.id}`}>{ad.email}</TableCell>
                            <TableCell data-testid={`cell-created-${ad.id}`}>
                              {new Date(ad.createdAt).toLocaleDateString('ko-KR')}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
