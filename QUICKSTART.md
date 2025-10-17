# ⚡ 빠른 시작 가이드

## 5분 안에 시작하기

### 1️⃣ 프로젝트 클론 및 설치
```bash
# 저장소 클론
git clone <your-repo-url>
cd text-cleaner

# 의존성 설치
npm install
```

### 2️⃣ 환경 변수 설정 (선택)
```bash
# .env.example을 복사하여 .env.local 생성
cp .env.example .env.local

# 에디터로 열어서 수정 (나중에 해도 됨)
# nano .env.local
```

### 3️⃣ 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열면 끝! 🎉

## 주요 기능 사용하기

### 텍스트 정리
1. 왼쪽 텍스트 영역에 텍스트 붙여넣기
2. 원하는 정리 옵션 선택:
   - ✅ 불필요한 공백 제거
   - ✅ HTML 태그 제거
   - ✅ 줄바꿈 정리
3. "정리하기" 버튼 클릭
4. 오른쪽에 정리된 결과 확인
5. "복사하기" 버튼으로 클립보드에 복사

### 다국어 전환
- 헤더 오른쪽의 "EN" 또는 "KO" 버튼 클릭

### 다크모드
- 헤더 오른쪽의 달/해 아이콘 클릭

## Vercel에 배포하기

### 가장 빠른 방법
1. [Vercel](https://vercel.com)에 가입
2. "New Project" 클릭
3. GitHub 저장소 연결
4. "Deploy" 클릭 (환경 변수는 나중에 설정 가능)

5분 안에 배포 완료! 🚀

### 환경 변수 설정 (배포 후)
Vercel 대시보드에서:
1. 프로젝트 선택
2. Settings → Environment Variables
3. 추가:
   - `NEXT_PUBLIC_ADSENSE_ID` (AdSense Publisher ID)
   - `NEXT_PUBLIC_GA_ID` (Google Analytics ID)

## Google AdSense 연동하기

### 1단계: AdSense 계정 신청
1. [Google AdSense](https://www.google.com/adsense/) 접속
2. 배포된 사이트 URL 입력
3. 승인 대기 (1-2주)

### 2단계: Publisher ID 설정
1. AdSense에서 Publisher ID 복사 (예: `ca-pub-1234567890123456`)
2. Vercel 환경 변수에 `NEXT_PUBLIC_ADSENSE_ID` 추가
3. 자동으로 재배포됨

### 3단계: 수익 발생 시작! 💰
- 승인 후 자동으로 광고 표시
- AdSense 대시보드에서 수익 확인

## 트래픽 늘리기

### 무료 홍보 사이트
1. **Product Hunt** - 신제품 런칭 플랫폼
2. **Reddit** - r/webdev, r/InternetIsBeautiful 등
3. **Hacker News** - Show HN 포스팅
4. **Twitter/X** - #buildinpublic 해시태그
5. **LinkedIn** - 개인 프로필에 공유

### SEO 최적화
- Google Search Console 등록
- 블로그에 사용 가이드 작성
- 관련 키워드 연구 및 적용

## 커스터마이징

### 색상 변경
`app/globals.css`에서 TailwindCSS 설정 수정

### 새 기능 추가
`components/TextCleaner.tsx`에서 정리 옵션 추가

### 광고 위치 변경
`app/[locale]/page.tsx`에서 `<AdSense />` 컴포넌트 위치 조정

## 문제 해결

### "모듈을 찾을 수 없음" 에러
```bash
rm -rf node_modules package-lock.json
npm install
```

### 포트가 이미 사용 중
```bash
# 다른 포트로 실행
PORT=3001 npm run dev
```

### 다크모드가 깜빡임
- 정상 동작입니다 (hydration)
- 새로고침하면 사라집니다

## 다음 단계

- 📖 [README.md](./README.md) - 전체 문서
- 🚀 [DEPLOYMENT.md](./DEPLOYMENT.md) - 상세 배포 가이드
- 🤝 [CONTRIBUTING.md](./CONTRIBUTING.md) - 기여 가이드

## 도움이 필요하신가요?

GitHub Issues에 질문을 남겨주세요!

---

Happy Coding! 💻✨

