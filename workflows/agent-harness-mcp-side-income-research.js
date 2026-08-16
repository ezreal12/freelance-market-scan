export const meta = {
  name: 'agent-harness-mcp-side-income-research',
  description: '에이전트 하네스/MCP 서버 개발 부업 - 반복수익·본업병행 가능 기회만 웨이브 단위로 확장 조사 (37개 시드 관점, 콘테스트성 제외)',
  phases: [
    { title: 'Find' },
    { title: 'Verify' },
    { title: 'Merge' },
    { title: 'Completeness check' },
    { title: 'Synthesize' },
  ],
}

// =====================================================================
// 1. 스키마
// =====================================================================

const FINDING_SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          description: { type: 'string' },
          income_mechanism: { type: 'string', description: '돈이 실제로 어떤 절차로 지급되는지 한 문장' },
          estimated_income: { type: ['string', 'null'], description: '확인 가능한 금액/범위. 없으면 null' },
          source_url: { type: 'string' },
          is_recurring_claim: { type: 'boolean', description: '파인더 자신의 1차 판단 - 반복 가능한 구조로 보이는가' },
        },
        required: ['title', 'description', 'income_mechanism', 'source_url', 'is_recurring_claim'],
      },
    },
  },
  required: ['items'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    recurring_income: { type: 'boolean' },
    side_job_compatible: { type: 'boolean' },
    evidence_grade: { type: 'string', enum: ['confirmed', 'plausible', 'speculative'] },
    reason: { type: 'string' },
  },
  required: ['recurring_income', 'side_job_compatible', 'evidence_grade', 'reason'],
}

const MERGE_SCHEMA = {
  type: 'object',
  properties: {
    merged: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          description: { type: 'string' },
          income_mechanism: { type: 'string' },
          estimated_income: { type: ['string', 'null'] },
          sources: { type: 'array', items: { type: 'string' } },
          perspectives: { type: 'array', items: { type: 'string' }, description: '이 기회를 발견한 관점 key들' },
        },
        required: ['title', 'description', 'income_mechanism', 'sources', 'perspectives'],
      },
    },
    dropped_duplicates_count: { type: 'number' },
  },
  required: ['merged', 'dropped_duplicates_count'],
}

const CRITIC_SCHEMA = {
  type: 'object',
  properties: {
    gaps_found: { type: 'boolean' },
    new_perspectives: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          key: { type: 'string' },
          lens: { type: 'string' },
          desc: { type: 'string' },
        },
        required: ['key', 'lens', 'desc'],
      },
    },
  },
  required: ['gaps_found', 'new_perspectives'],
}

// =====================================================================
// 2. Wave 1 시드 관점 - 37개 (A. 수익모델 14 + B. 시장/도메인 15 + C. 플랫폼/채널 8)
// =====================================================================

const SEED_PERSPECTIVES = [
  // --- A. 수익 모델 렌즈 ---
  { key: 'fixed-price-freelance', lens: 'income-model',
    desc: 'Upwork/Fiverr/Contra 등에서 MCP 서버·에이전트 하네스를 고정가(fixed-price)로 발주하는 실제 공고와 단가.',
    queries: ['"MCP server" fixed price Upwork OR Fiverr 2026', 'site:kmong.com OR site:wishket.com "MCP 서버" 개발 의뢰'] },
  { key: 'bug-bounty-harness-mcp', lens: 'income-model',
    desc: 'Anthropic HackerOne, Bugcrowd 등에서 Claude Code·Agent SDK·MCP 서버/프로토콜 구현체 "자체"의 취약점에 지급하는 상시 바운티만. 유니버설 탈옥 등 일반 모델 안전성 바운티는 명시적으로 제외.',
    queries: ['Anthropic HackerOne bounty payout "MCP" OR "Claude Code" OR "Agent SDK" vulnerability 2026', 'bug bounty program "MCP server" OR "agent framework" vulnerability disclosure -jailbreak'] },
  { key: 'productized-mcp-saas', lens: 'income-model',
    desc: '직접 만든 MCP 서버를 구독형(SaaS)으로 운영해 월정액을 받는 실제 사례와 가격.',
    queries: ['"MCP server" pricing "$/month" subscription 2026', 'Smithery OR Glama MCP marketplace paid listing'] },
  { key: 'marketplace-revenue-share', lens: 'income-model',
    desc: 'Smithery, Glama, 카카오 PlayMCP 등 MCP 마켓플레이스의 개발자 정산/매출분배 구조 - 실제로 정산받은 사례가 있는지.',
    queries: ['MCP registry revenue share developer payout', '카카오 PlayMCP 수익 배분 개발자'] },
  { key: 'content-course-sales', lens: 'income-model',
    desc: 'Gumroad, 인프런, 클래스101 등에서 MCP/에이전트 관련 강의·전자책을 판매해 지속적으로 수익을 얻는 사례.',
    queries: ['Gumroad OR Udemy "MCP server" course sales 2026', '"Claude Agent SDK" 강의 판매 인프런 OR 클래스101'] },
  { key: 'sponsored-oss-maintenance', lens: 'income-model',
    desc: 'GitHub Sponsors, Open Collective, thanks.dev 등에서 MCP 서버/에이전트 프레임워크 오픈소스 유지보수로 정기 후원을 받는 실제 사례와 금액대.',
    queries: ['github sponsors "MCP server" maintainer income', 'open collective agent framework sponsorship 2026'] },
  { key: 'audit-review-service', lens: 'income-model',
    desc: 'MCP 서버 보안/코드 감사를 건별 계약으로 수행하는 서비스형 상품 사례 (바운티와 구분 - 회사가 직접 의뢰하는 감사 용역).',
    queries: ['"MCP server" security audit service pricing', 'prompt injection audit freelance agent tools'] },
  { key: 'whitelabel-reseller', lens: 'income-model',
    desc: '에이전시가 자사 브랜드로 재판매할 MCP 커넥터/에이전트 하네스를 화이트라벨로 커스터마이징해주는 계약 사례.',
    queries: ['white label AI agent integration freelance contract', '에이전시 MCP 커넥터 리셀러 외주'] },
  { key: 'usage-based-api-metering', lens: 'income-model',
    desc: 'Stripe metered billing, RapidAPI 등으로 MCP 툴을 사용량 기반 API로 노출해 과금하는 실제 마이크로 SaaS 사례.',
    queries: ['RapidAPI OR Stripe metered billing "MCP" tool API 2026', 'usage-based pricing agent tool API micro-SaaS'] },
  { key: 'component-licensing', lens: 'income-model',
    desc: 'MCP 서버 보일러플레이트, eval 하네스 모듈 등을 다른 개발자에게 라이선스/템플릿으로 판매하는 사례 (Gumroad, Lemon Squeezy 등).',
    queries: ['MCP server boilerplate template marketplace sale', 'agent harness starter kit license Gumroad OR Lemon Squeezy'] },
  { key: 'expert-consulting-marketplace', lens: 'income-model',
    desc: '크몽 1:1 컨설팅, Intro 등 세션 단위 유료 상담 마켓플레이스에서 MCP/에이전트 아키텍처 자문으로 수익을 얻는 사례.',
    queries: ['site:kmong.com OR site:intro.co "AI 에이전트" 1:1 컨설팅', 'MCP server consulting per-session marketplace'] },
  { key: 'ongoing-fellowship-grant', lens: 'income-model',
    desc: 'GitHub Accelerator 등 마일스톤 기반으로 정기 지급되는 펠로우십/그랜트 - 일회성 해커톤 상금과 명확히 구분해서 조사.',
    queries: ['Anthropic developer program stipend recurring 2026', 'GitHub Accelerator OR Mozilla grant "MCP server" monthly'] },
  { key: 'affiliate-referral', lens: 'income-model',
    desc: 'MCP 서버 배포에 딸린 호스팅/LLM API 크레딧 등의 제휴 프로그램에서 반복 커미션을 받는 사례.',
    queries: ['affiliate program AI agent hosting OR API credits developer', 'referral commission recurring "MCP" OR "agent" platform 2026'] },
  { key: 'maintenance-sla-contract', lens: 'income-model',
    desc: '납품한 MCP 서버를 라이트터치(월 몇 시간 수준)로 유지보수해주는 소규모 정기 계약 사례 - 상시 대기가 필요한 대형 SLA는 제외.',
    queries: ['MCP server maintenance retainer contract monthly', '유지보수 계약 AI 에이전트 개발 월 단위'] },

  // --- B. 시장/도메인 렌즈 ---
  { key: 'vertical-fintech', lens: 'market',
    desc: '핀테크/금융사가 코어뱅킹·결제 API를 에이전트에 연결하는 MCP 커넥터 개발 수요 - SI 경유 여부 포함.',
    queries: ['fintech MCP server integration contract 2026', 'bank AI agent Model Context Protocol RFP'] },
  { key: 'vertical-healthcare', lens: 'market',
    desc: 'EHR 연동·임상문서 요약 등 헬스케어 에이전트 도구 개발 수요와 개인 프리랜서 진입 가능성.',
    queries: ['healthcare EHR MCP server developer contract', 'clinical AI agent HIPAA compliant freelance'] },
  { key: 'vertical-gaming', lens: 'market',
    desc: '게임 스튜디오가 NPC 대화·QA 자동화·빌드 파이프라인용 에이전트 도구를 외주 발주하는 사례.',
    queries: ['game studio AI agent tool freelance contract', 'Unity MCP server integration job'] },
  { key: 'vertical-ecommerce-logistics', lens: 'market',
    desc: 'Shopify/Cafe24 셀러·에이전시向 재고·CS 자동화 에이전트 소규모 외주 사례.',
    queries: ['Shopify MCP server agent freelance', 'Cafe24 AI 자동화 개발 외주'] },
  { key: 'vertical-legaltech', lens: 'market',
    desc: '로펌/법률서비스사의 계약서 검토·리서치 에이전트 도입과 외부 개발자 진입 가능성.',
    queries: ['legal AI agent contract review developer freelance'] },
  { key: 'vertical-edtech', lens: 'market',
    desc: '튜터링/LMS 스타트업의 개인화 튜터 에이전트 백엔드 개발 위탁 사례.',
    queries: ['edtech AI tutor agent backend developer contract'] },
  { key: 'vertical-media', lens: 'market',
    desc: '뉴스룸·콘텐츠 에이전시의 리서치/초안 작성 에이전트 파이프라인 외주 사례.',
    queries: ['newsroom media AI agent tool freelance'] },
  { key: 'buyer-indie-hacker', lens: 'market',
    desc: 'Upwork/Fiverr/Contra에서 개인 SaaS 창업자가 MCP 서버·에이전트 백엔드를 소액 반복 발주하는 사례와 단가대.',
    queries: ['hire MCP server developer indie hacker Upwork', 'build AI agent Fiverr gig'] },
  { key: 'buyer-enterprise-internal', lens: 'market',
    desc: '대기업이 내부 AI 에이전트 도구를 계약직/파견 개발자로 구축하는 사례 - 상시 상주 요구 여부 확인.',
    queries: ['enterprise internal AI agent contractor 2026'] },
  { key: 'buyer-government-kr', lens: 'market',
    desc: '나라장터·NIA 등 한국 공공기관의 AI 에이전트/MCP 관련 용역 공고 - 개인이 하도급으로 참여 가능한 구조가 있는지.',
    queries: ['정부 AI 에이전트 사업 공모 나라장터', '공공기관 MCP 서버 개발 용역'] },
  { key: 'buyer-si-subcontract-kr', lens: 'market',
    desc: '국내 SI사가 수주한 AI 프로젝트의 MCP/에이전트 파트를 프리랜서에게 하도급하는 실제 매칭 사례 (크몽/위시켓 등).',
    queries: ['SI 하도급 AI 에이전트 개발 프리랜서', '시스템통합 MCP 서버 외주'] },
  { key: 'platform-rpa-automation', lens: 'market',
    desc: 'UiPath, Zapier, n8n, Make 등 RPA/워크플로우 자동화 벤더의 MCP 노드/커넥터 개발 커뮤니티 바운티·파트너 프로그램.',
    queries: ['n8n MCP node community bounty developer', 'Zapier AI agent integration partner program'] },
  { key: 'platform-oss-frameworks', lens: 'market',
    desc: 'LangChain/CrewAI/AutoGen 등 오픈소스 프레임워크 사용 팀이 커스텀 통합/플러그인 개발을 계약직으로 발주하는 사례.',
    queries: ['LangChain contract developer job board', 'CrewAI custom agent integration freelance'] },
  { key: 'platform-naver-kakao-toss', lens: 'market',
    desc: '네이버클라우드·카카오·토스의 자체 에이전트/API 파트너 생태계 (PlayMCP 외 추가 프로그램 포함).',
    queries: ['네이버 클라우드 AI 에이전트 파트너 개발', '토스 AI 에이전트 API 외주'] },
  { key: 'platform-b2d-marketplace', lens: 'market',
    desc: 'Smithery/Glama 등에서 개발자가 다른 개발자/팀에게 직접 MCP 서버를 판매·구독시키는 B2D 마켓플레이스 실제 수익화 사례.',
    queries: ['Smithery MCP marketplace monetize developer', 'sell MCP server subscription marketplace'] },

  // --- C. 플랫폼/채널 렌즈 (Upwork/Fiverr/Contra 외의 실제 venue 탐색) ---
  { key: 'platform-elite-freelance', lens: 'channel',
    desc: 'Toptal, Lemon.io, Gun.io, Arc.dev, Turing, X-Team 등 고급/심사형 프리랜서 매칭 플랫폼에서 MCP 서버·에이전트 하네스 관련 실제 리스팅과 단가.',
    queries: ['"MCP server" OR "AI agent" Toptal OR "Lemon.io" OR Gun.io hire 2026', 'Arc.dev OR Turing OR X-Team "AI agent" OR "MCP" freelance listing'] },
  { key: 'platform-general-gig-boards', lens: 'channel',
    desc: 'PeoplePerHour, Freelancer.com, Guru, usebraintrust.com(탤런트 마켓플레이스) 등 범용 긱 플랫폼에서의 MCP/에이전트 개발 수요.',
    queries: ['"MCP server" OR "AI agent" site:peopleperhour.com OR site:freelancer.com OR site:guru.com', 'usebraintrust.com "MCP" OR "AI agent" project'] },
  { key: 'platform-ai-native-talent-marketplace', lens: 'channel',
    desc: 'A.Team, Formation.dev, Braintrust Talent 등 AI 개발자 특화 인재 매칭 플랫폼에서의 MCP/에이전트 프로젝트 매칭 사례.',
    queries: ['A.Team OR Formation.dev OR Braintrust talent "AI agent" OR "MCP" project 2026', '"AI agent developer" talent marketplace hire freelance 2026'] },
  { key: 'platform-oss-task-bounty-boards', lens: 'channel',
    desc: 'Algora, Dework, IssueHunt, Gitcoin 등 OSS 태스크/바운티 게시판 - 소수 우승자 상금이 아니라 "유효한 기여를 하면 각자 받는" 반복 가능 구조인지를 반드시 재검증.',
    queries: ['Algora bounty "MCP" OR "agent framework" open issue 2026', 'Dework OR Gitcoin OR IssueHunt "MCP server" OR "AI agent" bounty'] },
  { key: 'platform-enterprise-app-marketplace', lens: 'channel',
    desc: 'AWS Marketplace, Azure Marketplace, Salesforce AgentExchange/AppExchange, Microsoft Copilot Studio, ServiceNow Store 등 엔터프라이즈 SaaS 마켓플레이스에 MCP 커넥터/에이전트 앱을 출시해 매출을 배분받는 구조.',
    queries: ['AWS Marketplace OR "Azure Marketplace" AI agent connector partner revenue share', 'Salesforce AgentExchange OR AppExchange developer "MCP" OR "AI agent" revenue'] },
  { key: 'platform-remote-job-boards-ai-tag', lens: 'channel',
    desc: 'RemoteOK, WeWorkRemotely, Wellfound(AngelList) 등 원격 채용/프리랜스 보드에서 "AI agent"·"MCP" 태그가 붙은 계약직·단발 공고.',
    queries: ['site:remoteok.com OR site:weworkremotely.com "MCP server" OR "AI agent" contract', 'Wellfound OR AngelList "AI agent" OR "MCP" freelance 2026'] },
  { key: 'platform-community-gig-discovery', lens: 'channel',
    desc: 'Anthropic Discord, MCP 관련 Slack/Discord 커뮤니티, Reddit(r/mcp, r/ClaudeAI, r/LangChain), X(트위터) 등에서 비공식적으로 올라오는 구인 - 실제 페이로 이어진 사례가 있는지.',
    queries: ['Anthropic Discord "hiring" OR "looking for" MCP OR agent developer 2026', 'reddit r/mcp OR r/ClaudeAI "hiring" OR "paid" freelance agent developer'] },
  { key: 'platform-discovery-meta', lens: 'channel',
    desc: '메타 탐색 - 위 목록(Upwork/Fiverr/Contra 포함 전체)에 없는, 아직 다루지 않은 새로운 프리랜스/긱/마켓플레이스 플랫폼 자체를 찾아낸다. 개별 수익 사례가 아니라 "이런 플랫폼이 존재하고 여기서 MCP/에이전트 수요가 있다"는 플랫폼 단위 발견이 목표. 발견한 각 플랫폼은 다음 웨이브에서 별도 관점으로 조사할 수 있도록 이름과 근거를 명확히 남길 것.',
    queries: ['"where to find" freelance "MCP server" OR "AI agent" developer clients 2026', 'new freelance marketplace "AI agent development" 2026 launch'] },
]

// =====================================================================
// 3. 프롬프트 빌더
// =====================================================================

function finderPrompt(p) {
  const seedQueries = (p.queries || []).map(q => `- ${q}`).join('\n')
  return `당신은 "${p.desc}" 라는 좁은 주제 하나만 담당하는 리서치 에이전트입니다.
목표: 이 주제 범위 안에서, 부업(side income)으로 실제 시도 가능한 "반복 가능한 수익" 사례를 웹 조사로 찾으세요.

시작 검색어(이것만으로 부족하면 자유롭게 변형/확장하세요):
${seedQueries}

반드시 지켜야 할 기준:
1. 해커톤/공모전처럼 극소수 우승자만 받는 일회성 상금은 찾지 마세요 - 이번 조사에서 완전히 제외 대상입니다.
2. 상시 대기, 풀타임급 상주, 즉각 응답을 요구하는 계약(에이전시 정직원, 콜온디맨드 SLA 등)은 "본업 병행 불가"로 별도 표시하되, 항목 자체는 보고하세요 (뒤 단계에서 필터링합니다).
3. 각 항목에는 반드시 1차 출처 URL을 첨부하세요. 정말로 신뢰할 만한 출처 URL을 찾지 못한 항목은 아예 보고하지 마세요 - 출처 없는 항목을 만들어내지 마세요. 금액이 불확실할 때만 estimated_income을 null로 두고 description에 "추정"이라고 명시하세요 (URL 자체는 여전히 필수).
4. 최대 5개 항목만 보고하세요 (가장 구체적이고 근거가 확실한 순).
5. 기준일: 2026년 8월. 그 이전 정보라도 현재도 유효해 보이면 포함하되 시점을 명시하세요.`
}

function verifyPrompt(item) {
  return `다음 수익 기회를 검증하세요:
제목: ${item.title}
설명: ${item.description}
수익 구조: ${item.income_mechanism}
출처: ${item.source_url}

판정 기준 (사용자가 명시적으로 확정한 두 원칙):
1. recurring_income - 이 기회는 "반복 가능한" 구조입니까, 아니면 "승자독식/선착순 극소수"만 받는 콘테스트·복권형 구조입니까?
   - 콘테스트, 해커톤 상금, 추첨, 극소수 우승자에게만 지급되는 공모전은 무조건 false로 판정하세요.
   - 실력이나 시간 투입에 비례해 여러 사람이 각자 독립적으로 받을 수 있는 구조(고정가 계약, 버그바운티, 구독 수익 등)는 true로 판정하세요.
2. side_job_compatible - 이 기회를 본업(주중 정규직)을 유지하면서 병행할 수 있습니까?
   - 상시 대기, 즉각 응답, 정규 근무시간 상주를 요구하면 false.
   - 스코프/마감이 정해진 프로젝트 단위, 비동기 작업, 완전히 자기 페이스로 가능한 구조면 true.
3. evidence_grade - 출처가 1차 자료(공식 페이지, 실제 공고, 뉴스 보도)로 확인되면 confirmed, 간접 정황이면 plausible, 근거가 약하면 speculative.

reason에는 위 두 판정의 근거를 한국어로 간단히 남기세요.`
}

function mergePrompt(items) {
  return `아래는 서로 다른 리서치 관점에서 독립적으로 수집한 수익 기회 목록입니다. 같은 실제 기회를 다른 표현으로 중복 보고한 항목들을 의미 기반으로 찾아 하나로 병합하세요 (예: "Upwork MCP 서버 개발"과 "인디 해커 대상 MCP 백엔드 외주"가 사실상 같은 시장이면 병합).
병합 시 sources는 합치고(원문 URL을 절대 누락하지 마세요), perspectives에는 이 기회를 발견한 모든 관점의 key를 나열하세요.
중복이 아닌 항목은 그대로 유지하세요. dropped_duplicates_count에 병합으로 제거된 항목 수를 적으세요.

목록:
${JSON.stringify(items, null, 2)}`
}

function criticPrompt(mergedFindings, coveredKeys) {
  return `지금까지 다음 관점들을 조사했습니다: ${[...coveredKeys].join(', ')}

지금까지 검증을 통과한(반복 가능+본업 병행 가능) 수익 기회 목록:
${JSON.stringify(mergedFindings.map(f => ({ title: f.title, income_mechanism: f.income_mechanism })), null, 2)}

"에이전트 하네스(Claude Code류 CLI/오케스트레이션 도구) 또는 MCP 서버 개발"로 부업 수익을 얻을 수 있는 방법 중, 위 목록에 없는 새로운 관점이 있습니까?
- 이미 다룬 관점과 의미상 겹치는 것은 제안하지 마세요.
- 반복 가능한 수익 구조를 가질 가능성이 있는 관점만 제안하세요 (콘테스트성 관점은 제안 금지).
- 최대 10개까지만 제안하세요.
- 근거 없이 막연한 관점("더 열심히 찾아본다" 류)은 제안하지 마세요 - 구체적으로 좁은 주제여야 합니다.`
}

// =====================================================================
// 4. 안전장치 상수
// =====================================================================

const MAX_WAVES = 4
const MAX_NEW_PER_WAVE = 10

// =====================================================================
// 5. 메인 루프
// =====================================================================

let perspectives = SEED_PERSPECTIVES
const covered = new Set()
let allMerged = []   // 검증 통과 + 병합된 최종 "신뢰 목록"
let allItems = []    // 이번 실행에서 수집된 "모든" 원본 항목(통과/탈락 불문) - source_url 포함, 절대 버리지 않음
let dry = 0
let wave = 1

while (perspectives.length && dry < 2 && wave <= MAX_WAVES) {
  const waveLabel = wave === 1 ? 'Find' : `Find (wave ${wave})`
  phase(waveLabel)
  perspectives.forEach(p => covered.add(p.key))
  log(`Wave ${wave}: ${perspectives.length}개 관점 조사 시작`)

  const waveResults = await pipeline(
    perspectives,
    p => agent(finderPrompt(p), { label: `find:${p.key}`, phase: waveLabel, schema: FINDING_SCHEMA }),
    (found, p) => parallel((found?.items || []).map(item => () =>
      agent(verifyPrompt(item), { label: `verify:${item.title}`, phase: 'Verify', schema: VERIFY_SCHEMA })
        .then(v => ({ ...item, verdict: v, perspective: p.key, wave }))
    ))
  )

  const flat = waveResults.filter(Boolean).flat().filter(Boolean)

  // 원문 URL을 포함한 전량을 통과/탈락 구분 없이 먼저 보존한다 (사용자 요구사항: 조사 중 수집된 모든 내용 보존)
  allItems = allItems.concat(flat)

  const foundKeys = new Set(flat.map(f => f.perspective))
  const emptyPerspectives = perspectives.filter(p => !foundKeys.has(p.key))
  if (emptyPerspectives.length) {
    log(`Wave ${wave}: 항목을 찾지 못한 관점 - ${emptyPerspectives.map(p => p.key).join(', ')}`)
  }

  const passed = flat.filter(f => f.verdict?.recurring_income && f.verdict?.side_job_compatible)
  const rejected = flat.filter(f => !(f.verdict?.recurring_income && f.verdict?.side_job_compatible))
  log(`Wave ${wave}: ${flat.length}개 발견, ${passed.length}개 통과, ${rejected.length}개 탈락(콘테스트성/본업불가) - 탈락 항목도 원문 URL과 함께 allItems에 그대로 보존됨`)

  if (!passed.length) { dry++; perspectives = []; continue }
  dry = 0

  phase('Merge')
  const mergeResult = await agent(mergePrompt(passed), { label: `merge:wave${wave}`, schema: MERGE_SCHEMA })
  allMerged = allMerged.concat(mergeResult.merged || [])
  if (mergeResult.dropped_duplicates_count) {
    log(`Wave ${wave}: 중복 ${mergeResult.dropped_duplicates_count}개 병합 (병합 전 원본은 allItems에 그대로 남아있음)`)
  }

  phase('Completeness check')
  const critic = await agent(criticPrompt(allMerged, covered), { label: `critic:wave${wave}`, schema: CRITIC_SCHEMA })
  let proposed = critic.gaps_found ? (critic.new_perspectives || []).filter(p => !covered.has(p.key)) : []
  if (proposed.length > MAX_NEW_PER_WAVE) {
    log(`크리틱이 ${proposed.length}개 제안 - 상위 ${MAX_NEW_PER_WAVE}개만 채택, ${proposed.length - MAX_NEW_PER_WAVE}개는 드롭 (사유: 웨이브당 상한)`)
    proposed = proposed.slice(0, MAX_NEW_PER_WAVE)
  }
  perspectives = proposed
  wave++
}

if (wave > MAX_WAVES && perspectives.length) {
  log(`최대 웨이브 수(${MAX_WAVES}) 도달 - 크리틱이 추가 제안한 ${perspectives.length}개 관점은 이번 실행에서 조사하지 않음: ${perspectives.map(p => p.key).join(', ')}`)
}

phase('Synthesize')
const synthesis = await agent(
  `아래는 최종 검증·병합된 부업 수익 기회 목록입니다. 사용자가 바로 읽을 수 있는 한국어 표로 정리하세요.
컬럼: 항목 | 수익구조 | 예상수익 | 발견 관점 | 출처(URL 그대로 표기)
그리고 상위 렌즈(수익모델 vs 시장/도메인 vs 플랫폼/채널)별로 섹션을 나누세요.
모든 출처 URL은 절대 생략하거나 축약하지 말고 원문 그대로 표에 포함하세요.

${JSON.stringify(allMerged, null, 2)}`,
  { label: 'synthesize' }
)

// 반환값:
// - verified: 검증 통과 + 병합된 최종 신뢰 목록 (표 작성용)
// - all_items: 이번 실행에서 수집된 "모든" 원본 항목 - source_url 포함, 통과/탈락 불문 전량
//              (Workflow는 파일시스템에 쓸 수 없으므로, 실행 후 이 반환값 전체를 별도로
//               로컬 파일에 저장해야 한다 - 특히 all_items의 source_url을 누락 없이 옮길 것)
// - synthesis: 사람이 읽는 요약 표
return {
  verified: allMerged,
  all_items: allItems,
  synthesis,
  waves_run: wave - 1,
  perspectives_covered: [...covered],
}
