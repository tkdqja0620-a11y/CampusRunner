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
import { Card } from "@/components/ui/card";

const advertisementFormSchema = z.object({
  companyName: z.string().min(1, "기업명을 입력해주세요"),
  representativeName: z.string().min(1, "대표자명을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
});

type AdvertisementFormData = z.infer<typeof advertisementFormSchema>;

interface AdvertisementFormProps {
  onSubmit: (data: AdvertisementFormData) => void;
  isSubmitting?: boolean;
}

export default function AdvertisementForm({ onSubmit, isSubmitting = false }: AdvertisementFormProps) {
  const form = useForm<AdvertisementFormData>({
    resolver: zodResolver(advertisementFormSchema),
    defaultValues: {
      companyName: "",
      representativeName: "",
      phone: "",
      email: "",
    },
  });

  return (
    <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-ad-title">
            광고주 모집
          </h2>
          <p className="text-muted-foreground" data-testid="text-ad-description">
            캠퍼스러너와 함께 성장하실 파트너를 찾습니다
          </p>
          <div className="mt-4 text-sm text-muted-foreground space-y-1">
            <p>사업자명: 캠퍼스러너</p>
            <p>개인정보책임자: 김상범</p>
            <p>주소: 성북구 정릉로 77 국민대학교 경영관</p>
          </div>
        </div>
        
        <Card className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>기업명</FormLabel>
                    <FormControl>
                      <Input placeholder="(주)캠퍼스러너" {...field} data-testid="input-company-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="representativeName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>대표자명</FormLabel>
                    <FormControl>
                      <Input placeholder="홍길동" {...field} data-testid="input-representative-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>전화번호</FormLabel>
                    <FormControl>
                      <Input placeholder="02-1234-5678" {...field} data-testid="input-ad-phone" />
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
                      <Input type="email" placeholder="contact@company.com" {...field} data-testid="input-ad-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isSubmitting}
                data-testid="button-submit-ad"
              >
                {isSubmitting ? "신청 중..." : "광고 신청하기"}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
