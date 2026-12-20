# freelance-market-scan

Claude Code용 재사용 가능한 스킬(Skill) — Upwork, Fiverr, Malt, Freelancer.com 4개 글로벌 프리랜서 플랫폼에서 특정 주제의 시장 수요·가격·포화도·틈새시장을 근거 기반으로 조사합니다.

Last updated: 2026-12-20

이 저장소는 스킬 본체와, 그 스킬을 실전 검증한 두 차례의 E2E(End-to-End) 테스트 전체 기록 및 산출물을 담고 있습니다.

## 왜 만들었나

"이 주제로 어느 플랫폼에서 뭘 팔면 되는가"라는 질문에, 감으로 답하지 않고 **몇 건의 자료를 어떤 방법으로 모아서, 어떤 수치 기준으로 판단했는지**를 항상 보여주는 도구가 필요했습니다. 모든 결론은 원문 URL이 붙은 실제 수집 데이터로 뒷받침되며, 근거가 부족한 주장은 스킬 스스로가 거부합니다.

## 주요 기능

- **4개 플랫폼 조사**: Upwork, Fiverr, Malt, Freelancer.com을 플랫폼별 서브에이전트로 병렬 수집합니다(한 사이트에 탭/에이전트 1개 원칙).
- **수집 깊이 3단계**: `quick` / `standard` / `deep` — 깊이별 검색어 수, 수집 레코드 목표치, 상세 페이지 열람 수가 SKILL.md §3에 고정돼 있습니다.
- **정의 기반 판정**: "틈새(niche)", "공급부족(gap)", "기회(opportunity)"를 수치 기준으로 정의하고, 개인 조건(기술스택·주당 시간·최소 단가) 입력 여부에 따라 Path A/B로 판정합니다.
- **완결성 게이트**: 보고서를 쓰기 전에 주장별로 필요한 최소 표본과 수집 행이 충족됐는지 검사합니다(§8).
- **캡챠 대응 프로토콜**: 캡챠 감지 시 재시도 없이 중단하고 사용자에게 탭을 넘깁니다(§7).
- **Freelancer.com 공개 API 스크립트**: 로그인 없이 스킬 ID 조회, 수요·속도, 플랫폼 전체 분모, 최근 프로젝트를 수집합니다.

## 빠른 시작

Claude Code 세션에서:

```
Upwork, Fiverr 같은 곳에서 [주제]에 대한 시장기회/틈새시장을 조사해줘
```

라고 요청하면 스킬이 자동으로 트리거됩니다. 검색어(최소 2개 권장), 조사 깊이(`standard` 기본), 대상 플랫폼(기본 4개 전체), 개인 조건(건너뛰기 가능)을 먼저 물어본 뒤 조사를 시작합니다. 자세한 사용법과 스킬 내부 구조는 [HANDOFF.md](HANDOFF.md)에 정리돼 있습니다.

### Freelancer.com API 스크립트 직접 실행

`.claude/skills/freelance-market-scan/scripts/freelancer_api.py` 는 Python 3 표준 라이브러리만 사용합니다.

```bash
# 스킬 이름 → skill id 조회 (부분 문자열, 대소문자 무시)
python freelancer_api.py skills mcp claude agent

# 스킬별 수요 + 속도
python freelancer_api.py demand model_context_protocol claude_code python

# 플랫폼 전체 분모
python freelancer_api.py platform

# 최근 프로젝트(설명 + 동시출현 태그)
python freelancer_api.py projects claude_code --limit 20
```

`--json` 으로 JSON 출력, `--out FILE` 로 JSON 파일 저장, `--offset` 으로 100건 초과 결과 페이지네이션이 가능합니다.

## 저장소 구조

| 위치 | 내용 |
|---|---|
| [`HANDOFF.md`](HANDOFF.md) | 프로젝트 전체 히스토리, 스킬 설계 배경, 두 차례 테스트 결과, 미해결 과제 — **가장 먼저 읽을 문서** |
| [`.claude/skills/freelance-market-scan/`](.claude/skills/freelance-market-scan/) | 스킬 본체(`SKILL.md`), 사이트별 레퍼런스(`references/`), Freelancer.com API 스크립트(`scripts/freelancer_api.py`) |
| [`market-scans/`](market-scans/) | 실제 조사 산출물 — 원자료(`raw/`), 최종 보고서(`report.md`), 두 차례 E2E 테스트의 상세 감독 로그(`e2e-test-log.md`, `e2e-test-log-v2.md`) |
| [`research/`](research/) | 스킬을 만들기 전 4개 사이트를 직접 정찰한 기록(URL 패턴, 수집 가능량, 봇 탐지 특성 등) |
| [`workflows/`](workflows/) | 이 프로젝트 초기의 부업 아이템 리서치용 Workflow 스크립트(`agent-harness-mcp-side-income-research.js`) |
| [`artifacts/`](artifacts/) | 초기 리서치 단계의 HTML 보고서 |
| 루트 문서 | 플랫폼 비교·시장 규모·한국 프리랜서 플랫폼·일본 AI/LLM 이벤트 등 부수 리서치 보고서와 검증 기록(`*_report.md`, `*_comparison.md`, `sept24_30_verification.md`, `japan_ai_llm_events_*` 등) |

## 검증 상태

두 차례의 실전 E2E 테스트를 통과했습니다:

- **1차 테스트**: 완결성 게이트·캡챠 대응 프로토콜이 실전에서 정상 작동함을 확인. 다만 틈새시장 탐지 로직 자체의 구조적 결함을 발견 → 대규모 재설계로 이어짐.
- **2차 테스트**: 재설계 이후 재실행. 실제로 틈새시장(1개 확정 + 1개 유력 후보)을 찾아냄. 테스트 도중 발생한 실제 장애(규칙 위반, 정체불명 에이전트의 메시지, 브라우저 세션 소멸)를 전부 감지·기록·복구.

두 테스트 모두 감독이 원자료를 직접 대조해 수치 조작이 없음을 확인했습니다. 상세 내용은 `market-scans/e2e-test-log.md`, `market-scans/e2e-test-log-v2.md`를 참고하세요.

## 요구사항 및 주의사항

- **Claude Code 환경**: 스킬은 Claude Code 세션에서 자동 트리거되며, 웹 수집은 탭 단위 브라우저 자동화 도구(`tabs_create`/`tabs_select` 등)를 전제로 작성돼 있습니다.
- **Python 3**: `freelancer_api.py` 실행에 필요합니다(외부 패키지 의존 없음).
- **플랫폼별 데이터 한계**: 수요(공고) 데이터는 Freelancer.com과 Upwork에만 있고, Fiverr와 Malt는 공급(판매자/서비스) 데이터만 제공합니다. Upwork 프로젝트 카탈로그는 24건이 상한이며, Malt 검색은 세션당 1회만 가능합니다.
- **Fiverr 캡챠**: Fiverr는 IP 단위로 차단되며 멀티 검색어 스캔에서 캡챠가 발생할 수 있습니다. 캡챠는 우회·재시도하지 않고 사용자에게 에스컬레이션합니다.
- **테스트 검증 범위**: 2026-08 시점 실측 기준 문서이며, 플랫폼 UI/정책은 변할 수 있습니다.

## 남은 작업

`HANDOFF.md`의 "9. 미해결 과제" 항목에 2차 테스트 중 발견됐지만 아직 스킬 문서에 반영되지 않은 개선 사항 5가지가 정리돼 있습니다.
