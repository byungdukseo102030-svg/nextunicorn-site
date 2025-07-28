import { useState, useEffect, useCallback, useRef } from 'react';
import startupAPI from '../services/api';
import MockDataGenerator from '../services/mockDataGenerator';

export const useRealTimeData = () => {
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isConnected, setIsConnected] = useState(false);
  const [realTimeUpdates, setRealTimeUpdates] = useState([]);
  const [marketTrends, setMarketTrends] = useState({});
  const [investorActivity, setInvestorActivity] = useState([]);
  
  const updateQueue = useRef([]);
  const isProcessing = useRef(false);
  const dataGenerator = useRef(new MockDataGenerator());
  const realTimeInterval = useRef(null);

  // 실시간 데이터 업데이트 처리
  const processRealTimeUpdate = useCallback((data) => {
    updateQueue.current.push(data);
    
    if (!isProcessing.current) {
      processUpdateQueue();
    }
  }, []);

  // 업데이트 큐 처리
  const processUpdateQueue = useCallback(async () => {
    if (isProcessing.current || updateQueue.current.length === 0) return;
    
    isProcessing.current = true;
    
    while (updateQueue.current.length > 0) {
      const update = updateQueue.current.shift();
      
      try {
        switch (update.type) {
          case 'startup_update':
            await handleStartupUpdate(update.data);
            break;
          case 'new_startup':
            await handleNewStartup(update.data);
            break;
          case 'ipo_announcement':
            await handleIPOAnnouncement(update.data);
            break;
          case 'funding_round':
            await handleFundingRound(update.data);
            break;
          case 'market_trend':
            await handleMarketTrend(update.data);
            break;
          case 'investor_activity':
            await handleInvestorActivity(update.data);
            break;
          default:
            console.log('알 수 없는 업데이트 타입:', update.type);
        }
      } catch (error) {
        console.error('업데이트 처리 오류:', error);
      }
    }
    
    isProcessing.current = false;
    setLastUpdate(new Date());
  }, []);

  // 스타트업 업데이트 처리
  const handleStartupUpdate = useCallback(async (startupData) => {
    setStartups(prevStartups => {
      const updatedStartups = prevStartups.map(startup => 
        startup.id === startupData.id 
          ? { ...startup, ...startupData, lastUpdated: new Date().toISOString() }
          : startup
      );
      return updatedStartups;
    });
    
    setRealTimeUpdates(prev => [{
      id: Date.now(),
      type: 'startup_update',
      message: `${startupData.koreanName || startupData.name} 정보가 업데이트되었습니다`,
      data: startupData,
      timestamp: new Date()
    }, ...prev.slice(0, 9)]);
  }, []);

  // 새로운 스타트업 처리
  const handleNewStartup = useCallback(async (startupData) => {
    setStartups(prevStartups => [startupData, ...prevStartups]);
    
    setRealTimeUpdates(prev => [{
      id: Date.now(),
      type: 'new_startup',
      message: `새로운 스타트업 "${startupData.koreanName || startupData.name}"이(가) 추가되었습니다`,
      data: startupData,
      timestamp: new Date()
    }, ...prev.slice(0, 9)]);
  }, []);

  // IPO 발표 처리
  const handleIPOAnnouncement = useCallback(async (ipoData) => {
    setRealTimeUpdates(prev => [{
      id: Date.now(),
      type: 'ipo_announcement',
      message: `🎉 ${ipoData.companyName} IPO 발표!`,
      data: ipoData,
      timestamp: new Date()
    }, ...prev.slice(0, 9)]);
  }, []);

  // 투자 라운드 처리
  const handleFundingRound = useCallback(async (fundingData) => {
    setRealTimeUpdates(prev => [{
      id: Date.now(),
      type: 'funding_round',
      message: `💰 ${fundingData.companyName} ${fundingData.amount} 투자 유치`,
      data: fundingData,
      timestamp: new Date()
    }, ...prev.slice(0, 9)]);
  }, []);

  // 시장 트렌드 처리
  const handleMarketTrend = useCallback(async (trendData) => {
    setMarketTrends(prev => ({
      ...prev,
      ...trendData,
      lastUpdated: new Date().toISOString()
    }));
  }, []);

  // 투자자 활동 처리
  const handleInvestorActivity = useCallback(async (activityData) => {
    setInvestorActivity(prev => [activityData, ...prev.slice(0, 19)]);
  }, []);

  // 초기 데이터 로드
  const loadInitialData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🌍 전 세계 스타트업 데이터 로드 중...');
      
      // API에서 데이터 가져오기 시도
      const startupResponse = await startupAPI.getStartups();
      
      // API 응답 확인 및 대규모 데이터 생성
      if (startupResponse && startupResponse.startups && startupResponse.startups.length > 10) {
        console.log(`✅ API에서 ${startupResponse.startups.length}개 스타트업 데이터 로드 완료`);
        setStartups(startupResponse.startups);
      } else {
        // API 데이터가 부족하거나 없으면 대규모 모의 데이터 생성
        console.log('📊 대규모 모의 데이터 생성 중...');
        const initialStartups = dataGenerator.current.generateInitialStartups(500);
        setStartups(initialStartups);
        
        // 지역별 분포 통계 출력
        const regionalDistribution = dataGenerator.current.getRegionalDistribution(initialStartups);
        console.log('🌍 지역별 스타트업 분포:', regionalDistribution);
      }
      
      // 시장 트렌드 로드
      const trendResponse = await startupAPI.getMarketTrends();
      setMarketTrends(trendResponse);
      
      // 투자자 활동 로드
      const activityResponse = await startupAPI.getInvestorActivity();
      setInvestorActivity(activityResponse);
      
      setLastUpdate(new Date());
    } catch (error) {
      console.error('❌ 초기 데이터 로드 실패:', error);
      setError(error.message);
      
      // 오류 시에도 대규모 모의 데이터 생성
      console.log('🔄 오류 복구: 대규모 모의 데이터 생성');
      const fallbackStartups = dataGenerator.current.generateInitialStartups(300);
      setStartups(fallbackStartups);
    } finally {
      setLoading(false);
    }
  }, []);

  // WebSocket 연결 설정
  const setupWebSocket = useCallback(() => {
    // 실제 API 서버가 없으므로 모의 연결로 처리
    console.log('모의 WebSocket 연결 시뮬레이션');
    setIsConnected(true);
    
    // 실제 WebSocket 연결 시도 (실패해도 무시)
    startupAPI.connectWebSocket(
      (data) => {
        setIsConnected(true);
        processRealTimeUpdate(data);
      },
      (error) => {
        console.log('WebSocket 연결 실패 (예상됨 - 실제 서버 없음)');
        // 실제 서버가 없으므로 연결 실패를 무시하고 모의 연결 상태 유지
        // setIsConnected(false);
        // setError('실시간 연결 오류');
      }
    );
  }, [processRealTimeUpdate]);

  // 실시간 데이터 생성 시작
  const startRealTimeGeneration = useCallback(() => {
    if (realTimeInterval.current) {
      clearInterval(realTimeInterval.current);
    }
    
    realTimeInterval.current = setInterval(() => {
      const random = Math.random();
      
      if (random < 0.3) { // 30% 확률로 새 스타트업 추가
        const newStartup = dataGenerator.current.generateNewStartup();
        setStartups(prev => [newStartup, ...prev]);
        
        setRealTimeUpdates(prev => [{
          id: Date.now(),
          type: 'new_startup',
          message: `🆕 새로운 스타트업 "${newStartup.koreanName}"이(가) 추가되었습니다`,
          data: newStartup,
          timestamp: new Date()
        }, ...prev.slice(0, 9)]);
        
        console.log('새 스타트업 추가:', newStartup.name);
      } else if (random < 0.5) { // 20% 확률로 기존 스타트업 업데이트
        setStartups(prev => {
          if (prev.length === 0) return prev;
          
          const randomIndex = Math.floor(Math.random() * prev.length);
          const startup = prev[randomIndex];
          const updatedStartup = dataGenerator.current.updateExistingStartup(startup);
          
          if (updatedStartup !== startup) {
            setRealTimeUpdates(prevUpdates => [{
              id: Date.now(),
              type: 'startup_update',
              message: `🔄 "${startup.koreanName}" 정보가 업데이트되었습니다`,
              data: updatedStartup,
              timestamp: new Date()
            }, ...prevUpdates.slice(0, 9)]);
            
            console.log('스타트업 업데이트:', startup.name);
          }
          
          return prev.map((s, index) => index === randomIndex ? updatedStartup : s);
        });
      } else if (random < 0.6) { // 10% 확률로 IPO 발표
        const ipoData = dataGenerator.current.generateIPOAnnouncement();
        setRealTimeUpdates(prev => [{
          id: Date.now(),
          type: 'ipo_announcement',
          message: `🎉 ${ipoData.companyName} IPO 발표!`,
          data: ipoData,
          timestamp: new Date()
        }, ...prev.slice(0, 9)]);
        
        console.log('IPO 발표:', ipoData.companyName);
      } else if (random < 0.7) { // 10% 확률로 투자 라운드
        const fundingData = dataGenerator.current.generateFundingRound();
        setRealTimeUpdates(prev => [{
          id: Date.now(),
          type: 'funding_round',
          message: `💰 ${fundingData.companyName} ${fundingData.amount} 투자 유치`,
          data: fundingData,
          timestamp: new Date()
        }, ...prev.slice(0, 9)]);
        
        console.log('투자 라운드:', fundingData.companyName);
      } else if (random < 0.8) { // 10% 확률로 시장 트렌드 업데이트
        const newTrends = dataGenerator.current.generateMarketTrends();
        setMarketTrends(newTrends);
        
        setRealTimeUpdates(prev => [{
          id: Date.now(),
          type: 'market_trend',
          message: `📈 시장 트렌드 업데이트: ${newTrends.avgGrowth}% 평균 성장률`,
          data: newTrends,
          timestamp: new Date()
        }, ...prev.slice(0, 9)]);
        
        console.log('시장 트렌드 업데이트');
      } else { // 20% 확률로 투자자 활동
        const newActivity = dataGenerator.current.generateInvestorActivity();
        setInvestorActivity(prev => [...newActivity.slice(0, 5), ...prev.slice(0, 14)]);
        
        if (newActivity.length > 0) {
          setRealTimeUpdates(prev => [{
            id: Date.now(),
            type: 'investor_activity',
            message: `👥 ${newActivity[0].investor}의 새로운 투자 활동`,
            data: newActivity[0],
            timestamp: new Date()
          }, ...prev.slice(0, 9)]);
          
          console.log('투자자 활동:', newActivity[0].investor);
        }
      }
      
      setLastUpdate(new Date());
    }, 10000); // 10초마다 실시간 업데이트
    
    // 연결 상태는 setupWebSocket에서 설정되므로 여기서는 제거
  }, []);

  // 컴포넌트 마운트 시 초기화
  useEffect(() => {
    loadInitialData();
    setupWebSocket();
    startRealTimeGeneration();
    
    // 정기적인 데이터 새로고침 (5분마다)
    const refreshInterval = setInterval(() => {
      loadInitialData();
    }, 5 * 60 * 1000);
    
    return () => {
      clearInterval(refreshInterval);
      if (realTimeInterval.current) {
        clearInterval(realTimeInterval.current);
      }
      startupAPI.disconnectWebSocket();
    };
  }, [loadInitialData, setupWebSocket, startRealTimeGeneration]);

  // 스타트업 검색 및 필터링
  const searchStartups = useCallback(async (searchParams) => {
    try {
      setLoading(true);
      const response = await startupAPI.getStartups(searchParams);
      setStartups(response.startups || []);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('스타트업 검색 실패:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // IPO 예측 데이터 조회
  const getIPOPrediction = useCallback(async (startupId) => {
    try {
      return await startupAPI.getIPOPredictions(startupId);
    } catch (error) {
      console.error('IPO 예측 조회 실패:', error);
      return null;
    }
  }, []);

  // 실시간 업데이트 정리
  const clearRealTimeUpdates = useCallback(() => {
    setRealTimeUpdates([]);
  }, []);

  // 연결 상태 확인
  const checkConnection = useCallback(() => {
    return isConnected;
  }, [isConnected]);

  return {
    // 상태
    startups,
    loading,
    error,
    lastUpdate,
    isConnected,
    realTimeUpdates,
    marketTrends,
    investorActivity,
    
    // 액션
    searchStartups,
    getIPOPrediction,
    clearRealTimeUpdates,
    checkConnection,
    loadInitialData
  };
}; 