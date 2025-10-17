# 🚀 배포 가이드 (Deployment Guide)

## Vercel 배포 (권장)

### 1. Vercel 계정 준비
1. [Vercel](https://vercel.com)에 가입하세요.
2. GitHub 계정과 연동하세요.

### 2. 프로젝트 배포

#### 방법 1: GitHub 연동 (자동 배포)
1. GitHub에 프로젝트를 푸시
2. Vercel 대시보드에서 "New Project" 클릭
3. GitHub 저장소 선택
4. 환경 변수 설정 (아래 참조)
5. "Deploy" 클릭

#### 방법 2: Vercel CLI
```bash
# Vercel CLI 설치
npm i -g vercel

# 로그인
vercel login

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

### 3. 환경 변수 설정

Vercel 대시보드에서 프로젝트 설정 → Environment Variables로 이동하여 다음 변수를 추가하세요:

```env
# Google AdSense (필수)
NEXT_PUBLIC_ADSENSE_ID=ca-pub-YOUR-ADSENSE-ID

# Google Analytics (선택)
NEXT_PUBLIC_GA_ID=G-YOUR-GA-ID

# 사이트 URL (선택, 자동으로 설정됨)
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### 4. 커스텀 도메인 연결 (선택)

1. Vercel 대시보드에서 프로젝트 선택
2. Settings → Domains로 이동
3. 도메인 추가
4. DNS 설정 업데이트

## Google AdSense 설정

### 1. AdSense 계정 신청
1. [Google AdSense](https://www.google.com/adsense/)에 접속
2. "시작하기" 클릭
3. 웹사이트 URL 입력 (Vercel 배포 URL 사용 가능)
4. 계정 정보 입력 및 제출

### 2. 사이트 승인
1. AdSense에서 제공하는 코드는 이미 프로젝트에 통합되어 있습니다.
2. 환경 변수에 Publisher ID만 추가하면 됩니다.
3. AdSense 승인까지 1-2주 소요

### 3. 광고 게재
1. 승인 후 광고가 자동으로 표시됩니다.
2. `components/AdSense.tsx`에서 광고 위치 커스터마이징 가능
3. `app/[locale]/page.tsx`에서 추가 광고 슬롯 배치 가능

## Google Analytics 설정

### 1. GA4 계정 생성
1. [Google Analytics](https://analytics.google.com/)에 접속
2. "측정 시작" 클릭
3. 속성 만들기
4. 데이터 스트림 추가 (웹)
5. Measurement ID (G-XXXXXXXXXX) 복사

### 2. 프로젝트에 적용
1. Vercel 환경 변수에 `NEXT_PUBLIC_GA_ID` 추가
2. 재배포 (자동으로 진행됨)
3. 실시간 데이터 확인

## SEO 최적화

### 1. Google Search Console 등록
1. [Google Search Console](https://search.google.com/search-console)에 접속
2. 속성 추가
3. 사이트 소유권 확인 (Vercel을 통해 자동 확인 가능)
4. sitemap.xml 제출: `https://your-domain.com/sitemap.xml`

### 2. robots.txt 업데이트
배포 후 `public/robots.txt`의 도메인을 실제 도메인으로 업데이트하세요.

```txt
Sitemap: https://your-actual-domain.com/sitemap.xml
```

### 3. Open Graph 이미지 추가
`public/og-image.png` 파일을 추가하면 SNS 공유 시 이미지가 표시됩니다.

## 성능 모니터링

### Vercel Analytics
1. Vercel 대시보드에서 Analytics 탭 선택
2. 무료 플랜으로 기본 분석 가능
3. Pro 플랜으로 업그레이드하면 더 상세한 분석 가능

## 문제 해결

### 빌드 실패
- Node.js 버전 확인: 18.18.0 이상 필요
- 환경 변수가 올바르게 설정되었는지 확인
- `npm install` 후 `npm run build` 로컬에서 테스트

### 다국어가 작동하지 않음
- middleware.ts가 제대로 배포되었는지 확인
- 브라우저 캐시 삭제 후 재시도

### 광고가 표시되지 않음
- AdSense 승인 상태 확인
- 환경 변수가 올바른지 확인
- 개발자 도구에서 콘솔 에러 확인

## 수익 극대화 전략

### 1. 트래픽 증대
- Product Hunt, Reddit, Hacker News에 등록
- 블로그 포스팅 및 SEO 최적화
- 소셜 미디어 마케팅

### 2. 광고 최적화
- A/B 테스트로 최적의 광고 위치 찾기
- Auto ads 활성화
- 관련성 높은 광고 카테고리 선택

### 3. 추가 수익원
- Buy Me a Coffee 버튼 추가
- 프리미엄 기능 유료화
- API 사용 요금 청구

## 추가 리소스

- [Next.js 문서](https://nextjs.org/docs)
- [Vercel 문서](https://vercel.com/docs)
- [AdSense 도움말](https://support.google.com/adsense)
- [Google Analytics 가이드](https://support.google.com/analytics)

---

배포에 문제가 있으시면 이슈를 등록해 주세요!

