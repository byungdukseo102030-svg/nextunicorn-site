import React, { useState, useEffect } from 'react';

const StartupStorytelling = ({ startup, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);

  // 스타트업 성장 스토리 데이터
  const storySteps = [
    {
      year: startup.foundedYear || 2020,
      title: "창업의 시작",
      description: `${startup.name}이 ${startup.foundedYear || 2020}년에 ${startup.industry} 분야에서 창업했습니다.`,
      icon: "🚀",
      details: [
        "창업자들의 비전과 미션",
        "초기 팀 구성",
        "첫 번째 제품/서비스 개발",
        "시장 진입 전략"
      ],
      metrics: {
        teamSize: 5,
        funding: 0,
        users: 100
      }
    },
    {
      year: (startup.foundedYear || 2020) + 1,
      title: "시드 투자",
      description: "첫 번째 자금 조달을 통해 제품 개발과 팀 확장을 시작했습니다.",
      icon: "💰",
      details: [
        "시드 투자자들과의 만남",
        "비즈니스 모델 검증",
        "초기 고객 확보",
        "제품 시장 적합성(PMF) 달성"
      ],
      metrics: {
        teamSize: 15,
        funding: startup.fundingAmount * 0.1,
        users: 1000
      }
    },
    {
      year: (startup.foundedYear || 2020) + 2,
      title: "Series A",
      description: "성장 단계로 진입하여 시장 확장과 제품 개발에 집중했습니다.",
      icon: "📈",
      details: [
        "대규모 시장 진출",
        "핵심 인재 영입",
        "제품 라인업 확장",
        "국제 시장 진출 준비"
      ],
      metrics: {
        teamSize: 50,
        funding: startup.fundingAmount * 0.3,
        users: 10000
      }
    },
    {
      year: (startup.foundedYear || 2020) + 3,
      title: "Series B",
      description: "기업 가치가 급상승하며 유니콘으로의 성장을 준비합니다.",
      icon: "🦄",
      details: [
        "유니콘 클럽 진입 준비",
        "전략적 파트너십 확대",
        "AI/기술 혁신 투자",
        "IPO 준비 시작"
      ],
      metrics: {
        teamSize: startup.teamSize,
        funding: startup.fundingAmount * 0.6,
        users: 100000
      }
    },
    {
      year: (startup.foundedYear || 2020) + 4,
      title: "IPO 준비",
      description: "공개 시장 진출을 위한 최종 준비 단계입니다.",
      icon: "📊",
      details: [
        "IPO 준비 위원회 구성",
        "재무 제표 정리",
        "투자자 관계 관리",
        "공개 시장 진출 전략"
      ],
      metrics: {
        teamSize: startup.teamSize * 1.2,
        funding: startup.fundingAmount,
        users: 1000000
      }
    }
  ];

  // 자동 재생
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= storySteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, storySteps.length]);

  const nextStep = () => {
    if (currentStep < storySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const currentStory = storySteps[currentStep];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">📖 {startup.name}의 성장 스토리</h2>
              <p className="text-blue-100 mt-1">인터랙티브 타임라인으로 만나는 기업 발전사</p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white text-2xl"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 메인 콘텐츠 */}
        <div className="flex h-[calc(90vh-120px)]">
          {/* 스토리 영역 */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* 진행률 바 */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>진행률</span>
                <span>{Math.round(((currentStep + 1) / storySteps.length) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((currentStep + 1) / storySteps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* 현재 스토리 */}
            <div className="text-center mb-8">
              <div className="text-6xl mb-4 animate-bounce">{currentStory.icon}</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">{currentStory.title}</h3>
              <p className="text-xl text-gray-600 mb-4">{currentStory.description}</p>
              <div className="text-4xl font-bold text-blue-600">{currentStory.year}년</div>
            </div>

            {/* 상세 정보 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-3">주요 이벤트</h4>
                <ul className="space-y-2">
                  {currentStory.details.map((detail, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-3">성장 지표</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">팀 크기</span>
                    <span className="font-bold text-blue-600">{currentStory.metrics.teamSize}명</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">누적 자금 조달</span>
                    <span className="font-bold text-green-600">
                      ${(currentStory.metrics.funding / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">사용자 수</span>
                    <span className="font-bold text-purple-600">
                      {currentStory.metrics.users.toLocaleString()}명
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 컨트롤 버튼 */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ⏮️ 이전
              </button>
              
              <button
                onClick={togglePlay}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {isPlaying ? '⏸️ 일시정지' : '▶️ 자동재생'}
              </button>
              
              <button
                onClick={nextStep}
                disabled={currentStep === storySteps.length - 1}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                다음 ⏭️
              </button>
            </div>
          </div>

          {/* 타임라인 사이드바 */}
          <div className="w-80 bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">📅 전체 타임라인</h3>
            <div className="space-y-3">
              {storySteps.map((step, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`p-3 rounded-lg cursor-pointer transition-all ${
                    index === currentStep
                      ? 'bg-blue-100 border-2 border-blue-500'
                      : 'bg-white border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{step.icon}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800">{step.title}</div>
                      <div className="text-sm text-gray-600">{step.year}년</div>
                    </div>
                    {index === currentStep && (
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartupStorytelling; 