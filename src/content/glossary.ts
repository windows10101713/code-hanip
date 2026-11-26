export type GlossaryGroup = 'HTML' | 'CSS' | 'JavaScript';
export type GlossaryCategory = '전체' | GlossaryGroup;

export interface GlossaryTerm {
  term: string;
  group: GlossaryGroup;
  definition: string;
  example: string;
}

export const glossaryCategories: GlossaryCategory[] = ['전체', 'HTML', 'CSS', 'JavaScript'];

export const glossary: GlossaryTerm[] = [
  { term: '요소 (Element)', group: 'HTML', definition: 'HTML 문서에서 태그와 그 안의 콘텐츠를 합쳐 부르는 단위예요.', example: '<p>문단</p>' },
  { term: '태그 (Tag)', group: 'HTML', definition: '브라우저에 콘텐츠의 종류와 구조를 알려 주는 꺾쇠 괄호 표기예요.', example: '<h1>제목</h1>' },
  { term: '속성 (Attribute)', group: 'HTML', definition: '태그에 추가 정보를 지정해요. 여는 태그 안에 이름과 값을 적습니다.', example: '<a href="/about">소개</a>' },
  { term: '시맨틱 HTML', group: 'HTML', definition: '요소 이름만으로 콘텐츠의 역할을 알 수 있도록 의미에 맞는 태그를 사용하는 방법이에요.', example: '<main>주요 콘텐츠</main>' },
  { term: '제목 (Heading)', group: 'HTML', definition: '페이지 콘텐츠의 제목이나 하위 제목을 표시해요. h1부터 h6까지 있어요.', example: '<h2>하위 제목</h2>' },
  { term: '링크 (Anchor)', group: 'HTML', definition: 'a 요소와 href 속성으로 다른 페이지나 위치로 이동하는 링크를 만들어요.', example: '<a href="https://example.com">사이트</a>' },
  { term: '목록 (List)', group: 'HTML', definition: 'ul은 순서 없는 목록, ol은 순서 있는 목록을 만들고 li는 항목을 나타내요.', example: '<ul><li>항목</li></ul>' },
  { term: '폼 (Form)', group: 'HTML', definition: '사용자가 입력한 정보를 제출할 수 있도록 입력 요소를 묶어요.', example: '<form><input aria-label="이름"></form>' },
  { term: '입력 (Input)', group: 'HTML', definition: 'input 요소로 글자, 숫자, 체크박스 등 다양한 값을 입력받아요.', example: '<input type="text">' },
  { term: '대체 텍스트 (alt)', group: 'HTML', definition: '이미지의 내용을 글로 설명해 이미지가 보이지 않을 때도 정보를 전달해요.', example: '<img src="cat.jpg" alt="창가에 앉은 고양이">' },
  { term: '선택자 (Selector)', group: 'CSS', definition: '어떤 HTML 요소에 스타일을 적용할지 선택하는 문법이에요.', example: '.card { color: navy; }' },
  { term: '선언 (Declaration)', group: 'CSS', definition: 'CSS 속성과 값을 콜론으로 연결한 스타일 한 줄이에요.', example: 'color: navy;' },
  { term: '박스 모델 (Box Model)', group: 'CSS', definition: '요소의 크기를 콘텐츠, 안쪽 여백, 테두리, 바깥 여백으로 설명하는 모델이에요.', example: 'padding: 16px; border: 1px solid;' },
  { term: '바깥 여백 (margin)', group: 'CSS', definition: '요소의 테두리 바깥쪽에 공간을 만들어요.', example: 'margin: 0 auto;' },
  { term: '안쪽 여백 (padding)', group: 'CSS', definition: '요소의 콘텐츠와 테두리 사이에 공간을 만들어요.', example: 'padding: 12px 16px;' },
  { term: 'Flexbox', group: 'CSS', definition: '한 방향의 행이나 열을 기준으로 요소를 정렬하고 간격을 조절하는 레이아웃 방식이에요.', example: '.row { display: flex; gap: 8px; }' },
  { term: 'Grid', group: 'CSS', definition: '행과 열을 함께 사용해 요소를 배치하는 2차원 레이아웃 방식이에요.', example: '.grid { display: grid; grid-template-columns: 1fr 1fr; }' },
  { term: '미디어 쿼리', group: 'CSS', definition: '화면 크기나 기기 조건에 따라 다른 스타일을 적용해요.', example: '@media (max-width: 600px) { ... }' },
  { term: '가상 클래스 (Pseudo-class)', group: 'CSS', definition: '요소의 상태나 사용자 동작에 따라 스타일을 적용해요.', example: 'button:hover { color: teal; }' },
  { term: '명시도 (Specificity)', group: 'CSS', definition: '같은 요소에 여러 규칙이 적용될 때 어떤 스타일이 우선하는지 결정하는 우선순위예요.', example: '#title은 .title보다 우선해요.' },
  { term: '변수 (Variable)', group: 'JavaScript', definition: '값을 저장하고 이름으로 다시 사용할 수 있는 공간이에요. let이나 const로 선언해요.', example: 'let score = 0;' },
  { term: '상수 (Constant)', group: 'JavaScript', definition: 'const로 선언해 다시 다른 값으로 대입하지 않을 이름을 만들어요.', example: 'const siteName = "코드 한입";' },
  { term: '자료형 (Data Type)', group: 'JavaScript', definition: '값의 종류예요. 문자열, 숫자, 불리언, 배열, 객체 등이 있어요.', example: '"안녕", 42, true' },
  { term: '배열 (Array)', group: 'JavaScript', definition: '여러 값을 순서대로 담는 자료구조예요. 각 값은 인덱스로 접근해요.', example: 'const colors = ["빨강", "파랑"];' },
  { term: '객체 (Object)', group: 'JavaScript', definition: '관련된 정보를 키와 값의 쌍으로 묶어요.', example: 'const user = { name: "지우" };' },
  { term: '함수 (Function)', group: 'JavaScript', definition: '필요할 때 실행할 수 있도록 작업을 묶어 이름을 붙인 코드예요.', example: 'function greet() { return "안녕"; }' },
  { term: '조건문 (Condition)', group: 'JavaScript', definition: '조건이 참인지에 따라 실행할 코드를 선택해요.', example: 'if (score >= 60) { ... }' },
  { term: '반복문 (Loop)', group: 'JavaScript', definition: '같은 작업을 여러 번 실행해요. for와 for...of 등을 사용할 수 있어요.', example: 'for (const item of items) { ... }' },
  { term: '이벤트 (Event)', group: 'JavaScript', definition: '클릭이나 입력처럼 브라우저에서 발생하는 동작을 감지하고 반응해요.', example: 'button.addEventListener("click", run);' },
  { term: '문서 객체 모델 (DOM)', group: 'JavaScript', definition: '브라우저가 HTML 문서를 객체 트리로 표현한 것으로, JavaScript에서 요소를 찾고 바꿀 수 있어요.', example: 'document.querySelector("h1")' },
];

export function searchGlossary(query: string, category: GlossaryCategory): GlossaryTerm[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return glossary.filter((entry) => {
    const matchesCategory = category === '전체' || entry.group === category;
    const searchableText = `${entry.term} ${entry.group} ${entry.definition} ${entry.example}`.toLocaleLowerCase();
    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}
