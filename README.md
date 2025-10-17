# ✨ Text Cleaner - 완전한 텍스트 처리 도구

깔끔하게 텍스트를 정리하는 웹 애플리케이션입니다. 복붙한 텍스트의 불필요한 줄바꿈, 공백, HTML 태그를 손쉽게 제거하고, 50가지 이상의 고급 텍스트 처리 기능을 제공합니다.

A comprehensive text processing web application. Easily clean text by removing unnecessary line breaks, spaces, and HTML tags, plus 50+ advanced text manipulation features.

## 🚀 주요 기능 (Features)

### 📊 텍스트 통계 (Text Statistics)
- ✅ 실시간 글자/단어/문장/줄 수 계산
- ✅ 공백 포함/제외 글자 수
- ✅ 예상 읽기 시간 표시

### 🔤 대소문자 변환 (Case Conversion)
- ✅ UPPERCASE, lowercase, Title Case, Sentence case
- ✅ tOGGLE cASE (대소문자 반전)
- ✅ camelCase, snake_case, kebab-case 변환

### 🎯 기본 정리 (Basic Cleaning)
- ✅ 불필요한 공백 제거
- ✅ HTML 태그 제거
- ✅ HTML 엔티티 디코딩
- ✅ 줄바꿈 정리
- ✅ 전각 공백, Non-breaking space 처리

### 🔧 고급 기능 (Advanced Tools)
- ✅ 중복된 줄/단어 제거
- ✅ 빈 줄 제거
- ✅ 특수문자/이모지/구두점 제거
- ✅ 텍스트/줄 역순 뒤집기
- ✅ A-Z 정렬, 무작위 섞기
- ✅ 마크다운 제거
- ✅ JSON 포맷팅

### 🔍 추출 기능 (Extract)
- ✅ 이메일 주소 추출
- ✅ URL 추출
- ✅ 전화번호 추출
- ✅ 숫자/해시태그/멘션 추출

### 🔐 인코딩/디코딩 (Encode/Decode)
- ✅ Base64 인코딩/디코딩
- ✅ URL 인코딩/디코딩
- ✅ HTML 엔티티 인코딩/디코딩
- ✅ Unicode 이스케이프

### 🔎 찾기/바꾸기 (Find & Replace)
- ✅ 간단한 텍스트 찾기/바꾸기
- ✅ 대소문자 구분/무시 옵션
- ✅ 정규식 지원
- ✅ 매칭 개수 표시

### 💾 프리셋 (Presets)
- ✅ 자주 쓰는 설정 저장/불러오기
- ✅ 프리셋 내보내기/가져오기
- ✅ LocalStorage 기반 영구 저장

### 🌐 다국어 지원 (Multi-language)
- ✅ 한국어 (Korean)
- ✅ 영어 (English)
- ✅ 언어 전환 토글

### 🎨 UI/UX
- ✅ 다크모드 지원
- ✅ 반응형 디자인 (모바일, 태블릿, 데스크톱)
- ✅ 현대적이고 직관적인 인터페이스
- ✅ 탭 기반 도구 선택

### 💰 수익화 (Monetization)
- ✅ Google AdSense 통합 준비
- ✅ Google Analytics 통합

## 🛠️ 기술 스택 (Tech Stack)

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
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
│   ├── TextCleaner.tsx   # 메인 텍스트 처리 컴포넌트
│   ├── TextStats.tsx     # 실시간 통계
│   ├── ToolTabs.tsx      # 탭 인터페이스
│   ├── CaseConverter.tsx # 대소문자 변환
│   ├── FindReplace.tsx   # 찾기/바꾸기
│   ├── PresetManager.tsx # 프리셋 관리
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ThemeToggle.tsx
│   ├── LanguageToggle.tsx
│   ├── ThemeProvider.tsx
│   ├── AdSense.tsx
│   └── GoogleAnalytics.tsx
├── lib/                   # 유틸리티 함수
│   ├── textCleaner.ts    # 기본 정리 로직
│   ├── textStats.ts      # 통계 계산
│   ├── textTransform.ts  # 변환 함수들
│   ├── textExtract.ts    # 추출 함수들
│   ├── textEncode.ts     # 인코딩/디코딩
│   ├── presets.ts        # 프리셋 관리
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

## 📚 사용 방법 (How to Use)

### 기본 텍스트 정리
1. "기본 정리" 탭 선택
2. 원본 텍스트를 입력 영역에 붙여넣기
3. 원하는 정리 옵션 체크
4. "정리하기" 버튼 클릭
5. 결과 복사

### 대소문자 변환
1. "대소문자" 탭 선택
2. 원하는 변환 형식 클릭
3. 결과가 자동으로 표시됨

### 텍스트 추출
1. "추출" 탭 선택
2. 추출할 항목 선택 (이메일, URL 등)
3. 추출된 항목이 줄바꿈으로 구분되어 표시

### 프리셋 저장/사용
1. "프리셋" 탭 선택
2. "새 프리셋 저장" 클릭
3. 이름과 설명 입력
4. 저장된 프리셋을 "불러오기"로 재사용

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

## 📈 마케팅 전략

1. **무료 툴 등록**
   - Product Hunt
   - Reddit (r/webdev, r/InternetIsBeautiful)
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
- [ ] 더 많은 언어 지원 (일본어, 중국어, 스페인어)
- [ ] 브라우저 익스텐션
- [ ] 모바일 앱
- [ ] API 제공
- [ ] 사용자 계정 및 클라우드 프리셋

## 🎯 주요 개선사항

### v2.0 (현재 버전)
- ✅ 50+ 텍스트 처리 기능 추가
- ✅ 실시간 텍스트 통계
- ✅ 탭 기반 UI 개선
- ✅ 프리셋 시스템
- ✅ 찾기/바꾸기 기능
- ✅ 인코딩/디코딩 도구

### v1.0 (초기 버전)
- ✅ 기본 텍스트 정리
- ✅ 다국어 지원
- ✅ 다크모드

## 📝 라이선스

MIT License

## 🤝 기여하기

Pull Request는 언제나 환영합니다! 자세한 내용은 [CONTRIBUTING.md](./CONTRIBUTING.md)를 참조하세요.

## 📧 문의

문의사항이 있으시면 이슈를 등록해 주세요.

## ⭐ Star History

이 프로젝트가 유용하다면 ⭐️를 눌러주세요!

---

Made with ❤️ by Text Cleaner Team
