import React, { useState, useEffect } from 'react';

const DataSyncIndicator = ({ isConnected, lastUpdate, onManualSync }) => {
  const [syncStatus, setSyncStatus] = useState('idle'); // idle, syncing, success, error
  const [timeSinceUpdate, setTimeSinceUpdate] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSinceUpdate(Date.now() - lastUpdate.getTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [lastUpdate]);

  const formatTimeSinceUpdate = () => {
    const seconds = Math.floor(timeSinceUpdate / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (seconds < 60) return `${seconds}초`;
    if (minutes < 60) return `${minutes}분`;
    return `${hours}시간 ${minutes % 60}분`;
  };

  const getStatusColor = () => {
    if (!isConnected) return 'text-red-400';
    if (timeSinceUpdate > 5 * 60 * 1000) return 'text-yellow-400'; // 5분 이상
    return 'text-green-400';
  };

  const getStatusIcon = () => {
    if (!isConnected) return '🔴';
    if (timeSinceUpdate > 5 * 60 * 1000) return '🟡';
    return '🟢';
  };

  const handleManualSync = async () => {
    setSyncStatus('syncing');
    try {
      await onManualSync();
      setSyncStatus('success');
      setTimeout(() => setSyncStatus('idle'), 2000);
    } catch (error) {
      setSyncStatus('error');
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getStatusIcon()}</span>
          <div>
            <div className={`text-sm font-medium ${getStatusColor()}`}>
              {isConnected ? '실시간 동기화' : '연결 끊김'}
            </div>
            <div className="text-xs text-gray-400">
              마지막 업데이트: {formatTimeSinceUpdate()} 전
            </div>
          </div>
        </div>
        
        <button
          onClick={handleManualSync}
          disabled={syncStatus === 'syncing'}
          className={`px-3 py-1 rounded text-xs font-medium transition-all ${
            syncStatus === 'syncing'
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {syncStatus === 'syncing' && '🔄'}
          {syncStatus === 'success' && '✅'}
          {syncStatus === 'error' && '❌'}
          {syncStatus === 'idle' && '동기화'}
        </button>
      </div>

      {/* 동기화 진행률 표시 */}
      {syncStatus === 'syncing' && (
        <div className="mt-2">
          <div className="w-full bg-gray-700 rounded-full h-1">
            <div className="bg-blue-500 h-1 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
          <div className="text-xs text-gray-400 mt-1">데이터 동기화 중...</div>
        </div>
      )}

      {/* 상태 메시지 */}
      {syncStatus === 'success' && (
        <div className="mt-2 text-xs text-green-400">
          ✅ 데이터 동기화 완료
        </div>
      )}

      {syncStatus === 'error' && (
        <div className="mt-2 text-xs text-red-400">
          ❌ 동기화 실패. 다시 시도해주세요.
        </div>
      )}

      {/* 연결 상태 상세 정보 */}
      <div className="mt-2 pt-2 border-t border-gray-700">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-gray-400">연결 상태:</span>
            <span className={`ml-1 ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
              {isConnected ? '정상' : '오프라인'}
            </span>
          </div>
          <div>
            <span className="text-gray-400">데이터 신선도:</span>
            <span className={`ml-1 ${timeSinceUpdate < 60000 ? 'text-green-400' : 'text-yellow-400'}`}>
              {timeSinceUpdate < 60000 ? '최신' : '지연'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataSyncIndicator; 