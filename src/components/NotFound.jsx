import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-white mb-4">404</div>
        <div className="text-6xl mb-8">🦄</div>
        <h1 className="text-3xl font-bold text-white mb-4">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-gray-300 mb-8 max-w-md mx-auto">
          요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다. 
          홈페이지로 돌아가서 다시 시도해보세요.
        </p>
        <div className="space-x-4">
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            홈으로 돌아가기
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            대시보드로 이동
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound; 