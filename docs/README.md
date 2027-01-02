# ai-suit-dashboard docs

> 이 폴더는 **AI Litigation Dashboard의 소개·매뉴얼 정적 HTML 페이지와 시각화 대시보드(SVG)**를 담습니다. 제품 소개 랜딩 페이지와 사용자 가이드·API 가이드의 한국어/영어 HTML판, 그리고 `data/aisuit_*.csv` 스냅샷을 실행 시점에 집계해 그린 SVG 4장이 있으며, 대시보드 앱 자체(FastAPI + 프런트엔드)는 `docs/` 밖에서 동작합니다.

> 📊 **시각화 대시보드로 바로 가기:** [소송 데이터 대시보드](#소송-데이터-대시보드-svg-4장) — 개요 대시보드 · 아키텍처 · 스냅샷 증가 · 저장소 구성

## 한눈에 보기

> [!NOTE]
> 빌드 없이 브라우저에서 열리는 정적 페이지입니다. 2027-01-01에 생성된 `leemgs.github.io`의 Published Projects 목록(`github-projects.json`)에는 이 레포가 없으니, GitHub Pages 게시 여부는 저장소 Settings → Pages에서 확인하세요.

| 항목 | 값 | 근거 |
|---|---|---|
| HTML 페이지 | **5개** — 랜딩 1 + 사용자 가이드 KO/EN 2 + API 가이드 KO/EN 2 | `docs/*.html` |
| 공통 스타일 | `evidence-layout.css` (5개 페이지 모두 사용) + Font Awesome CDN | 각 페이지 `<link>` |
| JS | 랜딩 페이지 인라인 스크립트 1개(부드러운 스크롤·스크롤 시 메뉴 그림자), 가이드 페이지는 없음 | `index.html` `<script>` |
| 원문 Markdown | `manual/` 4개 — `user_guide(_en).md`, `api_guide(_en).md` | 루트 README "프로젝트 구조" |
| 이미지 | `docs/img/` 6개 (PNG 4 · SVG 2) | `docs/img/` |
| 데이터 갱신 워크플로 | **없음** — 이 레포에는 `.github/workflows/`가 없습니다 | 저장소 루트 |
| 앱 데이터셋 | `data/aisuit_*.csv` 5개 (2026-04-13 ~ 2026-05-26, 파일명 기준) | `data/` |
| 접근 | 접속 코드 게이트 없음(공개 정적 페이지) | `docs/`에 `config/` 없음 |
| SVG 대시보드 | **4장** — 개요 대시보드 · 아키텍처 · 스냅샷 증가 · 저장소 구성 | `docs/figures/*.svg` · [make_figures.py](figures/make_figures.py) |

## 소송 데이터 대시보드 (SVG 4장)

아래 그림은 모두 [`figures/make_figures.py`](figures/make_figures.py)가 **이 저장소의 `data/aisuit_*.csv` 5개 스냅샷을 실행 시점에 직접 집계**하고, `README.md`·`backend/`·`frontend/`·`tests/`의 실제 줄 수를 세어 그립니다. 재생성: `python3 docs/figures/make_figures.py`. 새 실험이나 추정치는 없습니다.

![AI Litigation Dashboard 소송 데이터 대시보드: 최신 스냅샷 170건, 피고 58개, 국가 13개, 진행현황 분포, 피고·국가·연도별 건수](figures/aisuit-overview-dashboard.svg)

<sub>최신 스냅샷 `data/aisuit_20260526_1050.csv`(170건, 추출기간 2025-06-27 17:34 ~ 2026-05-26 10:00)을 집계. 진행현황 1위는 소 제기됨 138건(81%)이고, 피고는 콤마로 분리해 세면 58개 엔티티·230회 등장합니다(OpenAI 38, Meta 28, Anthropic 16 …). 국가는 미국 143건(84%)이 가장 많습니다.</sub>

| 스냅샷 파일 | 사건 행 수 | 추출기간 (파일 2행) |
|---|---:|---|
| `aisuit_20260413.csv` | 141 | 2025-06-27 17:34 ~ 2026-04-13 17:30 |
| `aisuit_20260414.csv` | 143 | 2025-06-27 17:34 ~ 2026-04-13 17:30 |
| `aisuit_20260429_1700.csv` | 146 | 2025-06-27 17:34 ~ 2026-04-13 17:30 |
| `aisuit_20260513_1700.csv` | 153 | 2025-06-27 17:34 ~ 2026-05-13 17:00 |
| `aisuit_20260526_1050.csv` | **170** | 2025-06-27 17:34 ~ 2026-05-26 10:00 |

> [!NOTE]
> 앞 3개 파일은 3,000행까지 빈 번호 패딩 행이 붙어 있습니다. 위 표와 차트는 `System ID`가 있는 실제 사건 행만 셉니다.

### 앱 아키텍처와 데이터 흐름

![AI Litigation Dashboard 구성요소: CourtListener API·CSV → collector → MariaDB → FastAPI 백엔드(:8007) → API 9개 라우트 → Gemini 보고서 → 프런트엔드 → 지도·리니지·타임라인](figures/aisuit-architecture.svg)

<sub>근거: 루트 README §3.2–3.4, `backend/main.py` 라우트 9개와 정적 마운트 5개(`/css`, `/js`, `/assets`, `/img`, `/timeline`), `collector/*.py`, `docker/docker-compose.yml`(mariadb:10.6, python:3.10, 포트 8007).</sub>

| 계층 | 파일 | 실측 |
|---|---|---|
| 백엔드 | `backend/main.py` · `paths.py` · `version.py` | 426줄 · FastAPI :8007, API 라우트 9개 |
| 수집기 | `collector/*.py` 5모듈 | CourtListener API v3 조회 → CSV 빌드 · MariaDB 저장 |
| 프런트엔드 | `index.html` · `lineage.html` · `js/app.js` · `css/style.css` | 756 · 1,377 · 4,225 · 4,766줄 |
| 문서 | `docs/*.html` 5장 · `manual/*.md` 4개 · `docs/img/` 6개 | 2,726줄 |
| 테스트 | `tests/test_live_cases.py` · `test_paths.py` · `test_version.py` | 테스트 함수 11개 |

### 데이터 스냅샷 증가

![data/aisuit_*.csv 스냅샷별 사건 행 수: 141 → 143 → 146 → 153 → 170건](figures/aisuit-dataset-growth.svg)

<sub>`data/aisuit_*.csv` 5개 파일의 실제 사건 행 수를 그대로 그린 막대 차트. 마지막 두 스냅샷(05-13, 05-26)만 추출기간 머리말도 갱신되어 있습니다.</sub>

### 저장소 구성

![저장소 구성: frontend 9파일 11,524줄, docs 13파일 2,726줄, timeline 2/767, backend 4/479, manual 4/400, collector 6/187, tests 3/166, scripts+docker+database 4/178](figures/aisuit-repo-map.svg)

<sub>2027-01-03 `cd10b48` 트리를 직접 세어 산출(`__pycache__`·`.git` 제외). 두 계열(파일 수·텍스트 줄 수)은 각자 자기 최댓값으로 정규화했습니다.</sub>

## 페이지 맵

| 페이지 파일 | `<title>` | `<h1>` | 주요 섹션 (`<h2>`) | 짝 페이지 |
|---|---|---|---|---|
| `index.html` | AI Litigation Dashboard - Global AI Lawsuit Monitoring & Analysis | Analyze Global AI Lawsuits | 데이터 출처 선택 · 데이터에서 분석까지 · 핵심 기능 · Modern Tech Stack · Quick Start | → `user_guide.html`, `api_guide.html` |
| `user_guide.html` | User Guide - AI Litigation Dashboard | User Guide | 사건 탐색 순서 · 분석 전 데이터 출처부터 선택하세요 | ↔ `user_guide_en.html` |
| `user_guide_en.html` | User Guide - AI Litigation Dashboard | User Guide | How to investigate a case · Choose the evidence source before analysis | ↔ `user_guide.html` |
| `api_guide.html` | API Guide - AI Litigation Dashboard | API Guide | API 데이터 경로 | ↔ `api_guide_en.html` |
| `api_guide_en.html` | API Guide - AI Litigation Dashboard | API Guide | API data paths | ↔ `api_guide.html` |

## 구조 지도

```mermaid
flowchart LR
    subgraph DOCS["🌐 docs/ (GitHub Pages)"]
        IDX["index.html<br/>랜딩"]
        UG["user_guide.html"]
        UGE["user_guide_en.html"]
        AG["api_guide.html"]
        AGE["api_guide_en.html"]
        CSS[("evidence-layout.css")]
    end
    subgraph MAN["📝 manual/ (Markdown 원문)"]
        MUG["user_guide.md · user_guide_en.md"]
        MAG["api_guide.md · api_guide_en.md"]
    end
    IDX --> UG
    IDX --> AG
    UG <-->|"KO / EN"| UGE
    AG <-->|"KO / EN"| AGE
    MUG -.->|"HTML판"| UG
    MUG -.-> UGE
    MAG -.->|"HTML판"| AG
    MAG -.-> AGE
    CSS --> IDX
    CSS --> UG
    CSS --> AG
```

> [!NOTE]
> `manual/*.md` → `docs/*.html` 변환 스크립트는 레포에 없습니다. 두 곳을 따로 고쳐야 하니, 내용을 바꿀 때 짝 파일(KO/EN, Markdown/HTML)을 함께 확인하세요.

## 앱 데이터 흐름 (문서가 설명하는 대상)

```mermaid
flowchart LR
    CL[("CourtListener API v3")]
    CSV[("data/aisuit_YYYYMMDD[_HHMM].csv")]
    DB[("MariaDB 10.6<br/>lawsuits")]
    COL["collector/main.py<br/>조회 · 정제 · 저장"]
    BE["backend/main.py<br/>FastAPI :8007"]
    GEM["Google Gemini<br/>월간 보고서"]
    FE["frontend/<br/>index.html · lineage.html · js/app.js"]
    CL --> COL --> DB
    CSV -->|"/api/files · /api/cases · /api/statistics"| BE
    CL -->|"file_name 없을 때 실시간 조회"| BE
    DB -->|"/api/db-cases"| BE
    BE -->|"/api/report/generate"| GEM
    BE --> FE
```

근거: 루트 README "3.3 API 엔드포인트", `backend/main.py`의 정적 경로(`/css`, `/js`, `/assets`, `/img`, `/timeline`).

## 기능 카드 (랜딩·가이드가 소개하는 기능)

| | 기능 | 하는 일 | 근거 |
|---|---|---|---|
| 🗺️ | 소송 히트맵 | 세계 지도, 대륙별 줌인, 진행 상태·피고·학습 데이터 분야 필터 | 루트 README 2.2 |
| 🕸️ | 리니지 그래프 | 원고·피고·데이터셋·AI 제품 관계망 시각화와 포커싱 | 루트 README 2.1 |
| 📊 | 통계·추이 | 청구 내용·피고·국가·진행현황·대상 데이터별 Top 15, 시계열 추이 | `/api/statistics`, 루트 README |
| 🤖 | AI 월간 보고서 | Gemini로 보고서 생성, DOCX 내려받기 | `/api/report/generate`, `/api/report/download` |
| 📰 | 실시간 티커 | 최신 소송·뉴스 스크롤, 표시 여부·개수 조절 | 루트 README 2.2 |
| 🌐 | 한/영 전환 | UI와 데이터 라벨 현지화 | 루트 README 2.3 |

> [!WARNING]
> Gemini 보고서에는 `GEMINI_API_KEY` 환경 변수가 필요합니다. 키 값은 문서나 저장소에 적지 마세요.

## 어떻게 갱신하나

1. **문서 내용**: `manual/*.md`(원문)와 해당 `docs/*.html`을 함께 고칩니다. KO/EN 짝도 맞춥니다.
2. **스타일**: `docs/evidence-layout.css`를 고치면 5개 페이지 모두에 반영됩니다(페이지는 `?v=2` 쿼리로 불러옴).
3. **앱 데이터**: 새 CSV를 `data/`에 `aisuit_YYYYMMDD_HHMM.csv` 형식으로 넣으면 앱이 자동 인식합니다. 예전 포맷은 `python3 scripts/csv_converter.py data/<input>.csv`로 변환합니다.
4. **앱 실행 확인**: `docker-compose -f docker/docker-compose.yml up -d` 또는 `uvicorn backend.main:app --port 8007` → `http://localhost:8007`.
5. **점검**: `python3 -m pytest -q tests`, `node --check frontend/js/app.js`.

## 어디서부터 읽을까

1. **무엇인지 알고 싶다** → `index.html`.
2. **대시보드를 쓰고 싶다** → `user_guide.html`(영문 `user_guide_en.html`).
3. **API로 데이터를 받고 싶다** → `api_guide.html`(영문 `api_guide_en.html`) → 루트 README 3.3.
4. **앱을 띄우고 싶다** → 루트 README "4. 시작하기".

## 폴더 구조

```text
docs/                       ← 정적 소개·매뉴얼 페이지 + 시각화 대시보드
├── README.md               ← 이 허브 문서
├── index.html              ← 랜딩 (소개 · 기능 · 기술 스택 · Quick Start)
├── user_guide.html         ← 사용자 가이드 (KO)
├── user_guide_en.html      ← 사용자 가이드 (EN)
├── api_guide.html          ← API 가이드 (KO)
├── api_guide_en.html       ← API 가이드 (EN)
├── evidence-layout.css     ← 공통 레이아웃
├── figures/                ← SVG 대시보드 4장 + 생성기
│   ├── make_figures.py     ← data/aisuit_*.csv를 실행 시점에 집계해 재생성
│   ├── svgchart.py         ← 표준 라이브러리만 쓰는 SVG 헬퍼
│   ├── aisuit-overview-dashboard.svg
│   ├── aisuit-architecture.svg
│   ├── aisuit-dataset-growth.svg
│   └── aisuit-repo-map.svg
└── img/
    ├── world_map.svg · usa-labels-boxes.svg
    └── dashboard.png · lineage.png · case_list.png · api_docs.png
```
