import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users, Route } from "lucide-react";

export interface RunningCardProps {
  id: number;
  location: string;
  runningTime: string;
  currentParticipants: number;
  maxParticipants: number;
  distance: string;
  duration: string;
  status: string;
  onJoinClick: (id: number) => void;
}

export default function RunningCard({
  id,
  location,
  runningTime,
  currentParticipants,
  maxParticipants,
  distance,
  duration,
  status,
  onJoinClick
}: RunningCardProps) {
  const isAvailable = status === '모집중' && currentParticipants < maxParticipants;
  
  return (
    <Card className="relative p-6 hover-elevate" data-testid={`card-run-${id}`}>
      <Badge 
        className="absolute top-4 right-4"
        variant={status === '모집중' ? 'default' : 'secondary'}
        data-testid={`badge-status-${id}`}
      >
        {status}
      </Badge>
      
      <div className="space-y-4 mt-2">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">출발 장소</p>
              <p className="text-sm font-medium" data-testid={`text-location-${id}`}>{location}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">러닝 시간</p>
              <p className="text-sm font-medium" data-testid={`text-time-${id}`}>{runningTime}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <Users className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">모집 현황</p>
              <p className="text-sm font-medium" data-testid={`text-participants-${id}`}>
                {currentParticipants}/{maxParticipants}명
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <Route className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">예상 거리/시간</p>
              <p className="text-sm font-medium" data-testid={`text-distance-${id}`}>
                {distance} / {duration}
              </p>
            </div>
          </div>
        </div>
        
        <Button 
          className="w-full" 
          disabled={!isAvailable}
          onClick={() => onJoinClick(id)}
          data-testid={`button-join-${id}`}
        >
          {isAvailable ? '참여하기' : '모집 마감'}
        </Button>
      </div>
    </Card>
  );
}
