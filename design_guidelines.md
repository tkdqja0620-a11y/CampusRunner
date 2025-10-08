# Campus Runner Design Guidelines

## Design Approach

**Selected Framework:** Material Design with Korean UI Patterns  
**Rationale:** This is a utility-focused matching service requiring clarity, trust signals, and efficient information display. Drawing inspiration from successful Korean platforms (Toss, Kakao, Naver) combined with Material Design's proven patterns for forms and data displays.

**Core Principles:**
- Clean, trustworthy interface that encourages participation
- Information density balanced with breathing room
- Mobile-first design for university students
- Energetic but professional aesthetic appropriate for campus activity

---

## Core Design Elements

### A. Color Palette

**Primary Colors (Light Mode):**
- Brand Primary: 200 85% 45% (Vibrant blue - energy and trust)
- Primary Hover: 200 85% 35%
- Background: 0 0% 98%
- Surface: 0 0% 100%

**Primary Colors (Dark Mode):**
- Brand Primary: 200 75% 55%
- Primary Hover: 200 75% 65%
- Background: 220 15% 10%
- Surface: 220 15% 15%

**Accent & Semantic Colors:**
- Success (모집중): 145 70% 45%
- Warning (마감임박): 35 85% 55%
- Error (취소됨): 0 75% 50%
- Neutral Text: 220 15% 25% (light) / 220 10% 85% (dark)

**Key Insight:** Blue conveys reliability for a matching service, while bright semantic colors provide instant status recognition.

### B. Typography

**Font Stack:**
- Primary: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- Fallback English: Inter, system-ui

**Type Scale:**
- Hero/Display: text-5xl font-bold (48px)
- Page Headers: text-3xl font-bold (30px)
- Card Titles: text-xl font-semibold (20px)
- Body Text: text-base font-normal (16px)
- Captions/Meta: text-sm font-medium (14px)
- Form Labels: text-sm font-semibold (14px)

**Korean Typography Notes:**
- Increase line-height to 1.6 for Korean text readability
- Use font-medium or font-semibold for Korean headings (not font-bold which can look heavy)

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Micro spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, gap-4, mb-6 (16px, 24px)
- Section spacing: py-12, py-16, py-24 (48px, 64px, 96px)
- Large gaps: gap-8, mb-12 (32px, 48px)

**Container Strategy:**
- Max width: max-w-7xl (1280px)
- Content sections: max-w-6xl (1152px)
- Forms: max-w-2xl (672px)
- Padding: px-4 (mobile), px-6 (tablet), px-8 (desktop)

**Grid Layouts:**
- Running cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Admin table: Single column with responsive table design
- Form: Single column max-w-2xl for optimal input flow

### D. Component Library

**Navigation:**
- Fixed header: bg-white/95 dark:bg-gray-900/95 backdrop-blur-md
- Height: h-16
- Logo: text-2xl font-bold with running icon
- Admin link: Subtle top-right placement with lock icon
- Mobile: Hamburger menu if needed

**Running Cards:**
- Container: bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition
- Padding: p-6
- Border: border border-gray-200 dark:border-gray-700
- Status badge: Top-right absolute positioning with semantic colors
- Info grid: 2-column layout for meta information
- Action button: Full-width mt-4, primary color
- Card includes: 출발 장소 (with location icon), 러닝 시간 (clock icon), 모집 현황 (user icon), 예상 거리/시간 (route icon)

**Form Components:**
- Input fields: rounded-lg border-2 border-gray-300 focus:border-primary
- Height: h-12 for optimal tap targets
- Labels: text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300
- Error states: border-red-500 with text-red-600 helper text
- Submit button: w-full h-12 rounded-lg bg-primary hover:bg-primary-hover
- Field groups: space-y-6 for clear separation

**Status Badges:**
- 모집중: bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300
- 마감임박: bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300
- 취소됨: bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300
- Size: px-3 py-1 rounded-full text-xs font-semibold

**Admin Components:**
- Table: Full-width with alternating row colors (bg-gray-50 dark:bg-gray-800/50)
- Headers: bg-gray-100 dark:bg-gray-800 font-semibold sticky top-16
- Cancel button: text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md px-3 py-1
- All statuses visible with clear visual distinction

**Modals/Overlays:**
- Chatroom link reveal: centered modal with backdrop-blur
- Success state: Green checkmark icon, chatroom link as prominent button
- Close: backdrop-filter blur-sm bg-black/50

### E. Visual Enhancements

**Icons:**
- Library: Heroicons (outline for general, solid for emphasis)
- Running/sports icons for branding
- Status icons: User group (모집), Clock (시간), Map pin (장소), Route (거리)

**Shadows:**
- Cards: shadow-sm default, shadow-md on hover
- Elevated elements: shadow-lg
- Modals: shadow-2xl

**Animations:**
- Card hover: transition-shadow duration-200
- Button interactions: transition-colors duration-150
- Modal entry: fade + scale animation (animate-in)
- Minimal, purposeful motion only

---

## Page-Specific Guidelines

### Landing Page

**Hero Section (h-[500px]):**
- Background: Gradient overlay on running track/campus image
- Colors: from-primary/90 to-primary-dark/80
- Content: Centered with max-w-4xl
- Headline: "캠퍼스러너" (text-5xl font-bold text-white)
- Subheading: "대학 캠퍼스에서 함께 달려요" (text-xl text-white/90)
- CTA: "러닝 개설하기" primary button with "참여 가능한 러닝 보기" secondary link

**Running Cards Section:**
- Section title: "참여 가능한 러닝" (text-3xl font-bold mb-8)
- Empty state: Friendly illustration with "아직 모집중인 러닝이 없어요" message
- Filter info: "모집중인 러닝만 표시됩니다" (text-sm text-gray-600)
- Grid: 3-column desktop, 2-column tablet, 1-column mobile with gap-6

**Running Creation Form Section:**
- Background: bg-gray-50 dark:bg-gray-900 py-16
- Form container: max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg
- Section title above form: "새로운 러닝 개설"
- Field grouping: Personal info → Running details → Contact info
- Helper text under important fields
- Submit button: "러닝 개설하기" with running icon

### Admin Page

**Authentication:**
- Simple centered login card on first visit
- Username/password fields with "관리자 로그인" header
- Remember session with localStorage

**Admin Dashboard:**
- Header: "러닝 관리" with logout button
- Status filter tabs: 전체 / 모집중 / 취소됨
- Table columns: 날짜, 시간, 장소, 인원, 상태, 개설자, 액션
- Responsive table: Horizontal scroll on mobile
- Clear visual distinction for canceled items (reduced opacity)

---

## Images

**Hero Image:**
- Type: Large hero background image
- Content: University campus running track or students running outdoors
- Treatment: Gradient overlay (from-primary/90 to-primary-dark/80)
- Placement: Full-width hero section at top of landing page
- Alternative: If no image available, use solid gradient background with geometric running-related patterns

**Optional Supporting Images:**
- Empty state illustrations: Friendly, minimal running-themed graphics when no meetups exist
- Success modals: Small celebration or checkmark icons

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (2-column cards, condensed spacing)
- Desktop: > 1024px (3-column cards, full spacing)

**Mobile Optimizations:**
- Increase touch targets (min h-12)
- Simplified navigation (hamburger menu)
- Stack form fields vertically
- Reduce section padding (py-12 instead of py-24)
- Cards fill width with mb-4 spacing

---

## Trust & Safety Elements

- Verified university status (학과/학번 visible in cards)
- Clear recruitment numbers before joining
- Secure chatroom links revealed only after signup
- Admin moderation visibility (취소됨 status)
- Professional, clean aesthetic inspires confidence

This design creates an energetic yet trustworthy platform optimized for Korean university students to find running partners safely and efficiently.