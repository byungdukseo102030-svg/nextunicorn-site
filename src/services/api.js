// 실시간 스타트업 데이터 API 서비스
class StartupAPIService {
  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'https://api.nextunicorn.com';
    this.wsURL = import.meta.env.VITE_WS_URL || 'wss://api.nextunicorn.com/ws';
    this.apiKey = import.meta.env.VITE_API_KEY;
    this.ws = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
  }

  // WebSocket 연결 설정
  connectWebSocket(onDataUpdate, onError) {
    try {
      // 실제 서버가 없으므로 모의 연결로 처리
      console.log('모의 WebSocket 연결 시뮬레이션 시작');
      
      // 실제 WebSocket 연결 시도 (실패 예상)
      this.ws = new WebSocket(this.wsURL);
      
      this.ws.onopen = () => {
        console.log('WebSocket 연결됨 (실제 서버가 있는 경우)');
        this.reconnectAttempts = 0;
        
        // 구독 메시지 전송
        this.ws.send(JSON.stringify({
          type: 'subscribe',
          channels: ['startup_updates', 'ipo_announcements', 'funding_rounds']
        }));
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          onDataUpdate(data);
        } catch (error) {
          console.error('WebSocket 메시지 파싱 오류:', error);
        }
      };

      this.ws.onclose = () => {
        console.log('WebSocket 연결 종료 (예상됨 - 실제 서버 없음)');
        // 실제 서버가 없으므로 재연결 시도하지 않음
        // this.attemptReconnect(onDataUpdate, onError);
      };

      this.ws.onerror = (error) => {
        console.log('WebSocket 오류 (예상됨 - 실제 서버 없음):', error);
        // 실제 서버가 없으므로 오류를 무시하고 모의 연결 상태 유지
        // onError(error);
      };
    } catch (error) {
      console.log('WebSocket 연결 실패 (예상됨 - 실제 서버 없음):', error);
      // 실제 서버가 없으므로 오류를 무시
      // onError(error);
    }
  }

  // 재연결 시도
  attemptReconnect(onDataUpdate, onError) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
      
      console.log(`${delay}ms 후 재연결 시도 ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);
      
      setTimeout(() => {
        this.connectWebSocket(onDataUpdate, onError);
      }, delay);
    }
  }

  // WebSocket 연결 해제
  disconnectWebSocket() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  // 스타트업 목록 조회
  async getStartups(params = {}) {
    try {
      const queryParams = new URLSearchParams({
        page: params.page || 1,
        limit: params.limit || 25,
        category: params.category || '',
        search: params.search || '',
        minProbability: params.minProbability || 0,
        maxProbability: params.maxProbability || 100,
        ...params
      });

      const response = await fetch(`${this.baseURL}/api/startups?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`API 오류: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('스타트업 데이터 조회 실패:', error);
      // 폴백: 로컬 데이터 반환
      return this.getFallbackData();
    }
  }

  // 실시간 스타트업 업데이트
  async getRealTimeUpdates() {
    try {
      const response = await fetch(`${this.baseURL}/api/startups/realtime`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`실시간 업데이트 API 오류: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('실시간 업데이트 조회 실패:', error);
      return [];
    }
  }

  // IPO 예측 데이터
  async getIPOPredictions(startupId) {
    try {
      const response = await fetch(`${this.baseURL}/api/startups/${startupId}/ipo-prediction`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`IPO 예측 API 오류: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('IPO 예측 조회 실패:', error);
      return null;
    }
  }

  // 시장 트렌드 데이터
  async getMarketTrends() {
    try {
      // 네트워크 상태 확인
      if (!navigator.onLine) {
        console.warn('오프라인 상태: 폴백 데이터 사용');
        return this.getFallbackMarketData();
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5초 타임아웃

      const response = await fetch(`${this.baseURL}/api/market/trends`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`시장 트렌드 API 오류: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError') {
        console.warn('시장 트렌드 API 타임아웃: 폴백 데이터 사용');
      } else {
        console.warn('시장 트렌드 조회 실패 (폴백 데이터 사용):', error.message);
      }
      return this.getFallbackMarketData();
    }
  }

  // 투자자 활동 데이터
  async getInvestorActivity() {
    try {
      // 네트워크 상태 확인
      if (!navigator.onLine) {
        console.warn('오프라인 상태: 폴백 데이터 사용');
        return this.getFallbackInvestorData();
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5초 타임아웃

      const response = await fetch(`${this.baseURL}/api/investors/activity`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`투자자 활동 API 오류: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError') {
        console.warn('투자자 활동 API 타임아웃: 폴백 데이터 사용');
      } else {
        console.warn('투자자 활동 조회 실패 (폴백 데이터 사용):', error.message);
      }
      return this.getFallbackInvestorData();
    }
  }

  // 폴백 데이터 (API 실패 시)
  getFallbackData() {
    // 빈 배열 반환하여 훅에서 대규모 데이터 생성하도록 함
    return {
      startups: [],
      total: 0,
      page: 1,
      limit: 25
    };
  }

  // 폴백 시장 데이터
  getFallbackMarketData() {
    return {
      trends: [
        {
          category: "AI/ML",
          growth: 15.2,
          startups: 245,
          avgValuation: "$850M"
        },
        {
          category: "HealthTech",
          growth: 12.8,
          startups: 189,
          avgValuation: "$1.2B"
        }
      ],
      lastUpdated: new Date().toISOString()
    };
  }

  // 폴백 투자자 데이터
  getFallbackInvestorData() {
    return [
      {
        investor: "소프트뱅크 비전펀드",
        activity: "Series C 투자",
        amount: "$50M",
        startup: "AI스타트업",
        date: new Date().toISOString()
      },
      {
        investor: "카카오벤처스",
        activity: "Series A 투자",
        amount: "$10M",
        startup: "핀테크스타트업",
        date: new Date().toISOString()
      }
    ];
  }

  // 실시간 알림 구독
  subscribeToNotifications(userId, preferences) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        type: 'subscribe_notifications',
        userId,
        preferences
      }));
    }
  }

  // 실시간 알림 구독 해제
  unsubscribeFromNotifications(userId) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        type: 'unsubscribe_notifications',
        userId
      }));
    }
  }
}

// 싱글톤 인스턴스 생성
const startupAPI = new StartupAPIService();

export default startupAPI; 