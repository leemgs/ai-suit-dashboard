const STATE_ABBR = {
    // English Full Names
    'ALABAMA': 'AL', 'ALASKA': 'AK', 'ARIZONA': 'AZ', 'ARKANSAS': 'AR', 'CALIFORNIA': 'CA',
    'COLORADO': 'CO', 'CONNECTICUT': 'CT', 'DELAWARE': 'DE', 'FLORIDA': 'FL', 'GEORGIA': 'GA',
    'HAWAII': 'HI', 'IDAHO': 'ID', 'ILLINOIS': 'IL', 'INDIANA': 'IN', 'IOWA': 'IA',
    'KANSAS': 'KS', 'KENTUCKY': 'KY', 'LOUISIANA': 'LA', 'MAINE': 'ME', 'MARYLAND': 'MD',
    'MASSACHUSETTS': 'MA', 'MICHIGAN': 'MI', 'MINNESOTA': 'MN', 'MISSISSIPPI': 'MS', 'MISSOURI': 'MO',
    'MONTANA': 'MT', 'NEBRASKA': 'NE', 'NEVADA': 'NV', 'NEW HAMPSHIRE': 'NH', 'NEW JERSEY': 'NJ',
    'NEW MEXICO': 'NM', 'NEW YORK': 'NY', 'NORTH CAROLINA': 'NC', 'NORTH DAKOTA': 'ND', 'OHIO': 'OH',
    'OKLAHOMA': 'OK', 'OREGON': 'OR', 'PENNSYLVANIA': 'PA', 'RHODE ISLAND': 'RI', 'SOUTH CAROLINA': 'SC',
    'SOUTH DAKOTA': 'SD', 'TENNESSEE': 'TN', 'TEXAS': 'TX', 'UTAH': 'UT', 'VERMONT': 'VT',
    'VIRGINIA': 'VA', 'WASHINGTON': 'WA', 'WEST VIRGINIA': 'WV', 'WISCONSIN': 'WI', 'WYOMING': 'WY',
    'DISTRICT OF COLUMBIA': 'DC', 'WASHINGTON D.C.': 'DC',
    
    // Common Court Abbreviations
    'CAL.': 'CA', 'N.Y.': 'NY', 'TEX.': 'TX', 'DEL.': 'DE', 'FLA.': 'FL', 'GA.': 'GA',
    'ILL.': 'IL', 'MASS.': 'MA', 'MICH.': 'MI', 'MINN.': 'MN', 'MO.': 'MO', 'N.C.': 'NC',
    'N.J.': 'NJ', 'OHIO': 'OH', 'PA.': 'PA', 'TENN.': 'TN', 'VA.': 'VA', 'WASH.': 'WA',
    
    // Korean names
    '캘리포니아': 'CA', '뉴욕': 'NY', '버지니아': 'VA', '메사추세츠': 'MA', '매사추세츠': 'MA', '일리노이': 'IL',
    '조지아': 'GA', '네바다': 'NV', '플로리다': 'FL', '델라웨어': 'DE', '펜실베이니아': 'PA',
    '메릴랜드': 'MD', '애리조나': 'AZ', '몬태나': 'MT', '텍사스': 'TX', '워싱턴': 'WA',
    '콜로라도': 'CO', '뉴저지': 'NJ', '미시간': 'MI', '오하이오': 'OH', '코네티컷': 'CT', '테네시': 'TN'
};

const TRANSLATIONS = {
    ko: {
        nav_dataset_label: "데이터셋",
        select_dataset: "데이터셋 선택...",
        nav_region_label: "지역",
        region_us: "국가: US (미국)",
        region_world: "국가: 전세계 (Global)",
        nav_status_label: "상태",
        status_all: "진행상태: 전체",
        st_ready: "준비 중 (Ready)",
        st_started: "소 제기됨 (Started)",
        st_first: "1심 진행중 (1st Instance)",
        st_second: "2심 진행중 (2nd Instance)",
        st_judgment: "판결 선고 (Decision)",
        st_appeal: "항소 제기됨 (Appeal)",
        st_closed: "사건 종결 (Closed)",
        nav_update_label: "갱신",
        btn_update_map: "지도 갱신 (Update Map)",
        nav_report_label: "보고서",
        btn_monthly_report: "월간 보고서 생성",
        nav_stats_label: "통계",
        btn_stats: "통계",
        nav_dataset_search_label: "조회",
        btn_dataset_search: "데이터셋 소송 조회",
        nav_relation_label: "관계",
        btn_lineage: "Lineage (리니지)",
        nav_api_label: "API",
        btn_api_manual: "API 매뉴얼",
        nav_guide_label: "가이드",
        btn_user_guide: "사용자 가이드",
        heatmap_title: "AI Litigation Heatmap",
        total_cases_label: "총 사건 수",
        btn_regional_summary: "미국 주별 소송 현황",
        btn_regional_summary_world: "전세계 국가별 소송 현황",
        search_placeholder: "사건 검색 (소송명, 원고, 피고...)",
        summary_title_us: "미국 주별 소송 현황 상세",
        summary_title_world: "전세계 국가별 소송 현황 상세",
        col_loc_us: "주 (State)",
        col_loc_world: "국가",
        col_count: "소송 건수",
        col_share: "비중 (%)",
        summary_text_world: "현재 전세계 총 <b>{total}건</b>의 소송이 집계되었습니다. 주요 소송 발생 국가는 <b>{top3}</b> 순입니다.",
        summary_text_us: "현재 미국 내 총 <b>{total}건</b>의 소송이 집계되었습니다. 가장 많은 소송이 진행 중인 지역은 <b>{top3}</b> 등입니다.",
        close: "닫기 (Close)",
        share_info_label: "미국건수/전세계건수 (점유율)"
    },
    en: {
        nav_dataset_label: "DATASET",
        select_dataset: "Select Dataset...",
        nav_region_label: "REGION",
        region_us: "Country: US (USA)",
        region_world: "Country: Global",
        nav_status_label: "STATUS",
        status_all: "Status: All",
        st_ready: "Ready",
        st_started: "Started",
        st_first: "1st Instance",
        st_second: "2nd Instance",
        st_judgment: "Decision",
        st_appeal: "Appeal",
        st_closed: "Closed",
        nav_update_label: "UPDATE",
        btn_update_map: "Update Map",
        nav_report_label: "REPORT",
        btn_monthly_report: "Monthly Report",
        nav_stats_label: "STATISTICS",
        btn_stats: "Statistics",
        nav_dataset_search_label: "DATASET",
        btn_dataset_search: "Dataset Search",
        nav_relation_label: "RELATION",
        btn_lineage: "Lineage",
        nav_api_label: "API",
        btn_api_manual: "API Manual",
        nav_guide_label: "GUIDE",
        btn_user_guide: "User Guide",
        heatmap_title: "AI Litigation Heatmap",
        total_cases_label: "Total Cases",
        btn_regional_summary: "US Regional Status",
        btn_regional_summary_world: "Global Country Status",
        search_placeholder: "Search cases (Title, Plaintiff, Defendant...)",
        summary_title_us: "US Regional Litigation Status",
        summary_title_world: "Global Litigation Status",
        col_loc_us: "State",
        col_loc_world: "Country",
        col_count: "Cases",
        col_share: "Share (%)",
        summary_text_world: "Currently, a total of <b>{total}</b> litigation cases have been aggregated globally. The top countries are <b>{top3}</b>.",
        summary_text_us: "Currently, a total of <b>{total}</b> litigation cases have been aggregated in the US. The top regions are <b>{top3}</b>.",
        close: "Close",
        share_info_label: "US Cases / Global Total (Share)"
    }
};

const COUNTRY_MAP = {
    '미국': 'us', 'USA': 'us', 'U.S.': 'us', 'UNITED STATES': 'us',
    '한국': 'kr', 'SOUTH KOREA': 'kr', 'KOREA': 'kr', '대한민국': 'kr',
    '독일': 'de', 'GERMANY': 'de',
    '영국': 'gb', 'UK': 'gb', 'UNITED KINGDOM': 'gb',
    '프랑스': 'fr', 'FRANCE': 'fr',
    '캐나다': 'ca', 'CANADA': 'ca',
    '일본': 'jp', 'JAPAN': 'jp',
    '중국': 'cn', 'CHINA': 'cn',
    '이탈리아': 'it', 'ITALY': 'it',
    '스페인': 'es', 'SPAIN': 'es',
    '이스라엘': 'il', 'ISRAEL': 'il',
    '호주': 'au', 'AUSTRALIA': 'au',
    '스위스': 'ch', 'SWITZERLAND': 'ch'
};



const COUNTRY_LABEL_OVERRIDE = {
    'kr': 'KO',
    'us': 'US',
    'gb': 'UK'
};

const CATEGORY_KEYWORDS = {
    'target_data': {
        "Authors/Books": ["book", "text", "novel", "author", "책", "도서", "저서", "글", "문학", "작가"],
        "Music/Recordings": ["music", "audio", "song", "recording", "음악", "음원", "노래", "오디오", "가수"],
        "Visual Art": ["image", "art", "picture", "photo", "drawing", "painting", "이미지", "그림", "사진", "미술", "예술", "작품"],
        "Video/Film": ["video", "movie", "film", "youtube", "비디오", "영상", "영화", "유튜브"],
        "Voice/Likeness": ["voice", "face", "likeness", "biometric", "목소리", "얼굴", "초상", "음성"],
        "News": ["news", "article", "journalism", "뉴스", "기사", "언론"],
        "Publishers": ["publish", "publisher", "press", "출판", "신문사"],
        "Code/Software": ["code", "software", "programming", "github", "코드", "소프트웨어", "프로그래밍", "깃허브"]
    },
    'claim': {
        "Direct copyright": ["direct", "copyright infringement", "저작권 침해", "복제", "무단 사용", "무단 수집"],
        "Vicarious infringement": ["vicarious", "대위"],
        "Contributory infringement": ["contributory", "기여", "방조"],
        "Inducement": ["inducement", "유도", "권장"],
        "DMCA": ["dmca", "digital millennium", "저작권 보호"],
        "Latham Act": ["latham", "lanham", "상표", "부정경쟁"],
        "Sate law claims": ["state law", "common law", "주법", "관습법", "불공정", "퍼블리시티"]
    }
};

const CATEGORY_ICONS = {
    "Authors/Books": "📚",
    "Music/Recordings": "🎵",
    "Visual Art": "🎨",
    "Video/Film": "🎬",
    "Voice/Likeness": "👤",
    "News": "📰",
    "Publishers": "🏢",
    "Code/Software": "💻",
    "Other": "📦"
};

const FULL_NAMES = {
    // US States
    'AL': 'Alabama', 'AK': 'Alaska', 'AZ': 'Arizona', 'AR': 'Arkansas', 'CA': 'California',
    'CO': 'Colorado', 'CT': 'Connecticut', 'DE': 'Delaware', 'FL': 'Florida', 'GA': 'Georgia',
    'HI': 'Hawaii', 'ID': 'Idaho', 'IL': 'Illinois', 'IN': 'Indiana', 'IA': 'Iowa',
    'KS': 'Kansas', 'KY': 'Kentucky', 'LA': 'Louisiana', 'ME': 'Maine', 'MD': 'Maryland',
    'MA': 'Massachusetts', 'MI': 'Michigan', 'MN': 'Minnesota', 'MS': 'Mississippi', 'MO': 'Missouri',
    'MT': 'Montana', 'NE': 'Nebraska', 'NV': 'Nevada', 'NH': 'New Hampshire', 'NJ': 'New Jersey',
    'NM': 'New Mexico', 'NY': 'New York', 'NC': 'North Carolina', 'ND': 'North Dakota', 'OH': 'Ohio',
    'OK': 'Oklahoma', 'OR': 'Oregon', 'PA': 'Pennsylvania', 'RI': 'Rhode Island', 'SC': 'South Carolina',
    'SD': 'South Dakota', 'TN': 'Tennessee', 'TX': 'Texas', 'UT': 'Utah', 'VT': 'Vermont',
    'VA': 'Virginia', 'WA': 'Washington', 'WV': 'West Virginia', 'WI': 'Wisconsin', 'WY': 'Wyoming',
    'DC': 'District of Columbia',
    
    // Global Countries (ISO 3166-1 alpha-2)
    'af': 'Afghanistan', 'al': 'Albania', 'dz': 'Algeria', 'ad': 'Andorra', 'ao': 'Angola',
    'ag': 'Antigua and Barbuda', 'ar': 'Argentina', 'am': 'Armenia', 'au': 'Australia', 'at': 'Austria',
    'az': 'Azerbaijan', 'bs': 'Bahamas', 'bh': 'Bahrain', 'bd': 'Bangladesh', 'bb': 'Barbados',
    'by': 'Belarus', 'be': 'Belgium', 'bz': 'Belize', 'bj': 'Benin', 'bt': 'Bhutan',
    'bo': 'Bolivia', 'ba': 'Bosnia and Herzegovina', 'bw': 'Botswana', 'br': 'Brazil', 'bn': 'Brunei',
    'bg': 'Bulgaria', 'bf': 'Burkina Faso', 'bi': 'Burundi', 'kh': 'Cambodia', 'cm': 'Cameroon',
    'ca': 'Canada', 'cv': 'Cape Verde', 'cf': 'Central African Republic', 'td': 'Chad', 'cl': 'Chile',
    'cn': 'China', 'co': 'Colombia', 'km': 'Comoros', 'cg': 'Congo', 'cd': 'DR Congo',
    'cr': 'Costa Rica', 'hr': 'Croatia', 'cu': 'Cuba', 'cy': 'Cyprus', 'cz': 'Czech Republic',
    'dk': 'Denmark', 'dj': 'Djibouti', 'dm': 'Dominica', 'do': 'Dominican Republic', 'ec': 'Ecuador',
    'eg': 'Egypt', 'sv': 'El Salvador', 'gq': 'Equatorial Guinea', 'er': 'Eritrea', 'ee': 'Estonia',
    'et': 'Ethiopia', 'fj': 'Fiji', 'fi': 'Finland', 'fr': 'France', 'ga': 'Gabon',
    'gm': 'Gambia', 'ge': 'Georgia', 'de': 'Germany', 'gh': 'Ghana', 'gr': 'Greece',
    'gd': 'Grenada', 'gt': 'Guatemala', 'gn': 'Guinea', 'gw': 'Guinea-Bissau', 'gy': 'Guyana',
    'ht': 'Haiti', 'hn': 'Honduras', 'hu': 'Hungary', 'is': 'Iceland', 'in': 'India',
    'id': 'Indonesia', 'ir': 'Iran', 'iq': 'Iraq', 'ie': 'Ireland', 'il': 'Israel',
    'it': 'Italy', 'jm': 'Jamaica', 'jp': 'Japan', 'jo': 'Jordan', 'kz': 'Kazakhstan',
    'ke': 'Kenya', 'ki': 'Kiribati', 'kp': 'North Korea', 'kr': 'South Korea', 'kw': 'Kuwait',
    'kg': 'Kyrgyzstan', 'la': 'Laos', 'lv': 'Latvia', 'lb': 'Lebanon', 'ls': 'Lesotho',
    'lr': 'Liberia', 'ly': 'Libya', 'li': 'Liechtenstein', 'lt': 'Lithuania', 'lu': 'Luxembourg',
    'mg': 'Madagascar', 'mw': 'Malawi', 'my': 'Malaysia', 'mv': 'Maldives', 'ml': 'Mali',
    'mt': 'Malta', 'mh': 'Marshall Islands', 'mr': 'Mauritania', 'mu': 'Mauritius', 'mx': 'Mexico',
    'fm': 'Micronesia', 'md': 'Moldova', 'mc': 'Monaco', 'mn': 'Mongolia', 'me': 'Montenegro',
    'ma': 'Morocco', 'mz': 'Mozambique', 'mm': 'Myanmar', 'na': 'Namibia', 'nr': 'Nauru',
    'np': 'Nepal', 'nl': 'Netherlands', 'nz': 'New Zealand', 'ni': 'Nicaragua', 'ne': 'Niger',
    'ng': 'Nigeria', 'mk': 'North Macedonia', 'no': 'Norway', 'om': 'Oman', 'pk': 'Pakistan',
    'pw': 'Palau', 'pa': 'Panama', 'pg': 'Papua New Guinea', 'py': 'Paraguay', 'pe': 'Peru',
    'ph': 'Philippines', 'pl': 'Poland', 'pt': 'Portugal', 'qa': 'Qatar', 'ro': 'Romania',
    'ru': 'Russia', 'rw': 'Rwanda', 'kn': 'Saint Kitts and Nevis', 'lc': 'Saint Lucia', 'vc': 'Saint Vincent and the Grenadines',
    'ws': 'Samoa', 'sm': 'San Marino', 'st': 'Sao Tome and Principe', 'sa': 'Saudi Arabia', 'sn': 'Senegal',
    'rs': 'Serbia', 'sc': 'Seychelles', 'sl': 'Sierra Leone', 'sg': 'Singapore', 'sk': 'Slovakia',
    'si': 'Slovenia', 'sb': 'Solomon Islands', 'so': 'Somalia', 'za': 'South Africa', 'ss': 'South Sudan',
    'es': 'Spain', 'lk': 'Sri Lanka', 'sd': 'Sudan', 'sr': 'Suriname', 'se': 'Sweden',
    'ch': 'Switzerland', 'sy': 'Syria', 'tw': 'Taiwan', 'tj': 'Tajikistan', 'tz': 'Tanzania',
    'th': 'Thailand', 'tl': 'Timor-Leste', 'tg': 'Togo', 'to': 'Tonga', 'tt': 'Trinidad and Tobago',
    'tn': 'Tunisia', 'tr': 'Turkey', 'tm': 'Turkmenistan', 'tv': 'Tuvalu', 'ug': 'Uganda',
    'ua': 'Ukraine', 'ae': 'United Arab Emirates', 'gb': 'United Kingdom', 'us': 'United States', 'uy': 'Uruguay',
    'uz': 'Uzbekistan', 'vu': 'Vanuatu', 've': 'Venezuela', 'vn': 'Vietnam', 'ye': 'Yemen',
    'zm': 'Zambia', 'zw': 'Zimbabwe', 'hk': 'Hong Kong', 'mo': 'Macau', 'pr': 'Puerto Rico'
};


let allCases = [];
let currentFilteredCases = [];
let currentVisibleCases = [];

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Core UI Setup (Priority)
    initMobileMenu();
    initMapControls();

    // 2. World Map (External SVG)
    try {
        await loadWorldMap();
        initWorldLabels();
    } catch (err) {
        console.error("World map initialization failed:", err);
    }

    // 3. Data Initialization
    try {
        await initApp();
    } catch (err) {
        console.error("Application initialization failed:", err);
    }
    
    // 4. US labels & Initial Refresh
    setTimeout(() => {
        try {
            initUSLabels();
            refreshVisualization();
        } catch (e) {}
    }, 200);
});

// Helper to trigger visualization refresh without re-fetching data
function refreshVisualization() {
    if (allCases.length > 0) {
        const checkboxes = document.querySelectorAll('#status-dropdown input[type="checkbox"]');
        const selectedStatuses = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);
        updateVisualization(allCases, selectedStatuses);
    }
}


async function loadWorldMap() {
    try {
        const response = await fetch('/image/world_map.svg');
        const text = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(text, "image/svg+xml");
        const pathsGroup = xmlDoc.querySelector('g');
        const container = document.getElementById('world-paths');
        
        if (container && pathsGroup) {
            // Transfer paths and preserve IDs
            Array.from(pathsGroup.children).forEach(child => {
                const clone = child.cloneNode(true);
                // Standardize class for styling
                if (clone.tagName === 'path') {
                    clone.classList.add('state-path', 'country');
                } else if (clone.tagName === 'g') {
                    clone.classList.add('state-path', 'country');
                    clone.querySelectorAll('path').forEach(p => p.classList.add('state-path', 'country'));
                }
                container.appendChild(clone);
            });
        }
    } catch (err) {
        console.error("Failed to load world map:", err);
    }
}


function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const controls = document.querySelector('.controls');
    if (toggle && controls) {
        toggle.onclick = (e) => {
            e.stopPropagation();
            controls.classList.toggle('show');
        };
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!controls.contains(e.target) && !toggle.contains(e.target)) {
                controls.classList.remove('show');
            }
        });
    }
}

async function initApp() {
    await populateFileList();
    
    // Auto-visualize on initial load
    await handleVisualize();

    
    // Search Functionality
    const searchInput = document.getElementById('case-search');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            refreshVisualization();
        });
    }


    const toggleBtn = document.getElementById('status-toggle-btn');
    const dropdown = document.getElementById('status-dropdown');
    
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && e.target !== toggleBtn) {
            dropdown.classList.remove('show');
        }
    });

    const checkboxes = dropdown.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateToggleBtnText);
    });

    document.getElementById('visualize-btn').addEventListener('click', handleVisualize);
    document.getElementById('country-select').addEventListener('change', handleVisualize);

    // Language Selection Logic
    let currentLang = localStorage.getItem('dashboard-lang') || 'ko';
    const langSelect = document.getElementById('lang-select');

    const setLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('dashboard-lang', lang);
        if (langSelect) langSelect.value = lang;

        // Update static elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (TRANSLATIONS[lang][key]) {
                el.textContent = TRANSLATIONS[lang][key];
            }
        });

        // Update elements with data-i18n-before
        document.querySelectorAll('[data-i18n-before]').forEach(el => {
            const key = el.getAttribute('data-i18n-before');
            if (TRANSLATIONS[lang][key]) {
                // Preserving child elements like counts, but updating the pseudo-label
                // Actually easier to handle in CSS or with specific spans
                // For total-count, it's a specific case
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (TRANSLATIONS[lang][key]) {
                el.placeholder = TRANSLATIONS[lang][key];
            }
        });

        // Refresh UI components that use currentLang
        updateToggleBtnText();
        refreshVisualization();
    };

    if (langSelect) {
        langSelect.addEventListener('change', (e) => setLanguage(e.target.value));
    }
    setLanguage(currentLang);

    // Theme Selection Logic
    const themeSelect = document.getElementById('theme-select');
    const savedTheme = localStorage.getItem('dashboard-theme') || 'illustration';
    
    const applyTheme = (theme) => {
        const themes = ['theme-professional', 'theme-pet', 'theme-illustration', 'theme-fashion', 'theme-ux', 'theme-model', 'theme-blue', 'theme-black', 'theme-orange', 'theme-green', 'theme-purple'];
        themes.forEach(t => document.body.classList.remove(t));
        if (theme !== 'none') {
            document.body.classList.add(`theme-${theme}`);
        }
        localStorage.setItem('dashboard-theme', theme);
        if (themeSelect) themeSelect.value = theme;
    };

    if (themeSelect) {
        themeSelect.addEventListener('change', (e) => applyTheme(e.target.value));
        applyTheme(savedTheme);
    }
    
    

    // Dataset Search Logic
    const datasetSearchBtn = document.getElementById("dataset-search-btn");
    const datasetSearchModal = document.getElementById("dataset-search-modal");
    const executeDatasetSearchBtn = document.getElementById("execute-dataset-search");
    const datasetQueryInput = document.getElementById("dataset-query-input");
    const datasetSearchResults = document.getElementById("dataset-search-results");

    if (datasetSearchBtn && datasetSearchModal) {
        datasetSearchBtn.onclick = () => {
            datasetSearchModal.style.display = "flex";
            datasetQueryInput.focus();
        };
        
        const performSearch = () => {
            const query = datasetQueryInput.value.trim().toLowerCase();
            if (!query) {
                datasetSearchResults.innerHTML = "<p class='empty-msg'>데이터셋 이름을 입력해주세요.</p>";
                return;
            }
            
            if (!allCases || allCases.length === 0) {
                datasetSearchResults.innerHTML = "<p class='empty-msg'>데이터가 로드되지 않았습니다. 지도를 먼저 갱신해주세요.</p>";
                return;
            }
            
            const filtered = allCases.filter(c => {
                const targetData = (c.target_data || "").toLowerCase();
                return targetData.includes(query);
            });
            
            if (filtered.length === 0) {
                datasetSearchResults.innerHTML = `<p class="empty-msg">"${query}"와(과) 관련된 소송 건을 찾을 수 없습니다.</p>`;
                return;
            }
            
            datasetSearchResults.innerHTML = "";
            filtered.forEach(c => {
                const item = document.createElement("div");
                item.className = "modal-case-item";
                item.innerHTML = `
                    <h4>${c.case_name || "Untitled Case"}</h4>
                    <div class="modal-case-meta">
                        <span>📅 ${c.file_date || "Unknown"}</span>
                        <span>📍 ${c.court || "Unknown"}</span>
                        <span>📦 대상: ${c.target_data || "Unknown"}</span>
                    </div>
                `;
                item.onclick = () => {
                    datasetSearchModal.style.display = "none";
                    showCaseDetail(c);
                };
                datasetSearchResults.appendChild(item);
            });
        };

        executeDatasetSearchBtn.onclick = performSearch;
        datasetQueryInput.onkeypress = (e) => { if (e.key === "Enter") performSearch(); };
    }

    // Initial UI state
    updateToggleBtnText();

    // Report Modal Logic
    const reportMenuBtn = document.getElementById('report-menu-btn');
    const reportModal = document.getElementById('report-modal');
    const closeReportBtn = document.getElementById('close-report-btn');
    const generateReportBtn = document.getElementById('generate-report-btn');
    const downloadDocxBtn = document.getElementById('download-docx-btn');
    const reportResultContainer = document.getElementById('report-result-container');

    // Set default month to current
    const monthInput = document.getElementById('report-month-input');
    if (monthInput) {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        monthInput.value = `${year}-${month}`;
    }

    if (reportMenuBtn && reportModal && closeReportBtn) {
        reportMenuBtn.onclick = () => {
            const pw = prompt("이 메뉴는 접근이 제한되어 있습니다. 암호를 입력해주세요.");
            if (pw !== "2848") {
                if (pw !== null) alert("암호가 일치하지 않습니다.");
                return;
            }
            reportModal.style.display = 'flex';
            reportResultContainer.style.display = 'none';
            downloadDocxBtn.style.display = 'none';
        };
        closeReportBtn.onclick = () => reportModal.style.display = 'none';
        
        generateReportBtn.onclick = async () => {
            const type = document.getElementById('report-type-select').value;
            const month = document.getElementById('report-month-input').value;
            const fileName = document.getElementById('csv-select').value;
            
            generateReportBtn.innerHTML = '<span class="loader"></span> AI 분석 중...';
            generateReportBtn.disabled = true;
            
            try {
                const response = await fetch('/api/report/generate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type, month, file_name: fileName })
                });
                
                const result = await response.json();
                
                if (!response.ok) {
                    const errorMsg = result.detail || "보고서 생성 실패";
                    throw new Error(errorMsg);
                }
                
                reportResultContainer.innerHTML = marked.parse(result.report);
                reportResultContainer.style.display = 'block';
                downloadDocxBtn.style.display = 'block';
                
                // Store report content for download
                downloadDocxBtn.onclick = () => downloadReportAsDocx(result.report, `${month}_Litigation_Report`);
                
            } catch (err) {
                console.error("Report Generation Error:", err);
                alert(`⚠️ 오류 발생: ${err.message}\n\n도움말: 만약 API Key 관련 오류라면, README.md의 'Gemini AI 설정' 가이드를 참고하여 환경변수를 등록해 주세요.`);
                reportResultContainer.innerHTML = `<div class="error-box"><h3>Report Generation Error</h3><p>${err.message}</p><p>도움말: 서버 실행 시 <code>GEMINI_API_KEY</code> 환경변수가 올바르게 설정되었는지 확인해 주세요.</p></div>`;
                reportResultContainer.style.display = 'block';
            } finally {
                generateReportBtn.innerHTML = '🚀 보고서 생성 시작';
                generateReportBtn.disabled = false;
            }
        };
    }

    // Documentation Modal Logic (User Guide & API Manual)
    const helpBtn = document.getElementById('help-btn');
    const apiBtn = document.getElementById('api-guide-btn');
    const helpModal = document.getElementById('help-modal');
    const closeHelpBtn = document.getElementById('close-help-btn');
    const helpContentPlaceholder = document.getElementById('help-content-placeholder');
    const modalTitle = helpModal ? helpModal.querySelector('h2') : null;
    
    async function openDocModal(type) {
        const lang = localStorage.getItem('dashboard-lang') || 'ko';
        if (helpModal) helpModal.style.display = 'flex';
        if (helpContentPlaceholder) {
            helpContentPlaceholder.innerHTML = '<p><span class="loader"></span> Loading documentation...</p>';
            try {
                let filePath = type === 'api' ? '/doc/api_guide.md' : '/doc/user_guide.md';
                if (lang === 'en') {
                    filePath = filePath.replace('.md', '_en.md');
                }

                if (modalTitle) {
                    if (type === 'api') {
                        modalTitle.innerText = TRANSLATIONS[lang].btn_api_manual;
                    } else {
                        modalTitle.innerText = TRANSLATIONS[lang].btn_user_guide;
                    }
                }
                
                const response = await fetch(filePath);
                if (!response.ok) throw new Error("Documentation file not found.");
                let markdown = await response.text();
                
                // Add a link to Swagger if it's the API manual
                if (type === 'api') {
                    const tipTitle = lang === 'ko' ? '대화형 Swagger UI' : 'Interactive Swagger UI';
                    const tipText = lang === 'ko' ? '모든 API를 직접 테스트해 볼 수 있습니다' : 'You can test all APIs directly';
                    markdown = `> [!TIP]\n> **${tipTitle}**: ${tipText} [${window.location.origin}/docs](${window.location.origin}/docs)\n\n` + markdown;
                }
                
                helpContentPlaceholder.innerHTML = marked.parse(markdown);
            } catch (err) {
                helpContentPlaceholder.innerHTML = `<p class="error-msg">Failed to load document: ${err.message}</p>`;
            }
        }
    }

    if (helpBtn) helpBtn.onclick = () => openDocModal('user');
    if (apiBtn) apiBtn.onclick = () => openDocModal('api');
    if (closeHelpBtn) closeHelpBtn.onclick = () => helpModal.style.display = 'none';

    // Consolidated Modal Background Click Handler
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.style.display = 'none';
        }
    });

    // Statistics Page Logic
    const statsMenuBtn = document.getElementById('stats-menu-btn');
    const statsContainer = document.getElementById('stats-container');
    const statsCloseBtn = document.getElementById('stats-close-btn');
    const mapViewport = document.getElementById('map-viewport');
    const sidebar = document.querySelector('.sidebar');
    const statusDisplay = document.getElementById('status-display');

    if (statsMenuBtn && statsContainer && statsCloseBtn) {
        statsMenuBtn.onclick = async () => {
            // Hide Map & Sidebar, Show Stats
            mapViewport.style.display = 'none';
            sidebar.style.display = 'none';
            statusDisplay.style.display = 'none';
            if (document.querySelector('.world-summary-container')) {
                document.querySelector('.world-summary-container').style.display = 'none';
            }
            statsContainer.style.display = 'block';
            
            await loadStatistics();
        };
        
        statsCloseBtn.onclick = () => {
            ensureMapView();
            refreshVisualization();
        };
    }

    // Case Detail View Back Button
    const detailBackBtn = document.getElementById('detail-back-btn');
    const caseDetailView = document.getElementById('case-detail-view');
    const summaryContainer = document.getElementById('map-summary-container');

    if (detailBackBtn && caseDetailView && mapViewport) {
        detailBackBtn.onclick = () => {
            caseDetailView.style.display = 'none';
            mapViewport.style.display = 'block';
            statusDisplay.style.display = 'block';
            if (summaryContainer && summaryContainer.getAttribute('data-visible') === 'true') {
                summaryContainer.style.display = 'block';
            }
            // Clear selection highlight in sidebar
            document.querySelectorAll('.case-item').forEach(el => el.classList.remove('selected'));
        };
    }

    // Attempt an initial visualize if values are set

}

async function downloadReportAsDocx(content, title) {
    try {
        const response = await fetch('/api/report/download', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content, title })
        });
        
        if (!response.ok) throw new Error("다운로드 실패");
        
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title}.docx`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
    } catch (err) {
        alert(err.message);
    }
}

async function loadStatistics() {
    const fileName = document.getElementById('csv-select').value;
    const url = fileName ? `/api/statistics?file_name=${fileName}` : '/api/statistics';
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("통계 데이터 로드 실패");
        const stats = await response.json();
        
        renderStatsCard('stats-by-claim', stats.claim);
        renderStatsCard('stats-by-defendant', stats.defendant);
        renderStatsCard('stats-by-country', stats.country);
        renderStatsCard('stats-by-decision', stats.decision);
        renderStatsCard('stats-by-data', stats.target_data);
        
    } catch (err) {
        console.error(err);
    }
}

function renderStatsCard(containerId, statsObj) {
    const card = document.getElementById(containerId);
    if (!card) return;
    const container = card.querySelector('.stats-content');
    const header = card.querySelector('h3');
    if (!container || !header) return;
    
    const data = statsObj.data || {};
    const total = statsObj.total || 0;
    const categoryCount = Object.keys(data).length;

    // Map container ID to internal type
    const typeMap = {
        'stats-by-claim': 'claim',
        'stats-by-defendant': 'defendant',
        'stats-by-country': 'country',
        'stats-by-decision': 'decision',
        'stats-by-data': 'target_data'
    };
    const type = typeMap[containerId];

    // Update Header with counts (e.g., 1. By Claim (청구 내용): 137건 (카테고리 개수: 8개))
    const currentTitle = header.textContent;
    const baseTitle = currentTitle.includes(':') ? currentTitle.split(':')[0] : currentTitle;
    header.textContent = `${baseTitle}: ${total}건 (카테고리 개수: ${categoryCount}개)`;
    
    if (!data || categoryCount === 0) {
        container.innerHTML = '<p class="empty-msg">No data available</p>';
        return;
    }
    
    const max = Math.max(...Object.values(data));
    let html = '<table class="stats-table"><thead><tr><th>Item</th><th>Count</th></tr></thead><tbody>';
    
    for (const [key, val] of Object.entries(data)) {
        const percentage = (val / max) * 100;
        // Escape the key string for use in onclick
        const escapedKey = key.replace(/'/g, "\\'");
        html += `
            <tr>
                <td>
                    <div style="margin-bottom: 4px;">${key}</div>
                    <div class="stats-bar-bg"><div class="stats-bar-fill" style="width: ${percentage}%"></div></div>
                </td>
                <td style="font-weight: 700; vertical-align: top; padding-top: 12px; white-space: nowrap;">
                    <a href="javascript:void(0)" class="stats-count-link" onclick="showCategoryCases('${type}', '${escapedKey}')">${val}</a>
                </td>
            </tr>
        `;
    }
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

/**
 * Filter and show cases belonging to a specific statistics category
 */
function showCategoryCases(type, itemName) {
    if (!allCases || allCases.length === 0) {
        alert("No data loaded. Please refresh the map first.");
        return;
    }

    let filtered = [];

    // Local categorization logic matching backend/main.py
    filtered = allCases.filter(c => {
        if (type === 'claim') {
            const val = (c.reason || "").toLowerCase();
            if (itemName === '기타') {
                const isMatched = Object.values(CATEGORY_KEYWORDS.claim).some(keywords => 
                    keywords.some(kw => val.includes(kw.toLowerCase()))
                );
                return !isMatched && val !== "";
            }
            const keywords = CATEGORY_KEYWORDS.claim[itemName];
            return keywords && keywords.some(kw => val.includes(kw.toLowerCase()));
        } 
        
        if (type === 'target_data') {
            const val = (c.target_data || "").toLowerCase();
            if (itemName === 'Other') {
                const isMatched = Object.values(CATEGORY_KEYWORDS.target_data).some(keywords => 
                    keywords.some(kw => val.includes(kw.toLowerCase()))
                );
                return !isMatched && val !== "";
            }
            const keywords = CATEGORY_KEYWORDS.target_data[itemName];
            return keywords && keywords.some(kw => val.includes(kw.toLowerCase()));
        }

        if (type === 'defendant') {
            const val = (c.defendant || "").toLowerCase();
            if (itemName === '기타') return false; // Hard to filter '기타' without the full top list
            // Simple check: does the defendant column contain the item name?
            // (Handling "et al" removal is implicit if the item name is clean)
            return val.includes(itemName.toLowerCase());
        }

        if (type === 'country') {
            const val = (c.country || "").toLowerCase();
            return val === itemName.toLowerCase() || (itemName === '미국' && val === 'us') || (itemName === '한국' && val === 'kr');
        }

        if (type === 'decision') {
            const val = (c.status || "").toLowerCase();
            return val === itemName.toLowerCase();
        }

        return false;
    });

    if (filtered.length === 0) {
        alert("Could not find matching cases for " + itemName);
        return;
    }

    // Display in Modal instead of Sidebar
    const modal = document.getElementById('case-list-modal');
    const title = document.getElementById('modal-list-title');
    const content = document.getElementById('modal-list-content');

    if (modal && title && content) {
        title.textContent = `${itemName} (${filtered.length}건)`;
        content.innerHTML = '';
        
        filtered.forEach(c => {
            const item = document.createElement('div');
            item.className = 'modal-case-item';
            item.innerHTML = `
                <h4>${c.case_name || 'Untitled Case'}</h4>
                <div class="modal-case-meta">
                    <span>📅 ${c.file_date || 'Unknown'}</span>
                    <span>📍 ${c.court || 'Unknown'}</span>
                    <span>⚖️ ${c.status || 'Unknown'}</span>
                </div>
            `;
            item.onclick = () => {
                modal.style.display = 'none'; // Close list
                showCaseDetail(c); // Show detail modal
            };
            content.appendChild(item);
        });
        
        modal.style.display = 'flex';
    }
}

function updateToggleBtnText() {
    const checkboxes = document.querySelectorAll('#status-dropdown input[type="checkbox"]');
    const selected = Array.from(checkboxes).filter(cb => cb.checked).map(cb => {
        const text = cb.nextElementSibling.textContent;
        return text.split('(')[0].trim();
    });

    const btn = document.getElementById('status-toggle-btn');
    const lang = localStorage.getItem('dashboard-lang') || 'ko';
    
    if (selected.length === 0) {
        btn.textContent = lang === 'ko' ? "진행상태: 선택 없음" : "Status: None selected";
    } else if (selected.length === checkboxes.length) {
        btn.textContent = TRANSLATIONS[lang].status_all;
    } else {
        const text = lang === 'ko' ? `진행상태: ${selected[0]}${selected.length > 1 ? ' 외 ' + (selected.length - 1) : ''}` 
                                  : `Status: ${selected[0]}${selected.length > 1 ? ' & ' + (selected.length - 1) + ' more' : ''}`;
        btn.textContent = text;
    }
}

async function populateFileList() {
    try {
        const response = await fetch('/api/files');
        if (!response.ok) throw new Error("Failed to fetch files");
        const files = await response.json();
        const select = document.getElementById('csv-select');
        
        if (files.length > 0) {
            select.innerHTML = ""; // 기존의 "Select Dataset..." 안내 문구 제거
            files.forEach((file, index) => {
                const option = document.createElement('option');
                option.value = file;
                option.textContent = file;
                if (index === 0) option.selected = true; // 최신 파일을 기본 선택
                select.appendChild(option);
            });
            // Ensure the value is set to the first file
            select.value = files[0];
        } else {
            console.warn("No CSV files found in /api/files");
        }

    } catch (err) {
        console.error("Failed to load file list:", err);
    }
}

async function handleVisualize() {
    const fileName = document.getElementById('csv-select').value;
    const checkboxes = document.querySelectorAll('#status-dropdown input[type="checkbox"]');
    const selectedStatuses = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);
    
    if (selectedStatuses.length === 0) {
        alert("적어도 하나의 진행상태를 선택해주세요.");
        return;
    }

    const url = fileName ? `/api/cases?file_name=${fileName}` : '/api/cases';
    
    const btn = document.getElementById('visualize-btn');
    const originalText = btn.textContent;
    const lang = localStorage.getItem('dashboard-lang') || 'ko';
    btn.innerHTML = `<span class="loader"></span> ${lang === 'ko' ? '갱신 중...' : 'Updating...'}`;
    btn.disabled = true;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            const errBody = await response.json();
            throw new Error(errBody.detail || "Server error");
        }
        
        const result = await response.json();
        allCases = result.data || [];
        
        updateVisualization(allCases, selectedStatuses);
    } catch (err) {
        console.error("Error fetching case data:", err);
        alert("Failed to load data: " + err.message);
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

function updateVisualization(cases, selectedStatuses) {
    if (!cases || !Array.isArray(cases)) {
        console.error("Invalid cases data", cases);
        return;
    }

    // Automatically switch back to map view if we are in Statistics or Detail view
    ensureMapView();

    const countryType = document.getElementById('country-select').value;
    
    // Update the dropdown counts based on the current region view
    updateStatusFilterCounts(cases, countryType);

    const filtered = cases.filter(c => {

        if (!c.status) return false;
        const key = getStatusKey(c.status);
        return selectedStatuses.includes(key);
    });


    // Store globally for search filtering
    currentFilteredCases = filtered;

    const stats = {};

    let maxCount = 0;

    // Calculate global metrics for metrics display
    const worldTotal = filtered.length;
    const usaCases = filtered.filter(c => {
        const country = (c.country || "").trim().toLowerCase();
        return country === 'us' || country === '미국' || country === 'usa';
    });
    const usaCount = usaCases.length;

    // 2. Further filter/group for visualization based on view (USA/World)
    let displaySet = (countryType === 'US') ? usaCases : filtered;

    // Apply Search Query filtering to the map view as well
    const searchInput = document.getElementById('case-search');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    if (query) {
        displaySet = displaySet.filter(c => {
            const name = (c.case_name || '').toLowerCase();
            const court = (c.court || '').toLowerCase();
            const status = (c.status || '').toLowerCase();
            const country = (c.country || '').toLowerCase();
            return name.includes(query) || court.includes(query) || status.includes(query) || country.includes(query);
        });
    }

    displaySet.forEach(c => {

        const id = extractLocation(c, countryType);
        if (id) {
            stats[id] = stats[id] || [];
            stats[id].push(c);
            maxCount = Math.max(maxCount, stats[id].length);
        }
    });

    // 3. Render all components
    currentVisibleCases = displaySet;
    renderStats(displaySet.length, selectedStatuses, countryType, worldTotal, usaCount, displaySet);
    toggleMapDisplay(countryType);
    renderMap(stats, countryType);
    renderSidebar(displaySet);
    renderSummaryTable(stats, displaySet.length, countryType);
}

function renderSidebar(cases, customTitle) {
    const list = document.getElementById('litigation-list');
    const title = document.getElementById('list-title');
    const searchInput = document.getElementById('case-search');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    if (!list) return;
    
    let displayCases = cases;

    list.innerHTML = "";

    if (title) {
        if (customTitle) {
            title.innerHTML = customTitle;
        } else if (!title.innerHTML.includes('btn-reset-sidebar')) {
            // Only update with generic count if not currently filtered by location/status
            title.textContent = `Case Details (${displayCases.length})`;
        }
    }

    if (displayCases.length === 0) {
        list.innerHTML = `<p class="empty-msg">${query ? 'No cases found for "' + query + '"' : 'No cases match the selected filters.'}</p>`;
        return;
    }

    // Performance optimization: Show first 100 items only
    displayCases.slice(0, 100).forEach((c, index) => {
        const item = document.createElement('div');
        item.className = 'case-item';
        item.style.animationDelay = `${index * 0.03}s`;
        
        const icon = getCaseIcon(c);
        
        item.innerHTML = `
            <div class="case-title">${icon} ${c.case_name || 'Untitled Case'}</div>
            <div class="case-meta">
                <span class="meta-icon">📍</span> ${c.court || 'Unknown Court'}
                <span class="meta-sep">|</span>
                <span class="meta-status">${c.status || 'Status N/A'}</span>
            </div>
        `;
        item.onclick = () => showCaseDetail(c);
        list.appendChild(item);
    });
}

function extractCountry(countryText) {
    if (!countryText) return null;
    return COUNTRY_MAP[countryText] || null;
}

function extractState(courtText) {
    if (!courtText) return null;
    const upper = courtText.toUpperCase();
    
    // 1. Try common court patterns first (e.g. N.D. Cal.)
    // We already have these in STATE_ABBR as 'CAL.', 'N.Y.', etc.
    
    // Priority: Long names first to avoid 'MA' matching 'MAINE' early
    const sortedStates = Object.entries(STATE_ABBR).sort((a, b) => b[0].length - a[0].length);
    
    for (const [fullName, abbr] of sortedStates) {
        // If it's a short 2-letter abbreviation, use word boundaries or specific delimiters
        if (fullName.length <= 3) {
             // Match " CA ", ", CA", "(CA)", " CA," or "CA."
             const regex = new RegExp(`(^|[^A-Z])${fullName.replace('.', '\\.')}([^A-Z]|$)`, 'i');
             if (regex.test(upper)) return abbr;
        } else {
             // For long names, simple include check is usually fine
             if (upper.includes(fullName)) return abbr;
        }
    }

    // Fallback: check if the text itself IS the abbreviation
    if (upper.length === 2 && Object.values(STATE_ABBR).includes(upper)) {
        return upper;
    }

    return null;
}

function renderStats(total, selectedStatuses, selectedCountry, worldTotal, usaCount, currentCases) {
    const badgeContainer = document.getElementById('status-count-badges');
    const shareContainer = document.getElementById('share-info');
    const totalValEl = document.getElementById('total-count-val');
    const lang = localStorage.getItem('dashboard-lang') || 'ko';

    if (totalValEl) totalValEl.textContent = total;
    
    if (shareContainer) {
        if (selectedCountry === 'US' && worldTotal > 0) {
            const share = Math.round((usaCount / worldTotal) * 100);
            shareContainer.textContent = `${TRANSLATIONS[lang].share_info_label} = ${usaCount}/${worldTotal} (${share}%)`;
            shareContainer.style.display = 'block';
        } else {
            shareContainer.style.display = 'none';
        }
    }
    
    // Render Status-wise Badges in Sidebar
    if (badgeContainer && currentCases) {
        badgeContainer.innerHTML = '';
        
        // Count specific statuses found in the data
        const counts = {};
        currentCases.forEach(c => {
            const s = c.status || 'Unknown';
            let group = '기타';
            if (s.includes('준비')) group = '준비 중';
            else if (s.includes('항소')) group = '항소 제기됨';
            else if (s.includes('제기') || s.includes('시작')) group = '소 제기됨';
            else if (s.includes('1심')) group = '1심 진행중';
            else if (s.includes('2심')) group = '2심 진행중';
            else if (s.includes('판결')) group = '판결 선고';
            else if (s.includes('종')) group = '사건 종결';
            
            counts[group] = (counts[group] || 0) + 1;
        });

        const labelToKey = {
            '준비 중': 'ready',
            '소 제기됨': 'started',
            '1심 진행중': 'first',
            '2심 진행중': 'second',
            '판결 선고': 'judgment',
            '항소 제기됨': 'appeal',
            '사건 종결': 'closed'
        };

        const displayOrder = ['준비 중', '소 제기됨', '1심 진행중', '2심 진행중', '판결 선고', '항소 제기됨', '사건 종결'];

        displayOrder.forEach(label => {
            const count = counts[label] || 0;
            const badge = document.createElement('div');
            badge.className = `status-badge-item ${count > 0 ? 'active' : ''}`;
            badge.innerHTML = `
                <span class="label">${label}</span>
                <span class="count">${count}</span>
            `;
            badge.onclick = () => {
                if (count > 0) showStatusCasesModal(label, labelToKey[label]);
            };
            badgeContainer.appendChild(badge);
        });
    }

    const chipsContainer = document.getElementById('active-status-chips');
    if (chipsContainer) {
        chipsContainer.innerHTML = "";
        
        // Define the standard mapping for map-top chips
        const chipMapping = [
            { key: 'ready', label: '준비중' },
            { key: 'started', label: '소 제기됨' },
            { key: 'first', label: '1심 진행중' },
            { key: 'second', label: '2심 진행중' },
            { key: 'judgment', label: '판결 선고' },
            { key: 'appeal', label: '항소 제기됨' },
            { key: 'closed', label: '사건 종결' }
        ];

        // Recalculate counts based on CURRENTly displayed cases (currentCases)
        // to show accurate counts for the current region
        const regionCounts = {};
        currentCases.forEach(c => {
            const key = getStatusKey(c.status);
            regionCounts[key] = (regionCounts[key] || 0) + 1;
        });


        chipMapping.forEach(item => {
            const count = regionCounts[item.key] || 0;
            const chip = document.createElement('span');
            chip.className = 'status-chip';
            // Highlight if this status is currently active in the filter
            if (selectedStatuses.includes(item.key)) {
                chip.classList.add('active');
            }
            chip.textContent = `${item.label}(${count})`;
            
            if (count > 0) {
                chip.style.cursor = 'pointer';
                chip.onclick = () => showStatusCasesModal(item.label, item.key);
            }
            
            chipsContainer.appendChild(chip);
        });
    }
}

function initLabels() {
    // This function is now just a fallback or convenience
    initUSLabels();
    initWorldLabels();
}


function initUSLabels() {
    const usMap = document.getElementById('us-map');
    if (!usMap) return;
    
    const labelGroup = document.getElementById('state-labels');
    if (!labelGroup) return;
    
    // Force temporary display to get correct BBox coordinates if map is hidden
    const wasHidden = usMap.style.display === 'none';
    if (wasHidden) usMap.style.display = 'block';
    
    labelGroup.innerHTML = '';
    
    const adjustments = {
        'FL': { dx: 3, dy: 1 }, 'MI': { dx: 1, dy: 2 }, 'LA': { dx: -1, dy: 0 },
        'CA': { dx: -1, dy: 0 }, 'AK': { dx: 0, dy: -2 }, 'HI': { dx: 0, dy: -2 },
        'NJ': { dx: 1, dy: 0 }, 'MD': { dx: 1, dy: 0 }, 'MA': { dx: 1, dy: -1 },
        'VT': { dx: 0, dy: -1 }, 'NH': { dx: 1, dy: 1 }, 'ME': { dx: 2, dy: 0 }
    };

    document.querySelectorAll('#us-map .state-path').forEach(path => {
        const id = path.id;
        if (!id || id.length !== 2) return;

        const bbox = path.getBBox();
        if (bbox.width === 0) return; // Skip if still zero

        let x = bbox.x + bbox.width / 2;
        let y = bbox.y + bbox.height / 2;

        if (id === 'DC') {
            x = 148.5; y = 62.5;
        }

        if (adjustments[id]) {
            x += adjustments[id].dx;
            y += adjustments[id].dy;
        }

        createLabel(labelGroup, x, y, id, 'state-label us-label', '');
    });

    if (wasHidden) usMap.style.display = 'none';
}

function initWorldLabels() {
    const worldMap = document.getElementById('world-map');
    if (!worldMap) return;

    const labelGroup = document.getElementById('world-labels');
    if (!labelGroup) return;

    const wasHidden = worldMap.style.display === 'none';
    if (wasHidden) worldMap.style.display = 'block';

    labelGroup.innerHTML = '';

    const countryPaths = new Map();
    
    // Systemic offsets for world map coordinates (x, y)
    const WORLD_OFFSETS = {
        'us': { dx: 15, dy: 10 },
        'ca': { dx: 0, dy: 15 },
        'fr': { dx: 0, dy: -5 },
        'uk': { dx: -5, dy: -5 },
        'de': { dx: 0, dy: -5 },
        'it': { dx: 0, dy: 2 },
        'ru': { dx: 0, dy: 10 },
        'cn': { dx: 0, dy: 10 },
        'au': { dx: 0, dy: 5 },
        'br': { dx: 0, dy: 5 }
    };

    document.querySelectorAll('#world-paths .state-path').forEach(el => {
        const id = el.id || (el.parentElement && el.parentElement.id);
        if (!id || id.length > 3) return;

        let targetEl = el;
        if (el.tagName === 'g') {
            const mainland = el.querySelector('.mainland');
            if (mainland) {
                targetEl = mainland;
            } else {
                let maxArea = -1;
                el.querySelectorAll('path').forEach(p => {
                    const b = p.getBBox();
                    const a = b.width * b.height;
                    if (a > maxArea) {
                        maxArea = a;
                        targetEl = p;
                    }
                });
            }
        }

        let bbox;
        try {
            bbox = targetEl.getBBox();
        } catch(e) {
            return;
        }
        
        if (bbox.width === 0) return;

        const area = bbox.width * bbox.height;
        if (!countryPaths.has(id) || area > countryPaths.get(id).area) {
            countryPaths.set(id, { bbox, area });
        }
    });

    countryPaths.forEach((data, id) => {
        const { bbox } = data;
        let x = bbox.x + bbox.width / 2;
        let y = bbox.y + bbox.height / 2;

        const offset = WORLD_OFFSETS[id.toLowerCase()];
        if (offset) {
            x += offset.dx;
            y += offset.dy;
        }

        createLabel(labelGroup, x, y, id, 'state-label world-label', '');
    });

    if (wasHidden) worldMap.style.display = 'none';
}

function createLabel(group, x, y, id, className, textContent) {
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', x);
    text.setAttribute('y', y);
    text.setAttribute('class', className);
    text.setAttribute('data-loc', id);
    text.setAttribute('dominant-baseline', 'middle');
    text.textContent = textContent;
    group.appendChild(text);
    return text;
}


function renderMap(stats, countryType) {
    const selector = countryType === 'US' ? '#us-map .state-path' : '#world-paths .state-path';
    const paths = document.querySelectorAll(selector);
    
    const counts = Object.values(stats).map(c => c.length);
    const maxCount = counts.length > 0 ? Math.max(...counts) : 1;

    // Reset all paths first
    paths.forEach(el => {
        el.classList.remove('has-cases', 'selected-location');
        el.removeAttribute('data-count');
        el.style.removeProperty('--intensity');
        el.onclick = null; // Clear old handlers
    });

    paths.forEach(el => {
        const id = el.id || (el.parentElement && el.parentElement.id);
        if (!id || id === 'world-paths' || id === 'us-map' || id === 'map-svg-wrapper') return;

        const cases = stats[id] || [];
        const baseDisplayCode = (COUNTRY_LABEL_OVERRIDE[id] || id).toUpperCase();
        const fullName = FULL_NAMES[id];
        const displayInfo = fullName ? `${baseDisplayCode} (${fullName})` : baseDisplayCode;
        
        // Target labels specifically within the active map container to avoid conflicts
        const labelSelector = countryType === 'US' 
            ? `#us-map .state-label[data-loc="${id}"]` 
            : `#world-map .state-label[data-loc="${id}"]`;
        const labelElem = document.querySelector(labelSelector);

        // Tooltip logic
        el.onmouseenter = (e) => showTooltip(e, `${displayInfo}: ${cases.length} litigation(s)`);
        el.onmousemove = (e) => {
            const tt = document.getElementById('tooltip');
            if (tt) {
                tt.style.left = e.pageX + 'px';
                tt.style.top = e.pageY + 'px';
            }
        };
        el.onmouseleave = hideTooltip;

        // Label update
        if (labelElem) {
            if (cases.length > 0) {
                labelElem.textContent = `${baseDisplayCode} (${cases.length})`;
                labelElem.classList.add('active-label');
                labelElem.setAttribute('visibility', 'visible');
            } else {
                labelElem.textContent = '';
                labelElem.classList.remove('active-label');
                labelElem.setAttribute('visibility', 'hidden');
            }
        }

        if (cases.length > 0) {
            el.classList.add('has-cases');
            el.setAttribute('data-count', cases.length);
            const intensity = 0.3 + (0.7 * (Math.log(cases.length + 1) / Math.log(maxCount + 1)));
            el.style.setProperty('--intensity', intensity);
        }

        // Unified click handler with bubble support
        el.onclick = (e) => {
            e.stopPropagation();
            document.querySelectorAll('.state-path').forEach(p => p.classList.remove('selected-location'));
            
            // Highlight the entire group or path
            if (el.tagName === 'g') {
                el.classList.add('selected-location');
            } else if (el.parentElement && el.parentElement.tagName === 'g' && el.parentElement.id === id) {
                el.parentElement.classList.add('selected-location');
            } else {
                el.classList.add('selected-location');
            }
            
            filterSidebarByLocation(displayInfo, cases);
        };
    });

    // Add background click listener to reset
    const container = countryType === 'US' ? document.getElementById('us-map') : document.getElementById('world-paths');
    if (container) {
        container.onclick = (e) => {
            if (e.target === container || e.target.id === 'world-map') {
                resetSidebar();
            }
        };
    }
}

function filterSidebarByLocation(locationName, cases) {
    const customTitle = `Case Details in ${locationName} <button class="btn-reset-sidebar" onclick="resetSidebar()">✕</button>`;
    renderSidebar(cases, customTitle);
}

function resetSidebar() {
    const title = document.getElementById('list-title');
    if (title) title.textContent = `Case Details (${currentFilteredCases.length})`;
    
    document.querySelectorAll('.state-path').forEach(p => p.classList.remove('selected-location'));
    renderSidebar(currentFilteredCases);
}

function extractLocation(c, type) {
    if (type === 'US') {
        return extractState(c.court);
    } else {
        return extractCountry(c.country);
    }
}

function ensureMapView() {
    const statsContainer = document.getElementById('stats-container');
    const mapViewport = document.getElementById('map-viewport');
    const sidebar = document.querySelector('.sidebar');
    const statusDisplay = document.getElementById('status-display');
    const caseDetailView = document.getElementById('case-detail-view');
    const summaryContainer = document.getElementById('map-summary-container');

    if (statsContainer) statsContainer.style.display = 'none';
    if (mapViewport) mapViewport.style.display = 'block';
    if (sidebar) sidebar.style.display = 'flex';
    if (statusDisplay) statusDisplay.style.display = 'block';
    if (caseDetailView) caseDetailView.style.display = 'none';
    if (summaryContainer && summaryContainer.getAttribute('data-visible') === 'true') {
        summaryContainer.style.display = 'block';
    }
}

function toggleMapDisplay(country) {
    const usMap = document.getElementById('us-map');
    const worldMap = document.getElementById('world-map');
    const summaryBtn = document.getElementById('open-summary-modal-btn');
    const lang = localStorage.getItem('dashboard-lang') || 'ko';

    if (country === 'US') {
        if (usMap) usMap.style.display = 'block';
        if (worldMap) worldMap.style.display = 'none';
        if (summaryBtn) summaryBtn.textContent = TRANSLATIONS[lang].btn_regional_summary;
        initUSLabels();
        resetTransform(); 
    } else {
        if (usMap) usMap.style.display = 'none';
        if (worldMap) worldMap.style.display = 'block';
        if (summaryBtn) summaryBtn.textContent = TRANSLATIONS[lang].btn_regional_summary_world;
        initWorldLabels();
        resetTransform();
    }
}

function getCaseIcon(c) {
    const target = (c.target_data || '').toLowerCase();
    const reason = (c.reason || '').toLowerCase();
    const fullText = `${target} ${reason}`;

    let matchedCategory = "Other";
    
    // Find matching category based on keywords
    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS.target_data)) {
        if (keywords.some(kw => fullText.includes(kw.toLowerCase()))) {
            matchedCategory = category;
            break;
        }
    }

    const icon = CATEGORY_ICONS[matchedCategory] || "📦";
    
    // Return icon wrapped in a styled span for a badge-like look
    return `<span class="case-category-icon" title="${matchedCategory}">${icon}</span>`;
}

function getStatusKey(status) {
    if (!status) return 'unknown';
    const s = status.toLowerCase();
    
    // Order matters to avoid keyword collisions (e.g., '항소 제기' contains both)
    if (s.includes('준비')) return 'ready';
    if (s.includes('항소')) return 'appeal';
    if (s.includes('2심')) return 'second';
    if (s.includes('1심')) return 'first';
    if (s.includes('판결')) return 'judgment';
    if (s.includes('제기') || s.includes('시작')) return 'started';
    if (s.includes('종') || s.includes('결')) return 'closed';
    
    return 'other';
}



function cleanText(text) {
    if (!text) return '';
    return text.split('\n').filter(line => {
        // Filter out log-style lines (e.g., Name/Team/Status/Date)
        const isLogLine = line.includes('/') && line.match(/\d{4}-\d{2}-\d{2}/);
        return !isLogLine;
    }).join('\n').trim();
}

function parseUpdateStatus(remarks) {
    if (!remarks || !remarks.includes('##')) return '';

    // Split by '##' but keep the header part for parsing
    const updates = remarks.split(/(?=##)/);
    
    let html = '<div class="update-timeline">';
    
    updates.forEach(update => {
        const lines = update.trim().split('\n');
        if (lines.length < 1) return;

        // Parse Header: ## (Status), YYYY-MM-DD, Title
        const headerLine = lines[0].replace('##', '').trim();
        const headerParts = headerLine.split(',').map(p => p.trim());
        
        const statusMatch = headerParts[0] ? headerParts[0].match(/\((.*?)\)/) : null;
        const status = statusMatch ? statusMatch[1] : 'Updated';
        const date = headerParts[1] || '';
        const title = headerParts.slice(2).join(', ') || 'Update';

        // Parse remaining lines for link and description
        let link = '';
        let contentLines = [];
        
        lines.slice(1).forEach(line => {
            const trimmed = line.trim();
            if (!trimmed) return;
            if (trimmed.startsWith('http')) {
                link = trimmed;
            } else {
                contentLines.push(trimmed);
            }
        });

        const statusClass = status.toLowerCase() === 'started' ? 'tag-started' : 'tag-updated';
        let content = cleanText(contentLines.join('\n'));
        
        // Use marked if available for content formatting
        if (typeof marked !== 'undefined') {
            content = marked.parse(content);
        } else {
            content = `<p>${content.replace(/\n/g, '<br>')}</p>`;
        }

        html += `
            <div class="update-item">
                <div class="update-header">
                    <div class="update-badges">
                        <span class="update-tag ${statusClass}">${status}</span>
                    </div>
                    <span class="update-date">${date}</span>
                </div>
                <div class="update-title">${title}</div>
                ${link ? `<a href="${link}" target="_blank" class="update-link">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    관련 기사 보기
                </a>` : ''}
                <div class="update-content">${content}</div>
            </div>
        `;
    });

    html += '</div>';
    return html;
}

function parseProceedingsResult(result) {
    if (!result || result === "N/A" || result === "Unknown") return '';
    
    const lines = result.split('\n').filter(l => l.trim());
    if (lines.length === 0) return '';

    let html = '<div class="result-list">';
    
    lines.forEach((line, index) => {
        // Pattern: (Status), Date, Title
        const parts = line.split(',').map(p => p.trim());
        if (parts.length >= 2) {
            const statusMatch = parts[0].match(/\((.*?)\)/);
            const status = statusMatch ? statusMatch[1] : 'Updated';
            const date = parts[1];
            const content = parts.slice(2).join(', ');
            
            const statusClass = status.toLowerCase() === 'started' ? 'tag-started' : 'tag-updated';
            
            html += `
                <div class="result-card" style="animation-delay: ${index * 0.05}s">
                    <div class="result-card-header">
                        <span class="update-tag ${statusClass}">${status}</span>
                        <span class="result-date">${date}</span>
                    </div>
                    <div class="result-card-content">${content}</div>
                </div>
            `;
        } else {
            // Fallback for simple lines
            html += `
                <div class="result-card simple" style="animation-delay: ${index * 0.05}s">
                    ${line}
                </div>
            `;
        }
    });

    html += '</div>';
    return html;
}

function parseHistoryCards(text) {
    if (!text) return '';
    
    // Clean log lines first
    const cleaned = cleanText(text);
    const lines = cleaned.split('\n').filter(l => l.trim());
    
    let html = '';
    let currentParagraphs = [];
    
    lines.forEach((line, index) => {
        const parts = line.split(',').map(p => p.trim());
        // Check if line matches "(Status), Date, ..."
        if (parts.length >= 2 && parts[0].includes('(') && parts[0].includes(')')) {
            // If we had accumulated paragraphs, flush them
            if (currentParagraphs.length > 0) {
                html += `<div class="history-summary-box">${currentParagraphs.map(p => `<p>${p}</p>`).join('')}</div>`;
                currentParagraphs = [];
            }
            
            const statusMatch = parts[0].match(/\((.*?)\)/);
            const status = statusMatch ? statusMatch[1] : 'Updated';
            const date = parts[1];
            const content = parts.slice(2).join(', ');
            const statusClass = status.toLowerCase() === 'started' ? 'tag-started' : 'tag-updated';
            
            html += `
                <div class="result-card" style="margin-bottom: 12px;">
                    <div class="result-card-header">
                        <span class="update-tag ${statusClass}">${status}</span>
                        <span class="result-date">${date}</span>
                    </div>
                    <div class="result-card-content">${content}</div>
                </div>
            `;
        } else {
            currentParagraphs.push(line);
        }
    });
    
    if (currentParagraphs.length > 0) {
        html += `<div class="history-summary-box">${currentParagraphs.map(p => `<p>${p}</p>`).join('')}</div>`;
    }
    
    return html;
}

function showStatusCasesModal(statusLabel, statusKey) {
    const cases = (currentVisibleCases || []).filter(c => getStatusKey(c.status) === statusKey);
    
    const list = document.getElementById('litigation-list');
    const title = document.getElementById('list-title');
    
    if (title) title.innerHTML = `Case Details: ${statusLabel} <button class="btn-reset-sidebar" onclick="resetSidebar()">✕</button>`;
    
    renderSidebar(cases);
}


function showCaseDetail(c) {
    const caseDetailView = document.getElementById('case-detail-view');
    const mainDetailContent = document.getElementById('main-detail-content');
    const mapViewport = document.getElementById('map-viewport');
    const statusDisplay = document.getElementById('status-display');
    const summaryContainer = document.getElementById('map-summary-container');

    if (!caseDetailView || !mainDetailContent) return;

    // Highlight selected item in sidebar
    document.querySelectorAll('.case-item').forEach(el => el.classList.remove('selected'));
    const items = document.querySelectorAll('.case-item');
    for (let item of items) {
        if (item.querySelector('.case-title').textContent.includes(c.case_name)) {
            item.classList.add('selected');
            break;
        }
    }

    const firstUrl = c.url ? c.url.split(' ')[0] : '#';
    const isPreparing = c.status && c.status.includes("준비");
    const reasonText = c.reason || "N/A";
    const updateStatusHtml = parseUpdateStatus(c.remarks);
    const icon = getCaseIcon(c);

    // Store visibility of summary container
    if (summaryContainer) {
        summaryContainer.setAttribute('data-visible', summaryContainer.style.display !== 'none');
        summaryContainer.style.display = 'none';
    }

    mainDetailContent.innerHTML = `
        <div class="detail-header">
            <div class="header-main">
                <h3 class="detail-main-title">${icon} ${c.case_name}</h3>
                <div class="case-number-badge detail-case-no">Case No: ${c.case_no || 'Unknown'}</div>
            </div>
            <span class="status-badge large detail-status-badge">${c.status}</span>
        </div>

        <div class="detail-grid full-grid detail-main-grid">
            <div class="field"><span>System ID</span><strong>${c.system_id || 'N/A'}</strong></div>
            <div class="field"><span>Filed Date</span><strong>${c.file_date}</strong></div>
            <div class="field"><span>Court</span><strong>${c.court}</strong></div>
            <div class="field"><span>Country</span><strong>${c.country || 'US'}</strong></div>
            <div class="field"><span>Plaintiff</span><strong>${c.plaintiff}</strong></div>
            <div class="field"><span>Defendant</span><strong>${c.defendant}</strong></div>
            <div class="field"><span>Plaintiff Lawyer</span><strong>${c.plaintiff_lawyer || 'N/A'}</strong></div>
            <div class="field"><span>Defendant Lawyer</span><strong>${c.defendant_lawyer || 'N/A'}</strong></div>
        </div>

        <div class="detail-grid detail-sub-grid">
            <div class="field"><span>Target Data (대상 데이터)</span><strong>${c.target_data || 'N/A'}</strong></div>
            <div class="field"><span>Target Product (대상 제품)</span><strong>${c.target_product || 'N/A'}</strong></div>
        </div>

        <div class="detail-section highlight detail-reason-section">
            <h4>Litigation Reason (소송 이유)</h4>
            <p class="detail-reason-text">${reasonText}</p>
        </div>

        <div class="detail-section foldable-section active detail-summary-section" onclick="this.classList.toggle('active')">
            <div class="fold-icon">▼</div>
            <h4>Full Case Summary</h4>
            <div class="foldable-content">
                <div class="summary-text">
                    <div class="history-summary-box detail-summary-box">
                        ${c.summary ? `<p>${c.summary}</p>` : "<p>No detailed summary available.</p>"}
                    </div>
                </div>
            </div>
        </div>

        ${updateStatusHtml ? `
        <div class="detail-section detail-updates-section">
            <h4>Update Status (업데이트 현황)</h4>
            ${updateStatusHtml}
            <div class="last-update-tag">Last Update: ${c.last_update || 'N/A'}</div>
        </div>
        ` : `
        <div class="detail-section">
            <div class="last-update-tag">Last Update: ${c.last_update || 'N/A'}</div>
        </div>
        `}

        <div class="detail-actions main-detail-actions">
            ${isPreparing ? `
                <div class="warning-box animate-in">
                    <span class="warning-icon">⚠️</span>
                    <span>Legal documents have not yet been publicly uploaded to CourtListener for this case.</span>
                </div>
            ` : `
                <a href="${firstUrl}" target="_blank" class="btn-primary detail-primary-btn">View Full Docket on CourtListener</a>
            `}
        </div>
    `;

    caseDetailView.style.display = 'block';
    mapViewport.style.display = 'none';
    statusDisplay.style.display = 'none';
    
    // Smooth scroll to top
    caseDetailView.scrollTop = 0;
}

// Modals are now handled by a consolidated event listener in the initialization section

function showTooltip(e, text) {
    const tt = document.getElementById('tooltip');
    if (!tt) return;
    tt.textContent = text;
    tt.style.display = 'block';
    // Position exactly at cursor; CSS transform (-50%, -100%) handles centering above
    tt.style.left = e.pageX + 'px';
    tt.style.top = e.pageY + 'px';
}


function hideTooltip() {
    const tt = document.getElementById('tooltip');
    if (tt) tt.style.display = 'none';
}

// Map Zoom and Pan Logic
let currentScale = 1;
let translateX = 0;
let translateY = 0;
let isDragging = false;
let isSelecting = false;
let startX, startY;
let selectStartX, selectStartY;

function initMapControls() {
    const viewport = document.getElementById('map-viewport');
    const zoomIn = document.getElementById('zoom-in');
    const zoomOut = document.getElementById('zoom-out');
    const zoomReset = document.getElementById('zoom-reset');
    const box = document.getElementById('selection-box');

    if (!viewport || !zoomIn || !zoomOut || !zoomReset) return;

    // Zoom Buttons
    zoomIn.onclick = (e) => { e.stopPropagation(); updateTransform(0.2); };
    zoomOut.onclick = (e) => { e.stopPropagation(); updateTransform(-0.2); };
    zoomReset.onclick = (e) => { e.stopPropagation(); resetTransform(); };

    // Mouse Wheel - Unified Pivot Zoom
    viewport.onwheel = (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 0.9 : 1.1;
        const oldScale = currentScale;
        currentScale = Math.min(Math.max(currentScale * factor, 0.5), 100);

        if (currentScale !== oldScale) {
            const vRect = viewport.getBoundingClientRect();
            const mouseX = e.clientX - vRect.left;
            const mouseY = e.clientY - vRect.top;
            const actualFactor = currentScale / oldScale;

            translateX = mouseX - (mouseX - translateX) * actualFactor;
            translateY = mouseY - (mouseY - translateY) * actualFactor;
            applyTransform();
        }
    };

    // Modes: Shift+Drag for Box, Drag for Pan
    viewport.onmousedown = (e) => {
        if (e.button !== 0) return;

        if (e.shiftKey) {
            e.preventDefault();
            isSelecting = true;
            selectStartX = e.clientX;
            selectStartY = e.clientY;
            
            document.body.style.userSelect = 'none';
            viewport.style.cursor = 'crosshair';

            if (box) {
                const vRect = viewport.getBoundingClientRect();
                box.style.display = 'block';
                box.style.left = `${e.clientX - vRect.left}px`;
                box.style.top = `${e.clientY - vRect.top}px`;
                box.style.width = '0px';
                box.style.height = '0px';
            }
        } else {
            isDragging = true;
            startX = e.clientX - translateX;
            startY = e.clientY - translateY;
            viewport.style.cursor = 'grabbing';
            isSelecting = false; // Guard
        }
    };

    window.onmousemove = (e) => {
        if (isDragging) {
            translateX = e.clientX - startX;
            translateY = e.clientY - startY;
            applyTransform();
        } else if (isSelecting && box) {
            const vRect = viewport.getBoundingClientRect();
            const x = Math.min(selectStartX, e.clientX);
            const y = Math.min(selectStartY, e.clientY);
            const w = Math.abs(e.clientX - selectStartX);
            const h = Math.abs(e.clientY - selectStartY);

            box.style.left = `${x - vRect.left}px`;
            box.style.top = `${y - vRect.top}px`;
            box.style.width = `${w}px`;
            box.style.height = `${h}px`;
        }
    };

    window.onmouseup = () => {
        if (isSelecting) {
            isSelecting = false;
            document.body.style.userSelect = '';
            viewport.style.cursor = 'grab';
            
            if (box) {
                const boxRect = box.getBoundingClientRect();
                box.style.display = 'none';
                if (boxRect.width > 20 && boxRect.height > 20) {
                    zoomToBox(boxRect);
                }
            }
        }
        isDragging = false;
        if (viewport && viewport.style.cursor === 'grabbing') {
            viewport.style.cursor = 'grab';
        }
    };
}

function zoomToBox(boxRect) {
    const viewport = document.getElementById('map-viewport');
    if (!viewport) return;

    const vRect = viewport.getBoundingClientRect();
    const screenCX = (boxRect.left + boxRect.right) / 2 - vRect.left;
    const screenCY = (boxRect.top + boxRect.bottom) / 2 - vRect.top;

    const factor = Math.min(vRect.width / boxRect.width, vRect.height / boxRect.height) * 0.9;
    
    const oldScale = currentScale;
    currentScale = Math.min(Math.max(currentScale * factor, 0.5), 100);

    const actualChange = currentScale / oldScale;
    
    translateX = (vRect.width / 2) - (screenCX - translateX) * actualChange;
    translateY = (vRect.height / 2) - (screenCY - translateY) * actualChange;

    applyTransform();
}

function updateTransform(delta) {
    const oldScale = currentScale;
    const factor = delta > 0 ? 1.25 : 0.8;
    currentScale = Math.min(Math.max(currentScale * factor, 0.5), 100);
    
    if (currentScale !== oldScale) {
        const viewport = document.getElementById('map-viewport');
        if (viewport) {
            const vRect = viewport.getBoundingClientRect();
            const cx = vRect.width / 2;
            const cy = vRect.height / 2;
            const actualFactor = currentScale / oldScale;
            translateX = cx - (cx - translateX) * actualFactor;
            translateY = cy - (cy - translateY) * actualFactor;
        }
        applyTransform();
    }
}



function resetTransform() {
    currentScale = 1;
    translateX = 0;
    translateY = 0;
    applyTransform();
}



function applyTransform() {
    const wrapper = document.getElementById('map-svg-wrapper');
    if (wrapper) {
        wrapper.style.transform = `translate(${translateX}px, ${translateY}px) scale(${currentScale})`;
        wrapper.style.setProperty('--map-scale', currentScale);
    }
}

// RESTORED SUMMARY TABLE AND CSV EXPORT Logic
function renderSummaryTable(stats, total, type) {
    const container = document.getElementById('map-summary-container');
    const wrapper = document.getElementById('stats-table-wrapper');
    const titleEl = document.getElementById('summary-title');
    const textSummary = document.getElementById('text-summary');
    const exportBtn = document.getElementById('export-csv-btn');
    const openBtn = document.getElementById('open-summary-modal-btn');
    const modal = document.getElementById('map-summary-modal');

    const lang = localStorage.getItem('dashboard-lang') || 'ko';

    if (!container || total === 0) {
        if (openBtn) openBtn.style.display = 'none';
        return;
    }

    if (openBtn) {
        openBtn.style.display = 'inline-block';
        openBtn.onclick = () => {
            if (modal) modal.style.display = 'flex';
        };
    }
    if (titleEl) {
        titleEl.textContent = type === 'WORLD' ? TRANSLATIONS[lang].summary_title_world : TRANSLATIONS[lang].summary_title_us;
    }

    // Sort stats
    const sorted = Object.entries(stats)
        .map(([loc, cases]) => ({
            loc,
            count: cases.length,
            share: ((cases.length / total) * 100).toFixed(1)
        }))
        .sort((a, b) => b.count - a.count);

    let html = `
        <table class="stats-table summary-stats-table">
            <thead>
                <tr>
                    <th>${type === 'WORLD' ? TRANSLATIONS[lang].col_loc_world : TRANSLATIONS[lang].col_loc_us}</th>
                    <th>${TRANSLATIONS[lang].col_count}</th>
                    <th>${TRANSLATIONS[lang].col_share}</th>
                </tr>
            </thead>
            <tbody>
    `;

    sorted.forEach(item => {
        const displayCode = item.loc.toUpperCase();
        const fullName = FULL_NAMES[item.loc] || FULL_NAMES[item.loc.toLowerCase()] || "";
        const locDisplayName = fullName ? `${displayCode} (${fullName})` : displayCode;
        
        html += `
            <tr>
                <td>${locDisplayName}</td>
                <td class="count-col"><b>${item.count}</b></td>
                <td class="share-col">
                    <div class="share-bar-container">
                        <div class="share-bar-bg">
                            <div class="share-bar" style="width: ${item.share}%"></div>
                        </div>
                        <span class="share-val">${item.share}%</span>
                    </div>
                </td>
            </tr>
        `;
    });

    html += `
            <tr class="total-row">
                <td>TOTAL</td>
                <td>${total}</td>
                <td>100%</td>
            </tr>
        </tbody>
    </table>`;

    if (wrapper) wrapper.innerHTML = html;

    // Generate textual summary
    let summaryText = "";
    if (type === 'WORLD') {
        const top3 = sorted.slice(0, 3).map(x => `${x.loc.toUpperCase()}(${x.count}${lang === 'ko' ? '건' : ''})`).join(", ");
        summaryText = TRANSLATIONS[lang].summary_text_world.replace('{total}', total).replace('{top3}', top3);
    } else {
        const top3 = sorted.slice(0, 3).map(x => `${x.loc}(${x.count}${lang === 'ko' ? '건' : ''})`).join(", ");
        summaryText = TRANSLATIONS[lang].summary_text_us.replace('{total}', total).replace('{top3}', top3);
    }
    
    if (textSummary) textSummary.innerHTML = summaryText;

    // Hook up export button
    if (exportBtn) {
        exportBtn.onclick = () => exportToCSV(sorted, total, type);
    }
}

function exportToCSV(data, total, type) {
    let csv = "\uFEFF"; // UTF-8 BOM for Excel
    csv += (type === 'WORLD' ? "Country" : "State") + ",Count,Share (%)\n";
    
    data.forEach(item => {
        const displayCode = item.loc.toUpperCase();
        const fullName = FULL_NAMES[item.loc] || FULL_NAMES[item.loc.toLowerCase()] || "";
        const locDisplayName = fullName ? `${displayCode} (${fullName})` : displayCode;
        csv += `"${locDisplayName}",${item.count},${item.share}\n`;
    });
    
    csv += `TOTAL,${total},100\n`;
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    const dateStr = new Date().toISOString().slice(0, 10);
    
    link.setAttribute("href", url);
    link.setAttribute("download", `litigation_report_${type.toLowerCase()}_${dateStr}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/**
 * Updates the status filter dropdown labels with real-time counts based on the current region.
 * @param {Array} cases - All cases in the current dataset.
 * @param {string} countryType - 'US' or 'WORLD'.
 */
function updateStatusFilterCounts(cases, countryType) {
    const regionCases = cases.filter(c => {
        if (countryType === 'WORLD') return true;
        const country = (c.country || "").trim().toLowerCase();
        return country === 'us' || country === '미국' || country === 'usa';
    });

    const counts = {};
    regionCases.forEach(c => {
        const key = getStatusKey(c.status);
        counts[key] = (counts[key] || 0) + 1;
    });

    const dropdown = document.getElementById('status-dropdown');
    if (!dropdown) return;

    const items = [
        { key: 'ready', label: '준비 중', meta: 'Ready' },
        { key: 'started', label: '소 제기됨', meta: 'Started' },
        { key: 'first', label: '1심 진행중', meta: '1st Instance' },
        { key: 'second', label: '2심 진행중', meta: '2nd Instance' },
        { key: 'judgment', label: '판결 선고', meta: 'Decision' },
        { key: 'appeal', label: '항소 제기됨', meta: 'Appeal' },
        { key: 'closed', label: '사건 종결', meta: 'Closed' }
    ];

    items.forEach(item => {
        const checkbox = dropdown.querySelector(`input[value="${item.key}"]`);
        if (checkbox) {
            const span = checkbox.nextElementSibling;
            if (span) {
                const count = counts[item.key] || 0;
                span.textContent = `${item.label} (${count}) (${item.meta})`;
            }
        }
    });
}
