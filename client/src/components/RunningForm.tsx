import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const runningFormSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
  department: z.string().min(1, "학과를 입력해주세요"),
  studentId: z.string().min(1, "학번을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  runningDate: z.string().min(1, "러닝 날짜를 선택해주세요"),
  runningTime: z.string().min(1, "러닝 시작 시간을 선택해주세요"),
  location: z.string().min(1, "출발 장소를 입력해주세요"),
  maxParticipants: z.string().min(1, "모집 인원을 입력해주세요"),
  distance: z.string().min(1, "예상 거리를 입력해주세요"),
  duration: z.string().min(1, "예상 시간을 입력해주세요"),
  chatLink: z.string().url("올바른 URL을 입력해주세요").min(1, "카카오톡 오픈채팅방 링크를 입력해주세요"),
});

type RunningFormData = z.infer<typeof runningFormSchema>;

interface RunningFormProps {
  onSubmit: (data: RunningFormData) => void;
  isSubmitting?: boolean;
}

export default function RunningForm({ onSubmit, isSubmitting = false }: RunningFormProps) {
  const form = useForm<RunningFormData>({
    resolver: zodResolver(runningFormSchema),
    defaultValues: {
      name: "",
      email: "",
      department: "",
      studentId: "",
      phone: "",
      runningDate: "",
      runningTime: "",
      location: "",
      maxParticipants: "",
      distance: "",
      duration: "",
      chatLink: "",
    },
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-16">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-form-title">
          새로운 러닝 개설
        </h2>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">개인 정보</h3>
              
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이름</FormLabel>
                    <FormControl>
                      <Input placeholder="홍길동" {...field} data-testid="input-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이메일</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="example@university.ac.kr" {...field} data-testid="input-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>학과</FormLabel>
                      <FormControl>
                        <Input placeholder="컴퓨터공학과" {...field} data-testid="input-department" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>학번</FormLabel>
                      <FormControl>
                        <Input placeholder="20241234" {...field} data-testid="input-student-id" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>전화번호</FormLabel>
                    <FormControl>
                      <Input placeholder="010-1234-5678" {...field} data-testid="input-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">러닝 정보</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="runningDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>러닝 날짜</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} data-testid="input-date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="runningTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>시작 시간</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} data-testid="input-time" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>출발 장소</FormLabel>
                    <FormControl>
                      <Input placeholder="중앙도서관 앞" {...field} data-testid="input-location" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="maxParticipants"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>모집 인원</FormLabel>
                    <FormControl>
                      <Input type="number" min="2" placeholder="5" {...field} data-testid="input-max-participants" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="distance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>예상 거리</FormLabel>
                      <FormControl>
                        <Input placeholder="5km" {...field} data-testid="input-distance" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>예상 시간</FormLabel>
                      <FormControl>
                        <Input placeholder="30분" {...field} data-testid="input-duration" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">연락 정보</h3>
              
              <FormField
                control={form.control}
                name="chatLink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>카카오톡 오픈채팅방 링크</FormLabel>
                    <FormControl>
                      <Input placeholder="https://open.kakao.com/..." {...field} data-testid="input-chat-link" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isSubmitting}
              data-testid="button-submit-run"
            >
              {isSubmitting ? "개설 중..." : "러닝 개설하기"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
