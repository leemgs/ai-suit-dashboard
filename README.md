# AI Litigation Dashboard (v1.1)

## 📌 Project Overview
**AI Litigation Dashboard**는 인공지능(AI)과 관련된 글로벌 소송 데이터를 실시간으로 수집하고, 이를 지리적/통계적으로 시각화하는 전문 분석 플랫폼입니다. 인공지능 기술의 급격한 발전과 함께 전 세계적으로 급증하는 법적 분쟁을 통합적으로 관리하고, 법적 리스크와 트렌드를 데이터 기반으로 추적할 수 있도록 설계되었습니다.

본 프로젝트는 단순히 정적인 정보를 보여주는 것을 넘어, 최신 소송 데이터를 API로부터 실시간 빌드하거나 기존 축적된 데이터(CSV)를 선택하여 상호작용 가능한 대시보드를 제공합니다.

---

## 🛠 Tech Stack
- **Backend**: FastAPI (Python 3.10+), Uvicorn
- **Database**: MariaDB 10.6 (통계 및 소송 상세 정보 저장)
- **Frontend**: Vanilla JS, CSS3, HTML5 (Interative SVG Maps, CSS Glassmorphism)
- **Data Ingestion**: Python (CourtListener API 연동 및 정제)
- **Containerization**: Docker, Docker-compose

---

## 📂 Project Structure
```bash
/work/github/ai-suit-visualizer-v01/
├── backend/            # FastAPI 라우터 및 비즈니스 로직
├── collector/          # CourtListener API 연동 및 데이터 정제 (ELT)
├── data/               # 소송 데이터셋 (CSV 형식) 저장소
├── database/           # DB 초기화 스키마 (.sql)
├── docker/             # Docker 구성 파일 및 docker-compose.yml
├── frontend/           # 대시보드 UI (JS, CSS, HTML)
│   ├── js/             # 지도 제어 및 시각화 로직 (app.js)
│   └── css/            # 현대적 디자인 시스템 (style.css)
└── image/              # 벡터 맵(SVG) 및 기타 에셋
```

---

## 🚀 Getting Started

### 1. Docker를 사용한 재현 및 실행 (권장)
가장 빠르고 정확한 실행 방법으로, 데이터베이스와 백엔드 서버가 모두 패키징되어 구성됩니다.

```bash
# Docker Compose 실행
docker-compose -f docker/docker-compose.yml up -d

# 또는 API Key를 직접 주입하여 실행
GEMINI_API_KEY="your_actual_api_key" docker-compose -f docker/docker-compose.yml up -d
```
*   **Access UI**: `http://localhost:8007`
*   **MariaDB External Port**: `13306`

### 2. 로컬 개발 환경에서 실행

#### Backend 및 UI 실행
```bash
# 1. 가상환경 생성 및 필요 라이브러리 설치
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt  # FastAPI, pymysql, pandas, requests 등

# 2. 서버 실행
uvicorn backend.main:app --host 0.0.0.0 --port 8007 --reload
```

#### 데이터 수집기(Collector) 실행
새로운 소송 데이터를 최신화하고 싶을 때 수동으로 실행할 수 있습니다. (MariaDB가 실행 중이어야 합니다.)
```bash
# Python 경로 설정 후 실행
export PYTHONPATH=$PYTHONPATH:.
python3 collector/main.py
```

### 4. 🤖 Gemini AI 설정 (월간 보고서 생성 필수)
Gemini 기반의 월간 보고서 자동 작성 기능을 사용하려면 **Gemini API Key**가 필요합니다.

1.  **API Key 발급**: [Google AI Studio](https://aistudio.google.com/)에서 API 키를 발급받습니다.
2.  **환경변수 등록**:
    *   **로컬 실행 시**:
        ```bash
        export GEMINI_API_KEY="your_actual_api_key_here"
        ```
    *   **Docker 실행 시**: `docker/docker-compose.yml` 파일의 `environment` 섹션에 추가하거나, 컨테이너 실행 시 `-e` 옵션을 사용합니다.
        ```bash
        docker-compose run -e GEMINI_API_KEY="your_actual_api_key" backend
        ```
    *   **GitHub Actions/Secret 설정**: GitHub 리포지토리의 `Settings > Secrets and variables > Actions`에 `GEMINI_API_KEY`를 등록하여 자동화 파이프라인에서 활용할 수 있습니다.

### 3. 🤖 Auto-Start with systemd (Service Setup)
서버 부팅 시 대시보드를 자동으로 실행하려면 `systemd` 서비스를 설정하세요.

#### 1) 서비스 파일 생성
`/etc/systemd/system/ai-suit-dashboard.service` 파일을 만들고 아래 내용을 입력합니다.
(경로 `/work/github-aigovsensing/ai-suit-dashboard`는 실제 환경에 맞춰 수정하세요.)

```ini
[Unit]
Description=AI Suit Dashboard Docker Compose Service
Requires=docker.service
After=docker.service

[Service]
Type=simple
WorkingDirectory=/work/github-aigovsensing/ai-suit-dashboard
ExecStart=/usr/bin/docker-compose -f docker/docker-compose.yml up
ExecStop=/usr/bin/docker-compose -f docker/docker-compose.yml down
Restart=always
User=root

[Install]
WantedBy=multi-user.target
```

#### 2) 서비스 활성화 및 실행
다음 명령어로 서비스를 등록하고 부팅 시 자동 실행되도록 설정합니다.

```bash
# 시스템 데몬 재로드
sudo systemctl daemon-reload

# 부팅 시 자동 실행 활성화
sudo systemctl enable ai-suit-dashboard.service

# 현재 시점에서 즉시 실행
sudo systemctl start ai-suit-dashboard.service

# 실시간 상태 확인
sudo systemctl status ai-suit-dashboard.service
```

---

## 📖 User Guide (How to Use)
**AI Litigation Dashboard**의 기능을 효과적으로 활용하는 방법입니다.

1.  **Dataset 선택**: 상단 헤더의 `CSV Select`에서 데이터를 골라 `Update Display`를 클릭합니다.
2.  **지도 탐색**: `USA` / `WORLD` 간 전환, 마우스 휠을 이용한 줌/이동, 툴팁 확인이 가능합니다.
3.  **다중 필터 & 검색**: 헤더의 `진행상태`로 소송 단계를 거르고, 사이드바의 `Search`로 특정 사건을 찾습니다.
4.  **📊 실시간 통계 (New ✨)**: 
    *   헤더 우측의 **[통계]** 버튼을 클릭하면 현재 데이터셋에 대한 심층 분석 탭이 열립니다.
    *   **청구 내용(Claim), 피고(Defendant), 판사(Judge), 판결 결과(Decision), 대상 데이터(Target Data)**별 Top 10 차트와 통계를 한눈에 확인할 수 있습니다.
5.  **📝 월간 보고서 자동 생성 (New ✨)**:
    *   헤더의 **[월간 보고서 생성]** 버튼을 클릭합니다.
    *   **보고서 타입** (소송제기일 중심 vs 최근 업데이트 중심)과 **대상 월**을 선택합니다.
    *   **[보고서 생성]**을 누르면 Gemini AI가 데이터를 분석하여 요약, 주요 현황, 시사점, 삼성전자 영향 분석이 포함된 전문 보고서를 작성합니다.
    *   생성된 보고서는 **[Download .docx]** 버튼을 통해 워드 파일로 즉시 저장할 수 있습니다.
6.  **상세 정보 & 내보내기**: 개별 사건 클릭 시 상세 모달이 뜨며, 결과 통계를 `Export CSV`로 저장합니다.

👈 **[상세 사용자 가이드 (Detailed User Guide)](file:///work/github-aigovsensing/ai-suit-dashboard/doc/user_guide.md)** 에서 각 기능의 자세한 활용법을 확인하세요.

---

## 💡 Why AI Litigation Dashboard? (Strengths & Differentiators)
본 플랫폼은 단순한 데이터 나열을 넘어, 분석가와 의사결정권자에게 최적화된 **독보적인 사용성**과 **기술적 강점**을 제공합니다.

1.  **초고속 인메모리 검색 (No-Latency Search)**:
    *   데이터베이스에 매번 쿼리를 던지는 기존 방식과 달리, 선택된 데이터셋을 브라우저 메모리에 로드하여 처리합니다. 수천 건의 데이터도 **타이핑과 동시에 즉각적으로 필터링**되어 검색 지연이 전혀 없습니다.
2.  **사용자 친화적인 CSV 기반 관리**:
    *   복잡한 SQL 지식 없이도 **엑셀(Excel)이나 구글 시트**를 통해 소송 데이터를 직접 수정하고 업데이트할 수 있습니다. 기업 내부의 비공개 데이터를 관리하기에 최적화된 개방형 포맷을 지원합니다.
3.  **고급 지도 인터랙션 (Advanced Map Control)**:
    *   **자유로운 줌/이동**: 마우스 휠을 통한 Zoom-In/Out과 드래그를 이용한 부드러운 화면 이동을 지원하여 전세계를 한눈에 조망하거나 특정 로컬 지역을 상세히 탐색할 수 있습니다.
    *   **영역 선택 탐색 (Shift + Drag)**: `Shift + 마우스 드래그`를 통해 특정 범위를 사각형으로 지정하면 해당 영역 내의 소송 건들만 즉시 필터링하여 리스트업합니다.
4.  **전문가용 멀티 테마 지원 (Premium Themes)**:
    *   사용자의 환경과 선호도에 맞춰 **5가지 전문 UI 테마**(Blue, Black, Orange, Green, Purple)를 제공합니다. 한 번 설정한 테마는 재방문 시에도 자동으로 유지됩니다.
5.  **증거 기반의 법적 추적성**:
    *   모든 소송 건은 **CourtListener 등 원천 소스**와 직접 연결되어 있어, 클릭 한 번으로 실제 법원 판결문이나 소장을 확인할 수 있습니다.

---

- **Advanced Analytics & Reporting (New ✨)**:
    - **Gemini-Powered Monthly Reports**: Automated generation of professional legal trend reports including executive summaries and enterprise impact analysis.
    - **Interactive Statistics Dashboard**: Real-time aggregation of claims, defendants, judges, and decisions with visual bar charts.
    - **DOCX Export**: One-click download for AI-generated reports in professional Word format.
- **Interactive Litigation Heatmaps**:
    - **Precise USA Visualization**: 50-state detailed mapping with count-based intensity gradients.
    - **Global Perspective**: High-fidelity world map for international litigation tracking.
    - **Advanced Navigation**: Smooth mouse-wheel zoom, panning, and responsive tooltips.
- **Enhanced Case Intelligence (New ✨)**:
    - **Update Status Timeline**: A professional vertical timeline tracking litigation milestones with status-coded badges (Started/Updated).
    - **Modern Result Cards**: "Proceedings Result" are now grouped into sleek, scannable cards for complex legal developments.
    - **Dynamic Category Icons**: Cases are automatically tagged with visual icons based on data type (📝 Text, 🎵 Audio, 🖼️ Image, 🎥 Video, 📡 Sensor, etc.).
    - **Foldable Information Architecture**: High-density content like "Full Case Summary & History" is now foldable to maintain a clean interface.
- **Privacy & Data Integrity**:
    - **Automatic Log Filtering**: Intelligent `cleanText` engine that strips internal administrative logs (Team/Status logs) from public views.
    - **Wide-Screen Optimization**: Popup modals optimized at **1400px** width for maximum readability of legal documents.
- **Unified Filter & Search**:
    - Multi-stage status filtering (Ready, 1st Instance, Appeal, Closed, etc.).
    - Real-time client-side search across case titles, courts, and descriptions.
- **Data Export & Insights**:
    - Country-wise share analysis and summary reporting.
    - **CSV Export**: Direct export of visualized statistics for offline reporting.

---

## 📸 Demo Screenshots

| Global Litigation Map | Premium Case Timeline | Foldable Deep Dive |
| :---: | :---: | :---: |
| ![Global View](/var/www/invain/.gemini/antigravity/brain/d1ebc7cc-4174-42a5-b969-fb0425921f69/demo_global_map_png_1775216153968.png) | (Timeline UI enabled) | (Foldable sections) |

---

## 📊 Data Format & Maintenance
최근 분석 효율성을 위해 소송 데이터의 CSV 포맷이 업데이트되었습니다 (v2.0).

### 1. CSV 포맷 사양 (After)
새로운 포맷은 다음과 같은 헤더 구성을 가집니다:
- **주요 필드**: `No`, `System ID`, `진행현황`, `소송제목 (원고 v. 피고)*`, `소송번호*`, `소송제기일*`, `국가*` 등
- **관리용 필드**: `Tracker(업로드 시 제외)`, `Last Update(업로드 시 제외)`, `비고(업로드 시 제외)` 등
- **참고**: 별표(`*`)가 붙은 필드는 필수 항목이며, `(업로드 시 제외)` 필드는 내부 관리용 데이터임을 의미합니다.

### 2. 포맷 변환 도구 (Conversion Tool)
기존 "Before" 포맷의 CSV 파일을 새로운 포맷으로 변환하려면 제공된 스크립트를 사용하세요.
```bash
# 구 포맷 CSV를 신 포맷으로 변환
python3 scripts/csv_converter.py data/old_data.csv data/new_data.csv
```
이 스크립트는 컬럼 순서 재배치, 헤더 레이블 업데이트(별표/제외 문구 추가), `System ID` 컬럼 추가 등을 자동으로 수행합니다.

---

## 📄 Maintenance & Reproducibility
본 레포지토리는 다음과 같은 방식으로 유지보수 및 재현 가능성을 보장합니다.

1.  **데이터 무결성**: `./data` 폴더에 소송 스냅샷 CSV 파일을 저장하여 서버 재부팅 시에도 동일한 시각화 결과 재현 가능.
2.  **데이터베이스 초기화**: `docker/database` 폴더 내의 스키마 파일을 통해 신규 서버 구축 시 동일한 DB 구조 자동 구성.
3.  **환경 독립성**: Docker를 통한 컨테이너 기반 실행으로 OS에 무관한 일관된 실행 환경 제공.

---
**AI Litigation Dashboard Team**
*For questions and issues, please use the issue tracker.*
