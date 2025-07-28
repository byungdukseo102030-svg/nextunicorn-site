import React, { useState, useEffect } from 'react';

const MobileOptimizedView = ({ startups, onStartupSelect }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  // 모바일 감지
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 필터링된 스타트업
  const filteredStartups = startups.filter(startup => {
    const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         startup.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || startup.fundingStage === filter;
    
    return matchesSearch && matchesFilter;
  });

  const handleStartupClick = (startup) => {
    setSelectedStartup(startup);
    if (onStartupSelect) {
      onStartupSelect(startup);
    }
  };

  const closeDetail = () => {
    setSelectedStartup(null);
  };

  if (!isMobile) {
    return null; // 데스크톱에서는 표시하지 않음
  }

  return (
    <div className="mobile-view">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">🦄 NextUnicorn</h1>
          <div className="text-sm">
            {startups.length}개 기업
          </div>
        </div>
        
        {/* 검색바 */}
        <div className="mt-4">
          <input
            type="text"
            placeholder="기업명 또는 산업 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>
        
        {/* 필터 */}
        <div className="mt-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
          >
            <option value="all">전체 단계</option>
            <option value="Seed">시드</option>
            <option value="Series A">시리즈 A</option>
            <option value="Series B">시리즈 B</option>
            <option value="Series C">시리즈 C</option>
            <option value="Series D">시리즈 D</option>
            <option value="IPO">IPO</option>
          </select>
        </div>
      </div>

      {/* 스타트업 목록 */}
      <div className="p-4 space-y-3">
        {filteredStartups.map((startup) => (
          <div
            key={startup.id}
            onClick={() => handleStartupClick(startup)}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 active:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {startup.name}
                </h3>
                <p className="text-sm text-gray-600">{startup.industry}</p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                  <span>📈 {startup.growthRate}%</span>
                  <span>💰 ${(startup.fundingAmount / 1000000).toFixed(1)}M</span>
                  <span>👥 {startup.teamSize}명</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-blue-600">
                  {startup.fundingStage}
                </div>
                <div className="text-xs text-gray-500">
                  ${(startup.valuation / 1000000000).toFixed(1)}B
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 상세 모달 */}
      {selectedStartup && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-2xl w-full max-h-[80vh] overflow-y-auto">
            {/* 모달 헤더 */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedStartup.name}
                </h2>
                <button
                  onClick={closeDetail}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* 모달 내용 */}
            <div className="p-4 space-y-4">
              {/* 기본 정보 */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">산업:</span>
                    <div className="font-medium">{selectedStartup.industry}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">자금 조달 단계:</span>
                    <div className="font-medium text-blue-600">{selectedStartup.fundingStage}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">성장률:</span>
                    <div className="font-medium text-green-600">{selectedStartup.growthRate}%</div>
                  </div>
                  <div>
                    <span className="text-gray-500">팀 크기:</span>
                    <div className="font-medium">{selectedStartup.teamSize}명</div>
                  </div>
                </div>
              </div>

              {/* 재무 정보 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  💰 재무 정보
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">자금 조달 금액:</span>
                    <span className="font-medium">
                      ${(selectedStartup.fundingAmount / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">기업 가치:</span>
                    <span className="font-medium">
                      ${(selectedStartup.valuation / 1000000000).toFixed(1)}B
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">IPO 확률:</span>
                    <span className="font-medium text-blue-600">
                      {selectedStartup.ipoProbability}%
                    </span>
                  </div>
                </div>
              </div>

              {/* 경쟁사 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  🏆 주요 경쟁사
                </h3>
                <div className="space-y-2">
                  {selectedStartup.competitors.slice(0, 3).map((competitor, index) => {
                    const competitorName = typeof competitor === 'object' ? competitor.name : competitor;
                    return (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm">{competitorName}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 투자자 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  💼 주요 투자자
                </h3>
                <div className="space-y-2">
                  {selectedStartup.investors.slice(0, 3).map((investor, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">{investor}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 액션 버튼 */}
              <div className="flex space-x-3 pt-4">
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium">
                  📊 상세 분석
                </button>
                <button className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium">
                  💼 포트폴리오 추가
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileOptimizedView; 