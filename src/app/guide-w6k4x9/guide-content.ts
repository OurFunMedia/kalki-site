// Kalki Wellness 網站內容管理操作指南 — 頁面內容
// 此頁面刻意使用不易猜測的路徑，且設為 noindex，僅供知道連結的人瀏覽。
// 內容來源：docs/Kalki網站內容管理操作指南.pdf 對應之 HTML。

const guideStyles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Microsoft JhengHei", "Noto Sans TC", "PingFang TC", sans-serif;
    font-size: 15px;
    color: #3d2e21;
    line-height: 1.8;
    background: #f5f0eb;
  }
  .guide-wrap {
    max-width: 880px;
    margin: 0 auto;
    background: #fff;
    padding: 56px 64px 72px;
    box-shadow: 0 4px 24px rgba(74, 54, 40, 0.08);
  }
  .cover {
    min-height: 60vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
    padding: 80px 0 48px;
    border-bottom: 1px solid #eee4d8;
    margin-bottom: 48px;
  }
  .cover .brand { color: #7d5a45; font-size: 16px; letter-spacing: 6px; margin-bottom: 16px; font-weight: 600; }
  .cover h1 { font-size: 38px; color: #4a3628; margin-bottom: 14px; letter-spacing: 3px; }
  .cover .sub { color: #b59a85; font-size: 15px; letter-spacing: 3px; margin-bottom: 12px; }
  .cover .meta { color: #9a8a7a; font-size: 13px; margin-top: 40px; }
  h2 {
    font-size: 24px;
    color: #7d5a45;
    margin: 48px 0 16px;
    padding-bottom: 8px;
    border-bottom: 3px solid #c47b5f;
    letter-spacing: 1px;
  }
  h3 { font-size: 18px; color: #4a3628; margin: 28px 0 10px; }
  p { margin-bottom: 12px; }
  ul, ol { margin: 6px 0 14px 26px; }
  li { margin-bottom: 6px; }
  .toc ol { list-style: none; margin-left: 0; counter-reset: toc; }
  .toc li { counter-increment: toc; margin-bottom: 10px; font-size: 16px; }
  .toc li::before { content: counter(toc) ". "; color: #c47b5f; font-weight: bold; margin-right: 8px; }
  .toc .l2 { margin-left: 32px; font-size: 14px; color: #6b5744; }
  .box {
    background: #f5f0eb;
    border-left: 4px solid #7d5a45;
    padding: 14px 18px;
    margin: 16px 0;
    border-radius: 4px;
  }
  .box.warn { background: #fdf3e7; border-left-color: #c47b5f; }
  .box.info { background: #f5f0eb; border-left-color: #b59a85; }
  .box.tip { background: #f2f7f2; border-left-color: #5f7d5a; }
  .box strong { color: #4a3628; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0 20px;
    font-size: 14px;
  }
  th {
    background: #7d5a45;
    color: #fff;
    padding: 9px 12px;
    text-align: left;
    font-weight: 600;
  }
  td {
    border: 1px solid #e0d5c9;
    padding: 8px 12px;
    vertical-align: top;
  }
  tr:nth-child(even) td { background: #faf6f2; }
  code {
    font-family: Consolas, "Courier New", monospace;
    background: #f5f0eb;
    padding: 2px 6px;
    border-radius: 3px;
    font-size: 13px;
    color: #7d5a45;
  }
  pre {
    background: #f5f0eb;
    padding: 12px 14px;
    border-radius: 4px;
    font-size: 13px;
    overflow-x: auto;
    margin: 10px 0 16px;
    line-height: 1.6;
  }
  pre code { background: transparent; padding: 0; color: #4a3628; }
  .stepnum {
    display: inline-block;
    width: 24px; height: 24px;
    background: #c47b5f;
    color: #fff;
    border-radius: 50%;
    text-align: center;
    line-height: 24px;
    font-weight: bold;
    font-size: 12px;
    margin-right: 8px;
  }
  .field-table td:first-child { font-weight: 600; white-space: nowrap; }
  .req { color: #c0392b; font-weight: bold; }
  .footnote { font-size: 12px; color: #9a8a7a; margin-top: 40px; padding-top: 16px; border-top: 1px solid #eee4d8; }
  a { color: #7d5a45; }
  a:hover { color: #c47b5f; }
  @media (max-width: 640px) {
    .guide-wrap { padding: 32px 20px 48px; }
    .cover h1 { font-size: 28px; }
    table { font-size: 12.5px; }
    .field-table td:first-child { white-space: normal; }
  }
`;

const guideBody = `
  <div class="cover">
    <div class="brand">KALKI WELLNESS</div>
    <h1>網站內容管理操作指南</h1>
    <div class="sub">課堂頁（Classes）・ 培訓及工作坊頁（Workshops）・ 商品頁（Products）・ Blog ・ 導師頁（Team）</div>
    <div class="sub" style="margin-top:-16px;">新增・修改・刪除・發布</div>
    <div class="meta">適用版本：Outstatic CMS 2.x ／ Next.js 16<br>最後更新：2026 年 12 月</div>
  </div>

  <div class="toc">
    <h2>目錄</h2>
    <ol>
      <li>認識您的網站後台</li>
      <li>登入前準備</li>
      <li>登入內容管理後台</li>
      <li>課堂頁（/classes）內容管理
        <ol class="l2">
          <li>新增一筆課程</li>
          <li>修改現有課程</li>
          <li>刪除課程</li>
          <li>課程欄位說明</li>
        </ol>
      </li>
      <li>培訓及工作坊頁（/workshops）內容管理
        <ol class="l2">
          <li>新增一筆工作坊</li>
          <li>修改現有工作坊</li>
          <li>刪除工作坊</li>
          <li>工作坊欄位說明</li>
        </ol>
      </li>
      <li>商品頁（/shop）內容管理
        <ol class="l2">
          <li>新增一筆商品</li>
          <li>修改現有商品</li>
          <li>刪除商品</li>
          <li>商品欄位說明</li>
          <li>多張圖片與影片操作</li>
        </ol>
      </li>
      <li>Blog 文章（/blog）內容管理
        <ol class="l2">
          <li>新增一篇文章</li>
          <li>修改／刪除文章</li>
          <li>文章欄位說明</li>
          <li>在文章加入相片與表格</li>
        </ol>
      </li>
      <li>導師頁（/ourteam）內容管理
        <ol class="l2">
          <li>修改／新增／刪除導師</li>
          <li>導師欄位說明</li>
        </ol>
      </li>
      <li>發布流程與網站更新</li>
      <li>備用資料（Fallback）機制說明</li>
      <li>常見問題</li>
    </ol>
    <div class="box info" style="margin-top:24px;">
      <strong>管理員需要什麼？</strong><br>
      一台電腦、一個 GitHub 帳號、以及本指南。所有內容更新都不需要寫程式。
    </div>
  </div>

  <div class="section">
    <h2>1. 認識您的網站後台</h2>
    <p>Kalki Wellness 網站使用 <strong>Outstatic CMS</strong>（內容管理系統）管理課程、工作坊、商品、Blog 文章與導師資料。本指南只涵蓋您可以自行更新的五個範疇：<strong>課程（Classes）、工作坊（Workshops）、商品（Products）、Blog 文章（Blog）與導師（Team）</strong>。所有內容以 Markdown 檔案的形式存放在 GitHub 儲存庫中，後台提供一個圖形化介面讓您輕鬆新增、修改與刪除內容。</p>

    <h3>1.1 後台網址</h3>
    <p>後台網址：<code>https://kalki-site.vercel.app/outstatic</code>，以您的 GitHub 帳號登入（見第 2、3 章）。</p>

    <h3>1.2 內容存放位置（與網站對應）</h3>
    <table>
      <tr><th>頁面</th><th>網址</th><th>後台集合（Collection）</th><th>檔案位置</th></tr>
      <tr><td>課堂頁</td><td><code>/classes</code></td><td><strong>Classes</strong></td><td><code>outstatic/content/classes/</code></td></tr>
      <tr><td>培訓及工作坊頁</td><td><code>/workshops</code></td><td><strong>Workshops</strong></td><td><code>outstatic/content/workshops/</code></td></tr>
      <tr><td>商品列表頁</td><td><code>/shop/energy-products</code></td><td><strong>Products</strong></td><td><code>outstatic/content/products/</code></td></tr>
      <tr><td>商品詳情頁</td><td><code>/shop/product/&lt;商品網址&gt;</code></td><td><strong>Products</strong></td><td><code>outstatic/content/products/</code></td></tr>
      <tr><td>Blog 列表頁</td><td><code>/blog</code></td><td><strong>Blog</strong></td><td><code>outstatic/content/blog/</code></td></tr>
      <tr><td>Blog 文章頁</td><td><code>/blog/&lt;文章網址&gt;</code></td><td><strong>Blog</strong></td><td><code>outstatic/content/blog/</code></td></tr>
      <tr><td>導師頁</td><td><code>/ourteam</code></td><td><strong>Team</strong></td><td><code>outstatic/content/team/</code></td></tr>
    </table>

    <div class="box warn"><strong>請勿修改其他集合：</strong>後台左側還會看到 NGO Projects、Shop Banners、Notices 等集合，這些不屬於自行更新範疇（部分修改後不會在網站顯示，或會影響其他頁面）。如需更改這些內容，請聯絡開發人員代為處理。</div>

    <h3>1.3 更新內容的流程</h3>
    <ol>
      <li>在後台新增／修改／刪除內容，點擊<strong>發布（Publish）</strong>。</li>
      <li>Outstatic 會自動把變更提交（Commit）到 GitHub 儲存庫。</li>
      <li>部署平台偵測到新提交後，自動重新建置網站。</li>
      <li>約 1–3 分鐘後，正式網站即顯示更新內容。</li>
    </ol>
    <div class="box tip"><strong>小提醒：</strong>後台的「發布」等同「儲存並上線」。若只想存草稿，可選取草稿狀態，但網站只會顯示已發布（published）的內容。</div>
  </div>

  <div class="section">
    <h2>2. 登入前準備</h2>
    <p>後台透過 <strong>GitHub 帳號</strong>驗證身分。登入設定已由開發人員完成，您只需要：</p>
    <ul>
      <li>一個已獲授權的 <strong>GitHub 帳號</strong>（如尚未有，請聯絡開發人員邀請）。</li>
      <li>建議為 GitHub 帳號開啟<strong>雙重驗證（2FA）</strong>，保障帳號安全。</li>
      <li>不要與他人共用帳號；如需新增管理員，請聯絡開發人員。</li>
    </ul>
    <div class="box info"><strong>說明：</strong>後台沒有權限分級，登入後技術上可看到所有集合。請只操作 Classes、Workshops、Products、Blog、Team 五個集合，其餘集合請勿修改（見 1.2）。</div>
  </div>

  <div class="section">
    <h2>3. 登入內容管理後台</h2>
    <ol>
      <li><span class="stepnum">1</span>在瀏覽器開啟後台網址 <code>https://kalki-site.vercel.app/outstatic</code>。</li>
      <li><span class="stepnum">2</span>點擊 <strong>Sign in with GitHub</strong>，以獲授權的 GitHub 帳號登入並授權。</li>
      <li><span class="stepnum">3</span>登入後即可看到左側的集合清單，請只操作 <strong>Classes</strong>、<strong>Workshops</strong>、<strong>Products</strong>、<strong>Blog</strong>、<strong>Team</strong>。</li>
    </ol>
    <div class="box info"><strong>後台介面導覽：</strong><br>
      · 左側：集合清單（只操作 Classes、Workshops、Products、Blog、Team）<br>
      · 中央：目前集合的內容列表（草稿與已發布）<br>
      · 右上角：<strong>New Document</strong>（新增內容）按鈕</div>
    <div class="box warn"><strong>無法登入時：</strong>請確認使用的是獲授權的 GitHub 帳號；如仍顯示登入錯誤，請聯絡開發人員，不要自行更改任何設定。</div>
  </div>

  <div class="section">
    <h2>4. 課堂頁（/classes）內容管理</h2>
    <p>課堂頁展示所有已發布的課程卡片，每張卡片包含課程名稱、時長、強度與簡介。本節說明如何在後台管理課程。</p>

    <h3>4.1 新增一筆課程</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Classes</strong>。</li>
      <li><span class="stepnum">2</span>點擊右上角 <strong>New Document</strong>。</li>
      <li><span class="stepnum">3</span>填寫欄位（必填欄位見 4.4 說明）：
        <ul>
          <li><strong>Title</strong>：課程名稱，例如「Hatha Flow」。</li>
          <li><strong>Time（時間，選填）</strong>：上課時間，例如「逢星期六 10:00–11:00」，顯示在導師一行上方；未填寫則不顯示。</li>
          <li><strong>Instructor（導師，選填）</strong>：導師名稱，顯示在課程名稱下方；未填寫則不顯示。</li>
          <li><strong>Description</strong>：課程簡介文字。分段方法：段與段之間空一行，網站會按相同方式分段顯示。</li>
          <li><strong>Duration</strong>：課程長度，例如「60 min」。</li>
          <li><strong>Intensity</strong>：強度，例如「★★☆☆☆」。</li>
          <li><strong>正文編輯器（選填）</strong>：Title 下方沒有標籤的大編輯區。目前課堂頁不會顯示正文，詳細課程說明請寫在 Description；正文僅作內部紀錄／日後擴充。</li>
          <li><strong>Cover Image（選填）</strong>：在欄位區（與 Duration、Intensity 同一區）上傳課程代表圖，會以正方形顯示在課程卡片上方（建議正方形圖片，例如 1080×1080；非正方形會自動裁切填滿）；未上傳時顯示佔位圖。</li>
        </ul>
      </li>
      <li><span class="stepnum">4</span>點擊 <strong>Publish</strong>（發布）按鈕。</li>
      <li><span class="stepnum">5</span>等待部署完成，課程即顯示於 <code>/classes</code> 頁面。</li>
    </ol>

    <h3>4.2 修改現有課程</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Classes</strong>。</li>
      <li><span class="stepnum">2</span>在內容列表中，點擊想修改的課程標題。</li>
      <li><span class="stepnum">3</span>修改欄位內容。</li>
      <li><span class="stepnum">4</span>點擊 <strong>Publish</strong>（或 <strong>Save</strong> 儲存草稿）。</li>
    </ol>
    <div class="box tip"><strong>小提醒：</strong>發布新版本後，網站會自動更新。若只想保留修改但暫不上線，選取草稿狀態即可。</div>

    <h3>4.3 刪除課程</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Classes</strong>。</li>
      <li><span class="stepnum">2</span>點擊想刪除的課程標題進入編輯畫面。</li>
      <li><span class="stepnum">3</span>點擊畫面中的 <strong>Delete</strong>（刪除）按鈕。</li>
      <li><span class="stepnum">4</span>確認刪除後，該課程即自網站移除。</li>
    </ol>
    <div class="box warn"><strong>注意：</strong>刪除會直接從 GitHub 儲存庫移除該內容檔案，刪除後無法在後台復原（GitHub 提交歷史中仍可找回，但需開發人員協助）。建議刪除前先改為<strong>草稿</strong>狀態確認網站顯示無誤，確定不再需要才刪除。</div>

    <h3>4.4 課程欄位說明</h3>
    <table class="field-table">
      <tr><th>欄位</th><th>顯示位置</th><th>必填</th><th>範例</th></tr>
      <tr><td>Title</td><td>卡片標題</td><td><span class="req">必填</span></td><td>Hatha Flow</td></tr>
      <tr><td>Time（時間）</td><td>導師一行上方「時間：…」（未填寫則不顯示）</td><td>選填</td><td>逢星期六 10:00–11:00</td></tr>
      <tr><td>Instructor（導師）</td><td>課程名稱下方「導師：名字」（未填寫則不顯示）</td><td>選填</td><td>Kathy</td></tr>
      <tr><td>Description</td><td>卡片內文</td><td><span class="req">必填</span></td><td>透過溫和的流動與呼吸練習…</td></tr>
      <tr><td>Duration</td><td>卡片右上角標籤</td><td>選填</td><td>60 min</td></tr>
      <tr><td>Intensity</td><td>卡片「強度:」一行</td><td>選填</td><td>★★☆☆☆</td></tr>
      <tr><td>正文編輯器</td><td>（課堂頁未顯示；位於 Title 下方，沒有標籤，詳細說明請寫在 Description）</td><td>選填</td><td>內部紀錄／擴充</td></tr>
      <tr><td>Cover Image</td><td>卡片上方正方形封面圖（建議 1080×1080，未上傳時顯示佔位圖）</td><td>選填</td><td>課程代表圖</td></tr>
    </table>
    <div class="box tip"><strong>小提醒：</strong>每張課程卡底部會自動顯示「Book Now 立即報名」WhatsApp 按鈕，點擊後會開啟 WhatsApp 並預填「本人想預約（課程名稱）課堂」，無需另外設定。</div>
  </div>

  <div class="section">
    <h2>5. 培訓及工作坊頁（/workshops）內容管理</h2>
    <p>培訓及工作坊頁以列表形式展示每一場工作坊，包含日期時間、地點、價格、報名連結與簡介，並提供「立即報名」按鈕。本節說明如何管理工作坊內容。</p>

    <h3>5.1 新增一筆工作坊</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Workshops</strong>。</li>
      <li><span class="stepnum">2</span>點擊右上角 <strong>New Document</strong>。</li>
      <li><span class="stepnum">3</span>填寫欄位（必填欄位見 5.4 說明）：
        <ul>
          <li><strong>Title</strong>：工作坊名稱。</li>
          <li><strong>Instructor（導師，選填）</strong>：導師名稱，會顯示在日期之前。</li>
          <li><strong>Date &amp; Time</strong>：日期與時間，例如「2026-09-12 14:00–17:00」。</li>
          <li><strong>Location</strong>：地點，例如「Kalki Studio」。</li>
          <li><strong>Price</strong>：費用，例如「HK$ 880」。</li>
          <li><strong>Registration Link</strong>：報名表單網址（會出現在「立即報名」按鈕）。</li>
          <li><strong>Short Description</strong>：工作坊簡介。</li>
          <li><strong>Cover Image（選填）</strong>：工作坊代表圖，會以正方形顯示在卡片左邊（建議正方形圖片，例如 1080×1080；未上傳時顯示佔位圖）。</li>
        </ul>
      </li>
      <li><span class="stepnum">4</span>點擊 <strong>Publish</strong>（發布）按鈕。</li>
      <li><span class="stepnum">5</span>等待部署完成，工作坊即顯示於 <code>/workshops</code> 頁面。</li>
    </ol>

    <h3>5.2 修改現有工作坊</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Workshops</strong>。</li>
      <li><span class="stepnum">2</span>點擊想修改的工作坊標題。</li>
      <li><span class="stepnum">3</span>修改欄位內容。</li>
      <li><span class="stepnum">4</span>點擊 <strong>Publish</strong>（或 <strong>Save</strong> 儲存草稿）。</li>
    </ol>

    <h3>5.3 刪除工作坊</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Workshops</strong>。</li>
      <li><span class="stepnum">2</span>點擊想刪除的工作坊標題進入編輯畫面。</li>
      <li><span class="stepnum">3</span>點擊 <strong>Delete</strong>（刪除）按鈕並確認。</li>
    </ol>
    <div class="box warn"><strong>注意：</strong>刪除工作坊後，若 Workshops 集合中沒有任何已發布的內容，培訓及工作坊頁會顯示「目前沒有即將舉辦的工作坊」的空狀態訊息，屬正常現象。</div>

    <h3>5.4 工作坊欄位說明</h3>
    <table class="field-table">
      <tr><th>欄位</th><th>顯示位置</th><th>必填</th><th>範例</th></tr>
      <tr><td>Title</td><td>工作坊標題</td><td><span class="req">必填</span></td><td>脈輪淨化工作坊</td></tr>
      <tr><td>Instructor（導師）</td><td>🧘 導師名稱（顯示在日期之前，未填不顯示）</td><td>選填</td><td>Samantha Ho</td></tr>
      <tr><td>Date &amp; Time</td><td>📅 日期時間</td><td>選填</td><td>2026-09-12 14:00–17:00</td></tr>
      <tr><td>Location</td><td>📍 地點</td><td>選填</td><td>Kalki Studio</td></tr>
      <tr><td>Price</td><td>💲 費用</td><td>選填</td><td>HK$ 880</td></tr>
      <tr><td>Registration Link</td><td>「立即報名」按鈕連結</td><td>選填</td><td>https://forms.google.com/…</td></tr>
      <tr><td>Short Description</td><td>工作坊簡介</td><td>選填</td><td>深入探索七大脈輪…</td></tr>
      <tr><td>Cover Image</td><td>卡片左邊正方形封面圖（建議 1080×1080，未上傳時顯示佔位圖）</td><td>選填</td><td>工作坊代表圖</td></tr>
    </table>
    <div class="box tip"><strong>小提醒：</strong>若未填寫 Registration Link，則該工作坊不會顯示報名按鈕。</div>
  </div>

  <div class="section">
    <h2>6. 商品頁（/shop）內容管理</h2>
    <p>商品頁分為兩層：<strong>商品列表頁</strong>（<code>/shop/energy-products</code>）以卡片形式展示商品，包含名稱、價格與封面圖；<strong>商品詳情頁</strong>（<code>/shop/product/&lt;商品網址&gt;</code>）展示完整資訊，包括貨號、圖片輪播、影片與詳細描述。本節說明如何在後台管理商品。</p>
    <div class="box info"><strong>說明：</strong>商店主頁（<code>/shop</code>）的宣傳橫幅與商品詳情頁的「送貨及須知」不屬於自行更新範疇，如需更改請聯絡開發人員。</div>

    <h3>6.1 新增一筆商品</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Products</strong>。</li>
      <li><span class="stepnum">2</span>點擊右上角 <strong>New Document</strong>。</li>
      <li><span class="stepnum">3</span>填寫欄位（必填欄位見 6.4 說明）：
        <ul>
          <li><strong>Product Name（Title）</strong>：商品名稱，例如「冥想香薰滾珠精油」。</li>
          <li><strong>Price</strong>：價格，例如「HKD$ 150」。</li>
          <li><strong>Description</strong>：商品簡介文字（用於列表頁搜尋；詳情頁沒有 Content 時亦會顯示）。列表卡片只顯示名稱、價格與封面圖，不顯示此欄位。</li>
          <li><strong>商品簡介（選填）</strong>：顯示於詳情頁產品描述上方的一段簡介。</li>
          <li><strong>使用方法／成份／保存須知（選填）</strong>：分別顯示於詳情頁對應的資訊區塊，未填寫則不顯示。</li>
          <li><strong>Category</strong>：商品分類，例如「空間及個人能量用品」。請使用既有分類名稱，寫法不同會多出一個篩選分類。</li>
          <li><strong>Cover Image（選填）</strong>：商品封面圖（列表卡片與詳情頁輪播第一張）。</li>
          <li><strong>貨號（Product Code，選填）</strong>：商品編號，例如「EP-002」，顯示於詳情頁。</li>
          <li><strong>額外圖片（選填）</strong>：多張圖片網址，以英文逗號分隔，會在詳情頁組成圖片輪播。</li>
          <li><strong>影片網址（選填）</strong>：影片網址，以英文逗號分隔。</li>
          <li><strong>Member Price（會員價，選填）</strong>：顯示於詳情頁價格下方，例如「HKD$ 120」。</li>
          <li><strong>Origin（產地，選填）</strong>：顯示於詳情頁「產地：」一行，例如「秘魯」。</li>
          <li><strong>Content（下方編輯器）</strong>：完整的商品描述，支援 Markdown 格式（顯示於詳情頁「產品描述」）。</li>
        </ul>
      </li>
      <li><span class="stepnum">4</span>點擊 <strong>Publish</strong>（發布）按鈕。</li>
      <li><span class="stepnum">5</span>等待部署完成，商品即顯示於 <code>/shop/energy-products</code> 列表頁。</li>
    </ol>
    <div class="box tip"><strong>小提醒：</strong>商品依「發布時間（publishedAt）」由新到舊排列，最新的顯示在最上方。填寫分類（Category）後，列表頁右上角即可依分類篩選商品。</div>

    <h3>6.2 修改現有商品</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Products</strong>。</li>
      <li><span class="stepnum">2</span>在內容列表中，點擊想修改的商品標題。</li>
      <li><span class="stepnum">3</span>修改欄位內容。</li>
      <li><span class="stepnum">4</span>點擊 <strong>Publish</strong>（或 <strong>Save</strong> 儲存草稿）。</li>
    </ol>
    <div class="box tip"><strong>小提醒：</strong>發布新版本後，網站會自動更新。若只想保留修改但暫不上線，選取草稿狀態即可。</div>

    <h3>6.3 刪除商品</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Products</strong>。</li>
      <li><span class="stepnum">2</span>點擊想刪除的商品標題進入編輯畫面。</li>
      <li><span class="stepnum">3</span>點擊 <strong>Delete</strong>（刪除）按鈕並確認。</li>
    </ol>
    <div class="box warn"><strong>注意：</strong>刪除會直接從 GitHub 儲存庫移除該商品檔案，刪除後無法在後台復原（GitHub 提交歷史中仍可找回，但需開發人員協助）。建議刪除前先改為<strong>草稿</strong>狀態確認網站顯示無誤，確定不再需要才刪除。</div>

    <h3>6.4 商品欄位說明</h3>
    <table class="field-table">
      <tr><th>欄位</th><th>顯示位置</th><th>必填</th><th>範例</th></tr>
      <tr><td>Product Name（Title）</td><td>卡片標題與詳情頁標題</td><td><span class="req">必填</span></td><td>冥想香薰滾珠精油</td></tr>
      <tr><td>Price</td><td>卡片與詳情頁價格</td><td>選填</td><td>HKD$ 150</td></tr>
      <tr><td>Description</td><td>列表頁搜尋依據（詳情頁無 Content 時顯示）</td><td>選填</td><td>純露噴霧結合了聖木與鼠尾草的精華…</td></tr>
      <tr><td>商品簡介</td><td>詳情頁產品描述上方</td><td>選填</td><td>淨化空間與氣場的天然聖木…</td></tr>
      <tr><td>使用方法</td><td>詳情頁「使用方法」區塊（未填寫則不顯示）</td><td>選填</td><td>點燃後輕揮煙霧…</td></tr>
      <tr><td>成份</td><td>詳情頁「成份」區塊（未填寫則不顯示）</td><td>選填</td><td>天然聖木</td></tr>
      <tr><td>保存須知</td><td>詳情頁「保存須知」區塊（未填寫則不顯示）</td><td>選填</td><td>存放於陰涼乾燥處</td></tr>
      <tr><td>Category</td><td>列表頁分類篩選、詳情頁麵包屑</td><td>選填</td><td>空間及個人能量用品</td></tr>
      <tr><td>Cover Image</td><td>卡片封面圖與詳情頁輪播</td><td>選填</td><td>商品封面圖</td></tr>
      <tr><td>貨號（Product Code）</td><td>詳情頁「貨號：」一行</td><td>選填</td><td>EP-002</td></tr>
      <tr><td>額外圖片（Images）</td><td>詳情頁圖片輪播（逗號分隔）</td><td>選填</td><td>/images/…, /images/…</td></tr>
      <tr><td>影片網址（Videos）</td><td>詳情頁圖片輪播中的影片</td><td>選填</td><td>https://…, https://…</td></tr>
      <tr><td>Member Price（會員價）</td><td>詳情頁價格下方「會員價：」一行</td><td>選填</td><td>HKD$ 120</td></tr>
      <tr><td>Origin（產地）</td><td>詳情頁「產地：」一行</td><td>選填</td><td>秘魯</td></tr>
      <tr><td>Content（編輯器）</td><td>詳情頁「產品描述」區塊（Markdown）</td><td>選填</td><td>完整的商品故事與說明…</td></tr>
    </table>
    <div class="box tip"><strong>小提醒：</strong>上傳圖片時，<strong>Cover Image</strong> 欄位會把圖片存入 <code>public/images/</code>；若要製作圖片輪播，請在「額外圖片」欄位貼上圖片網址（多張以英文逗號分隔）。詳細操作見 6.5。</div>
    <div class="box info"><strong>格式約定：</strong>價格請統一寫法（例如 <code>HKD$ 150</code>，會員價相同）；Category 請沿用既有分類名稱；封面圖建議直向 3:4 比例（例如 900 × 1200 像素），列表卡片顯示效果最佳。</div>

    <h3>6.5 如何加入多張圖片與影片（輪播）</h3>
    <p>商品詳情頁的圖片區支援<strong>多張圖片輪播</strong>與<strong>影片播放</strong>。請依以下步驟操作：</p>

    <p><strong>① 加入多張圖片（輪播）</strong></p>
    <ol>
      <li><span class="stepnum">1</span>第一張（封面）：在 <strong>Cover Image</strong> 欄位上傳圖片，Outstatic 會自動存入 <code>public/images/</code> 並填入網址。</li>
      <li><span class="stepnum">2</span>其餘圖片：在下方 <strong>Content 編輯器</strong>中輸入 <code>/</code> 叫出指令選單，選擇 <strong>Image</strong> → <strong>從電腦上傳</strong>（也可直接將圖片拖曳或貼上編輯器），逐張上傳。</li>
      <li><span class="stepnum">3</span>上傳後，從後台的<strong>媒體庫（Media Library）</strong>或編輯器中複製每張圖片的網址（格式如 <code>/images/檔名.jpg</code>）。</li>
      <li><span class="stepnum">4</span>將網址貼到「<strong>額外圖片（Images）</strong>」欄位，多張以<strong>英文逗號</strong>分隔，例如：<code>/images/1.jpg, /images/2.jpg, /images/3.jpg</code>。</li>
      <li><span class="stepnum">5</span>點擊 <strong>Publish</strong>，詳情頁即顯示圖片輪播與縮圖導覽。</li>
    </ol>

    <p><strong>② 加入影片</strong></p>
    <ul>
      <li>支援兩種類型：<strong>YouTube 網址</strong>（<code>youtube.com</code> 或 <code>youtu.be</code>），或<strong>影片檔直連網址</strong>（<code>.mp4</code>、<code>.webm</code>、<code>.mov</code>、<code>.ogg</code> 結尾）。</li>
      <li>將影片網址貼到「<strong>影片網址（Videos）</strong>」欄位，多支影片以<strong>英文逗號</strong>分隔。</li>
      <li>影片會顯示在詳情頁輪播中（圖片之後），縮圖會加上播放圖示。</li>
    </ul>
    <div class="box warn"><strong>注意：</strong>「額外圖片」與「影片網址」欄位只能貼<strong>網址</strong>，無法直接在欄位內上傳檔案。所有圖片請先透過 Cover Image 或內容編輯器上傳後，再將網址複製到欄位中；影片請使用已公開的網址（例如 YouTube 連結）。</div>
  </div>

  <div class="section">
    <h2>7. Blog 文章（/blog）內容管理</h2>
    <p>Blog 列表頁展示所有已發布文章的封面圖、標題、日期、分類與簡介，點擊卡片進入文章頁閱讀全文。文章依發布時間由新到舊排列；未有已發布文章時，列表頁會顯示「目前尚未有文章」的空狀態訊息，屬正常現象。</p>

    <h3>7.1 新增一篇文章</h3>
    <ol>
      <li>在後台左側選擇 <strong>Blog</strong> 集合，點擊新增。</li>
      <li>填寫 <strong>Title</strong>（文章標題），並在 Title 下方沒有標籤的正文編輯區撰寫文章內容。</li>
      <li>填寫 <strong>Description（簡介）</strong>：顯示在列表卡片上，建議一至兩句。</li>
      <li>上傳 <strong>Cover Image</strong>（封面圖）：顯示在列表卡片及文章頁頂部，建議橫向圖片（例如 1200×800）。</li>
      <li>填寫 <strong>Category（分類）</strong>與 <strong>Author（作者）</strong>（選填）。</li>
      <li>點擊 <strong>Publish</strong> 發布，約 1–3 分鐘後文章即出現在網站 Blog 頁。</li>
    </ol>
    <div class="box tip"><strong>小提醒：</strong>後台已預置一篇「歡迎來到 Kalki Wellness Blog」範例文章，可照著它的格式撰寫新文章。正文段與段之間空一行即分段；編輯器工具列可加標題、粗體、清單、連結與圖片。</div>

    <h3>7.2 修改／刪除文章</h3>
    <p>在 Blog 集合點擊文章即可修改，改好後再次 Publish。刪除前建議先改為草稿（draft）確認網站不再顯示，再決定是否刪除；已刪除的文章無法從後台復原。</p>

    <h3>7.3 文章欄位說明</h3>
    <table>
      <tr><th>欄位</th><th>說明</th><th>必填</th><th>顯示位置</th></tr>
      <tr><td>Title</td><td>文章標題</td><td>是</td><td>列表卡片、文章頁標題</td></tr>
      <tr><td>正文編輯器</td><td>文章內容（位於 Title 下方，沒有標籤）</td><td>建議填寫</td><td>文章頁全文</td></tr>
      <tr><td>Description（簡介）</td><td>一至兩句摘要</td><td>建議填寫</td><td>列表卡片、分享預覽</td></tr>
      <tr><td>Cover Image</td><td>封面圖（橫向為佳）</td><td>選填</td><td>列表卡片、文章頁頂部</td></tr>
      <tr><td>Category（分類）</td><td>例如「瑜伽知識」、「頌缽療癒」；沿用相同名稱</td><td>選填</td><td>列表卡片、文章頁標題下方</td></tr>
      <tr><td>Author（作者）</td><td>作者名稱</td><td>選填</td><td>文章頁標題下方</td></tr>
    </table>
    <h3>7.4 在文章加入相片與表格</h3>
    <ul>
      <li><strong>相片：</strong>在正文編輯器中把游標放到想插入的位置，使用編輯器的圖片功能上傳或插入相片；相片在文章頁會全闊顯示並帶圓角。封面圖（Cover Image）則顯示在列表卡片及文章頁頂部。</li>
      <li><strong>表格：</strong>正文是富文本格式編輯器，在新一行輸入 <code>/</code> 打開插入選單，選擇「表格」即插入 3×3 連表頭表格，點入每一格打字即可。選取文字亦可使用格式工具列（粗體、斜體、刪除線、連結、程式碼），插入選單亦可加標題、清單、引言與程式碼。</li>
    </ul>
    <p>表格在文章頁會自動套用網站風格（啡色表頭、框線、隔行底色），手機上可左右捲動查看，不會撐爆版面。</p>
    <div class="box warn"><strong>注意：</strong>只有已發布（published）的文章會在網站顯示，草稿文章的網址會顯示找不到頁面（404），屬正常現象。</div>
  </div>

  <div class="section">
    <h2>8. 導師頁（/ourteam）內容管理</h2>
    <p>導師頁分為「我們的創辦人」（大圖＋簡介＋資歷）與「與我們同行的導師」（正方形相片格）兩部分，全部由後台 <strong>Team</strong> 集合管理。現有六位成員已預先建立，修改欄位後 Publish 即可更新網站。</p>

    <h3>8.1 修改／新增／刪除導師</h3>
    <ol>
      <li><span class="stepnum">1</span>登入後台，點擊左側 <strong>Team</strong>。</li>
      <li><span class="stepnum">2</span>修改：點擊成員姓名進入編輯；新增：點擊右上角 <strong>New Document</strong>；刪除：進入編輯畫面後點擊 <strong>Delete</strong> 並確認。</li>
      <li><span class="stepnum">3</span>填寫欄位（見 8.2），點擊 <strong>Publish</strong>，約 1–3 分鐘後網站更新。</li>
    </ol>
    <div class="box warn"><strong>注意：</strong>分類必須填「創辦人」或「導師」其中一個，填錯會令成員顯示在錯誤部分。刪除前建議先改為草稿確認版面無誤。</div>

    <h3>8.2 導師欄位說明</h3>
    <table class="field-table">
      <tr><th>欄位</th><th>顯示位置</th><th>必填</th><th>範例</th></tr>
      <tr><td>Name（姓名）</td><td>成員姓名</td><td><span class="req">必填</span></td><td>Bella Wong</td></tr>
      <tr><td>Category（分類）</td><td>決定顯示部分：創辦人＝大版面；導師＝相片格</td><td><span class="req">必填</span></td><td>創辦人／導師</td></tr>
      <tr><td>Role（職銜）</td><td>姓名下方職銜（導師格主要顯示）</td><td>選填</td><td>尼泊爾頌缽聲音治療師</td></tr>
      <tr><td>Bio（簡介）</td><td>創辦人簡介段落</td><td>選填</td><td>貝拉相信幸福源於日常修行…</td></tr>
      <tr><td>Qualifications（資歷）</td><td>創辦人資歷清單，一行一項</td><td>選填</td><td>E-RYT 500 瑜伽導師</td></tr>
      <tr><td>Photo（相片）</td><td>創辦人 4:5 直向大圖；導師正方形相</td><td>選填</td><td>建議創辦人 900×1125、導師 1080×1080</td></tr>
      <tr><td>Display Order（顯示次序）</td><td>數字越小越前</td><td>選填</td><td>1、2、3…</td></tr>
    </table>
    <div class="box tip"><strong>小提醒：</strong>正文編輯器無需填寫，所有內容都在右邊欄位區。若 Team 集合沒有任何已發布成員，網站會顯示內建的備用名單，不會變成空白頁。</div>
  </div>

  <div class="section">
    <h2>9. 發布流程與網站更新</h2>
    <h3>9.1 內容發布到上線的完整流程</h3>
    <ol>
      <li><span class="stepnum">1</span>在後台新增或修改內容。</li>
      <li><span class="stepnum">2</span>點擊 <strong>Publish</strong> —— 內容會以 Markdown 檔案寫入 <code>outstatic/content/</code> 並自動 Commit 到 GitHub。</li>
      <li><span class="stepnum">3</span>部署平台（如 Vercel）偵測到新的 Commit，自動重新建置。</li>
      <li><span class="stepnum">4</span>建置完成（約 1–3 分鐘）後，網站即顯示最新內容。</li>
    </ol>
    <div class="box tip"><strong>發布後檢查清單：</strong>① 等待約 1–3 分鐘；② 開啟對應頁面（/classes、/workshops、/shop、/blog 或 /ourteam）重新整理，確認內容正確顯示；③ 如有錯誤，回到後台修正後再次 Publish；④ 超過 5 分鐘仍未更新，請聯絡開發人員。</div>

    <h3>9.2 只有「已發布」的內容會顯示</h3>
    <p>課程、工作坊、商品、Blog 與導師頁面都只會讀取 <code>status: published</code> 的內容。草稿（draft）狀態的內容只會出現在後台，不會顯示於網站。</p>

    <h3>9.3 排序規則</h3>
    <p>課程、工作坊、商品與 Blog 文章依「發布時間（publishedAt）」由新到舊排列，最新的顯示在最上方。<strong>導師頁例外</strong>：依每位成員的「Display Order（顯示次序）」數字由小到大排列，改發布時間不會影響導師次序。</p>
    <div class="box info"><strong>如何調整顯示順序？</strong><br>課程、工作坊、商品與 Blog：在後台編輯內容，修改其發布時間欄位（publishedAt），較新的時間會排在前面。導師頁：在 Team 集合修改每位成員的 Display Order 數字，數字越小越前。</div>

    <h3>9.4 上傳圖片</h3>
    <ul>
      <li>在編輯畫面的 <strong>Cover Image</strong> 欄位（導師頁為 <strong>Photo</strong> 欄位）可上傳圖片，Outstatic 會將圖片存入 <code>public/images/</code>。</li>
      <li>課程的封面圖會顯示在課程卡片上方；未上傳封面圖的課程會顯示佔位圖（Image 區塊）。</li>
      <li>商品的封面圖與額外圖片會直接顯示於列表頁與詳情頁輪播，無需額外調整程式碼。</li>
      <li>導師相片（Photo）會顯示在導師頁：創辦人為 4:5 直向大圖，導師為正方形相；未上傳時顯示佔位圖。</li>
    </ul>
  </div>

  <div class="section">
    <h2>10. 備用資料（Fallback）機制說明</h2>
    <p>為避免 CMS 尚未設定或沒有內容時網站一片空白，程式內建了備用資料機制。了解它可避免誤會。</p>

    <h3>10.1 課堂頁（Classes）</h3>
    <ul>
      <li>當 <strong>Classes 集合中沒有任何已發布的內容</strong>時，頁面會顯示程式內建的 3 筆示範課程（Hatha Flow、Vinyasa、Yin Yoga）。</li>
      <li>只要您在後台發布 <strong>至少一筆</strong>課程，頁面就會改為顯示 CMS 中的真實內容（示範課程不再出現）。</li>
    </ul>

    <h3>10.2 培訓及工作坊頁（Workshops）</h3>
    <ul>
      <li>培訓及工作坊頁<strong>沒有</strong>內建的備用資料。當 Workshops 集合中沒有任何已發布的內容時，頁面會顯示「目前沒有即將舉辦的工作坊」空狀態訊息。</li>
    </ul>

    <h3>10.3 商品頁（Products）</h3>
    <ul>
      <li>商品列表頁（<code>/shop/energy-products</code>）<strong>沒有</strong>內建的備用資料。當 Products 集合中沒有任何已發布的內容時，頁面會顯示「找不到相關商品」空狀態訊息，屬正常現象。</li>
      <li>商店主頁（<code>/shop</code>）的宣傳橫幅若無已發布的「商店橫幅（Shop Banners）」內容，會顯示程式內建的示範橫幅。</li>
    </ul>
    <h3>10.4 Blog 與導師頁（Blog / Team）</h3>
    <ul>
      <li>Blog <strong>沒有</strong>備用資料，沒有已發布文章時顯示「目前尚未有文章」空狀態。</li>
      <li>導師頁<strong>有</strong>備用名單：當 Team 集合中沒有任何已發布成員時，網站會顯示程式內建的六位成員名單；只要發布至少一位成員，即改為顯示後台內容。</li>
    </ul>
    <div class="box warn"><strong>重要：</strong>若在課堂頁（Classes）看到示範課程（Hatha Flow、Vinyasa、Yin Yoga），表示該集合目前沒有已發布的真實內容 —— 請在後台發布一筆真實課程，示範項目即會消失。</div>
  </div>

  <div class="section">
    <h2>11. 常見問題</h2>
    <h3>Q1. 我發布了內容，但網站沒有更新？</h3>
    <p>請確認：① 內容狀態為「已發布（published）」；② 部署平台已成功完成建置（約需 1–3 分鐘）；③ 若部署失敗，GitHub 儲存庫或部署平台的記錄中會有錯誤訊息，可請開發人員查看。</p>

    <h3>Q2. 為什麼網站顯示的內容和我後台看到的不同？</h3>
    <p>最可能的原因：網站顯示的是「備用資料」（第 10 章）。當後台 Classes 集合沒有已發布內容時，網站會顯示內建的示範課程（Hatha Flow、Vinyasa、Yin Yoga）。請在後台發布一筆真實課程。導師頁同樣有備用名單（Team 集合沒有已發布成員時顯示內建六位成員）。培訓及工作坊頁、商品列表頁與 Blog 則無此機制，沒有已發布內容時會顯示空狀態訊息。</p>

    <h3>Q3. 刪除了內容，可以復原嗎？</h3>
    <p>後台刪除會直接移除 GitHub 中的檔案，無法在後台復原。但由於內容都儲存在 GitHub，開發人員可以從提交歷史（git history）找回被刪除的檔案。</p>

    <h3>Q4. 可以在手機上管理內容嗎？</h3>
    <p>可以。只要瀏覽器能開啟後台網址並能以 GitHub 登入，就能管理內容。建議使用電腦操作以獲得較佳體驗。</p>

    <h3>Q5. 新增內容時，後台沒有某些欄位？</h3>
    <p>欄位由開發人員預先定義。若您需要的欄位未有顯示，請聯絡開發人員加入，不要自行更改後台以外的設定。</p>

    <h3>Q6. 可以直接編輯網站檔案嗎？</h3>
    <p>不建議。請一律經<strong>後台</strong>新增／修改並點擊 Publish，內容才會正確同步到網站；直接編輯檔案可能不會顯示，甚至造成格式錯誤。</p>

    <div class="box info"><strong>需要協助？</strong><br>若遇到後台無法登入、建置失敗或需要調整版面，請聯絡網站開發人員。內容更新（新增／修改／刪除課程、工作坊、商品、Blog 文章與導師資料）可由您自行完成。</div>

    <p class="footnote">本指南對應專案：OurFunMedia/kalki-site ・ 技術棧：Next.js 16 + Outstatic CMS 2.x<br>版權所有 © Kalki Wellness</p>
  </div>
`;

export { guideStyles, guideBody };
