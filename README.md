# AI Litigation Dashboard (v1.1)

**AI Litigation Dashboard**는 인공지능(AI)과 관련된 글로벌 소송 데이터를 실시간으로 수집하고, 이를 지리적/통계적으로 시각화하는 전문 분석 플랫폼입니다. 법적 리스크와 트렌드를 데이터 기반으로 추적할 수 있도록 설계되었습니다.

---

## 1. 프로젝트 개요 (Project Overview)
본 프로젝트는 단순히 정적인 정보를 보여주는 것을 넘어, 최신 소송 데이터를 API로부터 실시간 빌드하거나 기존 축적된 데이터(CSV)를 선택하여 상호작용 가능한 대시보드를 제공합니다. 인공지능 기술의 급격한 발전과 함께 전 세계적으로 급증하는 법적 분쟁을 통합적으로 관리하는 데 최적화되어 있습니다.

## 2. 주요 기능 및 강점 (Key Features & Strengths)
### 2.1 지능형 분석 및 보고서
*   **Gemini AI 기반 월간 보고서**: 소송 데이터를 바탕으로 전문적인 법적 트렌드 보고서(Executive Summary, 기업 영향 분석 포함)를 자동으로 생성합니다.
*   **대화형 통계 대시보드**: 청구 내용, 피고, 판결 결과, 대상 데이터별 실시간 집계 및 시각화 차트를 제공합니다.
*   **워드(DOCX) 내보내기**: 생성된 AI 보고서를 클릭 한 번으로 전문적인 워드 파일 형식으로 다운로드할 수 있습니다.

### 2.2 인터랙티브 소송 히트맵
*   **정밀한 미국 지도 시각화**: 미국 50개 주별 소송 건수를 농도에 따라 시각화합니다.
*   **글로벌 관점**: 전 세계 소송 현황을 추적할 수 있는 고정밀 세계 지도를 제공합니다.
*   **고급 내비게이션**: 마우스 휠을 통한 줌(Zoom), 부드러운 패닝(Panning), 반응형 툴팁을 지원합니다.

### 2.3 데이터 기반 인사이트
*   **소송 타임라인**: 소송의 주요 마일스톤을 단계별 배지(준비 중, 1심 진행, 항소 등)와 함께 시각화합니다.
*   **동적 카테고리 아이콘**: 데이터 유형(문서, 음원, 이미지, 비디오 등)에 따라 시각적인 아이콘을 자동으로 부여합니다.
*   **초고속 검색 및 필터**: 수천 건의 데이터도 타이핑과 동시에 즉각적으로 필터링하는 인메모리 검색 엔진을 탑재했습니다.

## 3. 기술 스택 및 구조 (Tech Stack & Structure)
### 3.1 기술 스택
- **Backend**: FastAPI (Python 3.10+), Uvicorn
- **Database**: MariaDB 10.6
- **Frontend**: Vanilla JS, CSS3 (Glassmorphism), HTML5
- **AI**: Google Gemini Pro API
- **Containerization**: Docker, Docker-compose

### 3.2 프로젝트 구조
```bash
/work/github/ai-suit-visualizer-v01/
├── backend/            # FastAPI 라우터 및 비즈니스 로직
├── collector/          # 데이터 수집 및 정제 (ELT)
├── data/               # 소송 데이터셋 (CSV 형식) 저장소
├── database/           # DB 초기화 스키마
├── docker/             # Docker 구성 파일
├── frontend/           # 대시보드 UI (JS, CSS, HTML)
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

### 4.3 Gemini AI 설정 (보고서 생성 필수)
월간 보고서 자동 작성 기능을 사용하려면 **Gemini API Key**가 필요합니다.
1. [Google AI Studio](https://aistudio.google.com/)에서 API 키를 발급받습니다.
2. 환경변수 `GEMINI_API_KEY`를 설정한 후 서버를 실행합니다.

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
1.  **데이터셋 선택**: 헤더의 `DATASET` 드롭다운에서 파일을 선택합니다. (최신 파일이 기본으로 선택됩니다.)
2.  **지도 탐색**: `REGION`을 전환하거나 지도를 확대/축소하여 상세 현황을 확인합니다.
3.  **검색 및 필터**: 진행 상태별 체크박스나 검색창을 통해 원하는 사건을 찾습니다.
4.  **통계 확인**: 상단의 **[STATISTICS]** 버튼으로 시각화된 분석 데이터를 확인합니다.
5.  **보고서 생성**: **[REPORT]** 버튼을 통해 AI 분석 보고서를 작성하고 다운로드합니다.

## 7. 데모 스크린샷 (Demo Screenshots)
| 메인 대시보드 및 히트맵 | 소송 목록 및 상세 정보 | 통계 분석 대시보드 |
| :---: | :---: | :---: |
| ![Dashboard](./image/dashboard.png) | ![Case List](./image/case_list.png) | ![Statistics](./image/api_docs.png) |

## 8. 데이터 관리 및 유지보수
### 8.1 데이터 포맷 (CSV v2.0)
*   `aisuit_YYYYMMDD_HHMM.csv` 형식을 사용하며, 데이터 폴더에 저장 시 자동으로 인식됩니다.
*   필수 필드: `소송제목`, `소송번호`, `소송제기일`, `국가`, `진행현황` 등

### 8.2 포맷 변환 도구
기존 포맷의 데이터를 새로운 사양으로 변환하려면 아래 스크립트를 사용하세요.
```bash
python3 scripts/csv_converter.py [기존파일] [신규파일]
```

---
**AI Litigation Dashboard Team**
*For questions and issues, please use the issue tracker.*
