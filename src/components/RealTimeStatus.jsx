import React, { useState } from 'react';

const RealTimeStatus = ({ isConnected, lastUpdate, realTimeUpdates, onClearUpdates, onUpdateClick }) => {
  const [showAllUpdates, setShowAllUpdates] = useState(false);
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

  const getUpdateIcon = (type) => {
    switch (type) {
      case 'startup_update':
        return '🔄';
      case 'new_startup':
        return '🆕';
      case 'ipo_announcement':
        return '🎉';
      case 'funding_round':
        return '💰';
      case 'market_trend':
        return '📈';
      case 'investor_activity':
        return '👥';
      default:
        return '📢';
    }
  };

  const getUpdateColor = (type) => {
    switch (type) {
      case 'ipo_announcement':
        return 'text-green-400';
      case 'funding_round':
        return 'text-blue-400';
      case 'new_startup':
        return 'text-purple-400';
      case 'market_trend':
        return 'text-yellow-400';
      default:
        return 'text-gray-300';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* 실시간 상태 표시 */}
      <div className="bg-gray-900/95 backdrop-blur-sm border border-gray-700 rounded-lg p-4 mb-4 shadow-2xl">
        <div className="flex items-center space-x-3 mb-3">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
          <span className="text-sm font-medium text-gray-300">
            {isConnected ? '실시간 연결됨' : '연결 끊김'}
          </span>
          <span className="text-xs text-gray-500">
            {formatTimeAgo(lastUpdate)}
          </span>
        </div>
        
        {realTimeUpdates.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">실시간 업데이트</span>
              <button
                onClick={onClearUpdates}
                className="text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                모두 지우기
              </button>
            </div>
            
            <div className={`${showAllUpdates ? 'max-h-64' : 'max-h-32'} overflow-y-auto space-y-1`}>
              {(showAllUpdates ? realTimeUpdates : realTimeUpdates.slice(0, 3)).map((update) => (
                <div
                  key={update.id}
                  onClick={() => onUpdateClick && onUpdateClick(update)}
                  className={`text-xs ${getUpdateColor(update.type)} flex items-center space-x-2 p-2 bg-gray-800/50 rounded cursor-pointer hover:bg-gray-700/50 transition-colors`}
                >
                  <span>{getUpdateIcon(update.type)}</span>
                  <span className="truncate">{update.message}</span>
                  <span className="text-gray-500 text-xs">
                    {formatTimeAgo(update.timestamp)}
                  </span>
                </div>
              ))}
              
              {realTimeUpdates.length > 3 && (
                <button
                  onClick={() => setShowAllUpdates(!showAllUpdates)}
                  className="w-full text-xs text-blue-400 hover:text-blue-300 text-center py-2 transition-colors cursor-pointer"
                >
                  {showAllUpdates ? '접기' : `+${realTimeUpdates.length - 3}개 더 보기`}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 실시간 업데이트 알림 */}
      {realTimeUpdates.length > 0 && (
        <div className="bg-blue-600/95 backdrop-blur-sm border border-blue-500 rounded-lg p-3 shadow-2xl animate-pulse">
          <div className="flex items-center space-x-2">
            <span className="text-white">⚡</span>
            <span className="text-white text-sm font-medium">
              {realTimeUpdates.length}개의 새로운 업데이트
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealTimeStatus; 