# ✨ Text Cleaner

깔끔하게 텍스트를 정리하는 웹 애플리케이션입니다. 복붙한 텍스트의 불필요한 줄바꿈, 공백, HTML 태그를 손쉽게 제거할 수 있습니다.

A simple web application to clean and format your text. Easily remove unnecessary line breaks, spaces, and HTML tags from copied text.

## 🚀 기능 (Features)

- ✅ **불필요한 공백 제거** - Remove extra spaces
- ✅ **HTML 태그 제거** - Remove HTML tags
- ✅ **줄바꿈 정리** - Clean line breaks
- ✅ **원클릭 복사** - One-click copy
- 🌐 **다국어 지원** - Multi-language support (한국어, English)
- 🌓 **다크모드** - Dark mode support
- 📱 **반응형 디자인** - Responsive design
- 💰 **Google AdSense 통합** - Google AdSense integration ready

## 🛠️ 기술 스택 (Tech Stack)

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **다국어**: next-intl
- **다크모드**: next-themes
- **Icons**: lucide-react
- **배포**: Vercel

## 📦 설치 (Installation)

```bash
# 저장소 클론
git clone <your-repo-url>
cd text-cleaner

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 🔧 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
# Google AdSense
NEXT_PUBLIC_ADSENSE_ID=ca-pub-YOUR-ADSENSE-ID

# Google Analytics (선택)
NEXT_PUBLIC_GA_ID=G-YOUR-GA-ID

# 사이트 URL (배포 후)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 📁 프로젝트 구조

```
text-cleaner/
├── app/
│   ├── [locale]/          # 다국어 라우팅
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── sitemap.ts         # SEO: 사이트맵
│   └── manifest.ts        # PWA 매니페스트
├── components/            # React 컴포넌트
│   ├── TextCleaner.tsx   # 메인 텍스트 정리 컴포넌트
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ThemeToggle.tsx
│   ├── LanguageToggle.tsx
│   ├── ThemeProvider.tsx
│   └── AdSense.tsx
├── lib/                   # 유틸리티 함수
│   ├── textCleaner.ts    # 텍스트 정리 로직
│   └── utils.ts
├── messages/              # 다국어 번역 파일
│   ├── ko.json
│   └── en.json
├── public/
│   └── robots.txt         # SEO: 검색 엔진 크롤링
├── i18n.ts               # 다국어 설정
├── middleware.ts         # Next.js 미들웨어
└── next.config.ts
```

## 🚀 배포 (Deployment)

### Vercel 배포

1. [Vercel](https://vercel.com)에 가입
2. GitHub 저장소 연결
3. 환경 변수 설정
4. 배포!

```bash
# 또는 Vercel CLI 사용
npm i -g vercel
vercel
```

### 환경 변수 설정 (Vercel)

Vercel 대시보드에서 다음 환경 변수를 설정하세요:
- `NEXT_PUBLIC_ADSENSE_ID`
- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_SITE_URL`

## 💰 수익화 (Monetization)

### Google AdSense 설정

1. [Google AdSense](https://www.google.com/adsense/)에 가입
2. 사이트 승인 받기
3. AdSense Publisher ID 발급받기
4. `.env.local` 또는 Vercel 환경 변수에 ID 추가
5. 광고 게재 시작!

### 광고 위치 커스터마이징

`app/[locale]/page.tsx`에서 `<AdSense />` 컴포넌트의 위치를 조정할 수 있습니다.

## 📈 마케팅 전략

1. **무료 툴 등록**
   - Product Hunt
   - Reddit
   - Hacker News
   - 각종 개발자 커뮤니티

2. **SEO 최적화**
   - 블로그 포스팅
   - 키워드 최적화
   - 백링크 구축

3. **소셜 미디어**
   - Twitter/X 공유
   - LinkedIn 게시
   - Facebook 그룹

## 🔍 향후 개발 계획

- [ ] AI 문장 정리 기능 (ChatGPT/Claude API)
- [ ] 더 많은 언어 지원
- [ ] 텍스트 변환 옵션 추가 (대소문자, 숫자 등)
- [ ] 사용자 프리셋 저장 기능
- [ ] 브라우저 익스텐션

## 📝 라이선스

MIT License

## 🤝 기여하기

Pull Request는 언제나 환영합니다!

## 📧 문의

문의사항이 있으시면 이슈를 등록해 주세요.

---

Made with ❤️ by Text Cleaner Team
