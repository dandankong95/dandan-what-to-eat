/* 오늘 뭐 먹지? — 메뉴 룰렛 & 자취 냉장고 파먹기 (단단콩)
   모든 기록은 브라우저 localStorage에만 저장됩니다. 서버 전송 없음. */
(function () {
  'use strict';

  var KEY = 'dandan-eat-v1';
  var CATS = ['전체', '한식', '중식', '일식', '양식', '야식', '자취초간단'];
  var WC = ['#FFE2CB', '#FFD9E4', '#E6DDFA', '#D8F1E4', '#FFF2C9', '#FFE6DA', '#DDEBFC', '#F2E3F8'];

  /* ── 메뉴 데이터: [이름, 이모지, 카테고리, kcal, 1인분 예산, 추천 반찬, 한 줄 팁, 룰렛 라벨] ── */
  var MENU_RAW = [
    /* 한식 */
    ['김치볶음밥', '🍚', '한식', 600, 4000, '계란후라이 · 깍두기', '찬밥에 김치 국물 한 숟갈이면 맛이 확 살아요.'],
    ['된장찌개', '🍲', '한식', 380, 5000, '애호박 · 밥 한 공기', '된장은 끓는 물에 풀어야 덩어리가 안 생겨요.'],
    ['제육볶음', '🥘', '한식', 780, 8000, '쌈배추 · 쌈장', '고추장·간장 반반에 설탕 조금이 자취 맛의 비결.'],
    ['비빔밥', '🥗', '한식', 620, 6000, '계란후라이 · 미역국', '냉장고 반찬 하나씩 넣으면 바로 완성.'],
    ['불고기덮밥', '🍱', '한식', 720, 7500, '단무지 · 양파절임', '배즙 대신 설탕 반 스푼이면 충분해요.'],
    ['김치찌개', '🥘', '한식', 450, 6500, '계란말이 · 밥', '묵은지일수록 설탕 반 스푼으로 신맛을 잡아요.'],
    ['순두부찌개', '🍲', '한식', 400, 6500, '계란 · 밥', '계란은 마지막에 풀어야 부드러워요.'],
    ['계란말이', '🍳', '한식', 320, 3000, '김 · 밥', '약불에서 천천히 말면 예쁘게 안 찢어져요.'],
    ['콩나물국밥', '🍲', '한식', 400, 5000, '겉절이 · 계란', '콩나물은 뚜껑 열고 끓여야 비린내가 안 나요.'],
    ['닭갈비', '🍗', '한식', 750, 8500, '쌈채소 · 모짜렐라', '마지막에 볶음밥까지 하면 한 끼가 두 끼.'],
    ['김치전', '🥞', '한식', 520, 4000, '양파간장 · 사이다', '김치 국물과 밀가루만 있으면 반죽 끝.'],
    ['부대찌개', '🍲', '한식', 780, 8000, '라면사리 · 밥', '라면은 먹기 직전에 넣어야 안 불어요.'],
    ['잔치국수', '🍜', '한식', 480, 4500, '김치 · 부추', '국물에 국간장 반 스푼이면 깊은 맛.'],
    ['고추장찌개', '🍲', '한식', 420, 6000, '두부 · 밥', '고추장 반, 된장 반이 국물 맛의 균형.'],
    ['참치김치찌개', '🥘', '한식', 430, 5500, '계란말이 · 밥', '참치 기름까지 넣어야 고소해요.'],

    /* 중식 */
    ['짜장면', '🍜', '중식', 700, 6000, '단무지 · 양파', '양파를 듬뿍 볶아야 단맛이 나요.'],
    ['짬뽕', '🍲', '중식', 650, 8500, '단무지 · 군만두', '불 맛은 센 불에 재료를 한 번에 볶을 때.'],
    ['볶음밥', '🍚', '중식', 660, 6500, '계란탕 · 단무지', '밥은 하루 지난 것이 고슬고슬해요.'],
    ['마파두부', '🥘', '중식', 520, 6000, '밥 · 계란탕', '두부는 끓는 물에 한 번 데치면 부서지지 않아요.'],
    ['깐풍기', '🍗', '중식', 780, 11000, '밥 · 양배추 샐러드', '튀김옷은 두 번 튀기면 훨씬 바삭해요.'],
    ['마라탕', '🌶️', '중식', 750, 11000, '밥 · 꿔바로우', '면은 따로 삶아 마지막에 넣어요.'],
    ['짜장밥', '🍱', '중식', 720, 6500, '단무지 · 계란탕', '밥 위에 짜장을 살짝 남겨 두면 든든해요.'],
    ['꿔바로우', '🍖', '중식', 850, 10000, '짬뽕 국물 조금', '찹쌀가루를 섞으면 쫀득함이 살아요.'],
    ['탕수육 (소)', '🍖', '중식', 900, 12000, '단무지 · 사이다', '소스는 먹기 직전에 부어야 눅눅하지 않아요.', '탕수육'],
    ['군만두', '🥟', '중식', 480, 4500, '김치 · 간장', '에어프라이어 180도 8분이면 바삭.'],

    /* 일식 */
    ['초밥 10피스', '🍣', '일식', 560, 13000, '미소국 · 단무지', '와사비는 밥 쪽에 조금만.'],
    ['라멘', '🍜', '일식', 800, 9500, '계란 추가 · 김', '면은 1분 30초만 삶아 쫄깃하게.'],
    ['규동', '🍱', '일식', 700, 7500, '미소국 · 단무지', '양파를 먼저 볶아 단맛을 내요.'],
    ['가츠동', '🍱', '일식', 850, 9000, '미소국 · 양배추', '돈가스는 마지막에 올려야 바삭해요.'],
    ['우동', '🍜', '일식', 480, 5500, '유부초밥 · 튀김', '국물은 가쓰오부시로 내면 5분이면 끝.'],
    ['오니기리 2개', '🍙', '일식', 420, 3500, '미소국 · 타마고', '밥에 참기름 한 방울이면 편의점맛.'],
    ['회덮밥', '🍣', '일식', 620, 12000, '미소국 · 와사비', '초밥용 초를 밥에 미리 섞어 두세요.'],
    ['카레라이스', '🍛', '일식', 780, 7000, '후쿠진즈케 · 샐러드', '카레는 하루 지나면 더 맛있어요.'],
    ['텐동', '🍤', '일식', 780, 10000, '미소국 · 단무지', '튀김옷은 차가운 물로 반죽해야 바삭.'],
    ['야키토리', '🍢', '일식', 520, 9000, '삶은 계란 · 탄산수', '소금·간장 반반으로 구우면 딱 좋아요.'],

    /* 양식 */
    ['토마토 파스타', '🍝', '양식', 650, 8000, '갈릭브레드 · 샐러드', '면수 한 컵은 꼭 남겨 두세요.'],
    ['크림 파스타', '🍝', '양식', 850, 9500, '갈릭브레드 · 피클', '우유+치즈면 생크림 없이도 됩니다.'],
    ['치즈피자 (개인)', '🍕', '양식', 850, 9000, '피클 · 탄산수', '에어프라이어 180도 7분이면 충분.'],
    ['햄버거 세트', '🍔', '양식', 900, 8500, '감자튀김 · 피클', '빵 안쪽을 살짝 구우면 눅눅하지 않아요.', '햄버거'],
    ['함박스테이크', '🥩', '양식', 780, 11000, '밥 · 샐러드', '가운데를 눌러 구우면 부풀지 않아요.'],
    ['샌드위치', '🥪', '양식', 420, 5500, '수프 · 과일', '속재료는 먹기 직전에 채워요.'],
    ['오므라이스', '🍳', '양식', 780, 7000, '샐러드 · 피클', '계란은 반숙에서 접어야 부드러워요.'],
    ['리조또', '🍚', '양식', 700, 8500, '바게트 · 샐러드', '밥을 먼저 버터에 볶으면 고소해요.'],
    ['감바스', '🍤', '양식', 620, 12000, '바게트 · 샐러드', '마늘은 약불에서 천천히 익혀요.'],
    ['프렌치토스트', '🍞', '양식', 480, 4000, '과일 · 우유', '식빵은 하루 지난 게 더 맛있어요.'],
    ['스테이크 (등심)', '🥩', '양식', 850, 19000, '구운 채소 · 탄산수', '굽고 나서 3분 쉬어야 육즙이 살아요.'],

    /* 야식 */
    ['라면', '🍜', '야식', 500, 1500, '계란 · 김치', '스프는 반만 넣으면 국물이 깔끔해요.'],
    ['떡볶이', '🥘', '야식', 550, 4000, '순대 · 튀김', '떡은 물에 10분 불려야 쫄깃해요.'],
    ['치킨 한 마리', '🍗', '야식', 1200, 20000, '치킨무 · 탄산수', '남으면 다음 날 볶음밥으로.', '치킨'],
    ['족발 (소)', '🍖', '야식', 950, 15000, '막국수 · 쌈', '쌈에 새우젓 조금이면 맛이 살아요.', '족발'],
    ['닭발', '🐔', '야식', 620, 8000, '계란찜 · 주먹밥', '국물은 졸여야 매운맛이 진해져요.'],
    ['곱창 1인', '🍲', '야식', 1000, 15000, '부추 · 볶음밥', '부추는 마지막 30초만 익혀요.', '곱창'],
    ['편의점 안주 세트', '🏪', '야식', 700, 7000, '삼각김밥 · 탄산수', '안주는 단백질 위주로 고르면 덜 부어요.', '편의점'],
    ['닭강정', '🍗', '야식', 680, 7000, '치킨무 · 사이다', '소스는 불 끄고 버무려야 안 타요.'],
    ['핫도그', '🌭', '야식', 450, 3000, '감자튀김', '겉면을 살짝 구우면 훨씬 바삭.'],
    ['컵라면 + 삼각김밥', '🍙', '야식', 600, 2800, '김치 · 삶은 계란', '물은 표시선보다 조금 적게.', '컵라면'],

    /* 자취초간단 */
    ['계란간장밥', '🍚', '자취초간단', 480, 1800, '김 · 참기름', '밥+계란+간장+참기름, 3분이면 끝.'],
    ['참치마요덮밥', '🍚', '자취초간단', 620, 3500, '김 · 단무지', '참치 기름은 빼야 느끼하지 않아요.'],
    ['두부김치', '🥘', '자취초간단', 420, 4000, '밥 · 김', '두부는 팬에 노릇하게만 구워 주세요.'],
    ['전자레인지 계란찜', '🍳', '자취초간단', 180, 1200, '밥 · 김치', '계란 2개+물 4숟갈, 2분 30초.', '계란찜'],
    ['스팸마요덮밥', '🍚', '자취초간단', 680, 3800, '김 · 김치', '스팸은 구워서 올려야 고소해요.'],
    ['오믈렛', '🍳', '자취초간단', 380, 2000, '토스트 · 우유', '우유 한 숟갈 넣으면 더 부드러워요.'],
    ['참치김치볶음밥', '🍚', '자취초간단', 580, 3000, '계란후라이 · 김', '김치를 먼저 볶아야 신맛이 날아가요.', '참치김치볶음'],
    ['햄치즈토스트', '🍞', '자취초간단', 420, 2500, '우유 · 과일', '치즈는 불 끄고 올려야 안 타요.'],
    ['컵라면 업그레이드', '🍜', '자취초간단', 520, 2200, '계란 · 대파', '스프 반+간장 반 스푼이면 국물이 깔끔.', '컵라면'],
    ['감자전', '🥔', '자취초간단', 480, 3000, '양파간장 · 김치', '감자 갈 때 물은 꼭 따라 버리세요.'],
    ['어묵우동', '🍜', '자취초간단', 510, 3500, '김 · 계란', '어묵은 마지막에 넣어야 부풀지 않아요.'],
    ['만두찜', '🥟', '자취초간단', 480, 3500, '김치 · 간장', '찜기에 8분, 전자레인지 3분.']
  ];

  var MENUS = MENU_RAW.map(function (a, i) {
    return { i: i, n: a[0], e: a[1], c: a[2], k: a[3], p: a[4], s: a[5], t: a[6], w: a[7] || a[0] };
  });

  /* ── 냉장고 재료 ── */
  var ING_RAW = [
    ['egg', '계란', '🥚', '단백질'],
    ['tofu', '두부', '🤍', '단백질'],
    ['tuna', '참치캔', '🐟', '단백질'],
    ['spam', '스팸', '🥫', '단백질'],
    ['ham', '햄', '🍖', '단백질'],
    ['fishcake', '어묵', '🍢', '단백질'],
    ['dumpling', '만두', '🥟', '단백질'],
    ['pork', '돼지고기', '🥩', '단백질'],
    ['chicken', '닭가슴살', '🍗', '단백질'],
    ['greenonion', '대파', '🌿', '채소'],
    ['onion', '양파', '🧅', '채소'],
    ['potato', '감자', '🥔', '채소'],
    ['carrot', '당근', '🥕', '채소'],
    ['beansprout', '콩나물', '🌱', '채소'],
    ['zucchini', '애호박', '🥒', '채소'],
    ['mushroom', '버섯', '🍄', '채소'],
    ['cabbage', '양배추', '🥬', '채소'],
    ['rice', '즉석밥', '🍚', '면·밥'],
    ['ramen', '라면', '🍜', '면·밥'],
    ['udon', '우동면', '🍥', '면·밥'],
    ['tteok', '떡', '🍡', '면·밥'],
    ['bread', '식빵', '🍞', '면·밥'],
    ['kimchi', '김치', '🌶️', '기타'],
    ['kim', '김', '🍃', '기타'],
    ['cheese', '슬라이스치즈', '🧀', '기타'],
    ['milk', '우유', '🥛', '기타'],
    ['mayo', '마요네즈', '🥄', '기타']
  ];
  var INGS = ING_RAW.map(function (a) { return { id: a[0], n: a[1], e: a[2], g: a[3] }; });
  var ING_GROUPS = ['단백질', '채소', '면·밥', '기타'];
  var ING_BY_ID = {};
  INGS.forEach(function (g) { ING_BY_ID[g.id] = g; });

  /* ── 초간단 레시피 ── */
  var RECIPES = [
    { n: '계란간장밥', e: '🍚', needs: ['rice', 'egg', 'kim'], time: 3, k: 480, p: 1800,
      steps: ['따뜻한 밥에 계란후라이를 올려요.', '간장 1스푼+참기름 반 스푼을 넣고 비벼요.', '김을 부숴 올리면 완성.'],
      tip: '간장은 밥 위에 둘러 넣어야 짜지 않아요.' },
    { n: '참치마요덮밥', e: '🍚', needs: ['rice', 'tuna', 'egg', 'kim', 'mayo'], time: 4, k: 620, p: 3500,
      steps: ['참치캔 기름을 빼고 마요네즈 2스푼과 섞어요.', '밥 위에 참치마요를 올리고 계란후라이를 얹어요.', '김가루를 뿌려 마무리.'],
      tip: '참치 기름을 빼야 느끼하지 않아요.' },
    { n: '스팸마요덮밥', e: '🍚', needs: ['rice', 'spam', 'egg', 'mayo'], time: 4, k: 680, p: 3800,
      steps: ['스팸을 얇게 썰어 노릇하게 구워요.', '밥에 스팸·계란후라이·마요네즈를 올려요.', '간장 반 스푼으로 간을 맞춰요.'],
      tip: '스팸은 구워야 고소해요.' },
    { n: '김치볶음밥', e: '🍚', needs: ['rice', 'kimchi', 'egg'], time: 5, k: 600, p: 3000,
      steps: ['김치를 잘게 썰어 참기름에 볶아요.', '밥을 넣고 김치 국물 2스푼과 함께 볶아요.', '계란후라이를 올려요.'],
      tip: '김치를 먼저 볶아야 신맛이 날아가요.' },
    { n: '두부김치', e: '🥘', needs: ['tofu', 'kimchi'], time: 5, k: 420, p: 4000,
      steps: ['두부를 1cm로 썰어 팬에 노릇하게 구워요.', '김치를 설탕 반 스푼과 함께 볶아요.', '두부 위에 김치를 올려요.'],
      tip: '김치는 국물째 볶으면 맛이 살아요.' },
    { n: '두부부침', e: '🥘', needs: ['tofu'], time: 6, k: 260, p: 2500,
      steps: ['두부 물기를 키친타월로 꾹 눌러 빼요.', '소금을 살짝 뿌려 팬에 노릇하게 부쳐요.', '간장+다진 대파에 찍어 먹어요.'],
      tip: '물기를 빼야 팬에 안 붙어요.' },
    { n: '전자레인지 계란찜', e: '🍳', needs: ['egg', 'greenonion'], time: 3, k: 180, p: 1200,
      steps: ['계란 2개+물 4스푼+소금을 그릇에 풀어요.', '전자레인지 2분 30초, 한 번 섞고 30초 더.', '대파를 송송 올려요.'],
      tip: '뚜껑을 살짝 덮어야 부풀어 넘치지 않아요.' },
    { n: '라면+계란', e: '🍜', needs: ['ramen', 'egg', 'greenonion'], time: 4, k: 550, p: 2000,
      steps: ['물 500ml를 끓이고 스프 반을 넣어요.', '면과 대파를 넣고 2분 끓여요.', '계란을 풀어 30초만 더.'],
      tip: '스프 반+간장 반 스푼이면 국물이 깔끔해요.' },
    { n: '김치라면', e: '🍜', needs: ['ramen', 'kimchi'], time: 4, k: 520, p: 1800,
      steps: ['물을 끓이고 김치를 먼저 넣어요.', '스프 반, 면을 넣고 3분 끓여요.', '대파나 김치를 조금 더 넣고 한소끔.'],
      tip: '김치는 2분 먼저 끓여야 국물이 시원해요.' },
    { n: '어묵우동', e: '🍜', needs: ['udon', 'fishcake', 'greenonion'], time: 5, k: 510, p: 3500,
      steps: ['물 500ml에 우동 스프를 풀어 끓여요.', '어묵과 우동면을 넣고 2분.', '대파를 올려 마무리.'],
      tip: '어묵은 마지막에 넣어야 부풀지 않아요.' },
    { n: '계란우동', e: '🍜', needs: ['udon', 'egg', 'greenonion'], time: 5, k: 480, p: 3000,
      steps: ['물을 끓여 우동 스프를 풀어요.', '우동면을 넣고 2분 삶아요.', '불을 끄고 계란을 풀어 대파를 올려요.'],
      tip: '계란은 불을 끄고 풀면 부드러워요.' },
    { n: '참치김치찌개', e: '🥘', needs: ['tuna', 'kimchi', 'tofu', 'greenonion'], time: 8, k: 380, p: 4500,
      steps: ['김치를 참기름에 2분 볶아요.', '물 400ml, 참치캔(기름째), 두부를 넣고 5분 끓여요.', '대파를 넣고 한소끔.'],
      tip: '참치 기름까지 넣어야 고소해요.' },
    { n: '돼지고기김치찌개', e: '🥘', needs: ['pork', 'kimchi', 'tofu', 'greenonion'], time: 12, k: 520, p: 6500,
      steps: ['돼지고기를 참기름에 볶아요.', '김치·물 500ml를 넣고 10분 끓여요.', '두부·대파를 넣고 2분 더.'],
      tip: '묵은지면 설탕 반 스푼으로 신맛을 잡아요.' },
    { n: '콩나물국', e: '🍲', needs: ['beansprout', 'greenonion', 'egg'], time: 7, k: 180, p: 2000,
      steps: ['콩나물 1줌을 씻어 물 600ml에 넣어요.', '뚜껑 열고 5분 끓여요.', '대파·소금·계란으로 마무리.'],
      tip: '뚜껑을 열고 끓여야 비린내가 안 나요.' },
    { n: '애호박볶음', e: '🥒', needs: ['zucchini', 'onion', 'greenonion'], time: 6, k: 220, p: 3000,
      steps: ['애호박·양파를 얇게 썰어요.', '식용유에 3분 볶고 소금(또는 새우젓)으로 간해요.', '대파를 넣고 30초 더.'],
      tip: '애호박은 얇게 썰어야 빨리 익어요.' },
    { n: '감자조림', e: '🥔', needs: ['potato', 'onion'], time: 12, k: 320, p: 2500,
      steps: ['감자를 한입 크기로 썰어 물에 5분 담가요.', '간장 2+설탕 1+물 100ml에 10분 조려요.', '국물이 졸면 참기름 반 스푼.'],
      tip: '감자는 전분을 빼야 국물이 맑아요.' },
    { n: '감자전', e: '🥔', needs: ['potato', 'onion'], time: 10, k: 480, p: 3000,
      steps: ['감자 2개를 강판에 갈아요.', '물을 살짝 따라 버리고 소금·양파를 섞어요.', '식용유에 얇게 부쳐요.'],
      tip: '감자 갈 때 물은 꼭 따라 버리세요.' },
    { n: '어묵볶음', e: '🍢', needs: ['fishcake', 'onion'], time: 5, k: 300, p: 3000,
      steps: ['어묵을 한입 크기로 썰어요.', '식용유에 양파와 3분 볶아요.', '간장 1+설탕 반+고춧가루 조금으로 마무리.'],
      tip: '어묵은 뜨거운 물에 한 번 데치면 기름이 빠져요.' },
    { n: '군만두', e: '🥟', needs: ['dumpling'], time: 5, k: 480, p: 3500,
      steps: ['냉동만두를 팬에 가지런히 놓아요.', '물 3스푼 넣고 뚜껑 덮어 4분 쪄요.', '물이 졸면 기름을 둘러 바삭하게.'],
      tip: '에어프라이어 180도 8분도 좋아요.' },
    { n: '만두김치전골', e: '🥟', needs: ['dumpling', 'kimchi', 'greenonion'], time: 8, k: 540, p: 4500,
      steps: ['김치와 물 300ml를 넣고 끓여요.', '만두·두부를 넣고 5분.', '대파를 올려 마무리.'],
      tip: '만두는 마지막에 넣어야 터지지 않아요.' },
    { n: '햄치즈토스트', e: '🍞', needs: ['bread', 'ham', 'cheese', 'egg'], time: 4, k: 420, p: 2500,
      steps: ['식빵에 햄·치즈·계란후라이를 올려요.', '팬에 눌러 앞뒤로 노릇하게 구워요.', '반으로 잘라 마무리.'],
      tip: '치즈는 불 끄고 올려야 안 타요.' },
    { n: '계란토스트', e: '🍞', needs: ['bread', 'egg'], time: 4, k: 350, p: 1800,
      steps: ['식빵 가운데를 눌러 계란을 깨 넣어요.', '약불에서 뚜껑 덮고 3분 구워요.', '소금·후추로 마무리.'],
      tip: '약불이어야 빵이 안 타요.' },
    { n: '마요계란밥', e: '🍚', needs: ['rice', 'egg', 'mayo'], time: 3, k: 520, p: 2000,
      steps: ['따뜻한 밥에 계란후라이를 올려요.', '마요네즈 1스푼+간장 반 스푼을 넣어요.', '비벼서 먹어요.'],
      tip: '마요네즈는 적게 넣어야 느끼하지 않아요.' },
    { n: '양배추쌈+마요', e: '🥬', needs: ['cabbage', 'mayo'], time: 3, k: 180, p: 1500,
      steps: ['양배추를 얇게 채 썰어요.', '찬물에 5분 담갔다 물기를 빼요.', '마요네즈+간장 반 스푼에 찍어 먹어요.'],
      tip: '찬물에 담그면 아삭해져요.' },
    { n: '닭가슴살샐러드', e: '🍗', needs: ['chicken', 'cabbage', 'mayo'], time: 7, k: 320, p: 4500,
      steps: ['닭가슴살을 전자레인지에 3분 익혀 찢어요.', '양배추·마요네즈·소금을 넣고 버무려요.', '후추를 뿌려 마무리.'],
      tip: '닭가슴살은 물 2스푼과 함께 돌리면 촉촉해요.' },
    { n: '버섯간장밥', e: '🍄', needs: ['rice', 'mushroom', 'greenonion'], time: 5, k: 420, p: 2200,
      steps: ['버섯을 얇게 썰어 참기름에 볶아요.', '간장 1스푼+설탕 조금으로 간해요.', '밥에 올리고 대파를 뿌려요.'],
      tip: '버섯은 물기가 날아갈 때까지 볶아요.' },
    { n: '어묵떡볶이', e: '🍡', needs: ['tteok', 'fishcake', 'greenonion'], time: 8, k: 520, p: 4000,
      steps: ['물 300ml에 고추장 1.5스푼+설탕 1을 풀어요.', '떡·어묵을 넣고 5분 끓여요.', '대파를 올려 마무리.'],
      tip: '떡은 미리 물에 불려야 쫄깃해요.' },
    { n: '김치떡볶이', e: '🍡', needs: ['tteok', 'kimchi'], time: 7, k: 480, p: 3000,
      steps: ['김치 국물과 물 300ml를 끓여요.', '떡과 김치를 넣고 5분 끓여요.', '고추장 반 스푼으로 간을 맞춰요.'],
      tip: '김치 국물을 쓰면 설탕 없이도 달큰해요.' },
    { n: '스팸김치볶음밥', e: '🍚', needs: ['rice', 'spam', 'kimchi'], time: 5, k: 660, p: 3500,
      steps: ['스팸을 깍둑 썰어 볶아요.', '김치를 넣고 2분 더 볶아요.', '밥을 넣고 고춧가루 조금으로 볶아요.'],
      tip: '스팸을 먼저 볶아야 기름이 밥에 배어요.' },
    { n: '참치김치볶음밥', e: '🍚', needs: ['rice', 'tuna', 'kimchi'], time: 5, k: 580, p: 3000,
      steps: ['김치를 잘게 썰어 볶아요.', '참치캔(기름 빼기)을 넣고 볶아요.', '밥·김치 국물 1스푼으로 볶고 계란후라이를 올려요.'],
      tip: '참치를 넣으면 김치만큼 짜지 않게 균형이 맞아요.' },
    { n: '감자샐러드', e: '🥔', needs: ['potato', 'egg', 'mayo'], time: 12, k: 350, p: 3000,
      steps: ['감자 2개를 삶아 으깨요.', '삶은 계란·마요네즈 2스푼·소금을 섞어요.', '후추를 뿌려 마무리.'],
      tip: '감자는 뜨거울 때 으깨야 부드러워요.' }
  ].map(function (r, i) { r.i = i; return r; });

  /* ── 저장 ── */
  function blank() {
    return { v: 1, meal: '점심', cat: '전체', fridge: [], history: [], lastMenu: null, lastRecipe: null };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var d = JSON.parse(raw) || {};
      var s = blank();
      if (d.meal) s.meal = d.meal;
      if (d.cat && CATS.indexOf(d.cat) >= 0) s.cat = d.cat;
      if (Array.isArray(d.fridge)) s.fridge = d.fridge.filter(function (id) { return !!ING_BY_ID[id]; });
      if (Array.isArray(d.history)) s.history = d.history.filter(function (h) { return h && h.name; }).slice(0, 80);
      if (d.lastMenu) s.lastMenu = d.lastMenu;
      if (d.lastRecipe) s.lastRecipe = d.lastRecipe;
      return s;
    } catch (e) { return blank(); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }
  var S = load();

  /* ── 유틸 ── */
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg) {
    var t = el('toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('on'); }, 2400);
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function keyOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function fmtDot(d) { return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()); }
  function fmtShort(d) { return (d.getMonth() + 1) + '.' + pad(d.getDate()); }
  function weekdayOf(d) { return ['일', '월', '화', '수', '목', '금', '토'][d.getDay()]; }
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function menuByName(n) {
    for (var i = 0; i < MENUS.length; i++) if (MENUS[i].n === n) return MENUS[i];
    return null;
  }
  function recipeByName(n) {
    for (var i = 0; i < RECIPES.length; i++) if (RECIPES[i].n === n) return RECIPES[i];
    return null;
  }

  var ui = {
    spinning: false,
    rotation: 0,
    segments: [],
    mode: 'menu',
    card: null,
    caption: '',
    cardMode: null,
    cardData: null
  };

  /* ── 룰렛 ── */
  var cv = el('wheel');
  var cx = cv.width / 2, cy = cv.height / 2, R = cx - 12;

  function pool() {
    if (S.cat === '전체') return MENUS;
    return MENUS.filter(function (m) { return m.c === S.cat; });
  }

  function newSegments() {
    var p = pool();
    var n = Math.min(7, p.length);
    ui.segments = shuffled(p).slice(0, n);
    drawWheel();
  }

  function drawWheel() {
    var ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.save();
    ctx.translate(cx, cy);

    var segs = ui.segments;
    var n = segs.length || 1;
    var seg = Math.PI * 2 / n;

    /* 바깥 링 */
    ctx.beginPath();
    ctx.arc(0, 0, R + 8, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    for (var i = 0; i < n; i++) {
      var a0 = ui.rotation - Math.PI / 2 + i * seg;
      var a1 = a0 + seg;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, R, a0, a1);
      ctx.closePath();
      ctx.fillStyle = WC[i % WC.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.95)';
      ctx.lineWidth = 4;
      ctx.stroke();

      /* 라벨 */
      var m = segs[i];
      ctx.save();
      ctx.rotate(a0 + seg / 2);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#4A3B32';
      ctx.font = '400 ' + Math.round(R * 0.078) + 'px "Jua", "Gowun Dodum", sans-serif';
      var label = (m.w || m.n).replace(/\s*\(.*$/, '').trim();
      if (label.length > 7) label = label.slice(0, 6) + '…';
      ctx.fillText(label, R * 0.90, 0);
      ctx.restore();
    }

    /* 테두리 */
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 10;
    ctx.stroke();

    /* 중심 허브 */
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.235, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.shadowColor = 'rgba(180,104,44,.18)';
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#F4E2D2';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = Math.round(R * 0.15) + 'px "Segoe UI Emoji","Noto Color Emoji",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🍽️', 0, R * 0.012);

    ctx.restore();
  }

  function spin() {
    if (ui.spinning) return;
    var p = pool();
    if (p.length < 2) { toast('이 카테고리 메뉴가 부족해요'); return; }

    ui.spinning = true;
    el('spinBtn').disabled = true;
    el('spinBtn').textContent = '돌아가는 중… 🌀';

    var n = Math.min(7, p.length);
    ui.segments = shuffled(p).slice(0, n);
    var win = Math.floor(Math.random() * n);
    var seg = Math.PI * 2 / n;
    var targetMid = (win + 0.5) * seg;
    var desired = -targetMid;

    var start = ui.rotation;
    var minEnd = start + (5 + Math.random() * 1.4) * Math.PI * 2;
    var end = desired + Math.PI * 2 * Math.ceil((minEnd - desired) / (Math.PI * 2));

    var dur = 3900;
    var t0 = performance.now();
    function ease(t) { return 1 - Math.pow(1 - t, 4); }
    function frame(now) {
      var t = Math.min(1, (now - t0) / dur);
      ui.rotation = start + (end - start) * ease(t);
      drawWheel();
      if (t < 1) { requestAnimationFrame(frame); return; }
      ui.rotation = end % (Math.PI * 2);
      drawWheel();
      ui.spinning = false;
      el('spinBtn').disabled = false;
      el('spinBtn').textContent = '🎡 한 번 더 돌리기';
      showResult(ui.segments[win]);
    }
    requestAnimationFrame(frame);
  }

  function showResult(m) {
    S.lastMenu = m.n;
    save();
    var box = el('resultBox');
    box.hidden = false;
    box.innerHTML =
      '<div class="card result-card" id="resCard">' +
        '<div class="res-top">' +
          '<span class="res-badge">🎉 오늘의 ' + esc(S.meal) + ' 당첨</span>' +
          '<span class="res-badge" style="background:var(--mint-1);color:var(--mint-d)">' + esc(m.c) + '</span>' +
        '</div>' +
        '<div class="res-main">' +
          '<div class="res-emoji" id="resEmoji">' + m.e + '</div>' +
          '<div><div class="res-name">' + esc(m.n) + '</div>' +
            '<div class="res-meta">약 ' + money(m.k) + 'kcal · 1인분 약 ' + money(m.p) + '원</div></div>' +
        '</div>' +
        '<div class="res-rows">' +
          '<div><span>추천 반찬</span><b>' + esc(m.s) + '</b></div>' +
          '<div><span>한 줄 팁</span><b>' + esc(m.t) + '</b></div>' +
        '</div>' +
        '<div class="res-btns">' +
          '<button class="btn ghost" id="againBtn">🔁 다시 돌리기</button>' +
          '<button class="btn primary" id="decideBtn">📸 이걸로 결정</button>' +
        '</div>' +
      '</div>';
    el('againBtn').addEventListener('click', spin);
    el('decideBtn').addEventListener('click', function () {
      logHistory({ meal: S.meal, name: m.n, emoji: m.e, kcal: m.k, cost: m.p, cat: m.c, src: 'roulette' });
      ui.mode = 'menu';
      ui.cardData = { kind: 'menu', menu: m, meal: S.meal };
      ui.card = null;
      setTab('card');
      setMode('menu');
      renderCardNow();
      toast('기록했어요 · 카드를 만들었어요');
    });
    /* 결과 카드로 자연스럽게 스크롤 */
    try { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
  }

  /* ── 기록 ── */
  function logHistory(item) {
    var now = new Date();
    var last = S.history[0];
    if (last && last.date === keyOf(now) && last.name === item.name && last.meal === item.meal) return;
    item.date = keyOf(now);
    item.ts = now.getTime();
    S.history.unshift(item);
    if (S.history.length > 80) S.history.length = 80;
    save();
    renderWeek();
  }

  function renderWeek() {
    var now = new Date();
    var from = new Date(now.getTime() - 6 * 86400000);
    var list = S.history.filter(function (h) {
      var d = new Date(h.date + 'T00:00:00');
      return d >= new Date(from.getFullYear(), from.getMonth(), from.getDate());
    });

    el('weekRange').textContent = fmtShort(from) + ' ~ ' + fmtShort(now);
    el('statCount').textContent = list.length;

    var counts = {}, topName = '-', topN = 0;
    var cal = 0;
    list.forEach(function (h) {
      counts[h.name] = (counts[h.name] || 0) + 1;
      if (counts[h.name] > topN) { topN = counts[h.name]; topName = h.name; }
      cal += Number(h.kcal) || 0;
    });
    el('statTop').textContent = topN > 1 ? (topName.length > 7 ? topName.slice(0, 6) + '…' : topName) : (topName === '-' ? '-' : '다채로움');
    el('statCal').textContent = list.length ? money(Math.round(cal / list.length)) : '0';

    var ul = el('histList');
    var rows = S.history.slice(0, 8);
    ul.innerHTML = rows.map(function (h, i) {
      var d = new Date(h.ts || (h.date + 'T00:00:00'));
      return '<li>' +
        '<span class="he">' + (h.emoji || '🍽️') + '</span>' +
        '<span class="hc"><b>' + esc(h.name) + '</b><small>' + fmtShort(d) + ' (' + weekdayOf(d) + ') · ' + esc(h.meal || '') + ' · 약 ' + money(h.kcal || 0) + 'kcal</small></span>' +
        '<button class="hd" data-del="' + esc(h.ts || i) + '" aria-label="기록 지우기">×</button>' +
        '</li>';
    }).join('');
    el('histEmpty').hidden = rows.length > 0;
  }

  el('histList').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-del]') : null;
    if (!b) return;
    var key = b.getAttribute('data-del');
    S.history = S.history.filter(function (h) { return String(h.ts || '') !== key; });
    save();
    renderWeek();
    toast('기록을 지웠어요');
  });

  /* ── 끼니 · 필터 ── */
  function setMeal(meal) {
    S.meal = meal;
    save();
    Array.prototype.forEach.call(document.querySelectorAll('.meal'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-meal') === meal);
    });
    if (ui.cardData && ui.cardData.kind === 'menu') {
      ui.cardData.meal = meal;
      ui.card = null;
      if (document.querySelector('.nav button.on[data-tab="card"]')) renderCardNow();
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.meal'), function (b) {
    b.addEventListener('click', function () { setMeal(b.getAttribute('data-meal')); });
  });

  function setCat(cat) {
    S.cat = cat;
    save();
    Array.prototype.forEach.call(document.querySelectorAll('#catFilters .chip'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-cat') === cat);
    });
    el('spinNote').textContent = cat === '전체'
      ? '필터를 고르면 그 안에서만 골라 드려요 · 룰렛을 눌러도 돌아가요'
      : '‘' + cat + '’ ' + pool().length + '개 안에서 골라 드려요 · 룰렛을 눌러도 돌아가요';
    newSegments();
  }
  Array.prototype.forEach.call(document.querySelectorAll('#catFilters .chip'), function (b) {
    b.addEventListener('click', function () { setCat(b.getAttribute('data-cat')); });
  });

  el('spinBtn').addEventListener('click', spin);
  cv.addEventListener('click', spin);

  /* ── 냉장고 ── */
  function renderIngs() {
    var html = ING_GROUPS.map(function (g) {
      var items = INGS.filter(function (x) { return x.g === g; });
      return '<div class="ing-group">' +
        '<div class="ing-title">' + esc(g) + '</div>' +
        '<div class="ing-grid">' +
          items.map(function (x) {
            var on = S.fridge.indexOf(x.id) >= 0;
            return '<button class="ing' + (on ? ' on' : '') + '" data-ing="' + x.id + '" aria-pressed="' + on + '">' +
              '<span class="ie">' + x.e + '</span>' + esc(x.n) + '</button>';
          }).join('') +
        '</div></div>';
    }).join('');
    el('ingGroups').innerHTML = html;
    el('ingCount').textContent = S.fridge.length + '개 선택';
  }

  el('ingGroups').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-ing]') : null;
    if (!b) return;
    var id = b.getAttribute('data-ing');
    var k = S.fridge.indexOf(id);
    if (k >= 0) S.fridge.splice(k, 1); else S.fridge.push(id);
    save();
    renderIngs();
    renderRecipes();
  });

  Array.prototype.forEach.call(document.querySelectorAll('.preset-row button'), function (b) {
    b.addEventListener('click', function () {
      var p = b.getAttribute('data-preset');
      if (p === 'clear') S.fridge = [];
      else if (p === 'basic') S.fridge = ['egg', 'kimchi', 'rice', 'greenonion', 'ramen', 'tuna', 'tofu'];
      else if (p === 'minimal') S.fridge = ['egg', 'rice', 'kim'];
      save();
      renderIngs();
      renderRecipes();
      toast(p === 'clear' ? '냉장고를 비웠어요' : '재료를 채웠어요');
    });
  });

  function haveSet() {
    var h = {};
    S.fridge.forEach(function (id) { h[id] = 1; });
    return h;
  }

  function ingNames(ids) {
    return ids.map(function (id) { return ING_BY_ID[id] ? ING_BY_ID[id].n : id; });
  }

  function renderRecipes() {
    var box = el('recipeResults');
    if (S.fridge.length === 0) {
      box.innerHTML = '<div class="card fridge-empty"><b>재료를 2개만 골라도 바로 나와요</b>' +
        '계란 · 즉석밥 · 김치만 있으면 만들 수 있는 게 꽤 많아요.<br>칩을 눌러 시작해 보세요.</div>';
      return;
    }
    var have = haveSet();
    var full = RECIPES.filter(function (r) {
      return r.needs.every(function (id) { return have[id]; });
    }).sort(function (a, b) { return a.time - b.time || a.needs.length - b.needs.length; });
    var near = RECIPES.filter(function (r) {
      var miss = r.needs.filter(function (id) { return !have[id]; });
      return miss.length === 1;
    }).sort(function (a, b) { return a.time - b.time; }).slice(0, 5);

    var html = '';

    if (full.length) {
      html += '<div class="sec-title"><h2>지금 바로 만들 수 있어요</h2><span>' + full.length + '개 · 빠른 순</span></div>';
      html += '<div class="rec-list">' + full.map(function (r) {
        var names = ingNames(r.needs);
        return '<article class="rec">' +
          '<div class="rec-head">' +
            '<span class="rec-e">' + r.e + '</span>' +
            '<span class="rec-hc"><b>' + esc(r.n) + '</b><small>약 ' + money(r.k) + 'kcal · 약 ' + money(r.p) + '원</small></span>' +
            '<span class="rec-time">' + r.time + '분</span>' +
          '</div>' +
          '<div class="rec-ing">' + names.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
          '<details class="rec-steps"><summary>만드는 법 보기</summary>' +
            '<ol>' + r.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
            '<p class="rec-tip">💡 ' + esc(r.tip) + '</p>' +
          '</details>' +
          '<div class="rec-btns">' +
            '<button data-log="' + r.i + '" class="alt">✔ 오늘 이걸로</button>' +
            '<button data-card="' + r.i + '">📸 카드 만들기</button>' +
          '</div>' +
        '</article>';
      }).join('') + '</div>';
    } else {
      html += '<div class="card fridge-empty"><b>한 끼가 아슬아슬해요</b>' +
        '재료를 하나만 더 고르면 바로 만들 수 있는 메뉴가 아래에 있어요.</div>';
    }

    if (near.length) {
      html += '<div class="sec-title"><h2>재료 하나만 더 있으면</h2><span>' + near.length + '개</span></div>';
      html += near.map(function (r) {
        var missId = r.needs.filter(function (id) { return !have[id]; })[0];
        var missName = ING_BY_ID[missId] ? ING_BY_ID[missId].n : missId;
        return '<div class="near">' +
          '<span class="ne">' + r.e + '</span>' +
          '<span class="nc"><b>' + esc(r.n) + '</b><small>' + r.time + '분 · 약 ' + money(r.k) + 'kcal</small></span>' +
          '<span class="miss">' + esc(missName) + ' 필요</span>' +
        '</div>';
      }).join('');
    }

    box.innerHTML = html;
  }

  el('recipeResults').addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-log],[data-card]') : null;
    if (!t) return;
    var cardBtn = t.hasAttribute('data-card');
    var id = Number(cardBtn ? t.getAttribute('data-card') : t.getAttribute('data-log'));
    var r = RECIPES[id];
    if (!r) return;
    ui.cardData = { kind: 'fridge', recipe: r, meal: S.meal, used: ingNames(r.needs) };
    ui.card = null;
    if (cardBtn) {
      logHistory({ meal: S.meal, name: r.n, emoji: r.e, kcal: r.k, cost: r.p, cat: '냉장고', src: 'fridge' });
      setTab('card');
      setMode('fridge');
      renderCardNow();
    } else {
      logHistory({ meal: S.meal, name: r.n, emoji: r.e, kcal: r.k, cost: r.p, cat: '냉장고', src: 'fridge' });
      toast('오늘 ' + S.meal + '은 ' + r.n + '! 기록했어요');
    }
  });

  /* ── 탭 ── */
  function setTab(name) {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('active', t.id === 'tab-' + name);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.nav button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'card') {
      if (!ui.card || ui.cardMode !== ui.mode) renderCardNow();
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.nav button'), function (b) {
    b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
  });

  /* ── 카드 모드 ── */
  function setMode(mode) {
    ui.mode = mode;
    Array.prototype.forEach.call(el('cardSeg').children, function (b) {
      b.classList.toggle('on', b.getAttribute('data-mode') === mode);
    });
    renderCardNow();
  }
  Array.prototype.forEach.call(el('cardSeg').children, function (b) {
    b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
  });

  /* ── 카드 그리기 ── */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW) {
    var chars = String(text).split('');
    var lines = [];
    var line = '';
    for (var i = 0; i < chars.length; i++) {
      var test = line + chars[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = chars[i];
      } else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }

  function fontWait() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var jobs = [
      document.fonts.load('400 80px Jua'),
      document.fonts.load('400 34px "Gowun Dodum"'),
      document.fonts.load('700 34px "Gowun Dodum"')
    ];
    return Promise.race([
      Promise.all(jobs).catch(function () {}),
      new Promise(function (r) { setTimeout(r, 2200); })
    ]);
  }

  function makeCard(data) {
    var W = 1080, H = 1350;
    var canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    var FD = '"Jua", "Gowun Dodum", sans-serif';
    var FB = '"Gowun Dodum", "Apple SD Gothic Neo", sans-serif';
    var EMOJI = '"Segoe UI Emoji","Noto Color Emoji","Apple Color Emoji",sans-serif';

    /* 배경 */
    var g = ctx.createLinearGradient(0, 0, W * 0.4, H);
    g.addColorStop(0, '#FFFBF5');
    g.addColorStop(0.52, '#FFF2E4');
    g.addColorStop(1, '#F5EFFC');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    var rg = ctx.createRadialGradient(W * 0.96, H * 0.03, 10, W * 0.96, H * 0.03, W * 0.62);
    rg.addColorStop(0, 'rgba(255,208,175,.55)');
    rg.addColorStop(1, 'rgba(255,208,175,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    var rg2 = ctx.createRadialGradient(W * 0.04, H * 0.97, 10, W * 0.04, H * 0.97, W * 0.58);
    rg2.addColorStop(0, 'rgba(206,232,218,.6)');
    rg2.addColorStop(1, 'rgba(206,232,218,0)');
    ctx.fillStyle = rg2; ctx.fillRect(0, 0, W, H);

    /* 장식 점 */
    ctx.save();
    var dots = [[90, 300, 12], [1000, 330, 9], [140, 820, 15], [952, 790, 11],
                [990, 1080, 8], [80, 1120, 13], [880, 190, 7], [200, 210, 10]];
    for (var i = 0; i < dots.length; i++) {
      ctx.beginPath();
      ctx.arc(dots[i][0], dots[i][1], dots[i][2], 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(226,168,120,.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(226,168,120,.24)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();

    /* 프레임 */
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,.46)';
    roundRect(ctx, 44, 44, W - 88, H - 88, 56);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.95)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    var isMenu = data.kind === 'menu';
    var meal = data.meal || '점심';
    var item = isMenu ? data.menu : data.recipe;
    var title = item.n;
    var kcal = item.k;
    var cost = item.p;
    var label = isMenu ? '오늘 내 ' + meal + '은 이거다!' : '냉장고 파먹기 성공!';
    var kicker = isMenu ? 'TODAY’S MENU PICK' : 'FRIDGE RAID · ' + item.time + ' MIN';

    /* 브랜드 */
    ctx.fillStyle = 'rgba(180,104,44,.8)';
    ctx.font = '400 30px ' + FD;
    ctx.fillText('단단콩 · 오늘 뭐 먹지?', W / 2, 116);

    /* 킥커 pill */
    ctx.font = '400 24px ' + FB;
    var kw = ctx.measureText(kicker).width + 56;
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    roundRect(ctx, W / 2 - kw / 2, 150, kw, 46, 23);
    ctx.fill();
    ctx.strokeStyle = 'rgba(226,168,120,.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(180,104,44,.9)';
    ctx.fillText(kicker, W / 2, 173);

    /* 이모지 원 */
    var ex = W / 2, ey = 378, er = 148;
    var eg = ctx.createLinearGradient(ex - er, ey - er, ex + er, ey + er);
    eg.addColorStop(0, '#FFF2E2');
    eg.addColorStop(0.55, '#FFE4EC');
    eg.addColorStop(1, '#EDE7FB');
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fillStyle = eg;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.font = '132px ' + EMOJI;
    ctx.fillText(item.e, ex, ey + 6);

    /* 작은 반짝이 */
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.beginPath(); ctx.arc(ex + er * 0.72, ey - er * 0.72, 11, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(ex - er * 0.82, ey + er * 0.52, 8, 0, Math.PI * 2); ctx.fill();

    /* 문구 */
    ctx.fillStyle = 'rgba(110,98,92,.95)';
    ctx.font = '400 34px ' + FB;
    ctx.fillText(label, W / 2, 574);

    /* 메뉴 이름 */
    var nameSize = title.length > 9 ? 56 : (title.length > 6 ? 64 : 74);
    ctx.fillStyle = '#3C3330';
    ctx.font = '400 ' + nameSize + 'px ' + FD;
    var lines = wrapLines(ctx, title, 820);
    if (lines.length > 2) { lines = lines.slice(0, 2); }
    var ny = 640;
    for (var li = 0; li < lines.length; li++) {
      ctx.fillText(lines[li], W / 2, ny + li * (nameSize + 8));
    }

    /* 메타 pill */
    var metaY = 640 + (lines.length - 1) * (nameSize + 8) + 84;
    var pills = ['약 ' + money(kcal) + 'kcal', '1인분 약 ' + money(cost) + '원'];
    ctx.font = '400 28px ' + FB;
    var pw = pills.map(function (p) { return ctx.measureText(p).width + 52; });
    var totalW = pw[0] + pw[1] + 18;
    var px = W / 2 - totalW / 2;
    for (var pi = 0; pi < pills.length; pi++) {
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      roundRect(ctx, px, metaY - 28, pw[pi], 56, 28);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226,168,120,.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = 'rgba(180,104,44,.95)';
      ctx.fillText(pills[pi], px + pw[pi] / 2, metaY + 2);
      px += pw[pi] + 18;
    }

    /* 구분선 */
    var lineY = metaY + 66;
    ctx.save();
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = 'rgba(60,51,48,.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(140, lineY);
    ctx.lineTo(W - 140, lineY);
    ctx.stroke();
    ctx.restore();

    /* 정보 줄 */
    var rowY = lineY + 68;
    function row(labelTxt, valueTxt, y) {
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(156,144,137,1)';
      ctx.font = '400 24px ' + FB;
      ctx.fillText(labelTxt, W / 2, y);
      ctx.fillStyle = '#3C3330';
      ctx.font = '700 32px ' + FB;
      var vl = wrapLines(ctx, valueTxt, 860);
      for (var k = 0; k < Math.min(2, vl.length); k++) {
        ctx.fillText(vl[k], W / 2, y + 40 + k * 38);
      }
      return y + 40 + (Math.min(2, vl.length) - 1) * 38 + 38;
    }

    if (isMenu) {
      var y1 = row('추천 반찬', item.s, rowY);
      row('한 줄 팁', item.t, y1 + 22);
    } else {
      var used = (data.used || []).join(' · ');
      var y2 = row('쓴 재료', used, rowY);
      row('만드는 팁', item.tip, y2 + 22);
    }

    /* 하단 */
    var now = new Date();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(110,98,92,.85)';
    ctx.font = '400 28px ' + FB;
    ctx.fillText(fmtDot(now) + ' (' + weekdayOf(now) + ') · ' + meal, W / 2, 1198);

    ctx.fillStyle = 'rgba(180,104,44,.85)';
    ctx.font = '400 27px ' + FD;
    ctx.fillText('dandankong95.github.io/dandan-what-to-eat', W / 2, 1248);

    ctx.fillStyle = 'rgba(156,144,137,.95)';
    ctx.font = '400 22px ' + FB;
    ctx.fillText('광고 없음 · 회원가입 없음 · 기록은 내 폰에만', W / 2, 1288);

    return canvas;
  }

  function captionFor(data) {
    var meal = data.meal || '점심';
    if (data.kind === 'menu') {
      var m = data.menu;
      return '오늘 내 ' + meal + '은 ' + m.n + ' ' + m.e + '\n' +
        '약 ' + money(m.k) + 'kcal · 1인분 약 ' + money(m.p) + '원\n' +
        '추천 반찬은 ' + m.s + '!\n\n' +
        '🎡 단단콩의 ‘오늘 뭐 먹지?’ 룰렛이 골라줬어요\n' +
        '#오늘뭐먹지 #메뉴추천 #자취요리 #혼밥 #단단콩';
    }
    var r = data.recipe;
    return '냉장고 파먹기 성공! 🧊\n' +
      (data.used || []).join(' · ') + ' → ' + r.n + ' ' + r.e + '\n' +
      r.time + '분 · 약 ' + money(r.k) + 'kcal · 약 ' + money(r.p) + '원\n\n' +
      '🧊 단단콩의 ‘오늘 뭐 먹지?’ 냉장고 파먹기\n' +
      '#냉장고파먹기 #자취요리 #간단레시피 #혼밥 #단단콩';
  }

  function renderCardNow() {
    var data = ui.cardData;
    var empty = el('cardEmpty');
    var img = el('cardPreview');
    var cap = el('captionPreview');

    if (!data || data.kind !== ui.mode || (data.kind === 'menu' && !data.menu) || (data.kind === 'fridge' && !data.recipe)) {
      empty.hidden = false;
      empty.innerHTML = data === null
        ? '룰렛을 돌리거나 냉장고에서 레시피를 고르면<br>스토리에 올릴 카드가 여기에 만들어져요.'
        : '이 카드에 담을 결과가 아직 없어요.<br>' + (ui.mode === 'menu' ? '룰렛을 한 번 돌려 주세요.' : '냉장고에서 레시피를 골라 주세요.');
      img.hidden = true;
      cap.hidden = true;
      el('shareBtn').disabled = true;
      el('copyCaption').disabled = true;
      ui.card = null;
      return;
    }

    if (data.kind === 'menu') data.meal = S.meal;
    ui.card = makeCard(data);
    ui.cardMode = data.kind;
    ui.cardData = data;
    ui.caption = captionFor(data);

    img.src = ui.card.toDataURL('image/png');
    img.hidden = false;
    empty.hidden = true;
    cap.hidden = false;
    cap.textContent = ui.caption;
    el('shareBtn').disabled = false;
    el('copyCaption').disabled = false;
  }

  /* ── 저장 · 공유 ── */
  function dataUrlBlob(cv2) {
    var durl = cv2.toDataURL('image/png');
    var bin = atob(durl.split(',')[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: 'image/png' });
  }
  function canvasBlob(cv2) {
    return new Promise(function (resolve) {
      var settled = false;
      function finish(b) { if (settled) return; settled = true; clearTimeout(timer); resolve(b || dataUrlBlob(cv2)); }
      var timer = setTimeout(function () { finish(null); }, 1600);
      try { cv2.toBlob(function (b) { finish(b); }, 'image/png'); }
      catch (e) { finish(null); }
    });
  }
  function copyText(txt, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast(msg || '문구를 복사했어요'); })
        .catch(function () { fallbackCopy(txt, msg); });
    } else fallbackCopy(txt, msg);
  }
  function fallbackCopy(txt, msg) {
    var ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(msg || '문구를 복사했어요'); }
    catch (e) { toast('복사가 안 돼요'); }
    ta.remove();
  }
  async function saveCanvas(cv2, filename) {
    var blob = await canvasBlob(cv2);
    if (!blob) { toast('이미지를 만들지 못했어요'); return; }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 6000);
    toast('이미지를 저장했어요 · 사진첩에서 확인해요');
  }
  async function shareCanvas(cv2, filename, text) {
    var blob = await canvasBlob(cv2);
    if (!blob) { toast('이미지를 만들지 못했어요'); return; }
    var file = null;
    try { file = new File([blob], filename, { type: 'image/png' }); } catch (e) {}
    var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (file && touch && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: text });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    await saveCanvas(cv2, filename);
    copyText(text, '이미지를 저장했어요 · 문구도 복사했어요');
  }

  el('shareBtn').addEventListener('click', async function () {
    try {
      if (!ui.card) await renderCardNow();
      if (!ui.card) { toast('카드를 먼저 만들어 주세요'); return; }
      var d = ui.cardData;
      var nm = d.kind === 'menu' ? d.menu.n : d.recipe.n;
      await shareCanvas(ui.card, '오늘뭐먹지_' + nm + '_' + keyOf(new Date()) + '.png', ui.caption);
    } catch (e) { toast('공유를 시작하지 못했어요'); }
  });
  el('copyCaption').addEventListener('click', function () {
    if (!ui.caption) { toast('문구가 아직 없어요'); return; }
    copyText(ui.caption, '공유 문구를 복사했어요');
  });

  /* ── 백업 ── */
  el('backupBtn').addEventListener('click', function () {
    var d = { app: 'dandan-what-to-eat', v: 1, exportedAt: new Date().toISOString(), history: S.history };
    var blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = '오늘뭐먹지_백업_' + keyOf(new Date()) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast('기록을 백업했어요');
  });
  el('restoreBtn').addEventListener('click', function () { el('restoreFile').click(); });
  el('restoreFile').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(fr.result);
        if (d && Array.isArray(d.history)) {
          S.history = d.history.filter(function (h) { return h && h.name; }).slice(0, 80);
          save(); renderWeek();
          toast('기록 ' + S.history.length + '개를 불러왔어요');
        } else toast('백업 파일을 알아보지 못했어요');
      } catch (err) { toast('백업 파일을 알아보지 못했어요'); }
      e.target.value = '';
    };
    fr.readAsText(f);
  });

  /* ── 안내 시트 ── */
  el('infoBtn').addEventListener('click', function () { el('infoSheet').classList.add('on'); });
  el('infoSheet').addEventListener('click', function (e) {
    if (e.target.getAttribute && e.target.getAttribute('data-close')) el('infoSheet').classList.remove('on');
  });

  /* ── 시작 ── */
  function init() {
    setMeal(S.meal);           /* ui 상태와 버튼 동기화 */
    setCat(S.cat);             /* 룰렛 그리기 + 필터 표시 */
    renderIngs();
    renderRecipes();
    renderWeek();

    /* 마지막 결과 복원 */
    if (S.lastMenu) {
      var m = menuByName(S.lastMenu);
      if (m) ui.cardData = { kind: 'menu', menu: m, meal: S.meal };
    }
    if (S.lastRecipe) {
      var r = recipeByName(S.lastRecipe);
      if (r && !ui.cardData) ui.cardData = { kind: 'fridge', recipe: r, meal: S.meal, used: ingNames(r.needs) };
    }

    /* PWA */
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      });
    }

    /* '#spin' 같은 짧은 링크 */
    if (location.hash === '#fridge') setTab('fridge');
    if (location.hash === '#spin') setTimeout(spin, 400);
  }

  init();
})();
