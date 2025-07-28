import React, { useState, useEffect } from 'react';

const NewsSentimentAnalysis = ({ startup, onClose }) => {
  const [newsData, setNewsData] = useState([]);
  const [sentimentScore, setSentimentScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d'); // 7d, 30d, 90d
  const [sentimentTrend, setSentimentTrend] = useState([]);

  // 시뮬레이션된 뉴스 데이터
  const generateNewsData = () => {
    const newsSources = [
      'techcrunch.com', 'venturebeat.com', 'forbes.com', 'bloomberg.com', 'reuters.com',
      'wsj.com', 'cnbc.com', 'businessinsider.com', 'pitchbook.com'
    ];

    const newsTemplates = [
      {
        title: `${startup.name}이 새로운 자금 조달을 완료했습니다`,
        sentiment: 'positive',
        impact: 'high',
        keywords: ['funding', 'investment', 'growth']
      },
      {
        title: `${startup.name}의 새로운 제품 출시가 시장에서 호응을 얻고 있습니다`,
        sentiment: 'positive',
        impact: 'medium',
        keywords: ['product', 'launch', 'market']
      },
      {
        title: `${startup.name}이 경쟁사와의 법적 분쟁에 휘말렸습니다`,
        sentiment: 'negative',
        impact: 'high',
        keywords: ['legal', 'dispute', 'competition']
      },
      {
        title: `${startup.name}의 CEO가 업계 컨퍼런스에서 연설했습니다`,
        sentiment: 'neutral',
        impact: 'low',
        keywords: ['CEO', 'conference', 'speech']
      },
      {
        title: `${startup.name}이 새로운 파트너십을 발표했습니다`,
        sentiment: 'positive',
        impact: 'medium',
        keywords: ['partnership', 'collaboration', 'alliance']
      }
    ];

    const news = [];
    const days = selectedTimeframe === '7d' ? 7 : selectedTimeframe === '30d' ? 30 : 90;
    
    for (let i = 0; i < 15; i++) {
      const template = newsTemplates[Math.floor(Math.random() * newsTemplates.length)];
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * days));
      
      const selectedSource = newsSources[Math.floor(Math.random() * newsSources.length)];
      const newsSlug = startup.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const categorySlug = template.keywords[0] || 'news';
      
      news.push({
        id: i,
        title: template.title,
        source: selectedSource,
        date: date,
        sentiment: template.sentiment,
        impact: template.impact,
        keywords: template.keywords,
        url: `https://${selectedSource}/${categorySlug}/${newsSlug}-${Date.now()}-${i}`,
        summary: `${startup.name}에 대한 최신 뉴스입니다. ${template.title.toLowerCase()} 이는 ${startup.industry || '기술'} 산업에 중요한 영향을 미칠 것으로 예상됩니다.`,
        readTime: Math.floor(Math.random() * 5) + 2
      });
    }

    return news.sort((a, b) => b.date - a.date);
  };

  // 감정 점수 계산
  const calculateSentimentScore = (news) => {
    let positiveCount = 0;
    let negativeCount = 0;
    let neutralCount = 0;
    let totalImpact = 0;

    news.forEach(item => {
      const impactWeight = item.impact === 'high' ? 3 : item.impact === 'medium' ? 2 : 1;
      totalImpact += impactWeight;

      switch (item.sentiment) {
        case 'positive':
          positiveCount += impactWeight;
          break;
        case 'negative':
          negativeCount += impactWeight;
          break;
        default:
          neutralCount += impactWeight;
      }
    });

    const score = ((positiveCount - negativeCount) / totalImpact) * 100;
    return Math.max(-100, Math.min(100, score));
  };

  // 감정 트렌드 생성
  const generateSentimentTrend = () => {
    const trend = [];
    const days = selectedTimeframe === '7d' ? 7 : selectedTimeframe === '30d' ? 30 : 90;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      trend.push({
        date: date.toISOString().split('T')[0],
        score: Math.floor(Math.random() * 60) - 30, // -30 to 30
        volume: Math.floor(Math.random() * 10) + 1
      });
    }
    
    return trend;
  };

  useEffect(() => {
    setIsLoading(true);
    
    // 시뮬레이션된 로딩 시간
    setTimeout(() => {
      const news = generateNewsData();
      const score = calculateSentimentScore(news);
      const trend = generateSentimentTrend();
      
      setNewsData(news);
      setSentimentScore(score);
      setSentimentTrend(trend);
      setIsLoading(false);
    }, 2000);
  }, [startup, selectedTimeframe]);

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'text-green-600 bg-green-100';
      case 'negative':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return '😊';
      case 'negative':
        return '😞';
      default:
        return '😐';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-blue-600 bg-blue-100';
    }
  };

  const getOverallSentiment = (score) => {
    if (score >= 30) return { text: '매우 긍정적', color: 'text-green-600', icon: '🚀' };
    if (score >= 10) return { text: '긍정적', color: 'text-green-500', icon: '📈' };
    if (score >= -10) return { text: '중립적', color: 'text-gray-600', icon: '➡️' };
    if (score >= -30) return { text: '부정적', color: 'text-red-500', icon: '📉' };
    return { text: '매우 부정적', color: 'text-red-600', icon: '⚠️' };
  };

  const overallSentiment = getOverallSentiment(sentimentScore);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">📰 {startup.name} 뉴스 감정 분석</h2>
              <p className="text-purple-100 mt-1">실시간 뉴스 기반 투자 영향도 분석</p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white text-2xl"
            >
              ✕
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              <p className="mt-4 text-gray-600">뉴스 데이터를 분석 중...</p>
            </div>
          </div>
        ) : (
          <div className="flex h-[calc(90vh-120px)]">
            {/* 메인 콘텐츠 */}
            <div className="flex-1 p-6 overflow-y-auto">
              {/* 감정 점수 카드 */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">전체 감정 점수</h3>
                  <div className="flex space-x-2">
                    {['7d', '30d', '90d'].map(timeframe => (
                      <button
                        key={timeframe}
                        onClick={() => setSelectedTimeframe(timeframe)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          selectedTimeframe === timeframe
                            ? 'bg-purple-600 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {timeframe === '7d' ? '7일' : timeframe === '30d' ? '30일' : '90일'}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-6xl mb-4">{overallSentiment.icon}</div>
                  <div className={`text-4xl font-bold mb-2 ${overallSentiment.color}`}>
                    {sentimentScore > 0 ? '+' : ''}{sentimentScore.toFixed(1)}
                  </div>
                  <div className={`text-xl font-semibold ${overallSentiment.color}`}>
                    {overallSentiment.text}
                  </div>
                  <div className="mt-4">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-1000 ${
                          sentimentScore > 0 ? 'bg-green-500' : 'bg-red-500'
                        }`}
                        style={{ 
                          width: `${Math.abs(sentimentScore)}%`,
                          marginLeft: sentimentScore < 0 ? 'auto' : '0'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 뉴스 목록 */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">최신 뉴스 ({newsData.length}개)</h3>
                {newsData.map((news) => (
                  <div key={news.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(news.sentiment)}`}>
                            {getSentimentIcon(news.sentiment)} {news.sentiment === 'positive' ? '긍정' : news.sentiment === 'negative' ? '부정' : '중립'}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(news.impact)}`}>
                            {news.impact === 'high' ? '높음' : news.impact === 'medium' ? '보통' : '낮음'} 영향도
                          </span>
                          <span className="text-xs text-gray-500">{news.readTime}분 읽기</span>
                        </div>
                        
                        <h4 className="font-semibold text-gray-800 mb-2">{news.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{news.summary}</p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{news.source}</span>
                          <span>{news.date.toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <button 
                        className="ml-4 text-blue-600 hover:text-blue-800 text-sm"
                        onClick={() => {
                          // 새 탭에서 뉴스 링크 열기
                          window.open(news.url, '_blank', 'noopener,noreferrer');
                        }}
                      >
                        읽기 →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 사이드바 - 감정 트렌드 */}
            <div className="w-80 bg-gray-50 border-l border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 감정 트렌드</h3>
              
              <div className="space-y-3 mb-6">
                {sentimentTrend.slice(-7).map((day, index) => (
                  <div key={index} className="bg-white rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">{day.date}</span>
                      <span className={`text-sm font-medium ${
                        day.score > 0 ? 'text-green-600' : day.score < 0 ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {day.score > 0 ? '+' : ''}{day.score}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          day.score > 0 ? 'bg-green-500' : day.score < 0 ? 'bg-red-500' : 'bg-gray-400'
                        }`}
                        style={{ width: `${Math.abs(day.score)}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      뉴스 {day.volume}개
                    </div>
                  </div>
                ))}
              </div>

              {/* 투자 추천 */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">💡 투자 추천</h4>
                <div className="space-y-2 text-sm">
                  {sentimentScore >= 30 && (
                    <p className="text-green-700">✅ 강력한 매수 신호 - 긍정적 뉴스가 지속되고 있습니다</p>
                  )}
                  {sentimentScore >= 10 && sentimentScore < 30 && (
                    <p className="text-green-600">📈 매수 고려 - 긍정적 트렌드가 관찰됩니다</p>
                  )}
                  {sentimentScore >= -10 && sentimentScore < 10 && (
                    <p className="text-gray-600">⏸️ 관망 - 뉴스 영향도가 중립적입니다</p>
                  )}
                  {sentimentScore >= -30 && sentimentScore < -10 && (
                    <p className="text-red-600">📉 매도 고려 - 부정적 뉴스가 증가하고 있습니다</p>
                  )}
                  {sentimentScore < -30 && (
                    <p className="text-red-700">⚠️ 강력한 매도 신호 - 부정적 뉴스가 지속되고 있습니다</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsSentimentAnalysis; 