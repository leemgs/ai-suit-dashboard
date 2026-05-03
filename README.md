# AI Litigation Dashboard (v1.4)

**AI Litigation Dashboard**는 인공지능(AI)과 관련된 글로벌 소송 데이터를 실시간으로 수집하고, 이를 지리적/통계적으로 시각화하는 전문 분석 플랫폼입니다. 법적 리스크와 트렌드를 데이터 기반으로 추적할 수 있도록 설계되었습니다.

---

## 1. 프로젝트 개요 (Project Overview)
본 프로젝트는 단순히 정적인 정보를 보여주는 것을 넘어, 최신 소송 데이터를 API로부터 실시간 빌드하거나 기존 축적된 데이터(CSV)를 선택하여 상호작용 가능한 대시보드를 제공합니다. 인공지능 기술의 급격한 발전과 함께 전 세계적으로 급증하는 법적 분쟁을 통합적으로 관리하는 데 최적화되어 있습니다.

## 2. 주요 기능 및 강점 (Key Features & Strengths)
### 2.1 지능형 분석 및 리니지 그래프
*   **인터랙티브 리니지 그래프 (Lineage Graph)**: 원고, 피고, 데이터셋, AI 제품 간의 복잡한 관계를 시각화하고, 특정 대상을 포커싱하여 분석할 수 있는 고급 시각화 기능을 제공합니다.
*   **Gemini AI 기반 월간 보고서**: 소송 데이터를 바탕으로 전문적인 법적 트렌드 보고서(Executive Summary, 기업 영향 분석 포함)를 자동으로 생성합니다.
*   **대화형 통계 및 시기별 추이**: 청구 내용, 피고, 판결 결과, 대상 데이터별 실시간 집계뿐만 아니라 **시계열 소송 트렌드(Trend Analysis)** 차트를 제공합니다.

### 2.2 인터랙티브 소송 히트맵
*   **고급 다차원 필터링**: 진행 상태뿐만 아니라 **피고(Defendant)** 및 **학습 데이터 분야(Theme)**별로 정밀한 데이터 필터링이 가능합니다.
*   **자동 시각화 (Auto-Visualizer)**: 앱 실행 시 가장 최근의 데이터셋을 자동으로 감지하여 지도를 즉시 렌더링합니다.
*   **정밀한 미국/글로벌 시각화**: 미국 50개 주별 소송 건수 및 전 세계 현황을 추적할 수 있는 고정밀 지도를 제공합니다.
*   **고급 내비게이션**: 마우스 휠을 통한 줌(Zoom), 부드러운 패닝(Panning), 반응형 툴팁을 지원합니다.

*   **다국어 지원 (KO/EN Localization)**: 좌측 상단의 언어 선택기를 통해 한국어와 영어 모드를 자유롭게 전환할 수 있으며, 모든 메뉴와 라벨이 즉시 반영됩니다.
*   **빌드 버전 정보 (Build Versioning)**: 로고 마우스 오버 시 현재 배포된 앱의 Git 태그 및 커밋 정보를 실시간으로 확인할 수 있습니다.
*   **지능형 가이드**: 첫 방문 사용자에게는 가이드를 자동으로 노출하며, '다시 보지 않기' 옵션을 통해 개인화된 경험을 제공합니다.

## 3. 기술 스택 및 구조 (Tech Stack & Structure)
### 3.1 기술 스택
- **Backend**: FastAPI (Python 3.10+), Uvicorn
- **Database**: MariaDB 10.6
- **Frontend**: Vanilla JS, React 18 (Lineage), Cytoscape.js, CSS3 (Glassmorphism), Tailwind CSS
- **AI**: Google Gemini Pro API
- **Containerization**: Docker, Docker-compose

### 3.2 프로젝트 구조
```bash
/work/github-aigovsensing/ai-suit-dashboard/
├── backend/            # FastAPI 라우터 및 비즈니스 로직
├── collector/          # 데이터 수집 및 정제 (ELT)
├── data/               # 소송 데이터셋 (CSV 형식) 저장소
├── doc/                # API 가이드 및 사용자 매뉴얼
├── frontend/           # 대시보드 UI (JS, React, HTML)
└── image/              # 벡터 맵(SVG) 및 데모 이미지
```

## 4. 시작하기 (Getting Started)
### 4.1 Docker를 사용한 실행 (권장)
```bash
# Docker Compose 실행
docker-compose -f docker/docker-compose.yml up -d

# API Key를 포함하여 실행 시
GEMINI_API_KEY="your_actual_api_key" docker-compose -f docker/docker-compose.yml up -d
```
*   **접속 주소**: `http://localhost:8007`

### 4.2 로컬 개발 환경에서 실행
```bash
# 1. 패키지 설치
pip install -r requirements.txt

# 2. 서버 실행
uvicorn backend.main:app --host 0.0.0.0 --port 8007 --reload
```

## 5. 시스템 서비스 등록 (Systemd Setup)
서버 부팅 시 자동으로 실행되도록 설정하려면 아래 과정을 따르세요.
1. `/etc/systemd/system/ai-suit-dashboard.service` 파일 생성
2. 아래 명령어로 서비스 활성화:
```bash
sudo systemctl daemon-reload
sudo systemctl enable ai-suit-dashboard.service
sudo systemctl start ai-suit-dashboard.service
```

## 6. 사용 가이드 (How to Use)
1.  **데이터셋 선택**: 헤더의 `DATASET` 드롭다운에서 파일을 선택합니다. (최신 파일 자동 선택)
2.  **리니지 분석**: **[리니지 (Lineage)]** 버튼을 클릭하여 소송 관계망 그래프를 분석합니다.
3.  **검색 및 필터**: 진행 상태별 체크박스나 검색창을 통해 원하는 사건을 찾습니다.
4.  **통계 확인**: 상단의 **[STATISTICS]** 버튼으로 시각화된 분석 데이터를 확인합니다.
5.  **보고서 생성**: **[REPORT]** 버튼을 통해 AI 분석 보고서를 작성하고 다운로드합니다.
6.  **상세 가이드**: [User Guide (doc/user_guide.md)](./doc/user_guide.md)를 참고하세요.

## 7. 데모 스크린샷 (Demo Screenshots)
| 메인 대시보드 및 히트맵 | 소송 관계 리니지 그래프 | 통계 분석 및 AI 보고서 |
| :---: | :---: | :---: |
| ![Dashboard](./image/dashboard.png) | ![Lineage](./image/dashboard.png) | ![Statistics](./image/api_docs.png) |

## 8. 데이터 관리 및 유지보수
### 8.1 데이터 포맷 (CSV v2.0)
*   `aisuit_YYYYMMDD_HHMM.csv` 형식을 사용하며, 데이터 폴더에 저장 시 자동으로 인식됩니다.
*   필수 필드: `소송제목`, `소송번호`, `소송제기일`, `국가`, `진행현황` 등

### 8.2 메모리 프로파일 (Memory Profile)
본 애플리케이션은 인메모리 데이터 처리를 수행하며, 데이터셋 규모에 따른 평균적인 메모리 점유율은 다음과 같습니다.

| 소송 건수 | 평균 메모리 사용량 | 최대 메모리 점유율 | 비고 |
| :--- | :--- | :--- | :--- |
| 100건 | ~55 MB | ~65 MB | 기본 실행 수준 |
| 500건 | ~60 MB | ~75 MB | 소규모 데이터셋 |
| 1,000건 | ~70 MB | ~90 MB | 표준 운영 수준 |
| 5,000건 | ~95 MB | ~130 MB | 대규모 분석 환경 |
| 10,000건 | ~120 MB | ~180 MB | 고부하 분석 환경 |

*   **측정 기준**: Docker 컨테이너 환경, Python 3.10, FastAPI 가동 기준

### 8.3 API 가이드 (API Documentation)
개발자 및 데이터 분석가를 위한 REST API 가이드는 아래 문서를 참고하세요.
*   [API 사용 설명서 (doc/api_guide.md)](./doc/api_guide.md)

## 9. 참고문헌 (References)
본 프로젝트의 데이터 조사 및 검증을 위해 활용되는 주요 AI 소송 트래커 및 법률 리서치 리소스입니다. (상세 리스트는 매뉴얼 참고)

---
**AI Litigation Dashboard Team**
*For questions and issues, please use the issue tracker.*
