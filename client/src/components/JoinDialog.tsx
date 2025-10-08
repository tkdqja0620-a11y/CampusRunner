import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { useState } from "react";

interface JoinDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  runId: number | null;
  chatLink?: string;
}

export default function JoinDialog({ open, onOpenChange, runId, chatLink }: JoinDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = () => {
    if (name && email) {
      console.log('Joining run:', { runId, name, email });
      setJoined(true);
    }
  };

  const handleClose = () => {
    setJoined(false);
    setName("");
    setEmail("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent data-testid="dialog-join">
        {!joined ? (
          <>
            <DialogHeader>
              <DialogTitle data-testid="text-dialog-title">러닝 참여하기</DialogTitle>
              <DialogDescription>
                참여 정보를 입력해주세요
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="join-name">이름</Label>
                <Input 
                  id="join-name" 
                  placeholder="홍길동" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-testid="input-join-name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="join-email">이메일</Label>
                <Input 
                  id="join-email" 
                  type="email" 
                  placeholder="example@university.ac.kr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-join-email"
                />
              </div>
            </div>
            
            <Button 
              onClick={handleJoin} 
              className="w-full"
              disabled={!name || !email}
              data-testid="button-confirm-join"
            >
              참여하기
            </Button>
          </>
        ) : (
          <div className="text-center py-6">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <DialogTitle className="mb-2" data-testid="text-join-success">참여 완료!</DialogTitle>
            <DialogDescription className="mb-6">
              러닝에 성공적으로 참여했습니다
            </DialogDescription>
            
            {chatLink && (
              <Button 
                asChild 
                className="w-full gap-2"
                data-testid="button-open-chat"
              >
                <a href={chatLink} target="_blank" rel="noopener noreferrer">
                  오픈채팅방 참여하기
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
