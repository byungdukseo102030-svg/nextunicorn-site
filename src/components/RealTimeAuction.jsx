import React, { useState, useEffect } from 'react';

const RealTimeAuction = ({ startup, onClose }) => {
  const [auctionData, setAuctionData] = useState({
    currentBid: 0,
    totalShares: 0,
    minBid: 0,
    timeLeft: 0,
    bidders: [],
    bidHistory: [],
    blockchainTransactions: []
  });
  const [userBid, setUserBid] = useState('');
  const [isBidding, setIsBidding] = useState(false);
  const [showBidHistory, setShowBidHistory] = useState(false);
  const [showBlockchain, setShowBlockchain] = useState(false);
  const [auctionStatus, setAuctionStatus] = useState('active'); // active, ended, pending

  // 경매 데이터 초기화
  useEffect(() => {
    const initializeAuction = () => {
      const totalShares = Math.floor(Math.random() * 10000) + 1000; // 1000-11000주
      const currentBid = Math.floor(Math.random() * 500) + 100; // $100-$600
      const minBid = currentBid + Math.floor(Math.random() * 50) + 10; // 현재 입찰가 + $10-$60
      
      setAuctionData({
        currentBid,
        totalShares,
        minBid,
        timeLeft: 300, // 5분
        bidders: generateBidders(),
        bidHistory: generateBidHistory(currentBid),
        blockchainTransactions: generateBlockchainTransactions()
      });
    };

    initializeAuction();
  }, [startup]);

  // 실시간 타이머
  useEffect(() => {
    if (auctionStatus === 'active' && auctionData.timeLeft > 0) {
      const timer = setInterval(() => {
        setAuctionData(prev => ({
          ...prev,
          timeLeft: prev.timeLeft - 1
        }));
      }, 1000);

      return () => clearInterval(timer);
    } else if (auctionData.timeLeft <= 0) {
      setAuctionStatus('ended');
    }
  }, [auctionData.timeLeft, auctionStatus]);

  // 실시간 입찰 시뮬레이션
  useEffect(() => {
    if (auctionStatus === 'active') {
      const interval = setInterval(() => {
        // 30% 확률로 새로운 입찰 생성
        if (Math.random() < 0.3) {
          const newBid = auctionData.currentBid + Math.floor(Math.random() * 20) + 5;
          const newBidder = generateRandomBidder();
          
          setAuctionData(prev => ({
            ...prev,
            currentBid: newBid,
            bidders: [...prev.bidders, newBidder],
            bidHistory: [...prev.bidHistory, {
              id: Date.now(),
              bidder: newBidder.name,
              amount: newBid,
              timestamp: new Date(),
              transactionHash: generateTransactionHash()
            }],
            blockchainTransactions: [...prev.blockchainTransactions, {
              hash: generateTransactionHash(),
              from: newBidder.wallet,
              to: 'Auction Contract',
              amount: newBid,
              gas: Math.floor(Math.random() * 50) + 20,
              timestamp: new Date(),
              status: 'confirmed'
            }]
          }));
        }
      }, 5000); // 5초마다

      return () => clearInterval(interval);
    }
  }, [auctionStatus, auctionData.currentBid]);

  const generateBidders = () => {
    const bidderNames = [
      'CryptoWhale', 'VentureCapital', 'AngelInvestor', 'InstitutionalFund',
      'RetailTrader', 'HedgeFund', 'FamilyOffice', 'CorporateBuyer'
    ];
    
    return bidderNames.slice(0, 5).map((name, index) => ({
      id: index + 1,
      name,
      wallet: `0x${Math.random().toString(16).substr(2, 40)}`,
      totalBids: Math.floor(Math.random() * 10) + 1,
      lastBid: Math.floor(Math.random() * 100) + 50
    }));
  };

  const generateBidHistory = (currentBid) => {
    const history = [];
    let bid = currentBid - 50;
    
    for (let i = 0; i < 10; i++) {
      bid += Math.floor(Math.random() * 20) + 5;
      history.push({
        id: i + 1,
        bidder: generateBidders()[Math.floor(Math.random() * 5)].name,
        amount: bid,
        timestamp: new Date(Date.now() - (10 - i) * 60000),
        transactionHash: generateTransactionHash()
      });
    }
    
    return history.reverse();
  };

  const generateBlockchainTransactions = () => {
    const transactions = [];
    for (let i = 0; i < 15; i++) {
      transactions.push({
        hash: generateTransactionHash(),
        from: `0x${Math.random().toString(16).substr(2, 40)}`,
        to: 'Auction Contract',
        amount: Math.floor(Math.random() * 500) + 100,
        gas: Math.floor(Math.random() * 50) + 20,
        timestamp: new Date(Date.now() - i * 30000),
        status: Math.random() > 0.1 ? 'confirmed' : 'pending'
      });
    }
    return transactions;
  };

  const generateRandomBidder = () => {
    const bidderNames = [
      'CryptoWhale', 'VentureCapital', 'AngelInvestor', 'InstitutionalFund',
      'RetailTrader', 'HedgeFund', 'FamilyOffice', 'CorporateBuyer'
    ];
    
    return {
      id: Date.now(),
      name: bidderNames[Math.floor(Math.random() * bidderNames.length)],
      wallet: `0x${Math.random().toString(16).substr(2, 40)}`,
      totalBids: Math.floor(Math.random() * 10) + 1,
      lastBid: Math.floor(Math.random() * 100) + 50
    };
  };

  const generateTransactionHash = () => {
    return `0x${Math.random().toString(16).substr(2, 64)}`;
  };

  const handleBid = async () => {
    if (!userBid || parseFloat(userBid) <= auctionData.currentBid) {
      alert('현재 입찰가보다 높은 금액을 입력해주세요.');
      return;
    }

    setIsBidding(true);
    
    // 시뮬레이션된 블록체인 거래 처리
    setTimeout(() => {
      const newBid = parseFloat(userBid);
      const newBidder = {
        id: Date.now(),
        name: 'You',
        wallet: '0xYourWalletAddress',
        totalBids: 1,
        lastBid: newBid
      };

      setAuctionData(prev => ({
        ...prev,
        currentBid: newBid,
        bidders: [...prev.bidders, newBidder],
        bidHistory: [...prev.bidHistory, {
          id: Date.now(),
          bidder: 'You',
          amount: newBid,
          timestamp: new Date(),
          transactionHash: generateTransactionHash()
        }],
        blockchainTransactions: [...prev.blockchainTransactions, {
          hash: generateTransactionHash(),
          from: '0xYourWalletAddress',
          to: 'Auction Contract',
          amount: newBid,
          gas: Math.floor(Math.random() * 50) + 20,
          timestamp: new Date(),
          status: 'confirmed'
        }]
      }));

      setUserBid('');
      setIsBidding(false);
    }, 2000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-500';
      case 'ended':
        return 'text-red-500';
      default:
        return 'text-yellow-500';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">🎯 {startup.name} 실시간 경매</h2>
              <p className="text-orange-100 mt-1">블록체인 기반 투명한 지분 거래</p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white text-2xl"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* 메인 경매 영역 */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* 경매 상태 */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">경매 현황</h3>
                  <p className="text-gray-600">총 {auctionData.totalShares.toLocaleString()}주</p>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${getStatusColor(auctionStatus)}`}>
                    {auctionStatus === 'active' ? '진행 중' : auctionStatus === 'ended' ? '종료' : '대기 중'}
                  </div>
                  {auctionStatus === 'active' && (
                    <div className="text-3xl font-bold text-red-600">
                      {formatTime(auctionData.timeLeft)}
                    </div>
                  )}
                </div>
              </div>

              {/* 현재 입찰가 */}
              <div className="text-center mb-6">
                <div className="text-6xl font-bold text-orange-600 mb-2">
                  ${auctionData.currentBid.toLocaleString()}
                </div>
                <div className="text-gray-600">현재 최고 입찰가</div>
                <div className="text-sm text-gray-500 mt-2">
                  최소 입찰가: ${auctionData.minBid.toLocaleString()}
                </div>
              </div>

              {/* 입찰 폼 */}
              {auctionStatus === 'active' && (
                <div className="bg-white rounded-lg p-4 border border-orange-200">
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      value={userBid}
                      onChange={(e) => setUserBid(e.target.value)}
                      placeholder="입찰 금액을 입력하세요"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      min={auctionData.minBid}
                    />
                    <button
                      onClick={handleBid}
                      disabled={isBidding}
                      className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isBidding ? '처리 중...' : '입찰하기'}
                    </button>
                  </div>
                  <div className="text-sm text-gray-500 mt-2">
                    💡 현재 입찰가보다 높은 금액을 입력해주세요
                  </div>
                </div>
              )}
            </div>

            {/* 입찰자 목록 */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🏆 입찰자 순위</h3>
              <div className="space-y-3">
                {auctionData.bidders.slice(0, 5).map((bidder, index) => (
                  <div key={bidder.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                        index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{bidder.name}</div>
                        <div className="text-sm text-gray-500">{bidder.wallet.slice(0, 8)}...{bidder.wallet.slice(-6)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-800">${bidder.lastBid.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">{bidder.totalBids}회 입찰</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 탭 메뉴 */}
            <div className="flex space-x-2 mb-4">
              <button
                onClick={() => setShowBidHistory(true)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  showBidHistory ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                📊 입찰 기록
              </button>
              <button
                onClick={() => setShowBlockchain(true)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  showBlockchain ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                ⛓️ 블록체인 거래
              </button>
            </div>

            {/* 탭 콘텐츠 */}
            {showBidHistory && (
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 입찰 기록</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {auctionData.bidHistory.map((bid) => (
                    <div key={bid.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-800">{bid.bidder}</div>
                        <div className="text-sm text-gray-500">{bid.timestamp.toLocaleTimeString()}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-800">${bid.amount.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{bid.transactionHash.slice(0, 8)}...</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showBlockchain && (
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">⛓️ 블록체인 거래 내역</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {auctionData.blockchainTransactions.map((tx) => (
                    <div key={tx.hash} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">{tx.hash.slice(0, 12)}...</div>
                        <div className="text-sm text-gray-500">
                          {tx.from.slice(0, 8)}... → {tx.to}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-800">${tx.amount.toLocaleString()}</div>
                        <div className={`text-xs ${
                          tx.status === 'confirmed' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {tx.status === 'confirmed' ? '✅ 확인됨' : '⏳ 처리 중'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 사이드바 - 경매 정보 */}
          <div className="w-80 bg-gray-50 border-l border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">📋 경매 정보</h3>
            
            <div className="space-y-4 mb-6">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">🏢 기업 정보</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">기업명:</span>
                    <span className="font-medium">{startup.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">산업:</span>
                    <span className="font-medium">{startup.industry || startup.category || '기술'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">설립 연도:</span>
                    <span className="font-medium">{startup.founded || startup.foundedYear || '2020'}년</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">위치:</span>
                    <span className="font-medium">{startup.location || '샌프란시스코'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">총 주식수:</span>
                    <span className="font-medium">{auctionData.totalShares.toLocaleString()}주</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">기업 가치:</span>
                    <span className="font-medium">{startup.valuation || '$1.2B'}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">💰 경매 조건</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">현재 입찰가:</span>
                    <span className="font-medium text-orange-600">${auctionData.currentBid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">최소 입찰가:</span>
                    <span className="font-medium">${auctionData.minBid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">입찰 단위:</span>
                    <span className="font-medium">$1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">경매 수수료:</span>
                    <span className="font-medium">2.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">가스비:</span>
                    <span className="font-medium">$20-50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">결제 방법:</span>
                    <span className="font-medium">ETH/USDT</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">🔒 블록체인 보안</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>스마트 컨트랙트 검증</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>투명한 거래 기록</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>자동 정산 시스템</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>분산형 거래소</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 실시간 통계 */}
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-3">📈 실시간 통계</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">총 입찰자:</span>
                  <span className="font-medium">{auctionData.bidders.length}명</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">총 입찰 횟수:</span>
                  <span className="font-medium">{auctionData.bidHistory.length}회</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">블록체인 거래:</span>
                  <span className="font-medium">{auctionData.blockchainTransactions.length}건</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">평균 입찰가:</span>
                  <span className="font-medium">
                    ${Math.round(auctionData.bidHistory.reduce((sum, bid) => sum + bid.amount, 0) / auctionData.bidHistory.length).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">최고 입찰가:</span>
                  <span className="font-medium text-green-600">
                    ${Math.max(...auctionData.bidHistory.map(bid => bid.amount)).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">최저 입찰가:</span>
                  <span className="font-medium text-red-600">
                    ${Math.min(...auctionData.bidHistory.map(bid => bid.amount)).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">경매 진행률:</span>
                  <span className="font-medium text-blue-600">
                    {Math.round((auctionData.currentBid / auctionData.minBid) * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeAuction; 