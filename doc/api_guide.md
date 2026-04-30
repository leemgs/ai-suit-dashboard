# AI Litigation Dashboard API Guide

This document provides technical details for the REST API endpoints available in the AI Litigation Dashboard.

## Base URL
The default base URL for the API is:
`http://localhost:8007`

---

## 1. Data Retrieval Endpoints

### 1.1 List Available Files
Returns a list of available CSV datasets in the `./data` directory, sorted by name descending (latest first).

*   **URL**: `/api/files`
*   **Method**: `GET`
*   **Response**: `List[str]` (Array of filenames)
*   **Example**: `["aisuit_20260429_1700.csv", "aisuit_20260414.csv"]`

### 1.2 Fetch Cases
Main endpoint to fetch litigation data. It can load from a specific CSV or fetch live data from the CourtListener API.

*   **URL**: `/api/cases`
*   **Method**: `GET`
*   **Parameters**:
    *   `file_name` (optional): Name of the CSV file in `./data/` to use.
*   **Response**: `dict`
    *   `source`: "csv" or "api"
    *   `file`: Filename (if csv)
    *   `count`: Number of cases
    *   `data`: List of case objects
*   **Example**: `/api/cases?file_name=aisuit_20260429_1700.csv`

### 1.3 Fetch Database Cases (Legacy/Fallback)
Fetches litigation data directly from the MariaDB database.

*   **URL**: `/api/db-cases`
*   **Method**: `GET`
*   **Response**: `dict` containing list of cases from DB.

---

## 2. Analysis & Statistics Endpoints

### 2.1 Get Statistics
Returns aggregated statistics for the dashboard visualization (claims, defendants, countries, status, etc.).

*   **URL**: `/api/statistics`
*   **Method**: `GET`
*   **Parameters**:
    *   `file_name` (optional): Name of the CSV file to analyze.
*   **Response**: `dict` containing categorized counts and totals.

---

## 3. Report Generation Endpoints

### 3.1 Generate Monthly Report
Triggers AI analysis using Gemini to generate a professional monthly trend report.

*   **URL**: `/api/report/generate`
*   **Method**: `POST`
*   **Payload**:
    ```json
    {
      "type": "filing_date" | "last_update",
      "month": "YYYY-MM",
      "file_name": "filename.csv" (optional)
    }
    ```
*   **Response**: `{"report": "Markdown content"}`

### 3.2 Download Report (DOCX)
Converts Markdown report content into a `.docx` file for download.

*   **URL**: `/api/report/download`
*   **Method**: `POST`
*   **Payload**:
    ```json
    {
      "content": "Markdown text...",
      "title": "Report Title"
    }
    ```
*   **Response**: Binary stream of the Word document.

---

## 4. Static Files & UI
*   `/`: Main dashboard (index.html)
*   `/css/*`: Stylesheets
*   `/js/*`: JavaScript files
*   `/assets/*`: Icons and static assets
*   `/image/*`: SVG maps and demo images
*   `/doc/*`: Documentation files (including this guide)
