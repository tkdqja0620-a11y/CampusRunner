# 캠퍼스러너 (Campus Runner)

대한민국 대학 캠퍼스별 러닝 매칭 서비스

## 프로젝트 정보

- **사업자명**: 캠퍼스러너
- **개인정보책임자**: 김상범
- **주소**: 성북구 정릉로 77 국민대학교 경영관

## 최근 변경사항 (2024-10-08)

- PostgreSQL 데이터베이스 통합 완료
- 러닝 세션 및 광고 관리 시스템 구현
- 소프트 삭제 방식 적용 (status 필드 활용)
- 관리자 페이지에 Tabs 기능 추가 (러닝 관리 / 광고 신청)

## 프로젝트 아키텍처

### 데이터베이스 스키마

1. **running_sessions** - 러닝 모임 정보
   - 개설자 정보 (이름, 이메일, 학과, 학번, 전화번호)
   - 러닝 정보 (날짜/시간, 장소, 인원, 거리, 시간)
   - 상태 관리 (기본값: '모집중', 소프트 삭제 시: '취소됨')
   - 카카오톡 오픈채팅방 링크

2. **advertisements** - 광고 신청 정보
   - 기업명, 대표자명, 전화번호, 이메일

### API 엔드포인트

#### 사용자 API
- `GET /api/runnings` - 모집중이고 미래 날짜인 러닝 조회
- `POST /api/runnings` - 새 러닝 개설
- `POST /api/runnings/:id/join` - 러닝 참여
- `POST /api/ads` - 광고 신청

#### 관리자 API
- `GET /api/runnings/all` - 모든 러닝 조회
- `PATCH /api/runnings/:id/status` - 러닝 상태 변경 (소프트 삭제)
- `GET /api/ads` - 모든 광고 신청 조회

### 주요 기능

1. **사용자 페이지**
   - 러닝 목록 조회 (모집중 + 미래 날짜만)
   - 러닝 개설 폼
   - 러닝 참여 및 오픈채팅방 링크 안내
   - 광고주 모집 폼

2. **관리자 페이지** (admin / 123456)
   - 모든 러닝 목록 관리
   - 러닝 취소 기능 (소프트 삭제)
   - 광고 신청 목록 조회

## 기술 스택

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI, TanStack Query
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon), Drizzle ORM
- **Routing**: Wouter
