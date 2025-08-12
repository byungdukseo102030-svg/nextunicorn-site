import React, { useEffect, useState } from 'react';

const PerformanceOptimizer = () => {
  const [performanceData, setPerformanceData] = useState({
    loadTime: 0,
    memoryUsage: 0,
    fps: 60,
    isOptimized: true
  });

  useEffect(() => {
    // 페이지 로드 시간 측정
    const loadTime = performance.now();
    setPerformanceData(prev => ({ ...prev, loadTime }));

    // 메모리 사용량 모니터링
    const checkMemory = () => {
      if ('memory' in performance) {
        const memoryInfo = performance.memory;
        const memoryUsage = (memoryInfo.usedJSHeapSize / memoryInfo.totalJSHeapSize) * 100;
        setPerformanceData(prev => ({ ...prev, memoryUsage }));
      }
    };

    // FPS 모니터링
    let frameCount = 0;
    let lastTime = performance.now();
    
    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setPerformanceData(prev => ({ ...prev, fps }));
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measureFPS);
    };

    // 성능 최적화 체크
    const checkOptimization = () => {
      const isOptimized = performanceData.fps >= 50 && performanceData.memoryUsage < 80;
      setPerformanceData(prev => ({ ...prev, isOptimized }));
    };

    // 주기적 체크
    const interval = setInterval(() => {
      checkMemory();
      checkOptimization();
    }, 5000);

    // FPS 측정 시작
    measureFPS();

    return () => {
      clearInterval(interval);
    };
  }, []);

  // 성능 경고 표시
  if (!performanceData.isOptimized) {
    return (
      <div className="fixed top-4 right-4 bg-yellow-500/90 backdrop-blur-sm p-4 rounded-xl border border-yellow-400 z-50">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-900">⚠️</span>
          <div>
            <p className="text-yellow-900 font-medium">성능 최적화 권장</p>
            <p className="text-yellow-800 text-sm">FPS: {performanceData.fps}, 메모리: {performanceData.memoryUsage.toFixed(1)}%</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default PerformanceOptimizer; 