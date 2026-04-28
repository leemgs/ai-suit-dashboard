import os
import pymysql
import pandas as pd
import logging
import sys
from fastapi import FastAPI, Query, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from typing import Optional, List
from collector.builder import build_from_api, build_from_csv
import google.generativeai as genai
from docx import Document
from io import BytesIO
from fastapi.responses import StreamingResponse
import json
import datetime

# 로깅 설정: 시간 정보를 포함하도록 포맷 지정
LOG_FORMAT = '%(asctime)s %(levelname)s: %(message)s'
DATE_FORMAT = '%Y-%m-%d %H:%M:%S'

logging.basicConfig(
    level=logging.INFO,
    format=LOG_FORMAT,
    datefmt=DATE_FORMAT,
    stream=sys.stdout
)

# uvicorn의 기본 로깅 설정을 덮어씌워 시간 정보가 표시되도록 함
for name in ["uvicorn", "uvicorn.error", "uvicorn.access"]:
    log = logging.getLogger(name)
    log.handlers = []  # 기존 핸들러 제거
    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(logging.Formatter(LOG_FORMAT, datefmt=DATE_FORMAT))
    log.addHandler(handler)
    log.propagate = False

logger = logging.getLogger(__name__)

# Gemini Config
api_key = os.environ.get("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
    logger.info("Gemini API configured.")
else:
    logger.warning("GEMINI_API_KEY not found. Report generation will fail.")

app = FastAPI()

def get_conn():
    return pymysql.connect(
        host="mariadb",
        user="root",
        password="password",
        database="ai_lawsuits",
        cursorclass=pymysql.cursors.DictCursor
    )

def find_col_in_df(keys, df):
    """Helper to find a column in a dataframe based on multiple potential names"""
    # 1. Try exact match first
    for k in keys:
        for col in df.columns:
            if k.lower() == col.lower():
                return col
    
    # 2. Try partial match, but avoid columns containing both '원고' and '피고' if we are looking for only one
    for k in keys:
        for col in df.columns:
            if k.lower() in col.lower():
                # If searching for '피고', avoid '원고 v. 피고'
                if k == "피고" and "원고" in col:
                    continue
                if k == "원고" and "피고" in col:
                    continue
                return col
    return None

@app.get("/api/cases")
def get_cases(file_name: Optional[str] = Query(None, description="Name of the CSV file in ./data/ to use")):
    """
    Main endpoint to fetch cases. 
    1. If file_name is provided and exists in ./data/, load from CSV.
    2. Otherwise, fetch live data from CourtListener API.
    """
    if file_name:
        csv_path = os.path.join("data", file_name)
        if os.path.exists(csv_path):
            try:
                data = build_from_csv(csv_path)
                return {"source": "csv", "file": file_name, "count": len(data), "data": data}
            except Exception as e:
                raise HTTPException(status_code=500, detail=f"Error processing CSV: {str(e)}")
        else:
            raise HTTPException(status_code=404, detail=f"File {file_name} not found in ./data/")
    
    # Default: Fetch from API
    try:
        data = build_from_api()
        return {"source": "api", "query": "artificial intelligence", "count": len(data), "data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching from API: {str(e)}")

@app.get("/api/db-cases")
def get_db_cases():
    """Fallback to original database functionality with proper connection closing"""
    conn = get_conn()
    try:
        cur = conn.cursor()
        cur.execute("SELECT * FROM lawsuits ORDER BY file_date DESC")
        data = cur.fetchall()
        return {"source": "database", "count": len(data), "data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
    finally:
        conn.close()

@app.get("/api/files")
def list_data_files():
    """Helper to see available CSVs"""
    data_dir = "data"
    if not os.path.exists(data_dir):
        return []
    # Return files sorted by name descending (latest first)
    return sorted([f for f in os.listdir(data_dir) if f.endswith(".csv")], reverse=True)

@app.get("/api/statistics")
def get_statistics(file_name: Optional[str] = Query(None)):
    """
    Returns aggregated statistics for the dashboard.
    """
    if file_name:
        csv_path = os.path.join("data", file_name)
        if os.path.exists(csv_path):
            # Skip first 2 lines based on format: 1. Title, 2. Extraction Date
            df = pd.read_csv(csv_path, skiprows=2).fillna("")
        else:
            raise HTTPException(status_code=404, detail="File not found")
    else:
        # Fallback to default
        data = build_from_api()
        df = pd.DataFrame(data)

    def get_top_n(series, n=15, key_type=None):
        # Convert to string and strip whitespace to ensure clean grouping
        series = series.astype(str).str.strip()
        # Filter out empty strings or "Unknown"
        series = series[series.str.lower() != "unknown"]
        series = series[series != ""]
        
        if key_type == "defendant":
            # Basic cleaning for defendant names
            def clean_def(name):
                # Remove "et al." or "et al"
                name = name.replace("et al.", "").replace("et al", "").strip()
                # If there's a comma list like "A, B, C", take the first one or clean all
                if "," in name:
                    name = name.split(",")[0].strip()
                return name
            series = series.apply(clean_def)

        if key_type == "target_data":
            # Categorize Target Data into requested groups
            def categorize_data(text):
                text = text.lower()
                mapping = {
                    "Authors/Books": ["book", "text", "novel", "author", "책", "도서", "저서", "글", "문학", "작가"],
                    "Music/Recordings": ["music", "audio", "song", "recording", "음악", "음원", "노래", "오디오", "가수"],
                    "Visual Art": ["image", "art", "picture", "photo", "drawing", "painting", "이미지", "그림", "사진", "미술", "예술", "작품"],
                    "Video/Film": ["video", "movie", "film", "youtube", "비디오", "영상", "영화", "유튜브"],
                    "Voice/Likeness": ["voice", "face", "likeness", "biometric", "목소리", "얼굴", "초상", "음성"],
                    "News": ["news", "article", "journalism", "뉴스", "기사", "언론"],
                    "Publishers": ["publish", "publisher", "press", "출판", "신문사"],
                    "Code/Software": ["code", "software", "programming", "github", "코드", "소프트웨어", "프로그래밍", "깃허브"]
                }
                for cat, keywords in mapping.items():
                    if any(kw in text for kw in keywords):
                        return cat
                return "Other"
            series = series.apply(categorize_data)

        if key_type == "claim":
            # Categorize Claims into requested groups
            def categorize_claim(text):
                text = text.lower()
                mapping = {
                    "Direct copyright": ["direct", "copyright infringement", "저작권 침해", "복제", "무단 사용", "무단 수집"],
                    "Vicarious infringement": ["vicarious", "대위"],
                    "Contributory infringement": ["contributory", "기여", "방조"],
                    "Inducement": ["inducement", "유도", "권장"],
                    "DMCA": ["dmca", "digital millennium", "저작권 보호"],
                    "Latham Act": ["latham", "lanham", "상표", "부정경쟁"],
                    "Sate law claims": ["state law", "common law", "주법", "관습법", "불공정", "퍼블리시티"]
                }
                for cat, keywords in mapping.items():
                    if any(kw in text for kw in keywords):
                        return cat
                return "기타"
            series = series.apply(categorize_claim)

        return series.value_counts().head(n).to_dict()

    col_mapping = {
        "claim": ["청구 내용", "Reason", "소송 사유", "Claim", "소송이유"],
        "defendant": ["피고", "Defendant", "피고*"],
        "country": ["국가", "Country", "국가*"],
        "decision": ["진행현황", "Status", "진행현황*", "Decision"],
        "target_data": ["대상 데이터", "Target Data", "대상 데이터*", "대상 데이타"]
    }

    stats = {}
    for key, keys in col_mapping.items():
        col = find_col_in_df(keys, df)
        if col:
            stats[key] = get_top_n(df[col], key_type=key)
        else:
            stats[key] = {}

    return stats

@app.post("/api/report/generate")
async def generate_report(request: dict):
    """
    Generates a monthly report using Gemini.
    """
    report_type = request.get("type")
    month = request.get("month") # YYYY-MM
    file_name = request.get("file_name")

    if not api_key:
        raise HTTPException(status_code=500, detail="Gemini API Key not configured")

    if file_name:
        csv_path = os.path.join("data", file_name)
        if os.path.exists(csv_path):
            # Skip first 2 lines based on format: 1. Title, 2. Extraction Date
            df = pd.read_csv(csv_path, skiprows=2).fillna("")
        else:
            raise HTTPException(status_code=404, detail="File not found")
    else:
        data = build_from_api()
        df = pd.DataFrame(data)

    # Filter by month
    if report_type == "filing_date":
        date_col = find_col_in_df(["소송제기일", "Filing Date"], df)
    else:
        date_col = find_col_in_df(["Last Update", "최근 업데이트"], df)

    if not date_col:
        raise HTTPException(status_code=400, detail=f"Date column for {report_type} not found")

    df[date_col] = pd.to_datetime(df[date_col], errors='coerce')
    filtered_df = df[df[date_col].dt.strftime('%Y-%m') == month]

    if filtered_df.empty:
        return {"report": f"### {month} 월간 소송 현황 보고서\n\n해당 월에 해당하는 데이터가 없습니다."}

    # Prepare data for Gemini
    case_summary = filtered_df.to_json(orient="records", force_ascii=False)
    
    prompt = f"""
당신은 AI 법률 및 저작권 분야의 전문 분석가입니다. 아래 제공된 {month} 월간 소송 데이터( {'소송 제기일' if report_type == 'filing_date' else '최근 업데이트'} 중심)를 바탕으로 전문적인 월간 소송 현황/동향 보고서를 작성해주세요.

[보고서 구성 항목]
1. 개요: 해당 월의 AI 기술과 데이터 저작권 관련 주요 동향의 전체적인 흐름 요약
2. 주요 소송 및 분석 현황: 제공된 데이터를 바탕으로 주요 소송 사건들의 사실 관계 및 현황 (주체, 사건명, 날짜, 주요 내용 등)
3. 주요 법적 논점 및 전망: 소송에서 다뤄지는 핵심 법리적 쟁점과 향후 소송 전개 방향 및 결과에 대한 예측
4. 시사점: 이러한 법적 동향이 AI 기술 생태계 및 관련 이해관계자들에게 시사하는 바와 고려해야 할 점
5. 삼성전자 관련 영향 분석: 삼성전자의 생성형 AI 모델(가우스 등), 서비스 또는 하드웨어 제품(갤럭시 AI 등)에 미칠 수 있는 영향, 기술적/법적 대비 사항 또는 전략적 고려 요소

[작성 지침]
1. 별도의 대제목(예: "## {month} 월간...")은 생략하고 바로 '1. 개요'부터 작성해주세요.
2. 사실에 기반하여 객관적이고 차분한 분석 톤을 유지해주세요.
3. 각 소송 항목에는 가능한 경우 관련 정보와 시사점을 상세히 포함해주세요.
4. 제공된 데이터를 우선적으로 활용하되, 전문적인 지식과 최신 정보를 바탕으로 내용을 심도 있게 구성해주세요.
5. 보고서는 한국어로 작성하고, 마크다운(Markdown) 형식을 사용하세요.

[제공된 데이터 - {month} 월간 소송 현황]
{case_summary}
"""

    try:
        # Safety settings matching reference
        safety_settings = [
            {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_NONE"},
        ]

        model = genai.GenerativeModel(
            model_name='gemini-flash-latest',
            safety_settings=safety_settings
        )
        response = model.generate_content(prompt)
        
        if response.candidates and response.candidates[0].content.parts:
            logger.info(f"Report generated successfully for {month} ({report_type})")
            return {"report": response.text}
        else:
            logger.error("Gemini response blocked or no candidates. This might be due to content safety filters.")
            return {"report": "### 보고서 생성 실패\n\nGemini AI의 응답이 차단되었습니다. 데이터의 민감도 설정을 확인하거나, 질문 내용을 검토해주세요."}
            
    except Exception as e:
        logger.error(f"Gemini API Error: {str(e)}")
        if not api_key:
            logger.critical("CRITICAL: GEMINI_API_KEY is missing. Monthly report generation is disabled.")
            raise HTTPException(status_code=500, detail="GEMINI_API_KEY가 설정되지 않았습니다. 깃허브 레포 설정 또는 서버 환경변수를 확인하세요.")
        raise HTTPException(status_code=500, detail=f"Gemini API Error: {str(e)}")

@app.post("/api/report/download")
async def download_report(request: dict):
    """
    Converts markdown report to docx and returns for download.
    """
    report_content = request.get("content")
    title = request.get("title", "Monthly_Litigation_Report")
    
    doc = Document()
    doc.add_heading(title, 0)
    
    lines = report_content.split('\n')
    for line in lines:
        if line.startswith('# '):
            doc.add_heading(line.lstrip('#').strip(), level=1)
        elif line.startswith('## '):
            doc.add_heading(line.lstrip('#').strip(), level=2)
        elif line.startswith('### '):
            doc.add_heading(line.lstrip('#').strip(), level=3)
        elif line.strip().startswith('- ') or line.strip().startswith('* '):
            doc.add_paragraph(line.strip()[2:], style='List Bullet')
        elif line.strip():
            doc.add_paragraph(line)

    target_stream = BytesIO()
    doc.save(target_stream)
    target_stream.seek(0)
    
    filename = f"{title}_{datetime.datetime.now().strftime('%Y%m%d')}.docx"
    
    return StreamingResponse(
        target_stream,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

# Mount frontend static files
app.mount("/css", StaticFiles(directory="frontend/css"), name="css")
app.mount("/js", StaticFiles(directory="frontend/js"), name="js")
app.mount("/assets", StaticFiles(directory="frontend/assets"), name="assets")
app.mount("/image", StaticFiles(directory="image"), name="image")
app.mount("/doc", StaticFiles(directory="doc"), name="doc")

@app.get("/")
def read_root():
    return FileResponse("frontend/index.html")
