# 기여 가이드 (Contributing Guide)

Text Cleaner 프로젝트에 관심을 가져주셔서 감사합니다! 🎉

## 기여 방법

### 1. 버그 리포트
버그를 발견하셨다면:
1. GitHub Issues에서 동일한 버그가 보고되었는지 확인
2. 새 이슈 생성 및 다음 정보 포함:
   - 버그 설명
   - 재현 단계
   - 예상 동작
   - 실제 동작
   - 환경 정보 (브라우저, OS 등)

### 2. 기능 제안
새로운 기능을 제안하고 싶으시다면:
1. GitHub Issues에서 Feature Request 템플릿 사용
2. 기능의 목적과 이점 설명
3. 가능하다면 구현 방법 제안

### 3. Pull Request
코드 기여를 원하신다면:

#### 설정
```bash
# 저장소 포크
# GitHub에서 Fork 버튼 클릭

# 로컬에 클론
git clone https://github.com/YOUR-USERNAME/text-cleaner.git
cd text-cleaner

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

#### 브랜치 전략
```bash
# main 브랜치에서 새 브랜치 생성
git checkout -b feature/your-feature-name
# 또는
git checkout -b fix/your-bug-fix
```

#### 커밋 메시지
의미 있는 커밋 메시지 작성:
```
feat: Add new text transformation option
fix: Resolve dark mode toggle issue
docs: Update README with new features
style: Format code with prettier
refactor: Simplify text cleaning logic
test: Add tests for TextCleaner component
```

#### PR 제출
1. 변경사항 커밋
2. 원격 저장소에 푸시
3. GitHub에서 Pull Request 생성
4. PR 템플릿 작성
5. 리뷰 대기

## 개발 가이드라인

### 코드 스타일
- TypeScript 사용
- ESLint 규칙 준수
- Prettier로 포맷팅
- 의미 있는 변수/함수명 사용

### 컴포넌트 작성
- 재사용 가능한 컴포넌트 작성
- Props 타입 명확히 정의
- 주석으로 복잡한 로직 설명
- 접근성(a11y) 고려

### 다국어 지원
새 텍스트 추가 시:
1. `messages/ko.json`에 한국어 추가
2. `messages/en.json`에 영어 추가
3. 컴포넌트에서 `useTranslations()` 사용

예시:
```typescript
const t = useTranslations('yourSection');
<p>{t('yourKey')}</p>
```

### 테스트
- 주요 기능에 대한 테스트 작성
- PR 전 로컬에서 빌드 테스트
```bash
npm run build
```

## 프로젝트 구조

```
text-cleaner/
├── app/                    # Next.js 앱 디렉토리
│   ├── [locale]/          # 다국어 라우팅
│   └── globals.css        # 전역 스타일
├── components/            # React 컴포넌트
├── lib/                   # 유틸리티 함수
├── messages/              # 다국어 번역 파일
└── public/                # 정적 파일
```

## 우선순위 높은 기여 분야

### 현재 필요한 기능
- [ ] 추가 텍스트 변환 옵션
- [ ] 사용자 프리셋 저장 기능
- [ ] 더 많은 언어 지원
- [ ] 브라우저 익스텐션
- [ ] 모바일 앱

### 개선 필요 영역
- [ ] 성능 최적화
- [ ] 접근성 개선
- [ ] 더 많은 테스트 커버리지
- [ ] 문서 개선

## 행동 강령

모든 기여자는 다음을 준수해야 합니다:
- 존중과 배려
- 건설적인 피드백
- 다양성 존중
- 협력적인 태도

## 질문이 있으신가요?

- GitHub Discussions 사용
- 또는 Issues에 질문 등록

## 라이선스

기여한 코드는 프로젝트의 MIT 라이선스를 따릅니다.

---

다시 한 번 기여에 감사드립니다! 🙏

