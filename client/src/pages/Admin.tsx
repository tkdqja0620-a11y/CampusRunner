import { useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// todo: remove mock functionality
const mockAdminRuns = [
  {
    id: 1,
    date: "2024-10-15",
    time: "18:00",
    location: "중앙도서관 앞",
    participants: "2/5",
    status: "모집중",
    organizer: "홍길동 (컴퓨터공학과)",
  },
  {
    id: 2,
    date: "2024-10-16",
    time: "07:00",
    location: "운동장 정문",
    participants: "3/4",
    status: "모집중",
    organizer: "김영희 (경영학과)",
  },
  {
    id: 3,
    date: "2024-10-14",
    time: "19:00",
    location: "학생회관",
    participants: "5/5",
    status: "취소됨",
    organizer: "이철수 (전자공학과)",
  },
];

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [runs, setRuns] = useState(mockAdminRuns);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "123456") {
      setIsLoggedIn(true);
      console.log('Admin logged in');
    } else {
      alert("아이디 또는 비밀번호가 올바르지 않습니다");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  const handleCancel = (id: number) => {
    setRuns(runs.map(run => 
      run.id === id ? { ...run, status: "취소됨" } : run
    ));
    console.log('Run cancelled:', id);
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
            러닝 관리
          </h1>
          <Button variant="outline" onClick={handleLogout} data-testid="button-logout">
            로그아웃
          </Button>
        </div>

        <Card>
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
                {runs.map((run) => (
                  <TableRow key={run.id} data-testid={`row-run-${run.id}`}>
                    <TableCell data-testid={`cell-date-${run.id}`}>{run.date}</TableCell>
                    <TableCell data-testid={`cell-time-${run.id}`}>{run.time}</TableCell>
                    <TableCell data-testid={`cell-location-${run.id}`}>{run.location}</TableCell>
                    <TableCell data-testid={`cell-participants-${run.id}`}>{run.participants}</TableCell>
                    <TableCell>
                      <Badge
                        variant={run.status === "모집중" ? "default" : "secondary"}
                        data-testid={`badge-status-${run.id}`}
                      >
                        {run.status}
                      </Badge>
                    </TableCell>
                    <TableCell data-testid={`cell-organizer-${run.id}`}>{run.organizer}</TableCell>
                    <TableCell>
                      {run.status === "모집중" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancel(run.id)}
                          className="text-destructive hover:text-destructive"
                          data-testid={`button-cancel-${run.id}`}
                        >
                          모임 취소
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
}
