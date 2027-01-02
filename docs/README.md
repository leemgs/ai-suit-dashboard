# ai-suit-dashboard docs

> 이 폴더는 **AI Litigation Dashboard의 소개·매뉴얼 정적 HTML 페이지 모음**입니다. 제품 소개 랜딩 페이지와 사용자 가이드·API 가이드의 한국어/영어 HTML판이 있으며, 대시보드 앱 자체(FastAPI + 프런트엔드)는 `docs/` 밖에서 동작합니다.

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
docs/                       ← 정적 소개·매뉴얼 페이지
├── README.md               ← 이 허브 문서
├── index.html              ← 랜딩 (소개 · 기능 · 기술 스택 · Quick Start)
├── user_guide.html         ← 사용자 가이드 (KO)
├── user_guide_en.html      ← 사용자 가이드 (EN)
├── api_guide.html          ← API 가이드 (KO)
├── api_guide_en.html       ← API 가이드 (EN)
├── evidence-layout.css     ← 공통 레이아웃
└── img/
    ├── world_map.svg · usa-labels-boxes.svg
    └── dashboard.png · lineage.png · case_list.png · api_docs.png
```
