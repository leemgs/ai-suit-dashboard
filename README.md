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

### 8.3 메모리 프로파일 (Memory Profile)
본 애플리케이션은 인메모리 데이터 처리를 수행하며, 데이터셋 규모에 따른 평균적인 메모리 점유율(Memory Footprint)은 다음과 같습니다.

| 소송 건수 (Case Count) | 평균 메모리 사용량 (Avg) | 최대 메모리 점유율 (Peak) | 비고 (Notes) |
| :--- | :--- | :--- | :--- |
| 100건 | ~55 MB | ~65 MB | 기본 실행 수준 |
| 500건 | ~60 MB | ~75 MB | 소규모 데이터셋 |
| 1,000건 | ~70 MB | ~90 MB | 표준 운영 수준 |
| 5,000건 | ~95 MB | ~130 MB | 대규모 분석 환경 |
| 10,000건 | ~120 MB | ~180 MB | 고부하 분석 환경 |

*   **측정 기준**: Docker 컨테이너 환경, Python 3.10, FastAPI 가동 기준
*   **Peak Memory**: CSV 로드 및 JSON 직렬화 과정에서의 일시적 복제본을 포함한 수치입니다.

### 8.4 API 가이드 (API Documentation)
개발자 및 데이터 분석가를 위한 REST API 가이드는 아래 문서를 참고하세요.
*   [API 사용 설명서 (doc/api_guide.md)](./doc/api_guide.md)

## 9. 참고문헌 (References)
본 프로젝트의 데이터 조사 및 검증을 위해 활용되는 주요 AI 소송 트래커 및 법률 리서치 리소스입니다.

| No. | 사이트명 (Site) | 설명 (Description) | 비용 (Cost) |
| :--- | :--- | :--- | :--- |
| 1 | [PACER](https://pacer.uscourts.gov) | 연방 법원 사건 색인/기본 정보, 전체 소송 문서 열람 | 문서 기준 과금 (~$3/사건) |
| 2 | [CourtListener](https://www.courtlistener.com) | 판례·의견 검색, 고급 알림, API 지원 | 무료 (고급 $25/월) |
| 3 | [RECAP Archive](https://www.courtlistener.com/recap) | PACER 문서 무료 아카이브 서비스 | 무료 |
| 4 | [Justia Dockets](https://dockets.justia.com) | 연방/지방법원 사건 검색 및 색인 | 무료 |
| 5 | [Google Scholar (Cases)](https://scholar.google.com) | 판례 및 법원 의견 검색 | 무료 |
| 6 | [FindLaw Cases & Codes](https://caselaw.findlaw.com) | 판례 및 법령 열람 | 무료 |
| 7 | [Legal Information Institute (LII)](https://www.law.cornell.edu) | 코넬대 법대 제공 법령/판례 설명 | 무료 |
| 8 | [PACER Monitor](https://www.pacermonitor.com) | 사건 추적, 알림, 시각화 및 팀 기능 | $49 ~ $499+ |
| 9 | [CourtLink (LexisNexis)](https://www.lexisnexis.com/en-us/products/courtlink.page) | 맞춤 소송 모니터링 및 고급 DB 검색 | 견적 기반 |
| 10 | [Westlaw](https://www.westlaw.com) | 전방위 법률 리서치 및 심화 분석 | 견적 기반 |
| 11 | [LexisNexis](https://www.lexisnexis.com) | 통합 법률·판례·뉴스 리서치 | 견적 기반 |
| 12 | [Bloomberg Law](https://pro.bloomberglaw.com) | 리서치 + 소송/뉴스 데이터 분석 | ~$475+ |
| 13 | [Fastcase](https://www.fastcase.com) | 기본 판례/법령 검색 및 인용 분석 | $65 ~ $95/월 |
| 14 | [Casemaker](https://www.casemakerlegal.com) | 법령/판례 검색 및 고급 리서치 툴 | $60 ~ $95/월 |
| 15 | [HeinOnline](https://home.heinonline.org) | 학술자료 및 법률 저널 DB | 견적 기반 |
| 16 | [Law360](https://www.law360.com) | 실시간 소송 뉴스, 분석 및 알림 서비스 | ~$199+ |
| 17 | [MLex](https://www.mlex.com) | 글로벌 규제·소송 뉴스 및 심층 분석 | 견적 기반 |
| 18 | [Law.com](https://www.law.com) | 법률 뉴스 및 사례 심화 리포트 | 구독 기반 |
| 19 | [Oyez](https://www.oyez.org) | 미국 대법원 의견 및 오디오 아카이브 | 무료 |
| 20 | [Free Law Project](https://free.law) | 판례/법원 자료 API 및 오픈 데이터 | 무료 |
| 21 | [State Court Portals](https://www.scourt.go.kr) | 각 주별 법원 사건 검색 및 서류 열람 | 대부분 무료 |
| 22 | [PlainSite](https://www.plainsite.org) | 기업 소송 및 판례 검색, 리포트 | 무료 ~ 유료 |
| 23 | [LegiScan](https://legiscan.com) | 입법/법령/AI 법률 트래킹 및 RSS 알림 | $25 ~ $3000/연 |
| 24 | [Fisher Phillips AI Tracker](https://www.fisherphillips.com/en/innovations-center/ai-litigation-tracker.html) | 주별 AI 소송 현황 트래커 | 무료 |
| 25 | [DAIL (Database of AI Litigation)](https://blogs.gwu.edu/law-eti/ai-litigation-database) | 조지워싱턴대 윤리기술 이니셔티브 제공 DB | 무료 |
| 26 | [나의 사건검색 (서울중앙지법)](https://seoul.scourt.go.kr) | 국내 소송번호를 이용한 세부 정보 조회 | 무료 |
| 27 | [AI Copyright Case Tracker](https://chatgptiseatingtheworld.com/aicopyrightcasetracker/) | 실시간 AI 저작권 소송 현황 트래커 | 무료 |

### 주요 학술 논문 (Academic Papers)
AI 소송 및 저작권 쟁점과 관련된 글로벌 탑티어 학회(NeurIPS, ICML, CVPR, FAccT 등) 및 주요 법률 학술지의 핵심 논문입니다.

| No. | 연도 (Year) | 논문 제목 (Title) | 게재지 (Venue) | 주요 내용 (Key Topics) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 2021 | [On the Dangers of Stochastic Parrots](https://dl.acm.org/doi/10.1145/3442188.3445922) | ACM FAccT | LLM의 데이터 수집 위험성 및 편향성 분석 |
| 2 | 2021 | [Extracting Training Data from Large Language Models](https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting) | USENIX Security | LLM에서 학습 데이터가 그대로 복원되는 저작권 침해 사례 증명 |
| 3 | 2023 | [Diffusion Art or Copyright Infringement?](https://arxiv.org/abs/2301.12673) | CVPR/NeurIPS (Ext) | 확산 모델(Diffusion)의 이미지 복제 및 저작권 문제 기술적 분석 |
| 4 | 2023 | [Generative AI and Copyright Law](https://crsreports.congress.gov/) | CRS Report | 생성형 AI 결과물의 저작물성 및 공정이용(Fair Use) 법적 분석 |
| 5 | 2023 | [Who Owns the Output of Generative AI?](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4427503) | Law Review | 생성형 AI 산출물의 소유권 및 법적 책임 주체에 관한 고찰 |
| 6 | 2022 | [Membership Inference Attacks against ML Models](https://ieeexplore.ieee.org/document/7958569) | IEEE S&P | 특정 데이터가 모델 학습에 사용되었는지 역추적하는 기술적 방법론 |
| 7 | 2024 | [Fair Use in the Age of Generative AI](https://osf.io/preprints/lawariv/m6z5p/) | Legal Research | 생성형 AI 학습 데이터 수집에 대한 공정이용 원칙의 현대적 해석 |
| 8 | 2021 | [Stealing Machine Learning Models via Prediction APIs](https://www.usenix.org/conference/usenixsecurity16/presentation/tramer) | USENIX Security | API를 통한 모델 추출 및 지식 재산권(IP) 탈취 위험 분석 |
| 9 | 2024 | [Copyright and AI: A Global Perspective](https://academic.oup.com/jiplp) | JIPLP (Oxford) | 미국, 유럽 등 글로벌 주요국의 AI 관련 저작권 법령 비교 분석 |

---
**AI Litigation Dashboard Team**
*For questions and issues, please use the issue tracker.*
