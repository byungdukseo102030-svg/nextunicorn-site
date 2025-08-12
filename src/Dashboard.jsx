import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Area, AreaChart
} from 'recharts';
import { useRealTimeData } from './hooks/useRealTimeData';
import RealTimeStatus from './components/RealTimeStatus';
import DataSyncIndicator from './components/DataSyncIndicator';
import MobileOptimizedView from './components/MobileOptimizedView';
import MockDataGenerator from './services/mockDataGenerator';

import StartupStorytelling from './components/StartupStorytelling';
import NewsSentimentAnalysis from './components/NewsSentimentAnalysis';
import RealTimeAuction from './components/RealTimeAuction';

import PerformanceOptimizer from './components/PerformanceOptimizer';

export default function Dashboard() {
  const navigate = useNavigate();
  const mockDataGenerator = new MockDataGenerator();
  
  // 실시간 데이터 훅 사용
  const {
    startups,
    loading,
    error,
    lastUpdate,
    isConnected,
    realTimeUpdates,
    marketTrends,
    investorActivity,
    searchStartups,
    getIPOPrediction,
    clearRealTimeUpdates,
    checkConnection,
    loadInitialData
  } = useRealTimeData();
  
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedProbability, setSelectedProbability] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedStage, setSelectedStage] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [minValuation, setMinValuation] = useState("");
  const [maxValuation, setMaxValuation] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [compareMode, setCompareMode] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [displayedStartups, setDisplayedStartups] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  
  // 새로운 상태들

  const [searchHistory, setSearchHistory] = useState([]);
  const [showSearchHistory, setShowSearchHistory] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    foundedYear: "",
    fundingStage: "",
    location: "",
    valuationRange: ""
  });
  
  // 차트 관련 상태
  const [showCharts, setShowCharts] = useState(false);
  const [chartData, setChartData] = useState({
    categoryDistribution: [],
    probabilityDistribution: [],
    fundingStageDistribution: [],
    timeSeriesData: []
  });
  
  // 비교 분석 관련 상태
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonData, setComparisonData] = useState([]);
  
  // 투자 시뮬레이션 관련 상태
  const [showSimulation, setShowSimulation] = useState(false);
  const [simulationPortfolio, setSimulationPortfolio] = useState([]);
  const [simulationInvestment, setSimulationInvestment] = useState(10000); // $10,000
  const [simulationResults, setSimulationResults] = useState(null);
  
  // 고급 분석 리포트 관련 상태
  const [showAdvancedReport, setShowAdvancedReport] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [reportType, setReportType] = useState('market'); // market, sector, trend, risk
  
  // 사용자 계정 시스템 관련 상태
  const [showUserAccount, setShowUserAccount] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: '',
    email: '',
    subscription: 'free', // free, pro, enterprise
    joinDate: '',
    lastLogin: '',
    preferences: {
      emailAlerts: false,
      theme: 'dark',
      language: 'ko'
    },
    portfolio: {
      totalInvestments: 0,
      totalValue: 0,
      totalReturn: 0,
      favoriteStartups: [],
      watchlist: [],
      investmentHistory: []
    }
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [authForm, setAuthForm] = useState({
    email: '',
    password: '',
    name: ''
  });

  // 스토리텔링 및 뉴스 분석 관련 상태
  const [showStorytelling, setShowStorytelling] = useState(false);
  const [showNewsAnalysis, setShowNewsAnalysis] = useState(false);
  const [selectedStartupForStory, setSelectedStartupForStory] = useState(null);
  const [selectedStartupForNews, setSelectedStartupForNews] = useState(null);
  
  // 실시간 경매 시스템 관련 상태
  const [showAuction, setShowAuction] = useState(false);
  const [selectedStartupForAuction, setSelectedStartupForAuction] = useState(null);


  // 폴백 데이터 (API 실패 시 사용)
  const fallbackStartups = [
    { id: 1, name: "TechFlow", koreanName: "테크플로우", description: "AI-powered workflow automation platform", koreanDescription: "AI 기반 워크플로우 자동화 플랫폼", ipoProbability: 85, category: "AI/ML", koreanCategory: "인공지능/머신러닝", founded: 2019, location: "San Francisco, CA", koreanLocation: "샌프란시스코", funding: "Series C", valuation: "$1.2B", employees: 250, lastFunding: "2023-12-01", investors: ["Sequoia Capital", "Andreessen Horowitz"], competitors: ["Zapier", "Automation Anywhere"], news: ["Major enterprise contract", "AI breakthrough"] },
    { id: 2, name: "GreenEnergy", koreanName: "그린에너지", description: "Renewable energy optimization using IoT", koreanDescription: "IoT를 활용한 재생에너지 최적화", ipoProbability: 70, category: "CleanTech", koreanCategory: "친환경기술", founded: 2020, location: "Austin, TX", koreanLocation: "오스틴", funding: "Series B", valuation: "$800M", employees: 180, lastFunding: "2023-11-15", investors: ["Kleiner Perkins", "Union Square Ventures"], competitors: ["Tesla Energy", "SunPower"], news: ["Grid integration success", "Solar efficiency record"] },
    { id: 3, name: "HealthPlus", koreanName: "헬스플러스", description: "Digital health monitoring and telemedicine", koreanDescription: "디지털 헬스 모니터링 및 원격의료", ipoProbability: 90, category: "HealthTech", koreanCategory: "헬스테크", founded: 2018, location: "Boston, MA", koreanLocation: "보스턴", funding: "Series D", valuation: "$2.1B", employees: 400, lastFunding: "2023-10-20", investors: ["General Catalyst", "Bessemer Venture Partners"], competitors: ["Teladoc", "Amwell"], news: ["FDA approval", "Major hospital partnership"] },
    { id: 4, name: "CryptoBank", koreanName: "크립토뱅크", description: "Decentralized banking and DeFi platform", koreanDescription: "탈중앙화 은행 및 디파이 플랫폼", ipoProbability: 60, category: "FinTech", koreanCategory: "핀테크", founded: 2021, location: "New York, NY", koreanLocation: "뉴욕", funding: "Series A", valuation: "$500M", employees: 120, lastFunding: "2023-09-10", investors: ["Stripe", "Square"], competitors: ["Coinbase", "Binance"], news: ["Regulatory approval", "User milestone"] },
    { id: 5, name: "SpaceX Clone", koreanName: "스페이스클론", description: "Satellite internet and space logistics", koreanDescription: "위성 인터넷 및 우주 물류", ipoProbability: 75, category: "SpaceTech", koreanCategory: "우주기술", founded: 2020, location: "Los Angeles, CA", koreanLocation: "로스앤젤레스", funding: "Series C", valuation: "$1.5B", employees: 300, lastFunding: "2023-08-25", investors: ["SpaceX", "Blue Origin"], competitors: ["Starlink", "OneWeb"], news: ["Satellite launch success", "Global coverage"] },
    { id: 6, name: "QuantumAI", koreanName: "퀀텀AI", description: "Quantum computing for machine learning", koreanDescription: "머신러닝을 위한 양자컴퓨팅", ipoProbability: 80, category: "QuantumTech", koreanCategory: "양자기술", founded: 2019, location: "Palo Alto, CA", koreanLocation: "팔로알토", funding: "Series B", valuation: "$900M", employees: 200, lastFunding: "2023-07-15", investors: ["Google Ventures", "IBM Ventures"], competitors: ["IBM Quantum", "Google Quantum"], news: ["Quantum supremacy", "Enterprise adoption"] },
    { id: 7, name: "BioGen", koreanName: "바이오젠", description: "CRISPR gene editing therapeutics", koreanDescription: "CRISPR 유전자 편집 치료제", ipoProbability: 95, category: "BioTech", koreanCategory: "바이오테크", founded: 2018, location: "Cambridge, MA", koreanLocation: "케임브리지", funding: "Series D", valuation: "$3.2B", employees: 500, lastFunding: "2023-06-30", investors: ["Flagship Pioneering", "Third Rock Ventures"], competitors: ["CRISPR Therapeutics", "Editas Medicine"], news: ["Clinical trial success", "FDA breakthrough"] },
    { id: 8, name: "CyberShield", koreanName: "사이버실드", description: "AI-powered cybersecurity platform", koreanDescription: "AI 기반 사이버보안 플랫폼", ipoProbability: 85, category: "CyberSecurity", koreanCategory: "사이버보안", founded: 2020, location: "Seattle, WA", koreanLocation: "시애틀", funding: "Series C", valuation: "$1.1B", employees: 280, lastFunding: "2023-05-20", investors: ["Andreessen Horowitz", "Sequoia Capital"], competitors: ["CrowdStrike", "SentinelOne"], news: ["Zero-day protection", "Enterprise growth"] },
    { id: 9, name: "RoboWorks", koreanName: "로보웍스", description: "Industrial robotics and automation", koreanDescription: "산업용 로봇 및 자동화", ipoProbability: 70, category: "Robotics", koreanCategory: "로봇공학", founded: 2019, location: "Pittsburgh, PA", koreanLocation: "피츠버그", funding: "Series B", valuation: "$700M", employees: 220, lastFunding: "2023-04-15", investors: ["SoftBank Vision Fund", "Andreessen Horowitz"], competitors: ["ABB", "KUKA"], news: ["Factory automation", "Safety certification"] },
    { id: 10, name: "BlockChain", koreanName: "블록체인", description: "Enterprise blockchain solutions", koreanDescription: "기업용 블록체인 솔루션", ipoProbability: 65, category: "Blockchain", koreanCategory: "블록체인", founded: 2021, location: "Miami, FL", koreanLocation: "마이애미", funding: "Series A", valuation: "$400M", employees: 150, lastFunding: "2023-03-10", investors: ["Binance Labs", "Coinbase Ventures"], competitors: ["Ripple", "Ethereum"], news: ["Enterprise adoption", "Regulatory clarity"] },
    { id: 11, name: "EduTech Pro", koreanName: "에듀테크프로", description: "AI-powered personalized learning platform", koreanDescription: "AI 기반 개인화 학습 플랫폼", ipoProbability: 65, category: "EdTech", koreanCategory: "에듀테크", founded: 2020, location: "Austin, TX", koreanLocation: "오스틴", funding: "Series B", valuation: "$450M", employees: 200, lastFunding: "2023-10-15", investors: ["Bessemer Venture Partners", "Sequoia Capital"], competitors: ["Coursera", "Udemy"], news: ["Partnership with major universities", "AI tutor breakthrough"] },
    { id: 12, name: "GreenMobility", koreanName: "그린모빌리티", description: "Electric vehicle charging network", koreanDescription: "전기차 충전 네트워크", ipoProbability: 75, category: "CleanTech", koreanCategory: "친환경기술", founded: 2019, location: "Los Angeles, CA", koreanLocation: "로스앤젤레스", funding: "Series C", valuation: "$800M", employees: 300, lastFunding: "2023-11-20", investors: ["Tesla Ventures", "ChargePoint"], competitors: ["ChargePoint", "EVgo"], news: ["National expansion announced", "Tesla partnership"] },
    { id: 13, name: "MedTech AI", koreanName: "메드테크AI", description: "AI-powered medical diagnosis platform", koreanDescription: "AI 기반 의료 진단 플랫폼", ipoProbability: 90, category: "HealthTech", koreanCategory: "헬스테크", founded: 2018, location: "Boston, MA", koreanLocation: "보스턴", funding: "Series D", valuation: "$1.8B", employees: 400, lastFunding: "2023-12-10", investors: ["General Catalyst", "Kleiner Perkins"], competitors: ["Butterfly Network", "Zebra Medical"], news: ["FDA approval for new diagnostic tool", "Major hospital partnership"] },
    { id: 14, name: "CloudSecure", koreanName: "클라우드시큐어", description: "Zero-trust cloud security platform", koreanDescription: "제로트러스트 클라우드 보안 플랫폼", ipoProbability: 70, category: "CyberSecurity", koreanCategory: "사이버보안", founded: 2021, location: "Seattle, WA", koreanLocation: "시애틀", funding: "Series B", valuation: "$600M", employees: 250, lastFunding: "2023-09-05", investors: ["Andreessen Horowitz", "Sequoia Capital"], competitors: ["CrowdStrike", "SentinelOne"], news: ["Zero-day protection breakthrough", "Enterprise customer growth"] },
    { id: 15, name: "AgriTech Solutions", koreanName: "애그리테크솔루션", description: "Precision agriculture with IoT sensors", koreanDescription: "IoT 센서를 활용한 정밀농업", ipoProbability: 55, category: "AgriTech", koreanCategory: "농업기술", founded: 2020, location: "Des Moines, IA", koreanLocation: "디모인", funding: "Series A", valuation: "$300M", employees: 120, lastFunding: "2023-06-20", investors: ["Kleiner Perkins", "Union Square Ventures"], competitors: ["John Deere", "Climate Corp"], news: ["IoT sensor breakthrough", "Major farm partnership"] },
    { id: 16, name: "FinTech Mobile", koreanName: "핀테크모바일", description: "Mobile-first banking for millennials", koreanDescription: "밀레니얼을 위한 모바일 우선 은행", ipoProbability: 80, category: "FinTech", koreanCategory: "핀테크", founded: 2019, location: "San Francisco, CA", koreanLocation: "샌프란시스코", funding: "Series C", valuation: "$1.2B", employees: 350, lastFunding: "2023-08-15", investors: ["Stripe", "Square", "Andreessen Horowitz"], competitors: ["Chime", "Current"], news: ["Mobile banking breakthrough", "User growth milestone"] },
    { id: 17, name: "SpaceMining", koreanName: "스페이스마이닝", description: "Asteroid mining technology", koreanDescription: "소행성 채굴 기술", ipoProbability: 35, category: "SpaceTech", koreanCategory: "우주기술", founded: 2022, location: "Houston, TX", koreanLocation: "휴스턴", funding: "Seed", valuation: "$150M", employees: 60, lastFunding: "2023-03-10", investors: ["SpaceX", "Blue Origin"], competitors: ["Planetary Resources", "Deep Space Industries"], news: ["Asteroid detection breakthrough", "NASA partnership"] },
    { id: 18, name: "QuantumAI", koreanName: "퀀텀AI", description: "Quantum machine learning algorithms", koreanDescription: "양자 머신러닝 알고리즘", ipoProbability: 85, category: "QuantumTech", koreanCategory: "양자기술", founded: 2021, location: "Palo Alto, CA", koreanLocation: "팔로알토", funding: "Series B", valuation: "$700M", employees: 180, lastFunding: "2023-07-25", investors: ["Google Ventures", "IBM Ventures"], competitors: ["IBM Quantum", "Google Quantum"], news: ["Quantum ML breakthrough", "Enterprise adoption"] },
    { id: 19, name: "BioPrint", koreanName: "바이오프린트", description: "3D bioprinting for organ replacement", koreanDescription: "장기 이식을 위한 3D 바이오프린팅", ipoProbability: 60, category: "BioTech", koreanCategory: "바이오테크", founded: 2020, location: "Cambridge, MA", koreanLocation: "케임브리지", funding: "Series A", valuation: "$400M", employees: 150, lastFunding: "2023-05-30", investors: ["Flagship Pioneering", "Third Rock Ventures"], competitors: ["Organovo", "Prellis Biologics"], news: ["Organ printing breakthrough", "Clinical trial success"] },
    { id: 20, name: "RoboDelivery", koreanName: "로보딜리버리", description: "Autonomous delivery robots", koreanDescription: "자율주행 배송 로봇", ipoProbability: 70, category: "Robotics", koreanCategory: "로봇공학", founded: 2021, location: "Pittsburgh, PA", koreanLocation: "피츠버그", funding: "Series B", valuation: "$500M", employees: 200, lastFunding: "2023-10-05", investors: ["SoftBank Vision Fund", "Andreessen Horowitz"], competitors: ["Starship Technologies", "Nuro"], news: ["Autonomous delivery breakthrough", "Major retail partnership"] },
    { id: 21, name: "CryptoExchange", koreanName: "크립토익스체인지", description: "Decentralized cryptocurrency exchange", koreanDescription: "탈중앙화 암호화폐 거래소", ipoProbability: 45, category: "Blockchain", koreanCategory: "블록체인", founded: 2022, location: "Singapore", koreanLocation: "싱가포르", funding: "Series A", valuation: "$300M", employees: 100, lastFunding: "2023-04-20", investors: ["Binance Labs", "Coinbase Ventures"], competitors: ["Uniswap", "SushiSwap"], news: ["DEX breakthrough", "Regulatory approval"] },
    { id: 22, name: "VR Gaming", koreanName: "VR게이밍", description: "Immersive virtual reality gaming platform", koreanDescription: "몰입형 가상현실 게임 플랫폼", ipoProbability: 65, category: "Gaming", koreanCategory: "게임", founded: 2020, location: "Los Angeles, CA", koreanLocation: "로스앤젤레스", funding: "Series B", valuation: "$550M", employees: 180, lastFunding: "2023-09-15", investors: ["Tencent", "Sony Ventures"], competitors: ["Meta", "HTC Vive"], news: ["VR gaming breakthrough", "Major game studio partnership"] },
    { id: 23, name: "SmartHome AI", koreanName: "스마트홈AI", description: "AI-powered smart home automation", koreanDescription: "AI 기반 스마트홈 자동화", ipoProbability: 75, category: "IoT", koreanCategory: "사물인터넷", founded: 2019, location: "Seattle, WA", koreanLocation: "시애틀", funding: "Series C", valuation: "$900M", employees: 280, lastFunding: "2023-11-05", investors: ["Amazon", "Google Ventures"], competitors: ["Nest", "Ring"], news: ["Smart home AI breakthrough", "Major retailer partnership"] },
    { id: 24, name: "DroneTech", koreanName: "드론테크", description: "Autonomous drone delivery network", koreanDescription: "자율주행 드론 배송 네트워크", ipoProbability: 60, category: "DroneTech", koreanCategory: "드론기술", founded: 2021, location: "San Diego, CA", koreanLocation: "샌디에고", funding: "Series A", valuation: "$350M", employees: 120, lastFunding: "2023-06-10", investors: ["UPS Ventures", "FedEx Ventures"], competitors: ["Wing", "Zipline"], news: ["Drone delivery breakthrough", "Regulatory approval"] },
    { id: 25, name: "QuantumCrypto", koreanName: "퀀텀크립토", description: "Quantum-resistant cryptography", koreanDescription: "양자내성 암호화", ipoProbability: 80, category: "QuantumTech", koreanCategory: "양자기술", founded: 2020, location: "Zurich, Switzerland", koreanLocation: "취리히", funding: "Series B", valuation: "$600M", employees: 150, lastFunding: "2023-08-25", investors: ["Swiss Federal Institute", "IBM Ventures"], competitors: ["Post-Quantum", "ISARA"], news: ["Quantum crypto breakthrough", "Government contract"] },
    { id: 26, name: "AI Solutions", koreanName: "AI솔루션", description: "AI-powered business solutions", koreanDescription: "AI 기반 비즈니스 솔루션", ipoProbability: 85, category: "AI/ML", koreanCategory: "인공지능/머신러닝", founded: 2019, location: "Seoul, South Korea", koreanLocation: "서울", funding: "Series C", valuation: "$1.5B", employees: 300, lastFunding: "2023-12-15", investors: ["Kakao Ventures", "Naver D2SF"], competitors: ["Coupang", "Baemin"], news: ["AI breakthrough", "Major enterprise contract"] },
    { id: 27, name: "Machine Learning Pro", koreanName: "머신러닝프로", description: "Advanced machine learning platform", koreanDescription: "고급 머신러닝 플랫폼", ipoProbability: 90, category: "AI/ML", koreanCategory: "인공지능/머신러닝", founded: 2018, location: "Busan, South Korea", koreanLocation: "부산", funding: "Series D", valuation: "$2.2B", employees: 450, lastFunding: "2023-11-20", investors: ["SK Telecom", "KT Investment"], competitors: ["Samsung SDS", "LG CNS"], news: ["ML breakthrough", "Global expansion"] }
  ];

  const categories = ["All Categories", "AI/ML", "CleanTech", "HealthTech", "FinTech", "SpaceTech", "QuantumTech", "BioTech", "CyberSecurity", "Robotics", "Blockchain", "EdTech", "AgriTech", "Gaming", "IoT", "DroneTech"];
  const koreanCategories = ["모든 카테고리", "인공지능/머신러닝", "친환경기술", "헬스테크", "핀테크", "우주기술", "양자기술", "바이오테크", "사이버보안", "로봇공학", "블록체인", "에듀테크", "농업기술", "게임", "사물인터넷", "드론기술"];

  const categoryDistribution = {
    "AI/ML": 15,
    "CleanTech": 12,
    "HealthTech": 18,
    "FinTech": 14,
    "SpaceTech": 8,
    "QuantumTech": 10,
    "BioTech": 16,
    "CyberSecurity": 12,
    "Robotics": 9,
    "Blockchain": 11,
    "EdTech": 7,
    "AgriTech": 6,
    "Gaming": 8,
    "IoT": 10,
    "DroneTech": 5
  };

  // 고급 필터 적용 함수
  const applyAdvancedFilters = (startup) => {
    // 설립 연도 필터
    if (selectedYear && selectedYear !== "모든 연도") {
      const year = parseInt(selectedYear);
      if (startup.founded !== year) return false;
    }
    
    // 투자 단계 필터
    if (selectedStage && selectedStage !== "모든 단계") {
      if (startup.funding !== selectedStage) return false;
    }
    
    // 지역 필터
    if (selectedLocation && selectedLocation.trim()) {
      const locationLower = selectedLocation.toLowerCase().trim();
      const startupLocation = startup.location.toLowerCase();
      const startupKoreanLocation = startup.koreanLocation.toLowerCase();
      
      if (!startupLocation.includes(locationLower) && !startupKoreanLocation.includes(locationLower)) {
        return false;
      }
    }
    
    // 기업가치 범위 필터
    if (minValuation || maxValuation) {
      const valuation = parseInt(startup.valuation.replace(/[^0-9]/g, ''));
      
      if (minValuation && valuation < parseInt(minValuation)) return false;
      if (maxValuation && valuation > parseInt(maxValuation)) return false;
    }
    
    return true;
  };

  // 디버깅: 데이터 상태 확인
  console.log('🔍 현재 startups 배열 길이:', startups.length);
  console.log('🔍 현재 searchTerm:', searchTerm);
  console.log('🔍 fallbackStartups 길이:', fallbackStartups.length);
  
  // 필터링된 스타트업 계산 (향상된 검색 기능)
  const filteredStartups = (startups.length > 0 ? startups : fallbackStartups).filter(startup => {
    // 카테고리 필터
    const matchesCategory = selectedCategory === "All Categories" || startup.category === selectedCategory;
    
    // IPO 확률 필터
    const matchesProbability = !selectedProbability || 
      (selectedProbability === "high" && startup.ipoProbability >= 80) ||
      (selectedProbability === "medium" && startup.ipoProbability >= 60 && startup.ipoProbability < 80) ||
      (selectedProbability === "low" && startup.ipoProbability < 60);
    
    // 간단한 검색 기능
    const searchLower = searchTerm.toLowerCase().trim();
    let matchesSearch = true;
    
    if (searchLower) {
      console.log('🔍 검색어:', searchLower);
      console.log('🔍 검색 대상 스타트업:', startup.name);
      console.log('🔍 스타트업 카테고리:', startup.category);
      console.log('🔍 스타트업 한국어 카테고리:', startup.koreanCategory);
      
      // AI 검색을 위한 특별 처리
      if (searchLower === 'ai') {
        matchesSearch = (
          startup.category === 'AI/ML' ||
          startup.koreanCategory === '인공지능/머신러닝' ||
          startup.name.toLowerCase().includes('ai') ||
          startup.koreanName.toLowerCase().includes('ai') ||
          startup.description.toLowerCase().includes('ai') ||
          startup.koreanDescription.toLowerCase().includes('ai')
        );
      } else {
        matchesSearch = (
          // 기본 정보 검색
          startup.name.toLowerCase().includes(searchLower) ||
          startup.koreanName.toLowerCase().includes(searchLower) ||
          startup.description.toLowerCase().includes(searchLower) ||
          startup.koreanDescription.toLowerCase().includes(searchLower) ||
          
          // 카테고리 검색
          startup.category.toLowerCase().includes(searchLower) ||
          startup.koreanCategory.toLowerCase().includes(searchLower) ||
          
          // 위치 검색
          startup.location.toLowerCase().includes(searchLower) ||
          startup.koreanLocation.toLowerCase().includes(searchLower)
        );
      }
      
      console.log('🔍 검색 결과:', matchesSearch);
    }
    
    // 고급 필터 적용
    const matchesAdvancedFilters = applyAdvancedFilters(startup);
    
    return matchesCategory && matchesProbability && matchesSearch && matchesAdvancedFilters;
  });

  // 무한 스크롤을 위한 데이터 로드 함수
  const loadMoreStartups = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    
    setIsLoadingMore(true);
    
    // API 호출 시뮬레이션 (1초 지연)
    setTimeout(() => {
      const startIndex = (page - 1) * 10;
      const endIndex = startIndex + 10;
      const newStartups = filteredStartups.slice(startIndex, endIndex);
      
      if (newStartups.length > 0) {
        setDisplayedStartups(prev => [...prev, ...newStartups]);
        setPage(prev => prev + 1);
      } else {
        setHasMore(false);
      }
      
      setIsLoadingMore(false);
    }, 1000);
  }, [isLoadingMore, hasMore, page]); // filteredStartups 제거

  // 새로운 스타트업 생성 함수
  const generateNewStartup = () => {
    try {
      const categories = ["AI/ML", "CleanTech", "HealthTech", "FinTech", "SpaceTech", "QuantumTech", "BioTech", "CyberSecurity", "Robotics", "Blockchain", "EdTech", "AgriTech", "Gaming", "IoT", "DroneTech"];
      const koreanCategories = ["인공지능/머신러닝", "친환경기술", "헬스테크", "핀테크", "우주기술", "양자기술", "바이오테크", "사이버보안", "로봇공학", "블록체인", "에듀테크", "농업기술", "게임", "사물인터넷", "드론기술"];
      const locations = ["San Francisco, CA", "New York, NY", "Boston, MA", "Seattle, WA", "Austin, TX", "Los Angeles, CA", "Chicago, IL", "Denver, CO", "Miami, FL", "Atlanta, GA"];
      const koreanLocations = ["서울", "부산", "대구", "인천", "광주", "대전", "울산", "세종", "수원", "고양", "용인", "성남", "부천", "안산", "안양", "남양주", "평택", "시흥", "김포", "하남"];
      const fundingStages = ["Seed", "Series A", "Series B", "Series C", "Series D"];
      const investors = ["소프트뱅크 비전펀드", "카카오벤처스", "네이버 D2SF", "SK텔레콤 벤처스", "KT인베스트먼트", "LG벤처스", "삼성벤처투자", "현대자동차벤처스", "포스코벤처스", "한화벤처스", "CJ인베스트먼트", "롯데벤처스", "신한벤처스", "KB인베스트먼트", "우리벤처스", "하나벤처스", "NH벤처스", "미래에셋벤처스", "교보벤처스", "이베스트벤처스"];
      
      // 배열 유효성 검사
      if (!categories.length || !koreanCategories.length || !locations.length || !koreanLocations.length || !fundingStages.length || !investors.length) {
        console.error('❌ 데이터 배열이 비어있습니다');
        return null;
      }
      
      const randomCategoryIndex = Math.floor(Math.random() * categories.length);
      
      // 한국 위치 70% 확률로 선택
      let randomLocationIndex, location, koreanLocation;
      if (Math.random() < 0.7) {
        randomLocationIndex = Math.floor(Math.random() * koreanLocations.length);
        location = koreanLocations[randomLocationIndex];
        koreanLocation = koreanLocations[randomLocationIndex];
      } else {
        randomLocationIndex = Math.floor(Math.random() * locations.length);
        location = locations[randomLocationIndex];
        koreanLocation = locations[randomLocationIndex];
      }
      
      const randomFundingStage = fundingStages[Math.floor(Math.random() * fundingStages.length)];
      
      // 투자자 중복 방지
      const randomInvestor1 = investors[Math.floor(Math.random() * investors.length)];
      let randomInvestor2 = investors[Math.floor(Math.random() * investors.length)];
      while (randomInvestor2 === randomInvestor1 && investors.length > 1) {
        randomInvestor2 = investors[Math.floor(Math.random() * investors.length)];
      }
      const randomInvestors = [randomInvestor1, randomInvestor2];
      
      // mockDataGenerator 예외 처리
      let companyName, koreanCompanyName, description, competitors, news;
      
      try {
        companyName = mockDataGenerator.generateCompanyName();
        koreanCompanyName = mockDataGenerator.generateCompanyName();
        description = mockDataGenerator.generateDescription(categories[randomCategoryIndex].toLowerCase(), categories[randomCategoryIndex]);
        competitors = mockDataGenerator.generateCompetitors().map(competitor => mockDataGenerator.generateCompetitorDetails(competitor));
        news = mockDataGenerator.generateNews();
      } catch (error) {
        console.warn('⚠️ mockDataGenerator 오류, 기본값 사용:', error);
        companyName = '테크스타트업';
        koreanCompanyName = '테크스타트업';
        description = `${categories[randomCategoryIndex]} 기반 플랫폼`;
        competitors = [{ name: '경쟁사', marketShare: '15%', employees: '1000명', funding: '$50M', founded: '2019년', threatLevel: '중간 위협' }];
        news = ['새로운 투자 완료', '제품 출시'];
      }
      
      const newStartup = {
        id: Date.now() + Math.floor(Math.random() * 1000), // ID 중복 방지
        name: companyName || '테크스타트업',
        koreanName: koreanCompanyName || '테크스타트업',
        description: description || `${categories[randomCategoryIndex]} 기반 플랫폼`,
        koreanDescription: `${koreanCategories[randomCategoryIndex]} 기반 플랫폼`,
        ipoProbability: Math.max(60, Math.min(100, Math.floor(Math.random() * 40) + 60)), // 60-100 범위 보장
        category: categories[randomCategoryIndex],
        koreanCategory: koreanCategories[randomCategoryIndex],
        founded: Math.max(2015, Math.min(2024, 2018 + Math.floor(Math.random() * 6))), // 2015-2024 범위 보장
        location: location,
        koreanLocation: koreanLocation,
        funding: randomFundingStage,
        valuation: `$${Math.max(1, Math.min(50, Math.floor(Math.random() * 10 + 1)))}B`, // $1B-$50B 범위 보장
        employees: Math.max(10, Math.min(10000, Math.floor(Math.random() * 500) + 50)), // 10-10000 범위 보장
        lastFunding: new Date().toISOString().split('T')[0],
        investors: randomInvestors,
        competitors: competitors || [],
        news: news || ['새로운 투자 완료']
      };
      
      // 필수 필드 검증
      if (!newStartup.name || !newStartup.koreanName || !newStartup.category) {
        console.error('❌ 필수 필드가 누락되었습니다:', newStartup);
        return null;
      }
      
      console.log(`✅ 새로운 스타트업 "${newStartup.koreanName}"이(가) 추가되었습니다!`);
      return newStartup;
      
    } catch (error) {
      console.error('❌ 스타트업 생성 중 오류 발생:', error);
      return null;
    }
  };

  // 초기 데이터 로드
  useEffect(() => {
    const initialStartups = filteredStartups.slice(0, 10);
    setDisplayedStartups(initialStartups);
    setPage(2);
    setHasMore(filteredStartups.length > 10);
  }, [searchTerm, selectedCategory, selectedYear, selectedStage, selectedLocation, minValuation, maxValuation]); // filteredStartups 대신 실제 필터 값들 사용

  // 실시간 업데이트 시뮬레이션
  useEffect(() => {
    const interval = setInterval(() => {
      try {
        if (Math.random() < 0.3) { // 30% 확률로 새 스타트업 추가
          const newStartup = generateNewStartup();
          
          // null 체크
          if (newStartup) {
            setDisplayedStartups(prev => {
              // 최대 100개까지만 유지
              const maxStartups = 100;
              const updatedStartups = [newStartup, ...prev];
              return updatedStartups.slice(0, maxStartups);
            });
            console.log('✅ 새로운 스타트업 "', newStartup.name, '"이(가) 추가되었습니다!');
          } else {
            console.warn('⚠️ 새 스타트업 생성 실패');
          }
        }
      } catch (error) {
        console.error('❌ 실시간 업데이트 중 오류 발생:', error);
      }
    }, 10000); // 10초마다 체크

    return () => clearInterval(interval);
  }, []);

  // 무한 스크롤 이벤트 리스너
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 1000) {
        if (hasMore && !isLoadingMore) {
          loadMoreStartups();
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasMore, isLoadingMore]); // loadMoreStartups 제거

  // 즐겨찾기 토글 함수


  // 검색 히스토리 관리
  const addToSearchHistory = (term) => {
    if (!term || !term.trim()) {
      console.warn('⚠️ 빈 검색어는 추가하지 않습니다');
      return;
    }
    
    const trimmedTerm = term.trim();
    if (trimmedTerm.length < 2) {
      console.warn('⚠️ 너무 짧은 검색어는 추가하지 않습니다');
      return;
    }
    
    console.log('🔍 검색 기록 추가:', trimmedTerm);
    setSearchHistory(prev => {
      try {
        // 중복 제거 및 최신 순으로 정렬
        const newHistory = [trimmedTerm, ...prev.filter(item => item !== trimmedTerm)].slice(0, 10);
        
        // localStorage 접근 가능 여부 확인
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('searchHistory', JSON.stringify(newHistory));
          console.log('✅ 검색 기록 저장됨:', newHistory);
        } else {
          console.warn('⚠️ localStorage를 사용할 수 없습니다');
        }
        
        return newHistory;
      } catch (error) {
        console.error('❌ 검색 기록 저장 중 오류:', error);
        // 오류가 발생해도 상태는 업데이트
        return [trimmedTerm, ...prev.filter(item => item !== trimmedTerm)].slice(0, 10);
      }
    });
  };

  // 검색 기록 자동 정리
  const cleanupOldSearchHistory = () => {
    try {
      // localStorage 접근 가능 여부 확인
      if (typeof localStorage === 'undefined') {
        console.warn('⚠️ localStorage를 사용할 수 없습니다');
        return;
      }
      
      const savedHistory = localStorage.getItem('searchHistory');
      if (savedHistory) {
        const history = JSON.parse(savedHistory);
        
        // 배열 유효성 검사
        if (!Array.isArray(history)) {
          console.warn('⚠️ 잘못된 검색 기록 형식, 초기화합니다');
          localStorage.removeItem('searchHistory');
          setSearchHistory([]);
          return;
        }
        
        // 최대 10개까지만 유지하고 중복 제거
        const uniqueHistory = [...new Set(history)];
        const cleanedHistory = uniqueHistory.slice(0, 10);
        
        if (cleanedHistory.length !== history.length) {
          localStorage.setItem('searchHistory', JSON.stringify(cleanedHistory));
          setSearchHistory(cleanedHistory);
          console.log('🔧 검색 기록 정리 완료:', cleanedHistory.length, '개 유지');
        }
      }
    } catch (error) {
      console.error('❌ 검색 기록 정리 중 오류:', error);
      // 오류 발생 시 초기화
      try {
        localStorage.removeItem('searchHistory');
        setSearchHistory([]);
      } catch (cleanupError) {
        console.error('❌ 검색 기록 초기화 중 오류:', cleanupError);
      }
    }
  };

  // 검색어 선택
  const selectSearchTerm = (term) => {
    setSearchTerm(term);
    setShowSearchHistory(false);
  };

  // 검색 기록 삭제 함수
  const clearSearchHistory = () => {
    console.log('🔴 검색 기록 삭제 함수 호출됨');
    console.log('🔴 현재 검색 기록:', searchHistory);
    console.log('🔴 localStorage 현재 상태:', localStorage.getItem('searchHistory'));
    
    try {
      // localStorage에서 직접 삭제
      localStorage.removeItem('searchHistory');
      console.log('🔴 localStorage 삭제 완료');
      
      // React 상태 업데이트
      setSearchHistory([]);
      console.log('🔴 React 상태 업데이트 완료');
      
      // 드롭다운 닫기
      setShowSearchHistory(false);
      console.log('🔴 드롭다운 닫기 완료');
      
      console.log('✅ 검색 기록이 성공적으로 삭제되었습니다.');
      
      // 강제로 상태 업데이트 확인
      setTimeout(() => {
        console.log('🔴 삭제 후 검색 기록 상태:', searchHistory);
        console.log('🔴 삭제 후 localStorage 상태:', localStorage.getItem('searchHistory'));
      }, 100);
    } catch (error) {
      console.error('❌ 검색 기록 삭제 중 오류:', error);
    }
  };

  // 필터 초기화 함수
  const resetFilters = () => {
    setSelectedCategory("All Categories");
    setSelectedProbability("");
    setSelectedYear("");
    setSelectedStage("");
    setSelectedLocation("");
    setMinValuation("");
    setMaxValuation("");
    setSearchTerm("");
    console.log('🔧 모든 필터가 초기화되었습니다');
  };

  // 검색어 하이라이트 함수
  const highlightSearchTerm = (text) => {
    if (!searchTerm.trim()) return text;
    
    const searchWords = searchTerm.toLowerCase().split(/\s+/).filter(word => word.length > 0);
    let highlightedText = text;
    
    searchWords.forEach(word => {
      const regex = new RegExp(`(${word})`, 'gi');
      highlightedText = highlightedText.replace(regex, '<mark class="bg-yellow-400/30 text-yellow-200 px-1 rounded">$1</mark>');
    });
    
    return highlightedText;
  };

  // 알림 추가




  const handleStartupClick = (startup) => {
    setSelectedStartup(startup);
    setShowDetailModal(true);
  };

  const toggleCompare = (startup) => {
    if (compareList.find(item => item.id === startup.id)) {
      setCompareList(prev => prev.filter(item => item.id !== startup.id));
    } else if (compareList.length < 3) {
      setCompareList(prev => [...prev, startup]);
    }
  };

  const getProbabilityColor = (probability) => {
    if (probability >= 80) return "bg-green-500";
    if (probability >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return "방금 전";
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    return `${Math.floor(hours / 24)}일 전`;
  };

  // 로컬 스토리지에서 즐겨찾기와 검색 히스토리 로드
  useEffect(() => {
    try {
      const savedSearchHistory = localStorage.getItem('searchHistory');
      if (savedSearchHistory) {
        const parsedHistory = JSON.parse(savedSearchHistory);
        if (Array.isArray(parsedHistory)) {
          setSearchHistory(parsedHistory);
        }
      }
      
      // 검색 기록 자동 정리
      cleanupOldSearchHistory();
    } catch (error) {
      console.error('검색 기록 로드 중 오류:', error);
      localStorage.removeItem('searchHistory');
      setSearchHistory([]);
    }
    
    // 사용자 로그인 상태 복원
    const savedIsLoggedIn = localStorage.getItem('isLoggedIn');
    const savedUserProfile = localStorage.getItem('userProfile');
    
    if (savedIsLoggedIn === 'true' && savedUserProfile) {
      setIsLoggedIn(true);
      setUserProfile(JSON.parse(savedUserProfile));
    }
  }, []);

  // 검색어 변경 시 히스토리에 추가
  useEffect(() => {
    if (searchTerm && searchTerm.length > 2) {
      addToSearchHistory(searchTerm);
    }
  }, [searchTerm]);

  // 외부 클릭으로 검색 히스토리 드롭다운 닫기
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showSearchHistory && !event.target.closest('.search-container')) {
        setShowSearchHistory(false);
      }
      if (showUserAccount && !event.target.closest('.user-account-container')) {
        setShowUserAccount(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSearchHistory, showUserAccount]);

  // 차트 데이터 생성 함수들
  const generateChartData = () => {
    // 카테고리별 분포
    const categoryCount = {};
    const categoryProbability = {};
    
    startups.forEach(startup => {
      if (!categoryCount[startup.koreanCategory]) {
        categoryCount[startup.koreanCategory] = 0;
        categoryProbability[startup.koreanCategory] = [];
      }
      categoryCount[startup.koreanCategory]++;
      categoryProbability[startup.koreanCategory].push(startup.ipoProbability);
    });
    
    const categoryDistribution = Object.keys(categoryCount).map(category => ({
      name: category,
      count: categoryCount[category],
      avgProbability: Math.round(
        categoryProbability[category].reduce((a, b) => a + b, 0) / categoryProbability[category].length
      )
    }));
    
    // IPO 확률 분포
    const probabilityRanges = [
      { range: '60-69%', min: 60, max: 69, color: '#ef4444' },
      { range: '70-79%', min: 70, max: 79, color: '#f97316' },
      { range: '80-89%', min: 80, max: 89, color: '#eab308' },
      { range: '90-100%', min: 90, max: 100, color: '#22c55e' }
    ];
    
    const probabilityDistribution = probabilityRanges.map(range => ({
      name: range.range,
      count: startups.filter(s => s.ipoProbability >= range.min && s.ipoProbability <= range.max).length,
      color: range.color
    }));
    
    // 투자 단계별 분포
    const fundingCount = {};
    startups.forEach(startup => {
      fundingCount[startup.funding] = (fundingCount[startup.funding] || 0) + 1;
    });
    
    const fundingStageDistribution = Object.keys(fundingCount).map(stage => ({
      name: stage,
      count: fundingCount[stage]
    }));
    
    // 시간별 데이터 (최근 7일 시뮬레이션)
    const timeSeriesData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      timeSeriesData.push({
        date: date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }),
        newStartups: Math.floor(Math.random() * 5) + 1,
        avgProbability: Math.floor(Math.random() * 20) + 75
      });
    }
    
    setChartData({
      categoryDistribution,
      probabilityDistribution,
      fundingStageDistribution,
      timeSeriesData
    });
  };

  // 차트 토글
  const toggleCharts = () => {
    if (!showCharts) {
      generateChartData();
    }
    setShowCharts(!showCharts);
  };

  // 비교 분석 함수들
  const addToComparison = (startup) => {
    if (compareList.length >= 3) {
      alert('최대 3개까지만 비교할 수 있습니다');
      return;
    }
    
    if (compareList.find(item => item.id === startup.id)) {
      alert('이미 비교 목록에 있습니다');
      return;
    }
    
    setCompareList(prev => [...prev, startup]);
    console.log(`"${startup.koreanName}"을(를) 비교 목록에 추가했습니다`);
  };

  const removeFromComparison = (startupId) => {
    const startup = compareList.find(item => item.id === startupId);
    setCompareList(prev => prev.filter(item => item.id !== startupId));
    if (startup) {
      console.log(`"${startup.koreanName}"을(를) 비교 목록에서 제거했습니다`);
    }
  };

  const clearComparison = () => {
    setCompareList([]);
    console.log('비교 목록을 초기화했습니다');
  };

  const showComparisonAnalysis = () => {
    if (compareList.length < 2) {
      alert('최소 2개 이상의 스타트업을 선택해주세요');
      return;
    }
    setShowComparison(true);
    generateComparisonData();
  };

  const generateComparisonData = () => {
    const data = compareList.map(startup => ({
      name: startup.koreanName,
      ipoProbability: startup.ipoProbability,
      valuation: parseInt(startup.valuation.replace(/[^0-9]/g, '')),
      employees: startup.employees,
      founded: startup.founded,
      category: startup.koreanCategory
    }));
    setComparisonData(data);
  };

  // 투자 시뮬레이션 함수들
  const addToSimulationPortfolio = (startup) => {
    if (simulationPortfolio.find(item => item.id === startup.id)) {
      alert('이미 포트폴리오에 있습니다');
      return;
    }
    
    setSimulationPortfolio(prev => [...prev, startup]);
    console.log(`"${startup.koreanName}"을(를) 시뮬레이션 포트폴리오에 추가했습니다`);
  };

  const removeFromSimulationPortfolio = (startupId) => {
    const startup = simulationPortfolio.find(item => item.id === startupId);
    setSimulationPortfolio(prev => prev.filter(item => item.id !== startupId));
    if (startup) {
      console.log(`"${startup.koreanName}"을(를) 포트폴리오에서 제거했습니다`);
    }
  };

  const runSimulation = () => {
    if (simulationPortfolio.length === 0) {
      alert('포트폴리오에 스타트업을 추가해주세요');
      return;
    }

    const results = simulationPortfolio.map(startup => {
      const currentValuation = parseInt(startup.valuation.replace(/[^0-9]/g, ''));
      const investmentAmount = simulationInvestment / simulationPortfolio.length;
      const shares = investmentAmount / (currentValuation * 1000000); // 현재 가치로 주식 수 계산
      
      // IPO 성공 확률에 따른 결과 시뮬레이션
      const ipoSuccess = Math.random() * 100 < startup.ipoProbability;
      const ipoMultiplier = ipoSuccess ? (Math.random() * 5 + 2) : 0.5; // 성공 시 2-7배, 실패 시 0.5배
      const futureValuation = currentValuation * ipoMultiplier;
      const futureValue = shares * futureValuation * 1000000;
      const profit = futureValue - investmentAmount;
      const roi = (profit / investmentAmount) * 100;
      
      return {
        startup: startup,
        investmentAmount,
        shares,
        currentValuation,
        futureValuation,
        futureValue,
        profit,
        roi,
        ipoSuccess
      };
    });

    const totalInvestment = simulationInvestment;
    const totalFutureValue = results.reduce((sum, result) => sum + result.futureValue, 0);
    const totalProfit = totalFutureValue - totalInvestment;
    const totalRoi = (totalProfit / totalInvestment) * 100;
    const successCount = results.filter(result => result.ipoSuccess).length;

    setSimulationResults({
      results,
      totalInvestment,
      totalFutureValue,
      totalProfit,
      totalRoi,
      successCount,
      totalStartups: simulationPortfolio.length
    });

    console.log('투자 시뮬레이션이 완료되었습니다!');
  };

  const clearSimulation = () => {
    setSimulationPortfolio([]);
    setSimulationResults(null);
    console.log('시뮬레이션을 초기화했습니다');
  };

  // 고급 분석 리포트 함수들
  const generateAdvancedReport = (type) => {
    setReportType(type);
    
    const now = new Date();
    const reportDate = now.toLocaleDateString('ko-KR');
    
    let report = {
      generatedAt: reportDate,
      summary: '',
      keyInsights: [],
      recommendations: [],
      riskFactors: [],
      marketTrends: [],
      sectorAnalysis: {},
      dataPoints: {}
    };

    switch (type) {
      case 'market':
        report = generateMarketReport(report);
        break;
      case 'sector':
        report = generateSectorReport(report);
        break;
      case 'trend':
        report = generateTrendReport(report);
        break;
      case 'risk':
        report = generateRiskReport(report);
        break;
      default:
        report = generateMarketReport(report);
    }

    setReportData(report);
    setShowAdvancedReport(true);
    console.log('고급 분석 리포트가 생성되었습니다');
  };

  const generateMarketReport = (report) => {
    const totalStartups = startups.length;
    const avgIpoProbability = Math.round(startups.reduce((sum, s) => sum + s.ipoProbability, 0) / totalStartups);
    const highProbabilityCount = startups.filter(s => s.ipoProbability >= 80).length;
    const totalValuation = startups.reduce((sum, s) => sum + parseInt(s.valuation.replace(/[^0-9]/g, '')), 0);

    report.summary = `전체 ${totalStartups}개 스타트업 분석 결과, 평균 IPO 확률은 ${avgIpoProbability}%이며, 고확률(80%+) 스타트업은 ${highProbabilityCount}개입니다.`;
    
    report.keyInsights = [
      `평균 IPO 확률: ${avgIpoProbability}%`,
      `고확률 스타트업 비율: ${Math.round(highProbabilityCount / totalStartups * 100)}%`,
      `총 기업가치: $${totalValuation}B`,
      `가장 활발한 섹터: ${getMostActiveSector()}`,
      `평균 설립연도: ${getAverageFoundedYear()}`
    ];

    report.recommendations = [
      'AI/ML 섹터에 집중 투자 권장',
      'Series C 이상 단계 기업 우선 고려',
      'IPO 확률 80% 이상 기업 위주 포트폴리오 구성',
      '분기별 리밸런싱 권장'
    ];

    report.riskFactors = [
      '시장 변동성 증가',
      '금리 상승 영향',
      '규제 환경 변화',
      '경쟁 심화'
    ];

    return report;
  };

  const generateSectorReport = (report) => {
    const sectorData = {};
    startups.forEach(startup => {
      if (!sectorData[startup.koreanCategory]) {
        sectorData[startup.koreanCategory] = {
          count: 0,
          totalProbability: 0,
          totalValuation: 0,
          startups: []
        };
      }
      sectorData[startup.koreanCategory].count++;
      sectorData[startup.koreanCategory].totalProbability += startup.ipoProbability;
      sectorData[startup.koreanCategory].totalValuation += parseInt(startup.valuation.replace(/[^0-9]/g, ''));
      sectorData[startup.koreanCategory].startups.push(startup);
    });

    report.sectorAnalysis = sectorData;
    report.summary = '섹터별 상세 분석 결과입니다.';

    Object.keys(sectorData).forEach(sector => {
      const data = sectorData[sector];
      const avgProbability = Math.round(data.totalProbability / data.count);
      report.keyInsights.push(`${sector}: ${data.count}개 기업, 평균 IPO 확률 ${avgProbability}%`);
    });

    return report;
  };

  const generateTrendReport = (report) => {
    const trends = [
      { trend: 'AI/ML 기업 IPO 확률 상승', change: '+15%', period: '최근 6개월' },
      { trend: 'FinTech 섹터 성장 둔화', change: '-8%', period: '최근 3개월' },
      { trend: 'Series C 이상 기업 증가', change: '+25%', period: '최근 1년' },
      { trend: '평균 기업가치 상승', change: '+12%', period: '최근 6개월' }
    ];

    report.marketTrends = trends;
    report.summary = '시장 트렌드 분석 결과입니다.';

    trends.forEach(trend => {
      report.keyInsights.push(`${trend.trend}: ${trend.change} (${trend.period})`);
    });

    return report;
  };

  const generateRiskReport = (report) => {
    const riskFactors = [
      { factor: 'IPO 확률 70% 미만', count: startups.filter(s => s.ipoProbability < 70).length, risk: '높음' },
      { factor: 'Series A 이하 단계', count: startups.filter(s => s.funding.includes('Seed') || s.funding.includes('Series A')).length, risk: '중간' },
      { factor: '설립 3년 미만', count: startups.filter(s => 2024 - s.founded < 3).length, risk: '높음' },
      { factor: '경쟁사 다수', count: startups.filter(s => s.competitors.length > 2).length, risk: '중간' }
    ];

    report.riskFactors = riskFactors;
    report.summary = '리스크 분석 결과입니다.';

    riskFactors.forEach(risk => {
      report.keyInsights.push(`${risk.factor}: ${risk.count}개 기업 (리스크: ${risk.risk})`);
    });

    return report;
  };

  const getMostActiveSector = () => {
    const sectorCount = {};
    startups.forEach(startup => {
      sectorCount[startup.koreanCategory] = (sectorCount[startup.koreanCategory] || 0) + 1;
    });
    return Object.keys(sectorCount).reduce((a, b) => sectorCount[a] > sectorCount[b] ? a : b);
  };

  const getAverageFoundedYear = () => {
    const avgYear = Math.round(startups.reduce((sum, s) => sum + s.founded, 0) / startups.length);
    return avgYear;
  };

  // 사용자 계정 시스템 함수들
  const handleLogin = (e) => {
    e.preventDefault();
    if (authForm.email && authForm.password) {
      // 실제로는 서버 API 호출
      const mockUser = {
        name: authForm.name || '사용자',
        email: authForm.email,
        subscription: 'free',
        joinDate: new Date().toLocaleDateString('ko-KR'),
        lastLogin: new Date().toLocaleDateString('ko-KR'),
        preferences: {
          notifications: true,
          emailAlerts: false,
          theme: 'dark',
          language: 'ko'
        },
        portfolio: {
          totalInvestments: 0,
          totalValue: 0,
          totalReturn: 0,
          watchlist: [],
          investmentHistory: []
        }
      };
      
      setUserProfile(mockUser);
      setIsLoggedIn(true);
      setShowLoginModal(false);
      setAuthForm({ email: '', password: '', name: '' });
      // 로컬 스토리지에 저장
      localStorage.setItem('userProfile', JSON.stringify(mockUser));
      localStorage.setItem('isLoggedIn', 'true');
    } else {
      alert('이메일과 비밀번호를 입력해주세요');
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (authForm.email && authForm.password && authForm.name) {
      const newUser = {
        name: authForm.name,
        email: authForm.email,
        subscription: 'free',
        joinDate: new Date().toLocaleDateString('ko-KR'),
        lastLogin: new Date().toLocaleDateString('ko-KR'),
        preferences: {
          notifications: true,
          emailAlerts: false,
          theme: 'dark',
          language: 'ko'
        },
        portfolio: {
          totalInvestments: 0,
          totalValue: 0,
          totalReturn: 0,
          watchlist: [],
          investmentHistory: []
        }
      };
      
      setUserProfile(newUser);
      setIsLoggedIn(true);
      setShowSignupModal(false);
      setAuthForm({ email: '', password: '', name: '' });
      // 로컬 스토리지에 저장
      localStorage.setItem('userProfile', JSON.stringify(newUser));
      localStorage.setItem('isLoggedIn', 'true');
    } else {
      alert('모든 필드를 입력해주세요');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserProfile({
      name: '',
      email: '',
      subscription: 'free',
      joinDate: '',
      lastLogin: '',
      preferences: {
        notifications: true,
        emailAlerts: false,
        theme: 'dark',
        language: 'ko'
      },
      portfolio: {
        totalInvestments: 0,
        totalValue: 0,
        totalReturn: 0,
        watchlist: [],
        investmentHistory: []
      }
    });
    setShowUserAccount(false);
    
    // 로컬 스토리지에서 제거
    localStorage.removeItem('userProfile');
    localStorage.removeItem('isLoggedIn');
    
    console.log('로그아웃되었습니다');
  };

  const updateUserPreferences = (key, value) => {
    setUserProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }));
    
    // 로컬 스토리지 업데이트
    const updatedProfile = {
      ...userProfile,
      preferences: {
        ...userProfile.preferences,
        [key]: value
      }
    };
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    
    console.log('설정이 업데이트되었습니다');
  };

  const addToWatchlist = (startup) => {
    if (!isLoggedIn) {
      alert('로그인이 필요합니다');
      return;
    }
    
    const updatedProfile = {
      ...userProfile,
      portfolio: {
        ...userProfile.portfolio,
        watchlist: [...userProfile.portfolio.watchlist, startup.id]
      }
    };
    
    setUserProfile(updatedProfile);
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    console.log(`"${startup.koreanName}"을(를) 관심목록에 추가했습니다`);
  };

  const removeFromWatchlist = (startupId) => {
    const updatedProfile = {
      ...userProfile,
      portfolio: {
        ...userProfile.portfolio,
        watchlist: userProfile.portfolio.watchlist.filter(id => id !== startupId)
      }
    };
    
    setUserProfile(updatedProfile);
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    console.log('관심목록에서 제거했습니다');
  };

  // 실시간 업데이트 클릭 핸들러
  const handleUpdateClick = (update) => {
    // 업데이트 메시지에서 스타트업 이름 추출
    const startupName = update.message.match(/"([^"]+)"/)?.[1];
    
    if (startupName) {
      // 스타트업 이름으로 검색
      const startup = startups.find(s => 
        s.koreanName.includes(startupName) || 
        s.name.toLowerCase().includes(startupName.toLowerCase())
      );
      
      if (startup) {
        // 해당 스타트업으로 스크롤
        setSelectedStartup(startup);
        setShowDetailModal(true);
        
        // 스크롤을 해당 스타트업 카드로 이동
        const startupElement = document.querySelector(`[data-startup-id="${startup.id}"]`);
        if (startupElement) {
          startupElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f2c] to-[#02050f] text-white">
      {/* Clean Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              className="text-2xl font-bold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer px-2 py-1 rounded hover:bg-blue-400/10"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('NextUnicorn 로고 클릭됨 - 홈으로 이동');
                try {
                  navigate('/');
                  console.log('navigate 함수 호출 완료');
                } catch (error) {
                  console.error('navigate 오류:', error);
                  // fallback: window.location 사용
                  window.location.href = '/';
                }
              }}
            >
              NextUnicorn
            </button>
            
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="스타트업명, 카테고리, 위치, 투자자 등으로 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setShowSearchHistory(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchTerm.trim()) {
                      addToSearchHistory(searchTerm.trim());
                      setShowSearchHistory(false);
                    }
                  }}
                  className="w-full bg-gray-800/50 text-white px-4 py-3 rounded-xl border border-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                )}
                
                {/* 검색 히스토리 드롭다운 */}
                {showSearchHistory && (
                  <div className="absolute top-full left-0 right-0 bg-gray-800/95 backdrop-blur-sm border border-gray-700 rounded-xl mt-2 z-50 max-h-60 overflow-y-auto shadow-2xl">
                    {searchHistory.length > 0 ? (
                      <>
                        {/* 검색 기록 통계 */}
                        <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-700">
                          총 {searchHistory.length}개의 검색 기록
                        </div>
                        
                        {searchHistory.map((term, index) => (
                          <div
                            key={`search-${term}-${index}`}
                            className="w-full px-4 py-3 hover:bg-gray-700/50 text-gray-300 flex items-center justify-between transition-colors"
                          >
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (e.stopImmediatePropagation) {
                                  e.stopImmediatePropagation();
                                }
                                console.log('🔴 검색어 선택:', term);
                                selectSearchTerm(term);
                                setShowSearchHistory(false);
                              }}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                              className="flex items-center space-x-3 flex-1 text-left hover:bg-gray-600/30 transition-colors cursor-pointer"
                              style={{ userSelect: 'none', pointerEvents: 'auto' }}
                            >
                              <span className="text-blue-400">🔍</span>
                              <span>{term}</span>
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (e.stopImmediatePropagation) {
                                  e.stopImmediatePropagation();
                                }
                                console.log('🔴 개별 검색어 삭제 버튼 클릭됨:', term);
                                console.log('🔴 현재 인덱스:', index);
                                console.log('🔴 현재 검색 기록:', searchHistory);
                                
                                // 즉시 상태 업데이트
                                const newHistory = searchHistory.filter((_, i) => i !== index);
                                console.log('🔴 필터링 후 검색 기록:', newHistory);
                                
                                // localStorage 업데이트
                                try {
                                  localStorage.setItem('searchHistory', JSON.stringify(newHistory));
                                  console.log('🔴 localStorage 업데이트 완료');
                                } catch (error) {
                                  console.error('🔴 localStorage 저장 실패:', error);
                                }
                                
                                // React 상태 업데이트
                                setSearchHistory(newHistory);
                                
                                // 드롭다운 닫기 방지
                                setTimeout(() => {
                                  setShowSearchHistory(false);
                                }, 100);
                              }}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                console.log('🔴 개별 삭제 마우스 다운:', term);
                              }}
                              onTouchStart={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                console.log('🔴 개별 삭제 터치 시작:', term);
                              }}
                              className="text-red-400 hover:text-red-300 text-sm px-2 py-1 rounded hover:bg-red-500/20 transition-colors cursor-pointer z-50 relative"
                              style={{ userSelect: 'none', pointerEvents: 'auto' }}
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </>
                    ) : (
                      <div className="px-4 py-3 text-gray-400 text-sm">
                        검색 기록이 없습니다
                      </div>
                    )}
                    
                    {/* 검색 기록 삭제 버튼 - 항상 표시 */}
                    <div className="border-t border-gray-700">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (e.stopImmediatePropagation) {
                            e.stopImmediatePropagation();
                          }
                          console.log('🔴 전체 검색 기록 삭제 버튼 클릭됨');
                          console.log('🔴 현재 검색 기록 개수:', searchHistory.length);
                          
                          // 즉시 localStorage 삭제
                          try {
                            localStorage.removeItem('searchHistory');
                            console.log('🔴 localStorage 삭제 완료');
                          } catch (error) {
                            console.error('🔴 localStorage 삭제 실패:', error);
                          }
                          
                          // React 상태 즉시 업데이트
                          setSearchHistory([]);
                          console.log('🔴 React 상태 업데이트 완료');
                          
                          // 드롭다운 닫기
                          setShowSearchHistory(false);
                        }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          console.log('🔴 전체 삭제 마우스 다운');
                        }}
                        onTouchStart={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          console.log('🔴 전체 삭제 터치 시작');
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-700/50 text-red-400 text-sm transition-colors cursor-pointer select-none z-50 relative"
                        style={{ userSelect: 'none', pointerEvents: 'auto' }}
                      >
                        {searchHistory.length > 0 ? '🗑️ 검색 기록 삭제' : '🗑️ 검색 기록 초기화'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <div className={`w-2 h-2 rounded-full animate-pulse ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
                <span>{isConnected ? '실시간' : '오프라인'}</span>
                <span className="text-blue-400">•</span>
                <span>{startups.length.toLocaleString()}개 스타트업</span>
                {realTimeUpdates.length > 0 && (
                  <>
                    <span className="text-blue-400">•</span>
                    <span className="text-yellow-400">{realTimeUpdates.length}개 업데이트</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 p-6 rounded-2xl border border-blue-500/20 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-400 text-sm font-medium">분석 중인 스타트업</p>
                <p className="text-3xl font-bold text-white mt-1">{startups.length}</p>
              </div>
              <div className="text-blue-400 text-2xl">📊</div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 p-6 rounded-2xl border border-green-500/20 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-sm font-medium">평균 IPO 확률</p>
                <p className="text-3xl font-bold text-white mt-1">
                  {Math.round(startups.reduce((sum, s) => sum + s.ipoProbability, 0) / startups.length)}%
                </p>
              </div>
              <div className="text-green-400 text-2xl">📈</div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-500/20 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-400 text-sm font-medium">고확률 스타트업</p>
                <p className="text-3xl font-bold text-white mt-1">
                  {startups.filter(s => s.ipoProbability >= 80).length}
                </p>
              </div>
              <div className="text-yellow-400 text-2xl">⭐</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 mb-8">
          <h3 className="text-lg font-semibold mb-4 text-white">필터</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">카테고리</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              >
                <option value="">모든 카테고리</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">IPO 확률</label>
              <select
                value={selectedProbability}
                onChange={(e) => setSelectedProbability(e.target.value)}
                className="w-full bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              >
                <option value="">모든 확률</option>
                <option value="high">높음 (80%+)</option>
                <option value="medium">보통 (60-79%)</option>
                <option value="low">낮음 (60% 미만)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">설립 연도</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              >
                <option value="">모든 연도</option>
                <option value="2024">2024년</option>
                <option value="2023">2023년</option>
                <option value="2022">2022년</option>
                <option value="2021">2021년</option>
                <option value="2020">2020년</option>
                <option value="2019">2019년</option>
                <option value="2018">2018년</option>
                <option value="2017">2017년</option>
                <option value="2016">2016년</option>
                <option value="2015">2015년</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">투자 단계</label>
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="w-full bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              >
                <option value="">모든 단계</option>
                <option value="Seed">Seed</option>
                <option value="Series A">Series A</option>
                <option value="Series B">Series B</option>
                <option value="Series C">Series C</option>
                <option value="Series D">Series D</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">지역</label>
              <input
                type="text"
                placeholder="지역명 입력 (예: 서울, San Francisco, Boston)"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">기업가치 범위</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="최소 (M)"
                  value={minValuation}
                  onChange={(e) => setMinValuation(e.target.value)}
                  className="flex-1 bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <span className="text-gray-400 self-center">~</span>
                <input
                  type="number"
                  placeholder="최대 (M)"
                  value={maxValuation}
                  onChange={(e) => setMaxValuation(e.target.value)}
                  className="flex-1 bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex justify-between items-center">
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500/20"
            >
              🔧 필터 초기화
            </button>
            
            <div className="text-sm text-gray-400">
              {filteredStartups.length.toLocaleString()}개 스타트업 표시 중
            </div>
          </div>
        </div>

        {/* 모바일 최적화 뷰 */}
        <MobileOptimizedView 
          startups={startups}
          onStartupSelect={(startup) => {
            setSelectedStartup(startup);
            setShowDetailModal(true);
          }}
        />



        {/* Compare Mode Display */}
        {compareMode && (
          <div className="bg-blue-900/20 border border-blue-500 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-blue-400 text-xl">⚖️</span>
                <span className="font-semibold">비교 모드</span>
                <span className="text-gray-400 ml-2">({compareList.length}/3 선택됨)</span>
              </div>
              <div className="flex space-x-2">
                {compareList.length >= 2 && (
                  <button
                    onClick={showComparisonAnalysis}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                  >
                    비교 분석 보기
                  </button>
                )}
                <button
                  onClick={clearComparison}
                  className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
                >
                  목록 초기화
                </button>
              </div>
            </div>
            
            {compareList.length === 0 ? (
              <div className="text-center py-4 text-gray-400">
                <p>스타트업을 선택하여 비교 목록에 추가하세요</p>
                <p className="text-sm mt-1">최대 3개까지 비교 가능합니다</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {compareList.map((startup) => (
                  <div key={startup.id} className="bg-gray-700/50 p-3 rounded border border-gray-600">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium text-sm">{startup.koreanName}</h4>
                        <p className="text-xs text-gray-400">{startup.koreanCategory}</p>
                      </div>
                      <button
                        onClick={() => removeFromComparison(startup.id)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="text-xs text-gray-300">
                      <div>IPO 확률: {startup.ipoProbability}%</div>
                      <div>기업가치: {startup.valuation}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Search Results Display */}
        {searchTerm && (
          <div className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 backdrop-blur-sm p-4 rounded-2xl border border-blue-500/20 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-blue-400">🔍</span>
                <span className="font-semibold text-white">검색 결과</span>
                <span className="text-gray-300 ml-2">({filteredStartups.length.toLocaleString()}개)</span>
              </div>
              <button 
                onClick={() => setSearchTerm("")}
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                초기화
              </button>
            </div>
          </div>
        )}



        {/* Startup List */}
        <div className="space-y-4">
          {filteredStartups.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-2xl font-semibold mb-3 text-white">검색 결과가 없습니다</h3>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                {searchTerm ? `"${searchTerm}"에 대한 검색 결과가 없습니다.` : "표시할 스타트업이 없습니다."}
              </p>
              <div className="text-xs text-gray-500 mb-4">
                디버그: startups={startups.length}, fallback={fallbackStartups.length}, searchTerm="{searchTerm}"
              </div>
              
              {/* 검색 팁 */}
              {searchTerm && (
                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 mb-6 max-w-2xl mx-auto">
                  <h4 className="text-lg font-semibold text-white mb-4">💡 검색 팁</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                    <div>
                      <p className="font-medium text-blue-400 mb-2">스타트업명으로 검색</p>
                      <p>예: "강남", "디지털", "테크"</p>
                    </div>
                    <div>
                      <p className="font-medium text-green-400 mb-2">카테고리로 검색</p>
                      <p>예: "AI", "핀테크", "헬스테크"</p>
                    </div>
                    <div>
                      <p className="font-medium text-yellow-400 mb-2">위치로 검색</p>
                      <p>예: "서울", "부산", "대구"</p>
                    </div>
                    <div>
                      <p className="font-medium text-purple-400 mb-2">투자자로 검색</p>
                      <p>예: "IBK", "Bessemer", "벤처스"</p>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-gray-700/50 rounded-lg">
                    <p className="text-xs text-gray-400">
                      💡 <strong>팁:</strong> 여러 단어를 공백으로 구분하여 검색하면 더 정확한 결과를 얻을 수 있습니다.
                    </p>
                  </div>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("");
                    setSelectedProbability("");
                  }}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 py-3 rounded-xl text-white font-medium transition-all duration-200 transform hover:scale-105"
                >
                  모든 필터 초기화
                </button>
                <button 
                  onClick={() => setSearchTerm("")}
                  className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 px-8 py-3 rounded-xl text-white font-medium transition-all duration-200 transform hover:scale-105"
                >
                  검색어만 지우기
                </button>
              </div>
            </div>
          ) : (
            <>
              {displayedStartups.map((startup) => (
                <div 
                  key={startup.id} 
                  data-startup-id={startup.id}
                  className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 hover:border-blue-500/50 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
                  onClick={() => handleStartupClick(startup)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-bold text-white" 
                                dangerouslySetInnerHTML={{ __html: highlightSearchTerm(startup.koreanName) }}>
                            </h3>
                            <span className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 text-blue-400 text-xs px-3 py-1 rounded-full border border-blue-500/30"
                                  dangerouslySetInnerHTML={{ __html: highlightSearchTerm(startup.koreanCategory) }}>
                            </span>
                          </div>
                          <p className="text-gray-300 text-sm leading-relaxed" 
                             dangerouslySetInnerHTML={{ __html: highlightSearchTerm(startup.koreanDescription) }}>
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {/* 스토리텔링 버튼 */}
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedStartupForStory(startup);
                              setShowStorytelling(true);
                            }}
                            className="text-xl text-purple-400 hover:text-purple-300 transition-all duration-200 hover:scale-110"
                            title="성장 스토리 보기"
                          >
                            📖
                          </button>
                          
                          {/* 뉴스 분석 버튼 */}
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedStartupForNews(startup);
                              setShowNewsAnalysis(true);
                            }}
                            className="text-xl text-pink-400 hover:text-pink-300 transition-all duration-200 hover:scale-110"
                            title="뉴스 감정 분석"
                          >
                            📰
                          </button>
                          
                          {/* 실시간 경매 버튼 */}
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedStartupForAuction(startup);
                              setShowAuction(true);
                            }}
                            className="text-xl text-orange-400 hover:text-orange-300 transition-all duration-200 hover:scale-110"
                            title="실시간 경매 참여"
                          >
                            🎯
                          </button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-400">🏢</span>
                          <span className="text-gray-300">{startup.founded}년 설립</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-400">📍</span>
                          <span className="text-gray-300">{startup.koreanLocation}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-400">💰</span>
                          <span className="text-gray-300">{startup.funding}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-400">💎</span>
                          <span className="text-gray-300">{startup.valuation}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right ml-6">
                      <div className="text-3xl font-bold text-blue-400 mb-3">
                        {startup.ipoProbability}%
                      </div>
                      <div className="w-32 bg-gray-700/50 rounded-full h-3 mb-2 overflow-hidden">
                        <div 
                          className={`h-3 rounded-full transition-all duration-500 ${getProbabilityColor(startup.ipoProbability)}`}
                          style={{width: `${startup.ipoProbability}%`}}
                        ></div>
                      </div>
                      <div className="text-sm text-gray-400 font-medium">IPO 확률</div>
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoadingMore && (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></div>
                  <p className="mt-4 text-gray-400 font-medium">더 많은 스타트업을 로딩 중...</p>
                </div>
              )}
              {!hasMore && displayedStartups.length > 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-400">모든 스타트업을 불러왔습니다</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Insight Section */}
        <div className="mt-12 bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <h3 className="text-2xl font-bold mb-6">주간 인사이트</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold mb-3">주요 IPO 소식</h4>
              <div className="space-y-3">
                <div className="bg-gray-700 p-3 rounded-lg">
                  <div className="font-semibold">Stripe IPO 준비 중</div>
                  <div className="text-sm text-gray-400">2024년 상반기 상장 예정, 기업가치 $95B</div>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg">
                  <div className="font-semibold">SpaceX 상장 가능성</div>
                  <div className="text-sm text-gray-400">Starlink 사업부 분사 후 IPO 검토 중</div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3">AI 예측 해석</h4>
              <div className="space-y-3">
                <div className="bg-gray-700 p-3 rounded-lg">
                  <div className="font-semibold">HealthPlus (80% 확률)</div>
                  <div className="text-sm text-gray-400">FDA 승인과 주요 병원 파트너십으로 IPO 확률 상승</div>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg">
                  <div className="font-semibold">TechFlow (85% 확률)</div>
                  <div className="text-sm text-gray-400">대기업 계약과 AI 기술 혁신으로 높은 평가</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 인터랙티브 차트 섹션 */}
        {showCharts && (
          <div className="bg-gray-800/30 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold mb-6">데이터 시각화</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* 카테고리별 분포 파이 차트 */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <h4 className="text-lg font-medium mb-4">카테고리별 분포</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData.categoryDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {chartData.categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(${index * 30}, 70%, 60%)`} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* IPO 확률 분포 바 차트 */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <h4 className="text-lg font-medium mb-4">IPO 확률 분포</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData.probabilityDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* 투자 단계별 분포 */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <h4 className="text-lg font-medium mb-4">투자 단계별 분포</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData.fundingStageDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              {/* 시간별 트렌드 */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <h4 className="text-lg font-medium mb-4">최근 7일 트렌드</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={chartData.timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="newStartups" stackId="1" stroke="#8884d8" fill="#8884d8" />
                    <Area type="monotone" dataKey="avgProbability" stackId="2" stroke="#82ca9d" fill="#82ca9d" />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="text-sm text-gray-400 mt-2">
                  파란색: 새 스타트업 수, 초록색: 평균 IPO 확률
                </div>
              </div>
            </div>
            
            {/* 카테고리별 평균 IPO 확률 */}
            <div className="bg-gray-700/50 p-4 rounded-lg">
              <h4 className="text-lg font-medium mb-4">카테고리별 평균 IPO 확률</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData.categoryDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="avgProbability" fill="#ffc658" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      {/* Detail Info Modal */}
      {showDetailModal && selectedStartup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* 헤더 */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center space-x-3 mb-1">
                  <h2 className="text-2xl font-bold text-white">{selectedStartup.name}</h2>
                  <span className="px-2 py-1 bg-blue-600 text-white rounded text-sm">
                    {selectedStartup.koreanCategory}
                  </span>
                </div>
                <p className="text-gray-400">{selectedStartup.koreanDescription}</p>
              </div>
              <button 
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-6">
              {/* IPO 확률 분석 */}
              <div className="bg-gray-700 p-4 rounded">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">IPO 확률 분석</h3>
                  <div className="text-3xl font-bold text-blue-400">{selectedStartup.ipoProbability}%</div>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-3 mb-2">
                  <div 
                    className={`h-3 rounded-full ${getProbabilityColor(selectedStartup.ipoProbability)}`}
                    style={{width: `${selectedStartup.ipoProbability}%`}}
                  ></div>
                </div>
                <div className="text-sm text-gray-300">
                  {selectedStartup.ipoProbability >= 80 ? "매우 높은 IPO 가능성" :
                   selectedStartup.ipoProbability >= 60 ? "높은 IPO 가능성" :
                   "IPO 가능성 보통"}
                </div>
              </div>

              {/* 기본 정보 */}
              <div className="bg-gray-700 p-4 rounded">
                <h3 className="text-lg font-semibold mb-3 text-white">기본 정보</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-gray-400">설립:</span> {selectedStartup.founded}년</div>
                  <div><span className="text-gray-400">위치:</span> {selectedStartup.koreanLocation}</div>
                  <div><span className="text-gray-400">기업 가치:</span> {selectedStartup.valuation}</div>
                  <div><span className="text-gray-400">투자 단계:</span> {selectedStartup.funding}</div>
                  <div><span className="text-gray-400">직원 수:</span> {selectedStartup.employees}명</div>
                  <div><span className="text-gray-400">최근 투자:</span> {selectedStartup.lastFunding}</div>
                </div>
              </div>

              {/* 투자자 */}
              <div className="bg-gray-700 p-4 rounded">
                <h3 className="text-lg font-semibold mb-3 text-white">투자자</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedStartup.investors.map((investor, index) => (
                    <span key={index} className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      {investor}
                    </span>
                  ))}
                </div>
              </div>

              {/* 경쟁사 */}
              <div className="bg-gray-700 p-4 rounded">
                <h3 className="text-lg font-semibold mb-3 text-white">🏆 주요 경쟁사</h3>
                <div className="space-y-3">
                  {selectedStartup.competitors.map((competitor, index) => {
                    // 경쟁사가 객체인지 문자열인지 확인
                    const competitorInfo = typeof competitor === 'object' ? competitor : {
                      name: competitor,
                      marketShare: `${Math.floor(Math.random() * 30) + 5}%`,
                      employees: `${Math.floor(Math.random() * 5000) + 500}명`,
                      funding: `$${Math.floor(Math.random() * 1000) + 100}M`,
                      founded: `${Math.floor(Math.random() * 10) + 2010}년`,
                      threatLevel: Math.random() > 0.5 ? '높은 위협' : Math.random() > 0.3 ? '중간 위협' : '낮은 위협'
                    };
                    
                    return (
                      <div key={index} className="bg-gray-600 p-3 rounded-lg border-l-4 border-red-500">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-white">{competitorInfo.name}</h4>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            competitorInfo.threatLevel === '높은 위협' ? 'bg-red-600 text-white' :
                            competitorInfo.threatLevel === '중간 위협' ? 'bg-yellow-600 text-white' :
                            'bg-green-600 text-white'
                          }`}>
                            {competitorInfo.threatLevel}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                          <div>시장 점유율: {competitorInfo.marketShare}</div>
                          <div>자금 조달: {competitorInfo.funding}</div>
                          <div>직원 수: {competitorInfo.employees}</div>
                          <div>설립: {competitorInfo.founded}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>




            </div>
          </div>
        </div>
      )}
      {/* 알림 패널 */}

      
      {/* 비교 분석 결과 */}
      {showComparison && comparisonData.length > 0 && (
        <div className="bg-purple-900/20 border border-purple-500 p-6 rounded-lg mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <span className="text-purple-400 text-xl">📊</span>
              <h3 className="text-xl font-semibold">비교 분석 결과</h3>
            </div>
            <button
              onClick={() => setShowComparison(false)}
              className="text-purple-400 hover:text-purple-300"
            >
              ✕
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* IPO 확률 비교 */}
            <div className="bg-gray-700/50 p-4 rounded-lg">
              <h4 className="text-lg font-medium mb-4">IPO 확률 비교</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="ipoProbability" fill="#a855f7" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            {/* 기업가치 비교 */}
            <div className="bg-gray-700/50 p-4 rounded-lg">
              <h4 className="text-lg font-medium mb-4">기업가치 비교 (Billion $)</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="valuation" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* 상세 비교 테이블 */}
          <div className="bg-gray-700/50 p-4 rounded-lg">
            <h4 className="text-lg font-medium mb-4">상세 비교</h4>
            <div className="mobile-table-scroll overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="text-left py-2">기업명</th>
                    <th className="text-left py-2">카테고리</th>
                    <th className="text-left py-2">설립연도</th>
                    <th className="text-left py-2">직원수</th>
                    <th className="text-left py-2">IPO 확률</th>
                    <th className="text-left py-2">기업가치</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-600">
                      <td className="py-2 font-medium">{item.name}</td>
                      <td className="py-2">{item.category}</td>
                      <td className="py-2">{item.founded}</td>
                      <td className="py-2">{item.employees}명</td>
                      <td className="py-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          item.ipoProbability >= 80 ? 'bg-green-600' :
                          item.ipoProbability >= 70 ? 'bg-yellow-600' :
                          'bg-red-600'
                        }`}>
                          {item.ipoProbability}%
                        </span>
                      </td>
                      <td className="py-2">${item.valuation}B</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* 분석 인사이트 */}
          <div className="mt-6 p-4 bg-blue-900/20 border border-blue-500 rounded-lg">
            <h4 className="text-lg font-medium mb-3">AI 분석 인사이트</h4>
            <div className="space-y-2 text-sm text-gray-300">
              {comparisonData.length >= 2 && (
                <>
                  <p>• <strong>{comparisonData.reduce((a, b) => a.ipoProbability > b.ipoProbability ? a : b).name}</strong>이(가) 가장 높은 IPO 확률을 보입니다.</p>
                  <p>• <strong>{comparisonData.reduce((a, b) => a.valuation > b.valuation ? a : b).name}</strong>이(가) 가장 높은 기업가치를 가지고 있습니다.</p>
                  <p>• 평균 IPO 확률: <strong>{Math.round(comparisonData.reduce((sum, item) => sum + item.ipoProbability, 0) / comparisonData.length)}%</strong></p>
                  <p>• 투자 위험도: <strong>{comparisonData.some(item => item.ipoProbability < 70) ? '중간' : '낮음'}</strong></p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* 투자 시뮬레이션 섹션 */}
      {showSimulation && (
        <div className="bg-green-900/20 border border-green-500 p-6 rounded-lg mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <span className="text-green-400 text-xl">💰</span>
              <h3 className="text-xl font-semibold">투자 시뮬레이션</h3>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={runSimulation}
                disabled={simulationPortfolio.length === 0}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                시뮬레이션 실행
              </button>
              <button
                onClick={clearSimulation}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                초기화
              </button>
            </div>
          </div>
          
          {/* 투자 금액 설정 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              총 투자 금액: ${simulationInvestment.toLocaleString()}
            </label>
            <input
              type="range"
              min="1000"
              max="100000"
              step="1000"
              value={simulationInvestment}
              onChange={(e) => setSimulationInvestment(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>$1,000</span>
              <span>$100,000</span>
            </div>
          </div>
          
          {/* 포트폴리오 */}
          <div className="mb-6">
            <h4 className="text-lg font-medium mb-4">
              포트폴리오 ({simulationPortfolio.length}개 스타트업)
            </h4>
            {simulationPortfolio.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p>스타트업을 선택하여 포트폴리오에 추가하세요</p>
                <p className="text-sm mt-1">각 스타트업에 동일한 금액이 투자됩니다</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {simulationPortfolio.map((startup) => (
                  <div key={startup.id} className="bg-gray-700/50 p-3 rounded border border-gray-600">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h5 className="font-medium text-sm">{startup.koreanName}</h5>
                        <p className="text-xs text-gray-400">{startup.koreanCategory}</p>
                      </div>
                      <button
                        onClick={() => removeFromSimulationPortfolio(startup.id)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="text-xs text-gray-300">
                      <div>IPO 확률: {startup.ipoProbability}%</div>
                      <div>투자 금액: ${(simulationInvestment / simulationPortfolio.length).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* 시뮬레이션 결과 */}
          {simulationResults && (
            <div className="bg-gray-700/50 p-4 rounded-lg">
              <h4 className="text-lg font-medium mb-4">시뮬레이션 결과</h4>
              
              {/* 전체 결과 요약 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-600/50 rounded">
                  <div className="text-2xl font-bold text-green-400">
                    ${simulationResults.totalProfit.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-300">총 수익</div>
                </div>
                <div className="text-center p-3 bg-gray-600/50 rounded">
                  <div className="text-2xl font-bold text-blue-400">
                    {simulationResults.totalRoi.toFixed(1)}%
                  </div>
                  <div className="text-sm text-gray-300">총 ROI</div>
                </div>
                <div className="text-center p-3 bg-gray-600/50 rounded">
                  <div className="text-2xl font-bold text-yellow-400">
                    {simulationResults.successCount}/{simulationResults.totalStartups}
                  </div>
                  <div className="text-sm text-gray-300">IPO 성공</div>
                </div>
                <div className="text-center p-3 bg-gray-600/50 rounded">
                  <div className="text-2xl font-bold text-purple-400">
                    ${simulationResults.totalFutureValue.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-300">미래 가치</div>
                </div>
              </div>
              
              {/* 개별 결과 */}
              <div className="space-y-3">
                {simulationResults.results.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-600/30 rounded">
                    <div className="flex-1">
                      <div className="font-medium">{result.startup.koreanName}</div>
                      <div className="text-sm text-gray-400">
                        투자: ${result.investmentAmount.toLocaleString()} | 
                        수익: ${result.profit.toLocaleString()} | 
                        ROI: {result.roi.toFixed(1)}%
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs ${
                      result.ipoSuccess ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {result.ipoSuccess ? 'IPO 성공' : 'IPO 실패'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* 고급 분석 리포트 섹션 */}
      {showAdvancedReport && (
        <div className="bg-purple-900/20 border border-purple-500 p-6 rounded-lg mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <span className="text-purple-400 text-xl">📋</span>
              <h3 className="text-xl font-semibold">고급 분석 리포트</h3>
            </div>
            <div className="flex space-x-2">
              <select
                value={reportType}
                onChange={(e) => generateAdvancedReport(e.target.value)}
                className="px-3 py-1 bg-gray-700 text-white rounded text-sm"
              >
                <option value="market">시장 분석</option>
                <option value="sector">섹터 분석</option>
                <option value="trend">트렌드 분석</option>
                <option value="risk">리스크 분석</option>
              </select>
              <button
                onClick={() => generateAdvancedReport(reportType)}
                className="px-4 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700"
              >
                리포트 생성
              </button>
            </div>
          </div>
          
          {reportData ? (
            <div className="space-y-6">
              {/* 리포트 헤더 */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-medium">
                    {reportType === 'market' && '시장 종합 분석 리포트'}
                    {reportType === 'sector' && '섹터별 상세 분석 리포트'}
                    {reportType === 'trend' && '시장 트렌드 분석 리포트'}
                    {reportType === 'risk' && '리스크 분석 리포트'}
                  </h4>
                  <span className="text-sm text-gray-400">생성일: {reportData.generatedAt}</span>
                </div>
                <p className="text-gray-300">{reportData.summary}</p>
              </div>
              
              {/* 주요 인사이트 */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <h4 className="text-lg font-medium mb-3">주요 인사이트</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {reportData.keyInsights.map((insight, index) => (
                    <div key={index} className="flex items-center space-x-2 p-2 bg-gray-600/30 rounded">
                      <span className="text-blue-400">•</span>
                      <span className="text-sm">{insight}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* 투자 권장사항 */}
              {reportData.recommendations.length > 0 && (
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <h4 className="text-lg font-medium mb-3">투자 권장사항</h4>
                  <div className="space-y-2">
                    {reportData.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start space-x-2 p-2 bg-green-600/20 border border-green-500/30 rounded">
                        <span className="text-green-400 mt-1">✓</span>
                        <span className="text-sm">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* 리스크 요인 */}
              {reportData.riskFactors.length > 0 && (
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <h4 className="text-lg font-medium mb-3">리스크 요인</h4>
                  <div className="space-y-2">
                    {reportData.riskFactors.map((risk, index) => (
                      <div key={index} className="flex items-start space-x-2 p-2 bg-red-600/20 border border-red-500/30 rounded">
                        <span className="text-red-400 mt-1">⚠</span>
                        <span className="text-sm">
                          {typeof risk === 'string' ? risk : `${risk.factor}: ${risk.count}개 기업 (리스크: ${risk.risk})`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* 시장 트렌드 */}
              {reportData.marketTrends.length > 0 && (
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <h4 className="text-lg font-medium mb-3">시장 트렌드</h4>
                  <div className="space-y-3">
                    {reportData.marketTrends.map((trend, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-600/30 rounded">
                        <div>
                          <div className="font-medium">{trend.trend}</div>
                          <div className="text-sm text-gray-400">{trend.period}</div>
                        </div>
                        <span className={`px-2 py-1 rounded text-sm ${
                          trend.change.startsWith('+') ? 'bg-green-600' : 'bg-red-600'
                        }`}>
                          {trend.change}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* 섹터 분석 */}
              {Object.keys(reportData.sectorAnalysis).length > 0 && (
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <h4 className="text-lg font-medium mb-3">섹터별 분석</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(reportData.sectorAnalysis).map((sector) => {
                      const data = reportData.sectorAnalysis[sector];
                      const avgProbability = Math.round(data.totalProbability / data.count);
                      const avgValuation = Math.round(data.totalValuation / data.count);
                      return (
                        <div key={sector} className="p-3 bg-gray-600/30 rounded">
                          <h5 className="font-medium mb-2">{sector}</h5>
                          <div className="text-sm space-y-1">
                            <div>기업 수: {data.count}개</div>
                            <div>평균 IPO 확률: {avgProbability}%</div>
                            <div>평균 기업가치: ${avgValuation}B</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <p>리포트 유형을 선택하고 "리포트 생성" 버튼을 클릭하세요</p>
              <p className="text-sm mt-1">AI 기반 고급 분석 결과를 제공합니다</p>
            </div>
          )}
        </div>
      )}
      
      {/* 로그인 모달 */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="mobile-modal bg-gray-800 rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">로그인</h2>
              <button 
                onClick={() => setShowLoginModal(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  이메일
                </label>
                <input
                  type="email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  placeholder="이메일을 입력하세요"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  비밀번호
                </label>
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  placeholder="비밀번호를 입력하세요"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                로그인
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  setShowSignupModal(true);
                }}
                className="text-blue-400 hover:text-blue-300 text-sm"
              >
                계정이 없으신가요? 회원가입
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 회원가입 모달 */}
      {showSignupModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="mobile-modal bg-gray-800 rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">회원가입</h2>
              <button 
                onClick={() => setShowSignupModal(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  이름
                </label>
                <input
                  type="text"
                  value={authForm.name}
                  onChange={(e) => setAuthForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  placeholder="이름을 입력하세요"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  이메일
                </label>
                <input
                  type="email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  placeholder="이메일을 입력하세요"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  비밀번호
                </label>
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  placeholder="비밀번호를 입력하세요"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                회원가입
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <button
                onClick={() => {
                  setShowSignupModal(false);
                  setShowLoginModal(true);
                }}
                className="text-blue-400 hover:text-blue-300 text-sm"
              >
                이미 계정이 있으신가요? 로그인
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 실시간 상태 표시 */}
      <RealTimeStatus 
        isConnected={isConnected}
        lastUpdate={lastUpdate}
        realTimeUpdates={realTimeUpdates}
        onClearUpdates={clearRealTimeUpdates}
        onUpdateClick={handleUpdateClick}
      />
      
      {/* 데이터 동기화 상태 표시 */}
      <div className="fixed bottom-4 left-4 z-50">
        <DataSyncIndicator 
          isConnected={isConnected}
          lastUpdate={lastUpdate}
          onManualSync={loadInitialData}
        />
      </div>

      {/* 스타트업 스토리텔링 모달 */}
      {showStorytelling && selectedStartupForStory && (
        <StartupStorytelling
          startup={selectedStartupForStory}
          onClose={() => {
            setShowStorytelling(false);
            setSelectedStartupForStory(null);
          }}
        />
      )}

      {/* 뉴스 감정 분석 모달 */}
      {showNewsAnalysis && selectedStartupForNews && (
        <NewsSentimentAnalysis
          startup={selectedStartupForNews}
          onClose={() => {
            setShowNewsAnalysis(false);
            setSelectedStartupForNews(null);
          }}
        />
      )}

      {/* 실시간 경매 모달 */}
      {showAuction && selectedStartupForAuction && (
        <RealTimeAuction
          startup={selectedStartupForAuction}
          onClose={() => {
            setShowAuction(false);
            setSelectedStartupForAuction(null);
          }}
        />
      )}



      {/* 성능 최적화 모니터 */}
      <PerformanceOptimizer />
    </div>
  );
} 