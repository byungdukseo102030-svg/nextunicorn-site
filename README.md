# 🦄 NextUnicorn - 스타트업 투자 분석 플랫폼

## 📖 프로젝트 소개

NextUnicorn은 AI 기반 스타트업 투자 분석 및 실시간 경매 플랫폼입니다. 투자자들이 유니콘 기업을 발굴하고 투자할 수 있도록 도와주는 혁신적인 플랫폼입니다.

## ✨ 주요 기능

### 🎯 실시간 경매 시스템
- 블록체인 기반 투명한 지분 거래
- 실시간 입찰 및 경매 진행
- 스마트 컨트랙트 검증

### 📖 스타트업 스토리텔링
- 인터랙티브 성장 스토리
- 타임라인 기반 기업 발전사
- 애니메이션 투자 여정 시각화

### 📰 뉴스 감정 분석
- 실시간 뉴스 크롤링
- 감정 점수 기반 투자 영향도 분석
- 투자 타이밍 추천

### 📊 고급 분석 도구
- 실시간 데이터 시각화
- 비교 분석 시스템
- 투자 시뮬레이션
- 고급 리스크 분석

## 🚀 기술 스택

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts, D3.js
- **Routing**: React Router DOM
- **Real-time**: WebSocket (시뮬레이션)

## 📦 설치 및 실행

### 개발 환경
```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

### 프로덕션 빌드
```bash
# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview
```

## 🌐 배포

### Vercel 배포 (권장)
```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

### Netlify 배포
```bash
# 빌드
npm run build

# dist 폴더를 Netlify에 업로드
```

### GitHub Pages 배포
```bash
# gh-pages 설치
npm install --save-dev gh-pages

# package.json에 추가
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# 배포
npm run deploy
```

## 🔧 환경 변수

`.env` 파일을 생성하고 다음 변수들을 설정하세요:

```env
VITE_APP_TITLE=NextUnicorn
VITE_APP_VERSION=1.0.0
VITE_API_BASE_URL=https://api.nextunicorn.com
VITE_ENVIRONMENT=production
VITE_REALTIME_ENABLED=true
VITE_UPDATE_INTERVAL=5000
VITE_NOTIFICATION_ENABLED=true
VITE_BROWSER_NOTIFICATION_ENABLED=true
```

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── MobileOptimizedView.jsx
│   ├── NotificationSystem.jsx
│   ├── RealTimeAuction.jsx
│   ├── StartupStorytelling.jsx
│   └── NewsSentimentAnalysis.jsx
├── hooks/              # 커스텀 훅
│   └── useRealTimeData.js
├── services/           # 서비스 로직
│   └── mockDataGenerator.js
├── Dashboard.jsx       # 메인 대시보드
├── Home.jsx           # 홈페이지
├── App.jsx            # 앱 루트
└── main.jsx           # 진입점
```

## 🎨 주요 컴포넌트

### RealTimeAuction
- 블록체인 기반 실시간 경매 시스템
- 입찰자 순위 및 거래 내역
- 스마트 컨트랙트 검증

### StartupStorytelling
- 인터랙티브 성장 스토리
- 타임라인 기반 기업 발전사
- 자동 재생 기능

### NewsSentimentAnalysis
- 실시간 뉴스 감정 분석
- 투자 영향도 평가
- 투자 추천 시스템

## 🔒 보안 고려사항

- 모든 거래는 블록체인에 기록
- 스마트 컨트랙트 검증
- 투명한 거래 기록
- 분산형 거래소 구조

## 📈 성능 최적화

- 코드 스플리팅 (React.lazy)
- 이미지 최적화
- 번들 크기 최적화
- 캐싱 전략

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 📞 연락처

- 프로젝트 링크: [https://github.com/yourusername/nextunicorn-site](https://github.com/yourusername/nextunicorn-site)

## 🙏 감사의 말

- React 팀
- Vite 팀
- Tailwind CSS 팀
- 모든 오픈소스 기여자들 