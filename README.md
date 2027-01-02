<p align="center">
  <img src="assets/repo-logo.svg" alt="ai-suit-dashboard logo" width="100%">
</p>

# AI Litigation Dashboard (v1.5)

**AI Litigation Dashboard**는 인공지능(AI)과 관련된 글로벌 소송 데이터를 실시간으로 수집하고, 이를 지리적/통계적으로 시각화하는 전문 분석 플랫폼입니다. 법적 리스크와 트렌드를 데이터 기반으로 추적할 수 있도록 설계되었습니다.

> 📊 **문서·시각화 대시보드:** [docs/README.md](docs/README.md) — 정적 매뉴얼 HTML 5장과 `data/aisuit_*.csv` 스냅샷을 집계한 SVG 대시보드 4장(개요·아키텍처·스냅샷 증가·저장소 구성).

---

## 1. 프로젝트 개요 (Project Overview)
본 프로젝트는 단순히 정적인 정보를 보여주는 것을 넘어, 최신 소송 데이터를 API로부터 실시간 빌드하거나 기존 축적된 데이터(CSV)를 선택하여 상호작용 가능한 대시보드를 제공합니다. 인공지능 기술의 급격한 발전과 함께 전 세계적으로 급증하는 법적 분쟁을 통합적으로 관리하는 데 최적화되어 있습니다.

## 2. 주요 기능 및 강점 (Key Features & Strengths)
### 2.1 지능형 분석 및 리니지 그래프
*   **인터랙티브 리니지 그래프 (Lineage Graph)**: 원고, 피고, 데이터셋, AI 제품 간의 복잡한 관계를 시각화하고, 특정 대상을 포커싱하여 분석할 수 있는 고급 시각화 기능을 제공합니다.
*   **Gemini AI 기반 월간 보고서**: 소송 데이터를 바탕으로 전문적인 법적 트렌드 보고서(Executive Summary, 기업 영향 분석 포함)를 자동으로 생성합니다.
*   **대화형 통계 및 시기별 추이**: 청구 내용, 피고, 판결 결과, 대상 데이터별 실시간 집계뿐만 아니라 **시계열 소송 트렌드(Trend Analysis)** 차트를 제공합니다.

### 2.2 인터랙티브 소송 히트맵 & 내비게이션
*   **대륙별 줌인 (Continental Zoom)**: 전 세계 지도를 대륙별(AMERICAS, EUROPE, ASIA PACIFIC 등) 영역으로 즉시 확대하여 국가별 상세 데이터를 확인할 수 있습니다.
*   **고급 다차원 필터링**: 진행 상태뿐만 아니라 **피고(Defendant)** 및 **학습 데이터 분야(Theme)**별로 정밀한 데이터 필터링이 가능합니다.
*   **실시간 티커 (Live Tickers)**: 최신 소송 건과 뉴스 정보를 실시간으로 스크롤하여 보여주며, 사용자가 직접 표시 여부 및 노출 개수를 제어할 수 있습니다.
*   **자동 시각화 (Auto-Visualizer)**: 앱 실행 시 가장 최근의 데이터셋을 자동으로 감지하여 지도를 즉시 렌더링합니다.

### 2.3 사용자 편의성 (UX/UI)
*   **다국어 지원 (KO/EN Localization)**: 한국어와 영어 모드를 자유롭게 전환할 수 있으며, 모든 UI 요소와 데이터 라벨이 실시간으로 현지화됩니다.
*   **빌드 버전 정보 (Build Versioning)**: 로고 마우스 오버 시 현재 배포된 앱의 Git 태그 및 커밋 정보를 실시간으로 확인할 수 있습니다.
*   **반응형 디자인**: 데스크탑뿐만 아니라 스마트폰 모바일 환경에서도 최적화된 레이아웃과 가독성을 제공합니다.
*   **지능형 가이드 및 복구**: 첫 방문 사용자를 위한 자동 가이드와 함께, 숨겨진 티커 설정을 언제든 되돌릴 수 있는 '표시 설정 초기화' 기능을 지원합니다.

## 3. 기술 스택 및 구조 (Tech Stack & Structure)
### 3.1 기술 스택
- **Backend**: FastAPI, Uvicorn, pandas (Docker 이미지는 `python:3.10`)
- **Database**: MariaDB 10.6 (선택: `/api/db-cases` 전용, 기본 데이터 소스는 `data/` CSV)
- **Frontend**: Vanilla JS, React 18 (Lineage UI), Cytoscape.js, CSS3 (Glassmorphism)
- **AI**: Google Gemini API (`google-generativeai`, 모델 `gemini-flash-latest`) 월간 보고서 생성, `python-docx`로 DOCX 내보내기
- **Containerization**: Docker, Docker-compose

### 3.2 프로젝트 구조
```text
ai-suit-dashboard/
├── backend/
│   ├── main.py         # FastAPI 앱 (API + 정적 프론트엔드 서빙)
│   ├── paths.py        # data/ CSV 파일 이름 검증
│   └── version.py      # 현재 체크아웃 Git 버전 정보
├── collector/          # CourtListener(API v3) 조회·정제, CSV 빌드, MariaDB 저장
├── data/               # 소송 데이터셋 (aisuit_YYYYMMDD[_HHMM].csv)
├── database/, docker/database/   # MariaDB 초기화 스키마 (schema.sql)
├── docker/docker-compose.yml     # mariadb:10.6 + python:3.10 백엔드
├── frontend/           # index.html, lineage.html, js/app.js, css/, manual/
├── manual/             # API 가이드 및 사용자 매뉴얼 (KO/EN, Markdown)
├── docs/               # 매뉴얼 HTML 버전 및 이미지
├── timeline/           # AI 소송·규제 타임라인 HTML (/timeline 경로로 서빙)
├── img/                # 벡터 맵(SVG) 및 데모 이미지
├── scripts/csv_converter.py      # 이전 CSV 포맷 → 현재 헤더 포맷 변환
├── scratch/            # 메모리 추정 등 실험용 스크립트
└── tests/              # 단위 테스트
```

### 3.3 API 엔드포인트 (`backend/main.py`)
| Method | Path | 설명 |
|---|---|---|
| GET | `/api/files` | `data/` 안의 CSV 목록 (이름 내림차순) |
| GET | `/api/cases?file_name=<csv>` | 지정한 CSV의 사건 목록. `file_name`이 없으면 CourtListener API 실시간 조회 |
| GET | `/api/statistics?file_name=<csv>` | 청구 내용·피고·국가·진행현황·대상 데이터별 Top 15 집계 |
| POST | `/api/report/generate` | `{type, month(YYYY-MM), file_name}`로 Gemini 월간 보고서 생성 (`type`: `filing_date` 또는 Last Update 기준) |
| POST | `/api/report/download` | `{content, title}` Markdown 보고서를 DOCX로 변환 |
| GET | `/api/version` | 현재 체크아웃 HEAD의 Git 태그/설명·커밋·커밋 날짜 (로컬 및 컨테이너 지원, 전역 Git 설정 변경 없음) |
| GET | `/api/db-cases` | MariaDB `lawsuits` 테이블 조회 |
| GET | `/`, `/lineage.html` | 대시보드, 리니지 그래프 페이지 |

`file_name`은 `data/` 바로 아래의 `.csv` 파일 이름만 허용됩니다. CourtListener 실시간 조회는 기존 v3 API를 사용하며, 요청 실패(타임아웃·HTTP 오류)나 잘못된 응답은 HTTP 502로 반환합니다. 정상 응답에 사건이 없을 때만 API 출처의 0건으로 표시하며, CSV 조회는 별도로 유지됩니다. UI는 조회 오류를 경고로 표시합니다. v3 API의 실시간 가용성은 보장되지 않으며 v4 전환은 별도 검증이 필요합니다. 정적 파일은 `/css`, `/js`, `/assets`, `/img`, `/timeline` 경로로 제공됩니다. 자세한 내용은 `manual/api_guide.md`를 참고하세요.

### 3.4 설정
| 환경 변수 | 설명 |
|---|---|
| `GEMINI_API_KEY` | Gemini 보고서 생성용 API 키. 없으면 `/api/report/generate`가 500 오류를 반환 |

MariaDB 접속 정보(호스트 `mariadb`, DB `ai_lawsuits`)는 `backend/main.py`, `collector/storage.py`에 고정되어 있어 `/api/db-cases`와 `collector/main.py`는 Docker Compose 네트워크 안에서 동작합니다.

## 4. 시작하기 (Getting Started)
### 4.1 Docker를 사용한 실행 (권장)
```bash
# Docker Compose 실행
docker-compose -f docker/docker-compose.yml up -d

# API Key를 포함하여 실행 시
GEMINI_API_KEY="your_actual_api_key" docker-compose -f docker/docker-compose.yml up -d
```
*   **접속 주소**: `http://localhost:8007`

#### ⚠️ Troubleshooting: docker-compose client version error
실행 시 `client version 1.43 is too old. Minimum supported API version is 1.44` 오류가 발생한다면, 구형 `docker-compose` 바이너리를 최신 버전으로 업데이트해야 합니다. (Docker Engine v29.1.3 이상은 API 1.44를 요구하지만, 구형 `docker-compose`는 API 1.43까지만 지원하기 때문에 발생하는 문제입니다.)

아래 명령어로 로컬 환경(`~/bin`)에 최신 버전을 다운로드하여 해결할 수 있습니다:

```bash
# 로컬 바이너리 디렉토리에 최신 버전 다운로드 및 실행 권한 부여
mkdir -p ~/bin
curl -SL https://github.com/docker/compose/releases/download/v5.1.3/docker-compose-linux-x86_64 -o ~/bin/docker-compose
chmod +x ~/bin/docker-compose

# 쉘 명령어 경로 캐시 초기화
hash -r
```

**(Optional)** If you want to update the system-wide binary so the fix applies permanently for all users, you can overwrite the old installation using `sudo`:
```bash
sudo mv ~/bin/docker-compose /usr/local/bin/docker-compose
```

### 4.2 로컬 개발 환경에서 실행
```bash
# 1. 패키지 설치
pip install -r requirements.txt

# 2. 서버 실행 (저장소 루트에서: frontend/, img/ 상대 경로 사용)
uvicorn backend.main:app --host 0.0.0.0 --port 8007 --reload
```

### 4.3 데이터 수집기 / 변환 스크립트
```bash
# CourtListener → MariaDB (Docker 네트워크 안에서)
PYTHONPATH=. python3 collector/main.py

# 이전 포맷 CSV를 현재 헤더 포맷으로 변환 (기본 출력: <입력>_updated.csv)
python3 scripts/csv_converter.py data/<input>.csv [output.csv]
```

### 4.4 테스트
```bash
python3 -m pytest -q tests
node --check frontend/js/app.js
```

## 5. 사용 가이드 (How to Use)
1.  **데이터셋 선택**: 헤더의 `DATASET` 드롭다운에서 파일을 선택합니다. (최신 파일 자동 선택)
2.  **대륙별 상세 분석**: 우측 하단의 `대륙별줌인` 메뉴를 통해 특정 지역으로 즉시 이동합니다.
3.  **리니지 분석**: **[리니지 (Lineage)]** 버튼을 클릭하여 소송 관계망 그래프를 분석합니다.
4.  **검색 및 필터**: 피고별, 대상 데이터별 검색 창을 활용하여 정밀 분석을 수행합니다.
5.  **통계 및 보고서**: 상단의 **[STATISTICS]**와 **[REPORT]** 버튼을 통해 데이터 인사이트를 도출합니다.

## 6. 데모 스크린샷 (Demo Screenshots)
| 메인 대시보드 및 히트맵 | 소송 관계 리니지 그래프 | 통계 분석 및 AI 보고서 |
| :---: | :---: | :---: |
| ![Dashboard](./img/dashboard.png) | ![Lineage](./img/lineage.png) | ![Statistics](./img/api_docs.png) |

## 7. 데이터 관리 및 유지보수
### 7.1 데이터 포맷 (CSV v2.1)
*   `aisuit_YYYYMMDD_HHMM.csv`(또는 `aisuit_YYYYMMDD.csv`) 형식을 사용하며, `data/` 폴더에 저장 시 자동으로 인식됩니다.
*   첫 두 줄은 제목과 추출기간이며, 세 번째 줄부터 헤더/데이터로 읽습니다.
*   다중 피고(Multiple Defendants) 지원: 콤마(`,`)로 구분된 피고 데이터를 개별적으로 집계합니다.

### 7.2 메모리 프로파일 (Memory Profile)
| 소송 건수 | 평균 메모리 사용량 | 최대 메모리 점유율 | 비고 |
| :--- | :--- | :--- | :--- |
| 1,000건 | ~70 MB | ~90 MB | 표준 운영 수준 |
| 5,000건 | ~95 MB | ~130 MB | 대규모 분석 환경 |
| 10,000건 | ~120 MB | ~180 MB | 고부하 분석 환경 |

---
**AI Litigation Dashboard Team**
*For questions and issues, please use the issue tracker.*
