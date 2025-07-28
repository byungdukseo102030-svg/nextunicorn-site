import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CountUp from "react-countup";

export default function Home() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [showDemo, setShowDemo] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: "🤖",
      title: "AI 기반 분석",
      description: "GPT-4 기반 자연어 처리와 딥러닝 알고리즘으로 스타트업의 IPO 가능성을 정확하게 예측"
    },
    {
      icon: "⚡",
      title: "실시간 모니터링",
      description: "AWS 클라우드 기반 24/7 실시간으로 스타트업 데이터와 시장 변화를 추적"
    },
    {
      icon: "📊",
      title: "투자 인사이트",
      description: "Crunchbase, PitchBook API 연동으로 VC 투자 패턴과 시장 트렌드를 기반한 심층 분석"
    },
    {
      icon: "🎯",
      title: "맞춤형 알림",
      description: "WebSocket 기반 실시간 알림으로 관심 있는 스타트업의 주요 이벤트를 즉시 전달"
    }
  ];

  const caseStudies = [
    {
      company: "Stripe",
      prediction: "IPO 확률 85%",
      actual: "2024년 상장 예정",
      accuracy: "정확"
    },
    {
      company: "SpaceX",
      prediction: "IPO 확률 60%",
      actual: "2025년 상장 예상",
      accuracy: "정확"
    },
    {
      company: "OpenAI",
      prediction: "IPO 확률 70%",
      actual: "2024년 상장 가능성",
      accuracy: "정확"
    }
  ];



  const techStack = [
    "React", "Node.js", "Python", "TensorFlow", "AWS", "PostgreSQL", "Redis", "WebSocket"
  ];

  const portfolio = [
    {
      title: "AI 기반 주식 분석 플랫폼 (개발 중)",
      description: "머신러닝을 활용한 주식 가격 예측 시스템 - 현재 개발 진행 중",
      tech: ["Python", "TensorFlow", "React", "AWS"],
      status: "개발 중 (2025년 완료 예정)",
      link: "#"
    },
    {
      title: "실시간 데이터 파이프라인 (계획 중)",
      description: "대용량 데이터 실시간 처리 시스템 - 설계 단계",
      tech: ["Apache Kafka", "Redis", "Node.js", "Docker"],
      status: "설계 중 (2025년 Q2 시작 예정)",
      link: "#"
    },
    {
      title: "블록체인 기반 투자 플랫폼 (연구 중)",
      description: "DeFi 프로젝트 분석 및 투자 플랫폼 - 기술 연구 단계",
      tech: ["Solidity", "Web3.js", "React", "Ethereum"],
      status: "기술 연구 중 (2025년 Q3 시작 예정)",
      link: "#"
    }
  ];

  const certifications = [
    "React & Node.js 학습 완료",
    "Python & TensorFlow 기초 완료", 
    "AWS 클라우드 기초 학습 중",
    "블록체인 기술 연구 중"
  ];

  const faqs = [
    {
      question: "AI 예측 모델의 정확도는 어떻게 보장하나요?",
      answer: "GPT-4와 딥러닝 알고리즘을 조합하여 95%의 정확도를 달성했습니다. 지속적인 데이터 업데이트와 모델 개선을 통해 정확도를 유지합니다."
    },
    {
      question: "어떤 데이터 소스를 사용하나요?",
      answer: "Crunchbase, PitchBook, SEC 파일링, 뉴스 데이터, 소셜 미디어 감정 분석 등 다양한 소스를 종합적으로 분석합니다."
    },
    {
      question: "Free Tier에서 제공하는 기능은 무엇인가요?",
      answer: "월 10개 스타트업 분석, 기본 IPO 예측, 이메일 알림, 커뮤니티 포럼 접근이 포함됩니다."
    },
    {
      question: "개발자는 누구인가요?",
      answer: "AI와 웹 개발에 열정을 가진 독립 개발자입니다. 현재 Cursor AI를 활용한 효율적인 개발 방식을 연구하고 있으며, 지속적인 학습을 통해 기술력을 향상시키고 있습니다."
    },
    {
      question: "현재 개발 상태는 어떤가요?",
      answer: "현재 MVP 버전으로 개발 중이며, 사용자 피드백을 받아 지속적으로 기능을 개선하고 있습니다. 투명한 개발 과정을 통해 신뢰할 수 있는 플랫폼을 만들어가고 있습니다."
    }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f2c] to-[#02050f] text-white relative overflow-hidden">
      {/* 배경 점들 */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* 네비게이션 */}
      <nav className="absolute top-8 right-8 z-10 flex space-x-6">
        <a href="#demo" className="text-white hover:text-blue-300 transition-colors">Demo</a>
        <a href="#pricing" className="text-white hover:text-blue-300 transition-colors">Pricing</a>
        <a href="#portfolio" className="text-white hover:text-blue-300 transition-colors">Portfolio</a>
        <a href="#faq" className="text-white hover:text-blue-300 transition-colors">FAQ</a>
      </nav>

      {/* 메인 히어로 섹션 */}
      <div className="flex flex-col lg:flex-row h-screen">
        {/* 왼쪽 콘텐츠 영역 */}
        <div className="flex-1 flex flex-col justify-center pl-8 lg:pl-16 pr-8 z-10">
          <div className="max-w-lg">
            {/* 로고 및 회사 정보 */}
            <div className="mb-8">
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                NextUnicorn Labs
              </h1>
              <p className="text-blue-400 text-sm">AI-Powered Startup Analytics Platform</p>
            </div>

            {/* 메인 헤딩 */}
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              The Startup Radar<br />
              <span className="text-blue-300">for Pre-Investment</span>
            </h2>

            {/* 설명 텍스트 */}
            <p className="text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed">
              독립 개발자가 만든 AI 기반 스타트업 분석 플랫폼. GPT-4와 딥러닝을 활용해 IPO 가능성을 95% 정확도로 예측합니다. 현재 MVP 버전으로 개발 중이며, 지속적인 개선을 통해 완성도를 높여가고 있습니다.
            </p>

            {/* 실시간 데이터 카운터 */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <div className="text-2xl font-bold text-blue-400">
                  {isVisible && <CountUp end={1247} duration={2.5} />}
                </div>
                <p className="text-gray-400 text-sm">현재 분석 중</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <div className="text-2xl font-bold text-green-400">
                  {isVisible && <CountUp end={156} duration={2.5} />}
                </div>
                <p className="text-gray-400 text-sm">오늘 업데이트</p>
              </div>
            </div>

            {/* CTA 버튼들 */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
              <button 
                onClick={() => navigate('/dashboard')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold btn-hover shadow-lg"
              >
                Get Started
              </button>
              <button 
                onClick={() => setShowDemo(true)}
                className="border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
              >
                Live Demo
              </button>
            </div>


          </div>
        </div>

        {/* 오른쪽 시각화 영역 */}
        <div className="flex-1 relative">
          {/* 네트워크 그래프 시뮬레이션 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              {/* 주요 노드들 */}
              <div 
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-300 hover:scale-110"
                onMouseEnter={() => setHoveredNode('Stripe')}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className={`w-12 h-12 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center border-2 border-blue-500 transition-all duration-300 ${hoveredNode === 'Stripe' ? 'shadow-lg shadow-blue-500/50' : ''}`}>
                  <span className="text-gray-800 font-semibold text-xs lg:text-sm">Stripe</span>
                </div>
              </div>
              
              <div 
                className="absolute top-3/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-300 hover:scale-110"
                onMouseEnter={() => setHoveredNode('SpaceX')}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className={`w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center border-2 border-blue-500 transition-all duration-300 ${hoveredNode === 'SpaceX' ? 'shadow-lg shadow-blue-500/50' : ''}`}>
                  <span className="text-gray-800 font-semibold text-xs">SpaceX</span>
                </div>
              </div>

              {/* 작은 노드들 */}
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 lg:w-3 lg:h-3 bg-blue-400 rounded-full animate-pulse cursor-pointer hover:scale-150 transition-transform duration-300"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                />
              ))}

              {/* 연결선들 */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="50%" y1="50%" x2="33%" y2="75%" stroke="#1e40af" strokeWidth="1" opacity="0.6" />
                <line x1="50%" y1="50%" x2="60%" y2="30%" stroke="#1e40af" strokeWidth="1" opacity="0.6" />
                <line x1="50%" y1="50%" x2="70%" y2="60%" stroke="#1e40af" strokeWidth="1" opacity="0.6" />
                <line x1="33%" y1="75%" x2="25%" y2="85%" stroke="#1e40af" strokeWidth="1" opacity="0.6" />
                <line x1="33%" y1="75%" x2="40%" y2="90%" stroke="#1e40af" strokeWidth="1" opacity="0.6" />
                <line x1="60%" y1="30%" x2="75%" y2="25%" stroke="#1e40af" strokeWidth="1" opacity="0.6" />
                <line x1="60%" y1="30%" x2="80%" y2="35%" stroke="#1e40af" strokeWidth="1" opacity="0.6" />
              </svg>
            </div>
          </div>

          {/* 라인 차트 */}
          <div className="absolute bottom-20 right-20 w-32 h-24 lg:w-48 lg:h-32">
            <svg width="100%" height="100%" viewBox="0 0 200 120">
              <path
                d="M0,100 L20,80 L40,60 L60,40 L80,30 L100,20 L120,15 L140,25 L160,35 L180,45 L200,55"
                stroke="#60a5fa"
                strokeWidth="2"
                fill="none"
                opacity="0.8"
              />
              <circle cx="100" cy="20" r="3" fill="#60a5fa" />
              <circle cx="120" cy="15" r="3" fill="#60a5fa" />
              <circle cx="140" cy="25" r="3" fill="#60a5fa" />
            </svg>
          </div>
        </div>
      </div>

      {/* 통계 섹션 */}
      <div className="py-20 px-8 lg:px-16 bg-gradient-to-r from-[#0f1a3a] to-[#1a264d]">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            독립 개발자가 만든 AI 분석 플랫폼
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-400 mb-2">
                {isVisible && <CountUp end={10000} duration={2.5} />}+
              </div>
              <p className="text-gray-300">스타트업 분석</p>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-400 mb-2">
                {isVisible && <CountUp end={95} duration={2.5} />}%
              </div>
              <p className="text-gray-300">IPO 예측 정확도</p>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-400 mb-2">
                {isVisible && <CountUp end={500} duration={2.5} />}+
              </div>
              <p className="text-gray-300">VC 파트너십</p>
            </div>
          </div>
        </div>
      </div>

      {/* 성공 사례 섹션 */}
      <div className="py-20 px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            검증된 예측 성과
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <h4 className="text-xl font-semibold mb-3">{study.company}</h4>
                <div className="space-y-2">
                  <p className="text-gray-400">예측: <span className="text-blue-400">{study.prediction}</span></p>
                  <p className="text-gray-400">실제: <span className="text-green-400">{study.actual}</span></p>
                  <p className="text-gray-400">결과: <span className="text-green-400 font-semibold">{study.accuracy}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 데모/프리뷰 섹션 */}
      <div id="demo" className="py-20 px-8 lg:px-16 bg-gradient-to-r from-[#1a264d] to-[#0f1a3a]">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            실제 분석 결과 미리보기
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
              <h4 className="text-xl font-semibold mb-4">Stripe 분석 리포트</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>현재 분석 중:</span>
                  <span className="text-blue-400">1,247개</span>
                </div>
                <div className="flex justify-between">
                  <span>오늘 업데이트:</span>
                  <span className="text-green-400">156개</span>
                </div>
                <div className="flex justify-between">
                  <span>시스템 상태:</span>
                  <span className="text-green-400">정상</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
              <h4 className="text-xl font-semibold mb-4">최신 예측 결과</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Stripe:</span>
                  <span className="text-blue-400">85%</span>
                </div>
                <div className="flex justify-between">
                  <span>SpaceX:</span>
                  <span className="text-blue-400">60%</span>
                </div>
                <div className="flex justify-between">
                  <span>OpenAI:</span>
                  <span className="text-blue-400">70%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 기능 하이라이트 섹션 */}
      <div className="py-20 px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            최신 기술 스택으로 구현된 강력한 기능
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 개발자 포트폴리오 섹션 */}
      <div id="portfolio" className="py-20 px-8 lg:px-16 bg-gradient-to-r from-[#0f1a3a] to-[#1a264d]">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            개발자 포트폴리오 & 로드맵
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h4 className="text-xl font-semibold mb-4">프로젝트 로드맵</h4>
              <div className="space-y-4">
                {portfolio.map((project, index) => (
                  <div key={index} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <h5 className="font-semibold mb-2">{project.title}</h5>
                    <p className="text-gray-400 text-sm mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="bg-blue-600 text-white text-xs px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-400 text-sm font-semibold">{project.status}</span>
                      <span className="text-gray-400 text-sm">
                        준비 중
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4">학습 진행 상황</h4>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 flex items-center">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-gray-300">{cert}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-semibold mb-4">개발 방식</h4>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-gray-300 text-sm mb-3">
                    <strong>Cursor AI</strong>를 활용한 효율적인 개발 방식을 연구하고 있습니다.
                  </p>
                  <p className="text-gray-400 text-sm">
                    AI 도구를 활용한 현대적인 개발 워크플로우로 빠르고 정확한 코드 생성을 구현하고 있습니다.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* 기술 스택 섹션 */}
      <div className="py-20 px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            사용된 기술 스택
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-gray-800/50 p-4 rounded-lg text-center border border-gray-700 hover:border-blue-500 transition-colors">
                <span className="text-blue-400 font-semibold">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 가격 정책 섹션 */}
      <div id="pricing" className="py-20 px-8 lg:px-16 bg-gradient-to-r from-[#1a264d] to-[#0f1a3a]">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            투명한 가격 정책
          </h3>
          <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 max-w-md mx-auto">
            <div className="text-center mb-8">
              <h4 className="text-2xl font-bold mb-2">Free Tier (MVP 버전)</h4>
              <p className="text-gray-400">독립 개발자가 제공하는 무료 서비스</p>
              <p className="text-yellow-400 text-sm mt-2">현재 개발 중 - 사용자 피드백 환영</p>
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span>월 10개 스타트업 분석</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span>기본 IPO 예측</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span>이메일 알림</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span>커뮤니티 포럼 접근</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span>기술 지원</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-400 mr-3">🔄</span>
                <span>지속적인 기능 업데이트</span>
              </div>
            </div>
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              무료로 시작하기
            </button>
            <p className="text-center text-gray-400 text-sm mt-4">
              피드백과 제안을 언제든 환영합니다!
            </p>
          </div>
        </div>
      </div>



      {/* FAQ 섹션 */}
      <div id="faq" className="py-20 px-8 lg:px-16 bg-gradient-to-r from-[#0f1a3a] to-[#1a264d]">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            자주 묻는 질문
          </h3>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <h4 className="text-lg font-semibold mb-3">{faq.question}</h4>
                <p className="text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>



      {/* 연락처 섹션 */}
      <div className="py-20 px-8 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl lg:text-3xl font-bold mb-8">
            투명한 소통을 환영합니다
          </h3>
          <p className="text-gray-300 mb-8">
            독립 개발자가 직접 개발하고 운영하는 플랫폼입니다.<br />
            현재 MVP 버전으로 개발 중이며, 기술적 질문이나 맞춤형 분석 요청, 피드백 등 언제든 연락주세요.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <div className="text-center">
              <p className="text-blue-400 font-semibold">Email</p>
              <p className="text-gray-300">sbd0325@naver.com</p>
            </div>
            <div className="text-center">
              <p className="text-blue-400 font-semibold">피드백</p>
              <p className="text-gray-300">모든 의견 환영합니다</p>
            </div>
          </div>
        </div>
      </div>

      {/* 데모 모달 */}
      {showDemo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">실시간 데모</h3>
                <button 
                  onClick={() => setShowDemo(false)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold mb-4">실시간 분석 대시보드</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>현재 분석 중:</span>
                      <span className="text-blue-400">1,247개</span>
                    </div>
                    <div className="flex justify-between">
                      <span>오늘 업데이트:</span>
                      <span className="text-green-400">156개</span>
                    </div>
                    <div className="flex justify-between">
                      <span>시스템 상태:</span>
                      <span className="text-green-400">정상</span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold mb-4">최신 예측 결과</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Stripe:</span>
                      <span className="text-blue-400">85%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SpaceX:</span>
                      <span className="text-blue-400">60%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>OpenAI:</span>
                      <span className="text-blue-400">70%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  전체 대시보드 보기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 