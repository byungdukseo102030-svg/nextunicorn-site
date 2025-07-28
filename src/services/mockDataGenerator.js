// 실시간 스타트업 데이터 생성기
class MockDataGenerator {
  constructor() {
    this.startupIdCounter = 26; // 기존 25개 이후부터 시작
    this.totalStartups = 0; // 전체 스타트업 수 추적
    this.globalStartupCount = 15000; // 전 세계 스타트업 추정 수
    this.categories = [
      "AI/ML", "CleanTech", "HealthTech", "FinTech", "SpaceTech", 
      "QuantumTech", "BioTech", "CyberSecurity", "Robotics", "Blockchain", 
      "EdTech", "AgriTech", "Gaming", "IoT", "DroneTech", "AR/VR", 
      "Web3", "SaaS", "E-commerce", "Logistics", "MedTech", "PropTech",
      "FoodTech", "TravelTech", "FashionTech", "SportsTech", "PetTech",
      "LegalTech", "RegTech", "InsurTech", "WealthTech", "PayTech",
      "LendingTech", "Crypto", "DeFi", "NFT", "Metaverse", "Quantum Computing",
      "Edge Computing", "5G", "6G", "Autonomous Vehicles", "Electric Vehicles",
      "Renewable Energy", "Nuclear Fusion", "Battery Technology", "Hydrogen Fuel",
      "Carbon Capture", "Sustainable Materials", "Circular Economy", "Smart Cities",
      "Digital Twins", "Augmented Reality", "Virtual Reality", "Mixed Reality",
      "Computer Vision", "Natural Language Processing", "Speech Recognition",
      "Predictive Analytics", "Big Data", "Data Science", "Machine Learning",
      "Deep Learning", "Neural Networks", "Federated Learning", "Edge AI",
      "AI Ethics", "Explainable AI", "Quantum AI", "Neuromorphic Computing",
      "Brain-Computer Interface", "Digital Health", "Telemedicine", "Wearables",
      "Precision Medicine", "Gene Therapy", "CRISPR", "Synthetic Biology",
      "Lab-Grown Meat", "Vertical Farming", "Smart Agriculture", "Precision Agriculture",
      "Agri-Robotics", "Plant-Based Foods", "Alternative Proteins", "Food Safety",
      "Supply Chain", "Last-Mile Delivery", "Autonomous Delivery", "Drone Delivery",
      "Hyperloop", "Flying Cars", "Space Tourism", "Satellite Internet", "Space Mining",
      "Mars Colonization", "Ocean Cleanup", "Climate Tech", "Carbon Trading",
      "Green Finance", "Impact Investing", "ESG", "Sustainable Finance"
    ];
    
    this.koreanCategories = [
      "인공지능/머신러닝", "친환경기술", "헬스테크", "핀테크", "우주기술",
      "양자기술", "바이오테크", "사이버보안", "로봇공학", "블록체인",
      "에듀테크", "농업기술", "게임", "사물인터넷", "드론기술", "증강현실/가상현실",
      "웹3", "소프트웨어서비스", "전자상거래", "물류", "메디테크", "프롭테크",
      "푸드테크", "트래블테크", "패션테크", "스포츠테크", "펫테크",
      "리걸테크", "레그테크", "인슈어테크", "웰스테크", "페이테크",
      "렌딩테크", "크립토", "디파이", "NFT", "메타버스", "양자컴퓨팅",
      "엣지컴퓨팅", "5G", "6G", "자율주행차", "전기차",
      "재생에너지", "핵융합", "배터리기술", "수소연료",
      "탄소포집", "지속가능소재", "순환경제", "스마트시티",
      "디지털트윈", "증강현실", "가상현실", "혼합현실",
      "컴퓨터비전", "자연어처리", "음성인식",
      "예측분석", "빅데이터", "데이터사이언스", "머신러닝",
      "딥러닝", "신경망", "연합학습", "엣지AI",
      "AI윤리", "설명가능AI", "양자AI", "뉴로모픽컴퓨팅",
      "뇌-컴퓨터인터페이스", "디지털헬스", "원격의료", "웨어러블",
      "정밀의학", "유전자치료", "크리스퍼", "합성생물학",
      "배양육", "수직농업", "스마트농업", "정밀농업",
      "농업로봇", "식물성식품", "대체단백질", "식품안전",
      "공급망", "라스트마일배송", "자율배송", "드론배송",
      "하이퍼루프", "비행차", "우주관광", "위성인터넷", "우주채굴",
      "화성식민지", "해양정화", "기후기술", "탄소거래",
      "그린파이낸스", "임팩트투자", "ESG", "지속가능금융"
    ];
    
    this.locations = [
      // 미국 주요 도시들
      "San Francisco, CA", "New York, NY", "Austin, TX", "Boston, MA", 
      "Seattle, WA", "Los Angeles, CA", "Palo Alto, CA", "Miami, FL",
      "Chicago, IL", "Denver, CO", "Atlanta, GA", "Portland, OR",
      "San Diego, CA", "Phoenix, AZ", "Dallas, TX", "Houston, TX",
      "Philadelphia, PA", "Washington, DC", "Nashville, TN", "Charlotte, NC",
      "Raleigh, NC", "Orlando, FL", "Tampa, FL", "Las Vegas, NV",
      "Salt Lake City, UT", "Minneapolis, MN", "Detroit, MI", "Pittsburgh, PA",
      "Columbus, OH", "Indianapolis, IN", "Kansas City, MO", "St. Louis, MO",
      "Cincinnati, OH", "Cleveland, OH", "Milwaukee, WI", "Madison, WI",
      "Ann Arbor, MI", "Boulder, CO", "Durham, NC", "Chapel Hill, NC",
      "Berkeley, CA", "Stanford, CA", "Cambridge, MA", "Princeton, NJ",
      
      // 캐나다
      "Toronto, Canada", "Vancouver, Canada", "Montreal, Canada", "Calgary, Canada",
      "Ottawa, Canada", "Edmonton, Canada", "Quebec City, Canada", "Winnipeg, Canada",
      
      // 유럽
      "London, UK", "Berlin, Germany", "Paris, France", "Amsterdam, Netherlands",
      "Stockholm, Sweden", "Copenhagen, Denmark", "Oslo, Norway", "Helsinki, Finland",
      "Zurich, Switzerland", "Geneva, Switzerland", "Vienna, Austria", "Prague, Czech Republic",
      "Warsaw, Poland", "Budapest, Hungary", "Bratislava, Slovakia", "Ljubljana, Slovenia",
      "Tallinn, Estonia", "Riga, Latvia", "Vilnius, Lithuania", "Dublin, Ireland",
      "Barcelona, Spain", "Madrid, Spain", "Lisbon, Portugal", "Rome, Italy",
      "Milan, Italy", "Turin, Italy", "Brussels, Belgium", "Luxembourg",
      "Monaco", "Liechtenstein", "Iceland", "Malta", "Cyprus",
      
      // 아시아
      "Singapore", "Tokyo, Japan", "Seoul, South Korea", "Hong Kong", "Taipei, Taiwan",
      "Shanghai, China", "Beijing, China", "Shenzhen, China", "Guangzhou, China",
      "Hangzhou, China", "Chengdu, China", "Xi'an, China", "Wuhan, China",
      "Bangkok, Thailand", "Ho Chi Minh City, Vietnam", "Hanoi, Vietnam",
      "Jakarta, Indonesia", "Kuala Lumpur, Malaysia", "Manila, Philippines",
      "Mumbai, India", "Bangalore, India", "Delhi, India", "Hyderabad, India",
      "Chennai, India", "Pune, India", "Kolkata, India", "Ahmedabad, India",
      "Dubai, UAE", "Abu Dhabi, UAE", "Riyadh, Saudi Arabia", "Doha, Qatar",
      "Kuwait City, Kuwait", "Manama, Bahrain", "Muscat, Oman", "Amman, Jordan",
      "Beirut, Lebanon", "Tel Aviv, Israel", "Jerusalem, Israel", "Haifa, Israel",
      
      // 오세아니아
      "Sydney, Australia", "Melbourne, Australia", "Brisbane, Australia", "Perth, Australia",
      "Adelaide, Australia", "Canberra, Australia", "Gold Coast, Australia", "Auckland, New Zealand",
      "Wellington, New Zealand", "Christchurch, New Zealand",
      
      // 남아메리카
      "São Paulo, Brazil", "Rio de Janeiro, Brazil", "Belo Horizonte, Brazil",
      "Buenos Aires, Argentina", "Córdoba, Argentina", "Rosario, Argentina",
      "Santiago, Chile", "Valparaíso, Chile", "Bogotá, Colombia", "Medellín, Colombia",
      "Lima, Peru", "Quito, Ecuador", "Guayaquil, Ecuador", "Caracas, Venezuela",
      "Montevideo, Uruguay", "Asunción, Paraguay", "La Paz, Bolivia", "Lima, Peru",
      
      // 아프리카
      "Cape Town, South Africa", "Johannesburg, South Africa", "Pretoria, South Africa",
      "Nairobi, Kenya", "Lagos, Nigeria", "Accra, Ghana", "Cairo, Egypt", "Alexandria, Egypt",
      "Casablanca, Morocco", "Rabat, Morocco", "Tunis, Tunisia", "Algiers, Algeria",
      "Addis Ababa, Ethiopia", "Dar es Salaam, Tanzania", "Kampala, Uganda", "Kigali, Rwanda"
    ];
    
    this.koreanLocations = [
      // 미국 주요 도시들
      "샌프란시스코", "뉴욕", "오스틴", "보스턴", "시애틀", "로스앤젤레스", 
      "팔로알토", "마이애미", "시카고", "덴버", "애틀랜타", "포틀랜드",
      "샌디에고", "피닉스", "댈러스", "휴스턴", "필라델피아", "워싱턴DC",
      "내슈빌", "샬럿", "롤리", "올랜도", "탬파", "라스베가스",
      "솔트레이크시티", "미니애폴리스", "디트로이트", "피츠버그", "콜럼버스",
      "인디애나폴리스", "캔자스시티", "세인트루이스", "신시내티", "클리블랜드",
      "밀워키", "매디슨", "앤아버", "볼더", "더럼", "채플힐",
      "버클리", "스탠포드", "케임브리지", "프린스턴",
      
      // 캐나다
      "토론토", "밴쿠버", "몬트리올", "캘거리", "오타와", "에드먼턴", "퀘벡시티", "위니펙",
      
      // 유럽
      "런던", "베를린", "파리", "암스테르담", "스톡홀름", "코펜하겐", "오슬로", "헬싱키",
      "취리히", "제네바", "비엔나", "프라하", "바르샤바", "부다페스트", "브라티슬라바", "류블랴나",
      "탈린", "리가", "빌뉴스", "더블린", "바르셀로나", "마드리드", "리스본", "로마",
      "밀란", "토리노", "브뤼셀", "룩셈부르크", "모나코", "리히텐슈타인", "아이슬란드", "몰타", "키프로스",
      
      // 아시아
      "싱가포르", "도쿄", "서울", "홍콩", "타이페이", "상하이", "베이징", "선전", "광저우",
      "항저우", "청두", "시안", "우한", "방콕", "호치민시", "하노이", "자카르타", "쿠알라룸푸르",
      "마닐라", "뭄바이", "방갈로르", "델리", "하이데라바드", "첸나이", "푸네", "콜카타", "아마다바드",
      "두바이", "아부다비", "리야드", "도하", "쿠웨이트시티", "마나마", "무스카트", "암만",
      "베이루트", "텔아비브", "예루살렘", "하이파",
      
      // 오세아니아
      "시드니", "멜버른", "브리즈번", "퍼스", "애들레이드", "캔버라", "골드코스트", "오클랜드",
      "웰링턴", "크라이스트처치",
      
      // 남아메리카
      "상파울루", "리우데자네이루", "벨루오리존치", "부에노스아이레스", "코르도바", "로사리오",
      "산티아고", "발파라이소", "보고타", "메데인", "리마", "키토", "과야킬", "카라카스",
      "몬테비데오", "아순시온", "라파스", "리마",
      
      // 아프리카
      "케이프타운", "요하네스버그", "프리토리아", "나이로비", "라고스", "아크라", "카이로", "알렉산드리아",
      "카사블랑카", "라바트", "튀니스", "알제", "아디스아바바", "다르에스살람", "캄팔라", "키갈리"
    ];
    
    this.investors = [
      // 한국 투자자들 (우선순위)
      "카카오벤처스", "네이버 D2SF", "SK텔레콤 벤처스", "KT인베스트먼트", "LG벤처스",
      "삼성벤처투자", "현대자동차벤처스", "포스코벤처스", "GS벤처스", "CJ인베스트먼트",
      "롯데벤처스", "신세계벤처스", "하나벤처스", "KB인베스트먼트", "신한벤처스",
      "우리벤처스", "IBK벤처스", "NH벤처스", "기업은행벤처스", "한국벤처투자",
      "한국개발투자", "한국벤처캐피탈", "한국투자파트너스", "한국벤처캐피탈협회",
      "스마일게이트인베스트먼트", "넥슨벤처스", "넷마블벤처스", "펄어비스벤처스",
      "크래프톤벤처스", "컴투스벤처스", "데브시스터즈벤처스", "스마일게이트벤처스",
      "넥슨인베스트먼트", "넷마블인베스트먼트", "펄어비스인베스트먼트",
      "크래프톤인베스트먼트", "컴투스인베스트먼트", "데브시스터즈인베스트먼트",
      
      // 글로벌 투자자들
      "Sequoia Capital", "Andreessen Horowitz", "Kleiner Perkins", 
      "Union Square Ventures", "General Catalyst", "Bessemer Venture Partners",
      "Accel", "Benchmark", "Greylock Partners", "First Round Capital",
      "Founders Fund", "Tiger Global", "SoftBank Vision Fund", "Insight Partners",
      "Coatue Management", "Dragoneer Investment Group", "D1 Capital Partners",
      "T. Rowe Price", "Fidelity Investments", "BlackRock"
    ];
    
    this.fundingStages = ["Seed", "Series A", "Series B", "Series C", "Series D", "Series E"];
    
    this.companySuffixes = [
      "Tech", "AI", "Labs", "Systems", "Solutions", "Platform", "Hub", 
      "Works", "Studio", "Ventures", "Capital", "Group", "Corp", "Inc",
      "Digital", "Smart", "Next", "Future", "Global", "World"
    ];
    
    this.techKeywords = [
      "AI-powered", "Machine Learning", "Blockchain", "IoT", "Cloud", 
      "Cybersecurity", "Quantum", "Robotics", "Biotech", "Fintech",
      "Edtech", "Healthtech", "Cleantech", "Spacetech", "Web3",
      "AR/VR", "Autonomous", "Digital", "Smart", "Intelligent"
    ];
  }

  // 랜덤 요소 선택 (한국 우선)
  randomChoice(array, isKorean = false) {
    if (isKorean && array === this.locations) {
      // 한국 위치 70% 확률로 선택
      const koreanLocations = [
        "Seoul, South Korea", "Busan, South Korea", "Incheon, South Korea", 
        "Daegu, South Korea", "Daejeon, South Korea", "Gwangju, South Korea",
        "Suwon, South Korea", "Ulsan, South Korea", "Seongnam, South Korea",
        "Bucheon, South Korea", "Ansan, South Korea", "Jeonju, South Korea",
        "Anyang, South Korea", "Pohang, South Korea", "Changwon, South Korea",
        "Jeju, South Korea", "Gangneung, South Korea", "Chuncheon, South Korea",
        "Cheongju, South Korea", "Jeju City, South Korea", "Gangnam, Seoul, South Korea",
        "Mapo, Seoul, South Korea", "Yongsan, Seoul, South Korea", "Jongno, Seoul, South Korea"
      ];
      return Math.random() < 0.7 ? this.randomChoice(koreanLocations) : this.randomChoice(array);
    }
    return array[Math.floor(Math.random() * array.length)];
  }

  // 랜덤 숫자 생성
  randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // 랜덤 가치 생성
  generateValuation() {
    const multipliers = ["M", "B"];
    const multiplier = this.randomChoice(multipliers);
    const value = multiplier === "M" 
      ? this.randomNumber(10, 999) 
      : this.randomNumber(1, 50);
    return `$${value}${multiplier}`;
  }

  // 대규모 초기 데이터 생성
  generateInitialStartups(count = 500) {
    const startups = [];
    console.log(`🌍 전 세계 스타트업 데이터 생성 중... (${count}개)`);
    
    for (let i = 0; i < count; i++) {
      const startup = this.generateNewStartup();
      startup.id = this.startupIdCounter++;
      startup.lastUpdated = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000); // 최근 30일 내
      startups.push(startup);
      
      if (i % 100 === 0) {
        console.log(`📊 ${i + 100}/${count} 스타트업 생성 완료`);
      }
    }
    
    this.totalStartups += startups.length;
    console.log(`✅ 총 ${this.totalStartups}개 스타트업 데이터 생성 완료!`);
    return startups;
  }

  // 지역별 스타트업 분포 통계
  getRegionalDistribution(startups) {
    const distribution = {};
    startups.forEach(startup => {
      const region = this.getRegionFromLocation(startup.location);
      distribution[region] = (distribution[region] || 0) + 1;
    });
    return distribution;
  }

  // 위치에서 지역 추출
  getRegionFromLocation(location) {
    if (location.includes('CA') || location.includes('NY') || location.includes('TX') || 
        location.includes('MA') || location.includes('WA') || location.includes('FL') ||
        location.includes('IL') || location.includes('CO') || location.includes('GA') ||
        location.includes('OR') || location.includes('PA') || location.includes('NC') ||
        location.includes('TN') || location.includes('NV') || location.includes('UT') ||
        location.includes('MN') || location.includes('MI') || location.includes('OH') ||
        location.includes('IN') || location.includes('MO') || location.includes('WI')) {
      return '미국';
    } else if (location.includes('Canada')) {
      return '캐나다';
    } else if (location.includes('UK') || location.includes('Germany') || location.includes('France') ||
               location.includes('Netherlands') || location.includes('Sweden') || location.includes('Denmark') ||
               location.includes('Norway') || location.includes('Finland') || location.includes('Switzerland') ||
               location.includes('Austria') || location.includes('Czech Republic') || location.includes('Poland') ||
               location.includes('Hungary') || location.includes('Slovakia') || location.includes('Slovenia') ||
               location.includes('Estonia') || location.includes('Latvia') || location.includes('Lithuania') ||
               location.includes('Ireland') || location.includes('Spain') || location.includes('Portugal') ||
               location.includes('Italy') || location.includes('Belgium') || location.includes('Luxembourg') ||
               location.includes('Monaco') || location.includes('Liechtenstein') || location.includes('Iceland') ||
               location.includes('Malta') || location.includes('Cyprus')) {
      return '유럽';
    } else if (location.includes('Japan') || location.includes('South Korea') || location.includes('China') ||
               location.includes('Taiwan') || location.includes('Thailand') || location.includes('Vietnam') ||
               location.includes('Indonesia') || location.includes('Malaysia') || location.includes('Philippines') ||
               location.includes('India') || location.includes('UAE') || location.includes('Saudi Arabia') ||
               location.includes('Qatar') || location.includes('Kuwait') || location.includes('Bahrain') ||
               location.includes('Oman') || location.includes('Jordan') || location.includes('Lebanon') ||
               location.includes('Israel')) {
      return '아시아';
    } else if (location.includes('Australia') || location.includes('New Zealand')) {
      return '오세아니아';
    } else if (location.includes('Brazil') || location.includes('Argentina') || location.includes('Chile') ||
               location.includes('Colombia') || location.includes('Peru') || location.includes('Ecuador') ||
               location.includes('Venezuela') || location.includes('Uruguay') || location.includes('Paraguay') ||
               location.includes('Bolivia')) {
      return '남아메리카';
    } else if (location.includes('South Africa') || location.includes('Kenya') || location.includes('Nigeria') ||
               location.includes('Ghana') || location.includes('Egypt') || location.includes('Morocco') ||
               location.includes('Tunisia') || location.includes('Algeria') || location.includes('Ethiopia') ||
               location.includes('Tanzania') || location.includes('Uganda') || location.includes('Rwanda')) {
      return '아프리카';
    } else {
      return '기타';
    }
  }

  // 랜덤 회사명 생성
  generateCompanyName() {
    // 한국 회사명 80% 확률로 생성 (국내 스타트업 우선)
    if (Math.random() < 0.8) {
      const koreanPrefixes = [
        // 지역명
        "서울", "부산", "대구", "인천", "대전", "광주", "울산", "수원", "성남", "부천", 
        "안산", "전주", "안양", "포항", "창원", "제주", "강릉", "춘천", "청주", "강남",
        "마포", "용산", "종로", "영등포", "강서", "송파", "노원", "도봉", "강북", "중랑",
        "동대문", "성동", "광진", "서초", "강남", "동작", "관악", "금천", "구로", "양천",
        
        // 기술 관련
        "넥스트", "퓨처", "스마트", "디지털", "테크", "바이오", "그린", "블루", "레드",
        "알파", "베타", "감마", "델타", "에코", "폭스", "골프", "호텔", "인디아", "줄리엣",
        "킬로", "리마", "마이크", "노벰버", "오스카", "파파", "퀘벡", "로미오", "시에라",
        "탱고", "유니폼", "빅터", "위스키", "엑스레이", "양키", "줄루",
        
        // 한국적 요소
        "한국", "대한", "조선", "고려", "신라", "백제", "가야", "부여", "동이", "예맥",
        "한강", "낙동강", "금강", "영산강", "한라산", "설악산", "지리산", "덕유산", "북한산",
        "남산", "북악산", "관악산", "도봉산", "불암산", "수락산", "아차산", "청계산",
        
        // 현대적 요소
        "모던", "뉴", "네오", "메가", "기가", "테라", "페타", "엑사", "제타", "요타",
        "마이크로", "나노", "피코", "펨토", "아토", "젭토", "욕토"
      ];
      
      const koreanSuffixes = [
        // 기술 관련
        "테크", "AI", "랩스", "시스템", "솔루션", "플랫폼", "허브", "웍스", "스튜디오",
        "벤처스", "캐피탈", "그룹", "코퍼레이션", "인크", "디지털", "스마트", "넥스트", "퓨처",
        "글로벌", "월드", "유니버스", "스페이스", "타임", "에너지", "파워", "포스", "스트림",
        
        // 산업별
        "헬스", "메디", "뱅크", "페이", "커머스", "마켓", "스토어", "몰", "센터", "파크",
        "빌리지", "타운", "시티", "랜드", "월드", "유니버스", "갤럭시", "스타", "플래닛",
        
        // 한국적 요소
        "한국", "대한", "조선", "고려", "신라", "백제", "가야", "부여", "동이", "예맥",
        "한강", "낙동강", "금강", "영산강", "한라산", "설악산", "지리산", "덕유산", "북한산",
        
        // 현대적 요소
        "모던", "뉴", "네오", "메가", "기가", "테라", "페타", "엑사", "제타", "요타"
      ];
      
      const prefix = this.randomChoice(koreanPrefixes);
      const suffix = this.randomChoice(koreanSuffixes);
      
      // 중복 방지 및 자연스러운 조합
      if (prefix === suffix) {
        return `${prefix}테크`;
      }
      
      // 실제 한국 스타트업 이름 패턴 반영
      const koreanStartupPatterns = [
        // 기본 조합
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        `${prefix}${suffix}`,
        
        // 실제 한국 스타트업 이름 패턴 (카카오, 네이버, 쿠팡, 배달의민족 등 참고)
        `${prefix}랩`,
        `${prefix}랩스`,
        `${prefix}스튜디오`,
        `${prefix}웍스`,
        `${prefix}허브`,
        `${prefix}플랫폼`,
        `${prefix}솔루션`,
        `${prefix}시스템`,
        `${prefix}테크`,
        `${prefix}AI`,
        `${prefix}디지털`,
        `${prefix}스마트`,
        `${prefix}넥스트`,
        `${prefix}퓨처`,
        `${prefix}글로벌`,
        `${prefix}월드`,
        `${prefix}유니버스`,
        `${prefix}스페이스`,
        `${prefix}타임`,
        `${prefix}에너지`,
        `${prefix}파워`,
        `${prefix}포스`,
        `${prefix}스트림`,
        `${prefix}헬스`,
        `${prefix}메디`,
        `${prefix}뱅크`,
        `${prefix}페이`,
        `${prefix}커머스`,
        `${prefix}마켓`,
        `${prefix}스토어`,
        `${prefix}몰`,
        `${prefix}센터`,
        `${prefix}파크`,
        `${prefix}빌리지`,
        `${prefix}타운`,
        `${prefix}시티`,
        `${prefix}랜드`,
        `${prefix}갤럭시`,
        `${prefix}스타`,
        `${prefix}플래닛`,
        
        // 실제 한국 스타트업 이름 패턴 추가 (토스, 당근마켓, 무신사 등 참고)
        `${prefix}페이`,
        `${prefix}마켓`,
        `${prefix}스토어`,
        `${prefix}몰`,
        `${prefix}커머스`,
        `${prefix}쇼핑`,
        `${prefix}배송`,
        `${prefix}택배`,
        `${prefix}물류`,
        `${prefix}운송`,
        `${prefix}모빌리티`,
        `${prefix}카`,
        `${prefix}자동차`,
        `${prefix}차량`,
        `${prefix}교통`,
        `${prefix}이동`,
        `${prefix}여행`,
        `${prefix}투어`,
        `${prefix}호텔`,
        `${prefix}숙박`,
        `${prefix}렌탈`,
        `${prefix}공유`,
        `${prefix}렌트`,
        `${prefix}임대`,
        `${prefix}부동산`,
        `${prefix}집`,
        `${prefix}홈`,
        `${prefix}인테리어`,
        `${prefix}가구`,
        `${prefix}가전`,
        `${prefix}전자`,
        `${prefix}IT`,
        `${prefix}소프트웨어`,
        `${prefix}앱`,
        `${prefix}서비스`,
        `${prefix}네트워크`,
        `${prefix}커뮤니티`,
        `${prefix}소셜`,
        `${prefix}미디어`,
        `${prefix}콘텐츠`,
        `${prefix}엔터테인먼트`,
        `${prefix}게임`,
        `${prefix}스포츠`,
        `${prefix}피트니스`,
        `${prefix}웰빙`,
        `${prefix}뷰티`,
        `${prefix}화장품`,
        `${prefix}패션`,
        `${prefix}의류`,
        `${prefix}신발`,
        `${prefix}액세서리`,
        `${prefix}주얼리`,
        `${prefix}시계`,
        `${prefix}가방`,
        `${prefix}지갑`,
        `${prefix}선글라스`,
        `${prefix}모자`,
        `${prefix}양말`,
        `${prefix}운동복`,
        `${prefix}요가`,
        `${prefix}필라테스`,
        `${prefix}골프`,
        `${prefix}테니스`,
        `${prefix}축구`,
        `${prefix}야구`,
        `${prefix}농구`,
        `${prefix}배구`,
        `${prefix}탁구`,
        `${prefix}배드민턴`,
        `${prefix}볼링`,
        `${prefix}당구`,
        `${prefix}스키`,
        `${prefix}서핑`,
        `${prefix}클라이밍`,
        `${prefix}등산`,
        `${prefix}캠핑`,
        `${prefix}낚시`,
        `${prefix}사격`,
        `${prefix}양궁`,
        `${prefix}펜싱`,
        `${prefix}복싱`,
        `${prefix}태권도`,
        `${prefix}유도`,
        `${prefix}검도`,
        `${prefix}합기도`,
        `${prefix}무술`,
        `${prefix}격투기`
      ];
      
      return this.randomChoice(koreanStartupPatterns);
    } else {
      // 해외 스타트업명 (20% 확률)
      const prefixes = [
        "Tech", "Data", "Cloud", "Smart", "Next", "Future", "Global", "Digital",
        "Quantum", "Bio", "Cyber", "Robo", "Auto", "Green", "Blue", "Red",
        "Alpha", "Beta", "Gamma", "Delta", "Echo", "Foxtrot", "Golf", "Hotel",
        "India", "Juliet", "Kilo", "Lima", "Mike", "November", "Oscar", "Papa",
        "Quebec", "Romeo", "Sierra", "Tango", "Uniform", "Victor", "Whiskey",
        "X-ray", "Yankee", "Zulu"
      ];
      
      const suffixes = [
        "Tech", "Data", "Cloud", "Systems", "Solutions", "Platform", "Hub", "Works",
        "Studios", "Ventures", "Capital", "Group", "Corp", "Inc", "Digital", "Smart",
        "Next", "Future", "Global", "World", "Universe", "Space", "Time", "Energy",
        "Power", "Force", "Stream", "Health", "Med", "Bank", "Pay", "Commerce",
        "Market", "Store", "Mall", "Center", "Park", "Village", "Town", "City",
        "Land", "World", "Universe", "Galaxy", "Star", "Planet"
      ];
      
      const prefix = this.randomChoice(prefixes);
      const suffix = this.randomChoice(suffixes);
      
      return `${prefix}${suffix}`;
    }
  }

  // 랜덤 설명 생성
  generateDescription(techKeyword, category) {
    const descriptions = [
      `${techKeyword} platform for ${category.toLowerCase()} solutions`,
      `Revolutionary ${techKeyword} technology in ${category.toLowerCase()}`,
      `${techKeyword} company focused on ${category.toLowerCase()} innovation`,
      `Leading ${techKeyword} provider for ${category.toLowerCase()} industry`,
      `${techKeyword} startup disrupting ${category.toLowerCase()} market`
    ];
    
    return this.randomChoice(descriptions);
  }

  // 랜덤 뉴스 생성
  generateNews() {
    const koreanNewsTemplates = [
      "주요 파트너십 체결",
      "신규 투자 유치 완료",
      "제품 출시 성공",
      "시장 확장 발표",
      "기술 혁신 달성",
      "고객 마일스톤 달성",
      "팀 확장 발표",
      "수상 및 인정",
      "특허 출원 완료",
      "매출 마일스톤 달성",
      "IPO 준비 시작",
      "해외 진출 계획 발표",
      "R&D 센터 설립",
      "대기업과 협력 체결",
      "정부 지원사업 선정",
      "스타트업 어워드 수상",
      "유니콘 기업 진입",
      "시리즈 투자 완료",
      "기술 라이센싱 계약",
      "M&A 협상 진행"
    ];
    
    const englishNewsTemplates = [
      "Major partnership announced",
      "New funding round completed",
      "Product launch successful",
      "Market expansion announced",
      "Technology breakthrough achieved",
      "Customer milestone reached",
      "Team expansion announced",
      "Award recognition received",
      "Patent filed successfully",
      "Revenue milestone achieved"
    ];
    
    const count = this.randomNumber(1, 3);
    const news = [];
    for (let i = 0; i < count; i++) {
      // 한국 뉴스 70% 확률로 선택
      if (Math.random() < 0.7) {
        news.push(this.randomChoice(koreanNewsTemplates));
      } else {
        news.push(this.randomChoice(englishNewsTemplates));
      }
    }
    return news;
  }

  // 랜덤 경쟁사 생성
  generateCompetitors() {
    const koreanCompetitors = [
      "카카오", "네이버", "쿠팡", "배달의민족", "토스", "당근마켓", "야놀자",
      "티빙", "웨이브", "넷플릭스", "스포티파이", "유튜브", "인스타그램",
      "페이스북", "트위터", "링크드인", "줌", "슬랙", "노션", "피그마",
      "스케치", "제로플렉스", "뱅크샐러드", "토스증권", "카카오뱅크",
      "네이버파이낸셜", "신한은행", "KB국민은행", "우리은행", "하나은행",
      "삼성전자", "LG전자", "현대자동차", "기아자동차", "SK하이닉스",
      "삼성바이오로직스", "셀트리온", "LG화학", "포스코", "현대모비스",
      "쿠팡이츠", "요기요", "배민", "스윗트래커", "마켓컬리", "오늘의집",
      "무신사", "29CM", "스타일쉐어", "브랜디", "스타일난다", "에이블리",
      "지그재그", "스타일쉐어", "브랜디", "스타일난다", "에이블리",
      "카카오모빌리티", "카카오택시", "카카오버스", "카카오지하철",
      "네이버지도", "네이버플레이스", "네이버예약", "네이버쇼핑",
      "카카오톡", "카카오스토리", "카카오뮤직", "카카오TV", "카카오게임",
      "네이버웹툰", "네이버시리즈", "네이버뉴스", "네이버블로그",
      "카카오페이", "네이버페이", "삼성페이", "애플페이", "구글페이",
      "토스뱅크", "카카오뱅크", "케이뱅크", "뱅크샐러드", "뱅크월렛",
      "토스증권", "키움증권", "대우증권", "한국투자증권", "NH투자증권",
      "삼성증권", "미래에셋증권", "교보증권", "이베스트증권", "신한투자증권"
    ];
    
    const globalCompetitors = [
      "Amazon", "Google", "Microsoft", "Apple", "Meta", "Netflix", "Uber",
      "Airbnb", "Spotify", "Zoom", "Slack", "Notion", "Figma", "Sketch",
      "Adobe", "Salesforce", "Shopify", "Stripe", "Square", "PayPal",
      "Tesla", "SpaceX", "Palantir", "Snowflake", "Datadog", "Twilio",
      "Zoom", "Slack", "Notion", "Figma", "Sketch", "Adobe", "Salesforce",
      "Shopify", "Stripe", "Square", "PayPal", "Tesla", "SpaceX", "Palantir",
      "Snowflake", "Datadog", "Twilio", "Atlassian", "ServiceNow", "Workday",
      "Oracle", "IBM", "Intel", "AMD", "NVIDIA", "Qualcomm", "Broadcom",
      "Cisco", "Juniper", "VMware", "Red Hat", "MongoDB", "Elastic", "Splunk"
    ];
    
    const count = this.randomNumber(1, 3);
    const selected = [];
    const usedNames = new Set(); // 중복 방지를 위한 Set
    
    for (let i = 0; i < count; i++) {
      let competitor;
      let attempts = 0;
      const maxAttempts = 50; // 무한 루프 방지
      
      do {
        // 한국 경쟁사 70% 확률로 선택
        if (Math.random() < 0.7) {
          competitor = this.randomChoice(koreanCompetitors);
        } else {
          competitor = this.randomChoice(globalCompetitors);
        }
        attempts++;
      } while (usedNames.has(competitor) && attempts < maxAttempts);
      
      // 중복이 아닌 경우에만 추가
      if (!usedNames.has(competitor)) {
        usedNames.add(competitor);
        selected.push(competitor);
      }
    }
    
    return selected;
  }

  // 경쟁사 상세 정보 생성
  generateCompetitorDetails(competitorName) {
    const marketShare = this.randomNumber(5, 45);
    const employees = this.randomNumber(100, 10000);
    const funding = `$${this.randomNumber(10, 500)}M`;
    const founded = this.randomNumber(1995, 2020);
    
    // 위협 수준 계산 (시장 점유율과 자금 조달 기반)
    let threatLevel;
    if (marketShare > 30 || employees > 5000) {
      threatLevel = "높은 위협";
    } else if (marketShare > 15 || employees > 2000) {
      threatLevel = "중간 위협";
    } else {
      threatLevel = "낮은 위협";
    }
    
    return {
      name: competitorName,
      marketShare: `${marketShare}%`,
      employees: `${employees.toLocaleString()}명`,
      funding: funding,
      founded: `${founded}년`,
      threatLevel: threatLevel
    };
  }

  // 새로운 스타트업 생성
  generateNewStartup() {
    const categoryIndex = this.randomNumber(0, this.categories.length - 1);
    const category = this.categories[categoryIndex];
    const koreanCategory = this.koreanCategories[categoryIndex];
    
    // 한국 위치 70% 확률로 선택
    let location, koreanLocation;
    if (Math.random() < 0.7) {
      const koreanLocationOptions = [
        "Seoul, South Korea", "Busan, South Korea", "Incheon, South Korea", 
        "Daegu, South Korea", "Daejeon, South Korea", "Gwangju, South Korea",
        "Suwon, South Korea", "Ulsan, South Korea", "Seongnam, South Korea",
        "Bucheon, South Korea", "Ansan, South Korea", "Jeonju, South Korea",
        "Anyang, South Korea", "Pohang, South Korea", "Changwon, South Korea",
        "Jeju, South Korea", "Gangneung, South Korea", "Chuncheon, South Korea",
        "Cheongju, South Korea", "Jeju City, South Korea", "Gangnam, Seoul, South Korea",
        "Mapo, Seoul, South Korea", "Yongsan, Seoul, South Korea", "Jongno, Seoul, South Korea"
      ];
      const koreanLocationKoreanNames = [
        "서울", "부산", "인천", "대구", "대전", "광주", "수원", "울산", "성남",
        "부천", "안산", "전주", "안양", "포항", "창원", "제주", "강릉", "춘천",
        "청주", "제주시", "강남", "마포", "용산", "종로"
      ];
      const randomIndex = this.randomNumber(0, koreanLocationOptions.length - 1);
      location = koreanLocationOptions[randomIndex];
      koreanLocation = koreanLocationKoreanNames[randomIndex];
    } else {
      const locationIndex = this.randomNumber(0, this.locations.length - 1);
      location = this.locations[locationIndex];
      koreanLocation = this.koreanLocations[locationIndex];
    }
    
    const techKeyword = this.randomChoice(this.techKeywords);
    const companyName = this.generateCompanyName();
    const koreanName = `${companyName} (${koreanCategory})`;
    
    const description = this.generateDescription(techKeyword, category);
    const koreanDescription = `${koreanCategory} 기반 ${techKeyword.toLowerCase()} 플랫폼`;
    
    const founded = this.randomNumber(2018, 2024);
    const funding = this.randomChoice(this.fundingStages);
    const valuation = this.generateValuation();
    const employees = this.randomNumber(10, 1000);
    const ipoProbability = this.randomNumber(30, 95);
    
    // 랜덤 투자자 선택 (한국 투자자 우선)
    const investorCount = this.randomNumber(1, 4);
    const selectedInvestors = [];
    for (let i = 0; i < investorCount; i++) {
      // 한국 투자자 60% 확률로 선택
      let investor;
      if (Math.random() < 0.6) {
        const koreanInvestors = this.investors.slice(0, 35); // 한국 투자자들
        investor = this.randomChoice(koreanInvestors);
      } else {
        const globalInvestors = this.investors.slice(35); // 글로벌 투자자들
        investor = this.randomChoice(globalInvestors);
      }
      if (!selectedInvestors.includes(investor)) {
        selectedInvestors.push(investor);
      }
    }
    
    // 최근 투자 날짜 (최근 6개월 내)
    const lastFunding = new Date();
    lastFunding.setDate(lastFunding.getDate() - this.randomNumber(1, 180));
    
    const startup = {
      id: this.startupIdCounter++,
      name: companyName,
      koreanName: koreanName,
      description: description,
      koreanDescription: koreanDescription,
      ipoProbability: ipoProbability,
      category: category,
      koreanCategory: koreanCategory,
      founded: founded,
      location: location,
      koreanLocation: koreanLocation,
      funding: funding,
      valuation: valuation,
      employees: employees,
      lastFunding: lastFunding.toISOString().split('T')[0],
      investors: selectedInvestors,
      competitors: this.generateCompetitors().map(competitor => this.generateCompetitorDetails(competitor)),
      news: this.generateNews(),
      lastUpdated: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    
    return startup;
  }

  // 기존 스타트업 업데이트
  updateExistingStartup(startup) {
    const updates = {};
    
    // 30% 확률로 가치 변경
    if (Math.random() < 0.3) {
      updates.valuation = this.generateValuation();
    }
    
    // 20% 확률로 IPO 확률 변경
    if (Math.random() < 0.2) {
      const change = this.randomNumber(-10, 10);
      updates.ipoProbability = Math.max(0, Math.min(100, startup.ipoProbability + change));
    }
    
    // 15% 확률로 뉴스 추가
    if (Math.random() < 0.15) {
      const newNews = this.generateNews()[0];
      updates.news = [...startup.news, newNews].slice(-3); // 최대 3개 유지
    }
    
    // 10% 확률로 직원 수 변경
    if (Math.random() < 0.1) {
      const change = this.randomNumber(-50, 100);
      updates.employees = Math.max(1, startup.employees + change);
    }
    
    if (Object.keys(updates).length > 0) {
      updates.lastUpdated = new Date().toISOString();
      return { ...startup, ...updates };
    }
    
    return startup;
  }

  // 시장 트렌드 데이터 생성
  generateMarketTrends() {
    const trends = this.categories.map(category => ({
      category: category,
      growth: this.randomNumber(5, 25),
      startups: this.randomNumber(50, 500),
      avgValuation: this.generateValuation(),
      fundingRounds: this.randomNumber(10, 100),
      avgProbability: this.randomNumber(60, 85)
    }));
    
    return {
      trends: trends,
      lastUpdated: new Date().toISOString(),
      totalStartups: trends.reduce((sum, t) => sum + t.startups, 0),
      avgGrowth: Math.round(trends.reduce((sum, t) => sum + t.growth, 0) / trends.length)
    };
  }

  // 투자자 활동 데이터 생성
  generateInvestorActivity() {
    const activities = [];
    const activityCount = this.randomNumber(5, 15);
    
    for (let i = 0; i < activityCount; i++) {
      const investor = this.randomChoice(this.investors);
      const startup = this.generateNewStartup();
      
      activities.push({
        id: Date.now() + i,
        investor: investor,
        startup: startup.name,
        activity: this.randomChoice([
          "Series A Investment",
          "Series B Investment", 
          "Series C Investment",
          "Board Seat",
          "Strategic Partnership",
          "Follow-on Investment"
        ]),
        amount: this.generateValuation(),
        date: new Date(Date.now() - this.randomNumber(0, 30) * 24 * 60 * 60 * 1000).toISOString(),
        category: startup.category
      });
    }
    
    return activities.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // IPO 발표 데이터 생성
  generateIPOAnnouncement() {
    const companies = ["Stripe", "SpaceX", "OpenAI", "Discord", "Pinterest", "Airbnb", "Uber", "Lyft"];
    const company = this.randomChoice(companies);
    
    return {
      companyName: company,
      announcementDate: new Date().toISOString(),
      expectedDate: new Date(Date.now() + this.randomNumber(30, 365) * 24 * 60 * 60 * 1000).toISOString(),
      valuation: this.generateValuation(),
      exchange: this.randomChoice(["NYSE", "NASDAQ", "Private"]),
      underwriters: [
        this.randomChoice(["Goldman Sachs", "Morgan Stanley", "JPMorgan Chase", "Bank of America"])
      ]
    };
  }

  // 투자 라운드 데이터 생성
  generateFundingRound() {
    const startup = this.generateNewStartup();
    const investors = [];
    const investorCount = this.randomNumber(1, 5);
    
    for (let i = 0; i < investorCount; i++) {
      investors.push(this.randomChoice(this.investors));
    }
    
    return {
      companyName: startup.name,
      round: this.randomChoice(["Seed", "Series A", "Series B", "Series C", "Series D"]),
      amount: this.generateValuation(),
      investors: investors,
      date: new Date().toISOString(),
      category: startup.category,
      valuation: this.generateValuation()
    };
  }
}

export default MockDataGenerator; 