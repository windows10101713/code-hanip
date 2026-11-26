export interface Code {
  html: string;
  css: string;
  js: string;
}

export interface Lesson {
  id: string;
  track: 'HTML 기초' | 'CSS 기초' | 'JavaScript 기초';
  title: string;
  goal: string;
  explain: string;
  hints: string[];
  initial: Code;
  // 정규식 규칙: 대상 코드에 모두 일치해야 통과
  rules: { target: keyof Code; pattern: string; flags?: string; fail: string }[];
  success: string;
}

const empty: Code = { html: '', css: '', js: '' };

export const lessons: Lesson[] = [
  {
    id: 'html-heading', track: 'HTML 기초', title: 'HTML로 제목 만들기',
    goal: '제목 태그로 페이지에 큰 제목을 표시하기',
    explain: '<h1> 태그는 페이지에서 가장 큰 제목을 만듭니다. 여는 태그 <h1>과 닫는 태그 </h1> 사이에 글자를 넣어요.',
    hints: ['여는 태그와 닫는 태그를 모두 쓰세요.', '<h1>안녕하세요</h1> 처럼 태그 사이에 글자를 넣으면 됩니다.'],
    initial: { ...empty, html: '<!-- 여기에 h1 제목을 만들어 보세요 -->\n' },
    rules: [{ target: 'html', pattern: '<h1[^>]*>\\s*\\S[^<]*</h1>', fail: '아직 내용이 있는 <h1>…</h1> 태그가 없어요. 힌트 1을 열어 보세요.' }],
    success: '잘했어요! <h1> 제목이 결과에 표시됐어요.',
  },
  {
    id: 'html-paragraph-link', track: 'HTML 기초', title: '문단과 링크 넣기',
    goal: '<p> 문단과 <a> 링크를 함께 사용하기',
    explain: '<p>는 문단, <a href="주소">는 링크를 만듭니다. href 속성에 이동할 주소를 적어요.',
    hints: ['<p>글자</p> 로 문단을 만드세요.', '<a href="https://example.com">링크</a> 형태를 사용하세요.'],
    initial: { ...empty, html: '<h1>내 소개</h1>\n' },
    rules: [
      { target: 'html', pattern: '<p[^>]*>[^<]+</p>', fail: '<p> 문단이 필요해요.' },
      { target: 'html', pattern: '<a\\s+[^>]*href=["\'][^"\']+["\'][^>]*>[^<]+</a>', fail: 'href가 있는 <a> 링크가 필요해요.' },
    ],
    success: '문단과 링크가 모두 들어갔어요!',
  },
  {
    id: 'html-list', track: 'HTML 기초', title: '목록 만들기',
    goal: '<ul>과 <li>로 목록 만들기',
    explain: '<ul>은 점 목록, <li>는 목록의 각 항목입니다. <ul> 안에 <li>를 여러 개 넣어요.',
    hints: ['<ul> 안에 <li>를 넣으세요.', '항목을 최소 3개 만들어 보세요.'],
    initial: { ...empty, html: '<h2>좋아하는 과일</h2>\n' },
    rules: [
      { target: 'html', pattern: '<ul[^>]*>', fail: '<ul> 태그가 필요해요.' },
      { target: 'html', pattern: '(<li[^>]*>[^<]+</li>[\\s\\S]*){3}', fail: '<li> 항목이 3개 이상 필요해요.' },
    ],
    success: '목록이 완성됐어요!',
  },
  {
    id: 'html-image', track: 'HTML 기초', title: '이미지와 시맨틱 구조',
    goal: '<img>에 alt를 넣고 <main>으로 감싸기',
    explain: '<img src="주소" alt="설명">은 이미지를 보여 줍니다. alt는 이미지를 볼 수 없는 사람을 위한 설명이에요. <main>은 페이지의 핵심 영역입니다.',
    hints: ['<main> 안에 내용을 넣으세요.', '<img src="https://via.placeholder.com/80" alt="샘플 이미지"> 를 써 보세요.'],
    initial: { ...empty, html: '' },
    rules: [
      { target: 'html', pattern: '<main[^>]*>[\\s\\S]*</main>', fail: '<main> 태그로 감싸 주세요.' },
      { target: 'html', pattern: '<img\\s+[^>]*alt=["\'][^"\']+["\']', fail: '<img>에 alt 설명이 필요해요.' },
    ],
    success: '접근성까지 챙긴 구조예요!',
  },
  {
    id: 'html-form', track: 'HTML 기초', title: '입력창과 버튼',
    goal: '<input>과 <button> 만들기',
    explain: '<input>은 사용자가 글자를 입력하는 칸, <button>은 누르는 버튼입니다. <label>로 입력창 이름을 붙여요.',
    hints: ['<label>이름 <input type="text"></label> 형태로 써 보세요.', '<button>보내기</button> 를 추가하세요.'],
    initial: { ...empty, html: '' },
    rules: [
      { target: 'html', pattern: '<input[^>]*>', fail: '<input> 입력창이 필요해요.' },
      { target: 'html', pattern: '<button[^>]*>[^<]+</button>', fail: '글자가 있는 <button>이 필요해요.' },
      { target: 'html', pattern: '<label', fail: '<label>로 입력창에 이름을 붙여 주세요.' },
    ],
    success: '간단한 입력 폼이 만들어졌어요!',
  },
  {
    id: 'html-semantic', track: 'HTML 기초', title: '시맨틱 태그로 페이지 나누기',
    goal: '<header>, <main>, <footer>로 페이지의 역할을 표현하기',
    explain: '시맨틱 태그는 영역의 목적을 이름으로 알려 줍니다. 의미에 맞는 태그를 쓰면 문서 구조를 이해하고 탐색하기 쉬워져요.',
    hints: ['페이지 위쪽은 <header>, 중심 콘텐츠는 <main>으로 감싸 보세요.', '페이지 아래쪽에 <footer>를 추가해 보세요.'],
    initial: { ...empty, html: '<div>페이지 제목</div>\n<div>여기에 본문을 작성해 보세요.</div>\n' },
    rules: [
      { target: 'html', pattern: '<header[^>]*>[\\s\\S]*?</header>', fail: '<header>로 페이지의 머리말을 감싸 주세요.' },
      { target: 'html', pattern: '<main[^>]*>[\\s\\S]*?</main>', fail: '<main>으로 핵심 내용을 감싸 주세요.' },
      { target: 'html', pattern: '<footer[^>]*>[\\s\\S]*?</footer>', fail: '<footer>로 페이지의 바닥글을 추가해 주세요.' },
    ],
    success: '각 영역의 의미가 잘 드러나는 페이지예요!',
  },
  {
    id: 'html-table', track: 'HTML 기초', title: '표로 정보 정리하기',
    goal: '<table>, <th>, <td>로 간단한 표 만들기',
    explain: '<table>은 표, <tr>은 행, <th>는 제목 셀, <td>는 일반 데이터 셀입니다. 행 안에 제목과 데이터를 넣어 보세요.',
    hints: ['<table> 안에 <tr> 행을 만들어요.', '<th>제목</th>과 <td>내용</td>을 행에 넣어 보세요.'],
    initial: { ...empty, html: '<h2>이번 주 계획</h2>\n<!-- 표를 만들어 보세요 -->\n' },
    rules: [
      { target: 'html', pattern: '<table[^>]*>[\\s\\S]*?</table>', fail: '<table>로 표를 만들어 주세요.' },
      { target: 'html', pattern: '<th[^>]*>[^<]+</th>', fail: '표의 제목 셀 <th>가 필요해요.' },
      { target: 'html', pattern: '<td[^>]*>[^<]+</td>', fail: '표의 데이터 셀 <td>가 필요해요.' },
    ],
    success: '표의 제목과 데이터를 보기 좋게 정리했어요!',
  },
  {
    id: 'html-details', track: 'HTML 기초', title: '접고 펼치는 설명 만들기',
    goal: '<details>와 <summary>로 펼침 영역 만들기',
    explain: '<details>는 추가 정보를 접거나 펼치는 영역이고, <summary>는 처음에 보이는 제목이에요. JavaScript 없이도 동작합니다.',
    hints: ['<details> 안에 <summary>제목</summary>을 넣으세요.', 'summary 다음에 자세한 설명을 작성해 보세요.'],
    initial: { ...empty, html: '<h2>자주 묻는 질문</h2>\n<!-- 접고 펼치는 답변을 만들어 보세요 -->\n' },
    rules: [
      { target: 'html', pattern: '<details[^>]*>[\\s\\S]*?</details>', fail: '<details>로 펼침 영역을 만들어 주세요.' },
      { target: 'html', pattern: '<summary[^>]*>[^<]+</summary>', fail: '<summary> 안에 펼침 영역의 제목을 써 주세요.' },
      { target: 'html', pattern: '</summary>\\s*[^<\\s][\\s\\S]*?</details>', fail: 'summary 아래에 답변 내용을 추가해 주세요.' },
    ],
    success: '누르면 열리는 설명이 완성됐어요!',
  },
  {
    id: 'css-color-size', track: 'CSS 기초', title: '글자 색과 크기 바꾸기',
    goal: 'h1의 색과 크기를 CSS로 바꾸기',
    explain: 'CSS는 선택자 { 속성: 값; } 형태입니다. color는 글자색, font-size는 글자 크기예요.',
    hints: ['h1 { color: tomato; } 처럼 써 보세요.', 'font-size: 40px; 도 추가하세요.'],
    initial: { html: '<h1>안녕하세요</h1>', css: '/* h1 스타일을 작성하세요 */\n', js: '' },
    rules: [
      { target: 'css', pattern: 'h1\\s*\\{[^}]*color\\s*:', fail: 'h1에 color 속성이 필요해요.' },
      { target: 'css', pattern: 'h1\\s*\\{[^}]*font-size\\s*:', fail: 'h1에 font-size 속성이 필요해요.' },
    ],
    success: '색과 크기가 바뀌었어요!',
  },
  {
    id: 'css-box', track: 'CSS 기초', title: '상자에 여백 주기',
    goal: 'padding, margin, border로 상자 꾸미기',
    explain: 'padding은 상자 안쪽 여백, margin은 바깥 여백, border는 테두리입니다.',
    hints: ['.box { padding: 16px; } 를 써 보세요.', 'margin과 border도 추가하세요.'],
    initial: { html: '<div class="box">상자</div>', css: '', js: '' },
    rules: [
      { target: 'css', pattern: '\\.box\\s*\\{[^}]*padding\\s*:', fail: '.box에 padding이 필요해요.' },
      { target: 'css', pattern: '\\.box\\s*\\{[^}]*margin\\s*:', fail: '.box에 margin이 필요해요.' },
      { target: 'css', pattern: '\\.box\\s*\\{[^}]*border\\s*:', fail: '.box에 border가 필요해요.' },
    ],
    success: '상자 모델을 이해했어요!',
  },
  {
    id: 'css-selector', track: 'CSS 기초', title: '클래스와 아이디 선택자',
    goal: '.클래스와 #아이디로 스타일 적용하기',
    explain: '.이름 은 같은 class를 가진 모든 요소, #이름 은 id가 같은 단 하나의 요소를 선택합니다.',
    hints: ['.note { … } 와 #title { … } 를 각각 만드세요.'],
    initial: { html: '<h1 id="title">제목</h1>\n<p class="note">메모</p>', css: '', js: '' },
    rules: [
      { target: 'css', pattern: '\\.note\\s*\\{[^}]+\\}', fail: '.note 스타일이 필요해요.' },
      { target: 'css', pattern: '#title\\s*\\{[^}]+\\}', fail: '#title 스타일이 필요해요.' },
    ],
    success: '선택자를 잘 쓰고 있어요!',
  },
  {
    id: 'css-flex', track: 'CSS 기초', title: 'Flexbox로 가로 배치',
    goal: 'display: flex로 요소를 나란히 놓기',
    explain: '부모에 display: flex를 주면 자식들이 가로로 나란히 놓입니다. gap으로 간격을 줄 수 있어요.',
    hints: ['.row { display: flex; } 를 쓰세요.', 'gap: 12px; 를 추가해 보세요.'],
    initial: { html: '<div class="row"><div>A</div><div>B</div><div>C</div></div>', css: '', js: '' },
    rules: [
      { target: 'css', pattern: '\\.row\\s*\\{[^}]*display\\s*:\\s*flex', fail: '.row에 display: flex가 필요해요.' },
      { target: 'css', pattern: '\\.row\\s*\\{[^}]*gap\\s*:', fail: '.row에 gap이 필요해요.' },
    ],
    success: '가로 배치가 완성됐어요!',
  },
  {
    id: 'css-responsive', track: 'CSS 기초', title: '미디어 쿼리로 모바일 대응',
    goal: '화면 폭에 따라 스타일을 바꾸기',
    explain: '@media (max-width: 600px) 규칙 안에 작은 화면에서 적용할 스타일을 작성합니다.',
    hints: ['@media (max-width: 600px) { ... } 를 사용하세요.', '.card 선택자 안에서 글자 크기나 여백을 바꿔 보세요.'],
    initial: { html: '<div class="card">작은 화면에서도 읽기 편한 카드</div>', css: '', js: '' },
    rules: [
      { target: 'css', pattern: '@media\\s*\\(\\s*max-width\\s*:', fail: 'max-width 미디어 쿼리가 필요해요.' },
      { target: 'css', pattern: '@media[^{}]*\\{[\\s\\S]*?\\.card\\s*\\{[^}]+\\}', fail: '미디어 쿼리 안에서 .card 스타일을 바꿔 주세요.' },
    ],
    success: '작은 화면을 위한 스타일이 준비됐어요!',
  },
  {
    id: 'css-grid', track: 'CSS 기초', title: 'Grid로 카드 배치하기',
    goal: 'display: grid와 grid-template-columns로 열 만들기',
    explain: 'CSS Grid는 행과 열을 함께 다루는 레이아웃 도구예요. 부모에 display: grid를 주고 grid-template-columns로 열의 크기를 정합니다.',
    hints: ['.cards에 display: grid를 적용하세요.', 'grid-template-columns: repeat(2, 1fr); 로 같은 너비의 열 두 개를 만들 수 있어요.'],
    initial: { html: '<div class="cards"><article>HTML</article><article>CSS</article><article>JavaScript</article></div>', css: '', js: '' },
    rules: [
      { target: 'css', pattern: '\\.cards\\s*\\{[^}]*display\\s*:\\s*grid', fail: '.cards에 display: grid가 필요해요.' },
      { target: 'css', pattern: '\\.cards\\s*\\{[^}]*grid-template-columns\\s*:', fail: '열의 개수를 정하는 grid-template-columns를 추가해 주세요.' },
      { target: 'css', pattern: '\\.cards\\s*\\{[^}]*gap\\s*:', fail: '카드 사이 간격을 위해 gap을 추가해 주세요.' },
    ],
    success: 'Grid로 카드 레이아웃을 만들었어요!',
  },
  {
    id: 'css-hover', track: 'CSS 기초', title: '마우스를 올렸을 때 꾸미기',
    goal: ':hover 선택자로 버튼에 반응 효과 주기',
    explain: ':hover는 마우스 포인터가 요소 위에 있을 때 적용되는 가상 클래스예요. 기본 스타일과 hover 스타일을 나누어 작성합니다.',
    hints: ['button:hover { ... } 선택자를 만들어 보세요.', 'hover 상태에서 background나 transform 값을 바꿔 보세요.'],
    initial: { html: '<button>마우스를 올려 보세요</button>', css: 'button { padding: 12px 18px; border: 0; border-radius: 8px; }\n', js: '' },
    rules: [
      { target: 'css', pattern: 'button\\s*:\\s*hover\\s*\\{[^}]+\\}', fail: 'button:hover 규칙을 만들어 주세요.' },
      { target: 'css', pattern: 'button\\s*:\\s*hover\\s*\\{[^}]*\\b(background(?:-color)?|transform|color)\\s*:', fail: 'hover 상태에서 배경색, 글자색 또는 위치를 바꿔 보세요.' },
    ],
    success: '버튼에 마우스를 올렸을 때의 스타일을 만들었어요!',
  },
  {
    id: 'css-position', track: 'CSS 기초', title: '상단에 고정되는 메뉴 만들기',
    goal: 'position: sticky와 top으로 메뉴 고정하기',
    explain: 'position: sticky는 요소가 스크롤되어도 지정한 위치에 닿으면 화면에 붙어 있게 합니다. top으로 붙을 위치를 정해요.',
    hints: ['.menu에 position: sticky를 지정하세요.', 'top: 0; 을 추가하고 배경색도 지정해 보세요.'],
    initial: { html: '<nav class="menu">스크롤해도 위에 붙는 메뉴</nav>\n<div style="height: 800px">아래로 스크롤해 보세요.</div>', css: '.menu { padding: 12px; }\n', js: '' },
    rules: [
      { target: 'css', pattern: '\\.menu\\s*\\{[^}]*position\\s*:\\s*sticky', fail: '.menu에 position: sticky가 필요해요.' },
      { target: 'css', pattern: '\\.menu\\s*\\{[^}]*top\\s*:', fail: '.menu가 붙을 위치를 top으로 지정해 주세요.' },
    ],
    success: '스크롤에 따라 고정되는 메뉴가 준비됐어요!',
  },
  {
    id: 'js-variable', track: 'JavaScript 기초', title: '변수에 값 담기',
    goal: 'const로 변수를 만들고 화면에 출력하기',
    explain: 'const 이름 = 값; 으로 값을 담습니다. document.getElementById("out").textContent = 이름; 으로 화면에 보여 줘요.',
    hints: ['const name = "민지"; 처럼 쓰세요.', 'textContent 로 #out 에 출력하세요.'],
    initial: { html: '<p id="out"></p>', css: '', js: '// 변수를 만들고 #out 에 출력해 보세요\n' },
    rules: [
      { target: 'js', pattern: '\\b(const|let)\\s+\\w+\\s*=', fail: 'const 또는 let으로 변수를 만들어 주세요.' },
      { target: 'js', pattern: 'textContent|innerText', fail: 'textContent로 화면에 출력해 주세요.' },
    ],
    success: '변수가 화면에 나타났어요!',
  },
  {
    id: 'js-if', track: 'JavaScript 기초', title: '조건문 if',
    goal: 'if/else로 상황에 따라 다른 글자 출력하기',
    explain: 'if (조건) { … } else { … } 는 조건이 참이면 앞, 아니면 뒤를 실행합니다.',
    hints: ['const score = 80; 을 만들고 if (score >= 60) 를 써 보세요.'],
    initial: { html: '<p id="out"></p>', css: '', js: '' },
    rules: [
      { target: 'js', pattern: 'if\\s*\\(', fail: 'if 문이 필요해요.' },
      { target: 'js', pattern: 'else', fail: 'else 도 함께 써 보세요.' },
    ],
    success: '조건에 따라 달라지는 코드를 만들었어요!',
  },
  {
    id: 'js-function', track: 'JavaScript 기초', title: '함수 만들기',
    goal: '함수를 정의하고 호출하기',
    explain: 'function 이름(값) { return 결과; } 로 함수를 만들고 이름(값) 으로 호출합니다.',
    hints: ['function add(a, b) { return a + b; }', '함수를 만든 뒤 호출까지 해야 해요.'],
    initial: { html: '<p id="out"></p>', css: '', js: '' },
    rules: [
      { target: 'js', pattern: 'function\\s+\\w+\\s*\\([^)]*\\)\\s*\\{[\\s\\S]*return', fail: 'return이 있는 function이 필요해요.' },
      { target: 'js', pattern: '\\w+\\([^)]*\\)\\s*;?\\s*$|\\w+\\([^)]*\\)\\s*\\)', fail: '만든 함수를 호출해 주세요.' },
    ],
    success: '함수를 만들고 호출했어요!',
  },
  {
    id: 'js-event', track: 'JavaScript 기초', title: '버튼 클릭에 반응하기',
    goal: '버튼을 누르면 글자가 바뀌게 하기',
    explain: 'addEventListener("click", 함수)로 클릭을 감지합니다. 함수 안에서 화면을 바꿔요.',
    hints: ['document.getElementById("btn") 으로 버튼을 찾으세요.', 'btn.addEventListener("click", () => { … })'],
    initial: { html: '<button id="btn">눌러 보세요</button>\n<p id="out"></p>', css: '', js: '' },
    rules: [
      { target: 'js', pattern: 'addEventListener\\s*\\(\\s*["\']click["\']', fail: 'click 이벤트를 연결해 주세요.' },
      { target: 'js', pattern: 'textContent|innerText|innerHTML', fail: '클릭했을 때 화면 글자를 바꿔 주세요.' },
    ],
    success: '클릭에 반응하는 페이지를 만들었어요!',
  },
  {
    id: 'js-array-loop', track: 'JavaScript 기초', title: '배열과 반복문으로 목록 만들기',
    goal: '배열의 항목을 반복해 화면에 목록으로 표시하기',
    explain: '배열은 여러 값을 하나로 묶습니다. for...of 반복문으로 항목을 하나씩 꺼내 사용할 수 있어요.',
    hints: ['const fruits = ["사과", "배", "포도"]; 처럼 배열을 만드세요.', 'for (const fruit of fruits) 반복문에서 li 요소를 추가하세요.'],
    initial: { html: '<ul id="list"></ul>', css: '', js: '' },
    rules: [
      { target: 'js', pattern: '\\b(const|let)\\s+\\w+\\s*=\\s*\\[', fail: '배열을 만들어 주세요.' },
      { target: 'js', pattern: 'for\\s*\\([^)]*\\bof\\b', fail: 'for...of 반복문으로 항목을 순회해 주세요.' },
      { target: 'js', pattern: 'appendChild|insertAdjacentHTML|innerHTML', fail: '반복문 안에서 목록을 화면에 추가해 주세요.' },
    ],
    success: '배열의 값을 목록으로 만들었어요!',
  },
  {
    id: 'js-form-input', track: 'JavaScript 기초', title: '입력값으로 인사하기',
    goal: '폼 입력값을 읽어 결과에 표시하기',
    explain: '폼의 submit 이벤트를 듣고 입력값을 읽으면 사용자의 입력에 반응할 수 있어요. 페이지가 새로고침되지 않게 preventDefault()를 호출합니다.',
    hints: ['form.addEventListener("submit", (event) => { ... })를 사용하세요.', 'event.preventDefault() 후 입력값을 읽어 textContent에 넣으세요.'],
    initial: { html: '<form id="form"><label>이름 <input id="name" required></label><button>인사하기</button></form><p id="out"></p>', css: '', js: '' },
    rules: [
      { target: 'js', pattern: 'addEventListener\\s*\\(\\s*["\']submit["\']', fail: '폼의 submit 이벤트를 연결해 주세요.' },
      { target: 'js', pattern: 'preventDefault\\s*\\(', fail: '폼 제출 시 새로고침을 막아 주세요.' },
      { target: 'js', pattern: 'textContent|innerText', fail: '입력값을 결과 영역에 표시해 주세요.' },
    ],
    success: '사용자 입력을 받아 인사하는 폼이 완성됐어요!',
  },
  {
    id: 'js-object', track: 'JavaScript 기초', title: '객체로 정보를 묶기',
    goal: '객체에 여러 속성을 담고 화면에 표시하기',
    explain: '객체는 이름과 값의 쌍으로 관련 정보를 묶습니다. 점 표기법 person.name으로 속성 값을 읽을 수 있어요.',
    hints: ['const person = { name: "지우", hobby: "그림" }; 처럼 객체를 만들어요.', 'person.name을 #out 요소의 textContent에 넣어 보세요.'],
    initial: { html: '<p id="out"></p>', css: '', js: '// 객체를 만들고 속성을 화면에 표시해 보세요\n' },
    rules: [
      { target: 'js', pattern: '\\bconst\\s+\\w+\\s*=\\s*\\{[^}]+\\}', fail: '속성이 들어 있는 객체를 const로 만들어 주세요.' },
      { target: 'js', pattern: '\\b\\w+\\.\\w+', fail: '점 표기법으로 객체의 속성을 읽어 주세요.' },
      { target: 'js', pattern: 'textContent\\s*=', fail: '객체의 값을 textContent로 화면에 표시해 주세요.' },
    ],
    success: '객체에 담긴 정보를 화면에 표시했어요!',
  },
  {
    id: 'js-counter', track: 'JavaScript 기초', title: '클릭 카운터 만들기',
    goal: 'let 변수와 클릭 이벤트로 숫자 업데이트하기',
    explain: 'let으로 바뀌는 숫자를 저장하고, 버튼의 click 이벤트가 발생할 때마다 숫자와 화면을 업데이트할 수 있어요.',
    hints: ['let count = 0; 으로 시작하세요.', '클릭 이벤트 안에서 count를 1 늘리고 #count의 textContent를 바꾸세요.'],
    initial: { html: '<button id="add">+1</button>\n<p>현재 숫자: <span id="count">0</span></p>', css: '', js: '// 버튼을 누르면 숫자가 1씩 올라가게 해 보세요\n' },
    rules: [
      { target: 'js', pattern: '\\blet\\s+\\w+\\s*=\\s*\\d+', fail: '숫자를 저장할 let 변수를 만들어 주세요.' },
      { target: 'js', pattern: 'addEventListener\\s*\\(\\s*["\']click["\']', fail: '버튼의 click 이벤트를 연결해 주세요.' },
      { target: 'js', pattern: '(\\+=\\s*1|\\+\\+)', fail: '클릭할 때 숫자를 1씩 증가시켜 주세요.' },
      { target: 'js', pattern: 'textContent\\s*=', fail: '증가한 숫자를 화면에 표시해 주세요.' },
    ],
    success: '버튼을 누를 때마다 동작하는 카운터를 만들었어요!',
  },
  {
    id: 'js-array-filter', track: 'JavaScript 기초', title: '배열에서 조건에 맞는 값 찾기',
    goal: 'filter와 map으로 배열을 가공해 화면에 출력하기',
    explain: 'filter는 조건에 맞는 항목만 모으고, map은 각 항목을 새 값으로 바꿉니다. 메서드를 이어 붙여 데이터를 가공할 수 있어요.',
    hints: ['[12, 5, 20, 8] 같은 숫자 배열을 준비하세요.', 'filter로 10 이상을 고른 뒤 map으로 문자열로 바꾸고 결과를 화면에 출력해 보세요.'],
    initial: { html: '<p id="out"></p>', css: '', js: '// 10 이상인 숫자만 골라 화면에 보여 주세요\n' },
    rules: [
      { target: 'js', pattern: '\\.filter\\s*\\(', fail: '배열의 filter 메서드로 조건에 맞는 값을 골라 주세요.' },
      { target: 'js', pattern: '\\.map\\s*\\(', fail: '배열의 map 메서드로 값을 변환해 보세요.' },
      { target: 'js', pattern: 'textContent\\s*=', fail: '가공한 결과를 화면에 출력해 주세요.' },
    ],
    success: 'filter와 map으로 배열 데이터를 가공했어요!',
  },
];

export const tracks: Lesson['track'][] = ['HTML 기초', 'CSS 기초', 'JavaScript 기초'];

export const findLesson = (id?: string) => lessons.find((l) => l.id === id);
