const projectData = {
    phases: [
        {
            id: 'phase1',
            title: 'Phase 1: 現況診斷與遺澤定義',
            duration: '2-3個月',
            purpose: '建立輔導基礎，釐清創辦人核心價值',
            color: '#e53e3e',
            icon: '🔍',
            storyScenario: `
                <div class="story-box">
                    <h4>📖 情境故事：王老闆的覺醒</h4>
                    <p>58歲的<strong>王志明</strong>是「精銳扳手」的創辦人，員工120人，年營收5億。一天，他看到老同業「阿發伯」因心肌梗塞過世後，公司半年內被迫清算的新聞，深受震撼。</p>
                    <p>王老闆打電話給顧問說：「我不能讓我40年的心血，變成一場家族內鬥的災難。」於是，他決定正式啟動接班規劃的<strong>第一步：弄清楚自己真正想留下什麼</strong>。</p>
                    <blockquote>「我從來沒認真想過，除了錢和工廠，我還想給子女和員工什麼？」— 王志明</blockquote>
                </div>
            `,
            tasks: [
                {
                    title: '企業現況全面盤點',
                    summary: '透過「接班準備度儀表板」評估企業、家族、法律與個人四大面向的現況。',
                    content: `
                        <h3>步驟說明</h3>
                        <p>建立「接班準備度儀表板」，針對以下四大面向進行評分 (1-5分)：</p>
                        <ul>
                            <li><strong>企業面</strong>：營運獨立性、管理團隊完整性、財務透明度。</li>
                            <li><strong>家族面</strong>：接班意願、家族共識、股權結構。</li>
                            <li><strong>法律面</strong>：遺囑完整性、信託架構、稅務規劃。</li>
                            <li><strong>個人面</strong>：創辦人放手意願、退休生活規劃。</li>
                        </ul>
                        <p><strong>評分機制：</strong>低於3分為高風險區域，需優先處理。</p>
                    `,
                    examples: `
                        <div class="example-box failure">
                            <h4>❌ 失敗案例：A公司 (評分不足)</h4>
                            <p>創辦人突發心肌梗塞，因未盤點法律與財務現況，導致公司資產被凍結，家族為爭產對簿公堂，最終公司被迫清算。</p>
                        </div>
                    `
                },
                {
                    title: '創辦人價值觀深度訪談',
                    summary: '釐清創辦人真正想留下的「遺澤」，包含有形資產與無形價值。',
                    content: `
                        <h3>核心概念</h3>
                        <p>遺澤 (Legacy) 不只是錢，還包括價值觀、文化與社會影響力。訪談重點：</p>
                        <ul>
                            <li><strong>有形遺澤</strong>：財富、股權、不動產。</li>
                            <li><strong>無形遺澤</strong>：誠信正直、技術傳承、照顧員工的文化。</li>
                        </ul>
                        <h3>自我檢視問題</h3>
                        <p>「我最希望後人記得我什麼？」、「這家公司存在的意義是什麼？」</p>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 成功案例：Patagonia</h4>
                            <p>創辦人修納德確認「環保」優於「賺錢」，因此將股權捐給信託與基金會，確保公司獲利永遠用於拯救地球。</p>
                        </div>
                    `
                },
                {
                    title: '五大利害關係人期望調查',
                    summary: '分析自己、家族、員工、商業夥伴、社會五方期望，找出潛在衝突。',
                    content: `
                        <h3>分析框架</h3>
                        <p>針對每一群體列出期望並標註重要性 (⭐⭐⭐)：</p>
                        <ol>
                            <li><strong>自己</strong>：退休生活費用、社會地位、控制權。</li>
                            <li><strong>家族</strong>：財務安全、接班機會、公平性。</li>
                            <li><strong>員工</strong>：工作權保障、分紅機會、升遷管道。</li>
                            <li><strong>夥伴</strong>：供貨穩定、品質保證。</li>
                            <li><strong>社會</strong>：在地就業、公益回饋。</li>
                        </ol>
                    `,
                    examples: `
                         <div class="example-box mixed">
                            <h4>⚠️ 常見衝突</h4>
                            <p><strong>個人財富 vs. 員工保障</strong>：賣給私募基金可獲取最高現金，但員工可能被裁員。需透過取捨原則來決定。</p>
                        </div>
                    `
                },
                {
                    title: '遺澤目標定義與排序',
                    summary: '建立「取捨原則」，當目標衝突時的決策依據。',
                    content: `
                        <h3>撰寫遺澤宣言</h3>
                        <p>將模糊的想法化為具體文字：</p>
                        <blockquote>
                            「我希望這家公司再活50年...我願意讓有能力的長子主導，給次女合理財務補償，並保留10%股份給核心員工。」
                        </blockquote>
                        <h3>取捨原則</h3>
                        <ul>
                            <li>「企業永續」優先於「子女絕對平等」。</li>
                            <li>「員工保障」優先於「出售最高價」。</li>
                        </ul>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 案例：扳手廠C創辦人</h4>
                            <p>決定「長子接班、次女領股利、高層入股」，明確拒絕了外資的高價收購，因為「想保留台灣製造的根」。</p>
                        </div>
                    `
                }
            ],
            deliverables: [
                {
                    title: '企業診斷報告',
                    summary: '包含接班準備度儀表板與風險評估。',
                    content: `
                        <h3>📋 報告架構範例</h3>
                        <ol>
                            <li><strong>封面</strong>：公司名稱、報告日期、顧問簽名</li>
                            <li><strong>執行摘要</strong>：整體準備度評分 (1-5分)、最大風險項目</li>
                            <li><strong>接班準備度儀表板</strong>：四大面向評分表</li>
                            <li><strong>風險分析</strong>：紅燈項目優先處理建議</li>
                            <li><strong>行動建議</strong>：短期 (3個月) 與中期 (1年) 待辦事項</li>
                        </ol>
                        
                        <h3>📊 儀表板範例格式</h3>
                        <table class="wiki-table">
                            <tr><th>評估面向</th><th>評估項目</th><th>評分 (1-5)</th><th>備註</th></tr>
                            <tr><td>企業面</td><td>營運獨立性</td><td>3</td><td>創辦人仍主導業務開發</td></tr>
                            <tr><td>企業面</td><td>管理團隊完整性</td><td>4</td><td>已培養3位主管</td></tr>
                            <tr><td>家族面</td><td>接班意願明確度</td><td>2</td><td>長子猶豫中</td></tr>
                            <tr><td>法律面</td><td>遺囑完整性</td><td>1</td><td>尚未立遺囑</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box info">
                            <h4>💡 範例輸出</h4>
                            <p><strong>整體評分：2.8 / 5.0 (黃燈)</strong></p>
                            <p>最大風險：法律面準備度僅 1.5 分，建議立即諮詢律師完成遺囑與信託規劃。</p>
                        </div>
                    `
                },
                {
                    title: '遺澤定義文件',
                    summary: '創辦人的價值觀宣言與優先順序。',
                    content: `
                        <h3>📋 文件架構</h3>
                        <ol>
                            <li><strong>我的創業初衷</strong>：為什麼當初要創業？</li>
                            <li><strong>我希望留下的影響</strong>：有形 vs. 無形遺澤</li>
                            <li><strong>優先順序宣言</strong>：當目標衝突時的取捨原則</li>
                            <li><strong>絕對不可妥協的底線</strong>：紅線清單</li>
                        </ol>
                        
                        <h3>✍️ 撰寫範例</h3>
                        <blockquote style="background: #f7fafc; padding: 15px; border-radius: 8px;">
                            <strong>我的遺澤宣言</strong><br><br>
                            我創業40年，最想留給世界的是：<br>
                            1. 一家能再活50年的公司<br>
                            2. 100個養家活口的工作機會<br>
                            3. 「台灣製造」的品質堅持<br><br>
                            <strong>優先順序：</strong>企業永續 > 員工保障 > 家族和諧 > 個人財富
                        </blockquote>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 王老闆的遺澤宣言</h4>
                            <p>「我寧可讓有能力的專業經理人接班，也不願讓不適任的子女毀掉公司。品質是我的招牌，絕對不能為了省成本而偷工減料。」</p>
                        </div>
                    `
                },
                {
                    title: '利害關係人期望矩陣',
                    summary: '五方期望與衝突點熱力圖。',
                    content: `
                        <h3>📋 矩陣格式</h3>
                        <table class="wiki-table">
                            <tr><th>利害關係人</th><th>期望項目</th><th>重要性</th><th>潛在衝突</th></tr>
                            <tr><td>創辦人</td><td>安心退休、保有影響力</td><td>⭐⭐⭐⭐⭐</td><td>與放手接班衝突</td></tr>
                            <tr><td>配偶</td><td>退休旅遊、孫輩教育基金</td><td>⭐⭐⭐⭐</td><td>需要流動現金</td></tr>
                            <tr><td>長子</td><td>完全掌控權</td><td>⭐⭐⭐⭐⭐</td><td>與員工參與衝突</td></tr>
                            <tr><td>次女</td><td>公平股權分配</td><td>⭐⭐⭐⭐</td><td>與能力導向衝突</td></tr>
                            <tr><td>核心員工</td><td>工作保障、分紅機會</td><td>⭐⭐⭐⭐</td><td>與家族控制衝突</td></tr>
                        </table>
                        
                        <h3>🔥 衝突熱力圖</h3>
                        <p>用顏色標註衝突程度：🔴 高度衝突 / 🟡 中度衝突 / 🟢 低度衝突</p>
                    `,
                    examples: `
                        <div class="example-box warning">
                            <h4>⚠️ 常見高度衝突</h4>
                            <p><strong>長子 vs. 次女：</strong>「憑什麼他拿比較多？」<br>
                            <strong>解決方向：</strong>區分「經營權」與「財產權」，經營歸能者，財產可均分。</p>
                        </div>
                    `
                },
                {
                    title: '目標衝突分析表',
                    summary: '具體的取捨原則與解決方案。',
                    content: `
                        <h3>📋 分析表格式</h3>
                        <table class="wiki-table">
                            <tr><th>衝突項目</th><th>選項A</th><th>選項B</th><th>決策原則</th><th>最終決定</th></tr>
                            <tr>
                                <td>誰來接班？</td>
                                <td>長子（有意願但經驗不足）</td>
                                <td>專業經理人（有能力但非家族）</td>
                                <td>企業永續優先</td>
                                <td>長子接班，但需3年培訓期</td>
                            </tr>
                            <tr>
                                <td>員工分紅 vs. 家族獲利</td>
                                <td>高分紅（留人）</td>
                                <td>高股利（家族財富）</td>
                                <td>員工是資產</td>
                                <td>前5年高分紅，穩定後調整</td>
                            </tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box info">
                            <h4>💡 決策原則範例</h4>
                            <p>「當家族利益與公司利益衝突時，以公司利益為優先。因為公司好，家族才會好。」</p>
                        </div>
                    `
                }
            ]
        },
        {
            id: 'phase2',
            title: 'Phase 2: 方案研究與情境模擬',
            duration: '3-4個月',
            purpose: '探索可行接班方案，評估各方案利弊',
            color: '#ed8936',
            icon: '🔬',
            storyScenario: `
                <div class="story-box">
                    <h4>📖 情境故事：五條路的抉擇</h4>
                    <p>完成第一階段後，王老闆的顧問團隊提出了<strong>五種可能的接班方案</strong>。王老闆看著報告，頭很痛：「家族傳承？長女阿美有能力，但兒子阿凱會不滿。賣給外資？出價很高，但客戶和員工會有什麼反應？」</p>
                    <p>顧問建議：「先別急著選，我們一項一項模擬。用數據告訴您，哪條路比較適合精銳扳手。」</p>
                    <blockquote>「這不是比誰出價高，而是比誰能延續我們的價值。」— 王志明</blockquote>
                </div>
            `,
            tasks: [
                {
                    title: '五大接班選項深度研究',
                    summary: '家族傳承、出售/IPO、員工持股(ESOP)、客戶持有、慈善捐贈。',
                    content: `
                        <h3>五大方案總覽</h3>
                        <p>每種方案都有其適用情境與優缺點，需依據創辦人的「遺澤目標」選擇最適組合。</p>
                        
                        <div class="option-cards">
                            <div class="option-card" style="border-left-color: #48bb78;">
                                <h4>🏠 A. 家族傳承</h4>
                                <p class="option-scenario"><strong>適合情境：</strong>子女有意願且有能力接班</p>
                                <ul>
                                    <li><span class="pro">✓</span> 永續性高、文化延續</li>
                                    <li><span class="pro">✓</span> 決策效率高</li>
                                    <li><span class="con">✗</span> 家族衝突風險</li>
                                    <li><span class="con">✗</span> 富貴病、接班人能力不足</li>
                                </ul>
                                <p class="option-example">案例：Mars 巧克力、Chanel</p>
                            </div>
                            
                            <div class="option-card" style="border-left-color: #ed8936;">
                                <h4>💰 B. 出售/IPO</h4>
                                <p class="option-scenario"><strong>適合情境：</strong>急需現金、無合適接班人</p>
                                <ul>
                                    <li><span class="pro">✓</span> 現金入袋、獲利最大化</li>
                                    <li><span class="pro">✓</span> 引進專業資本</li>
                                    <li><span class="con">✗</span> 失去控制權</li>
                                    <li><span class="con">✗</span> 品牌文化可能消失</li>
                                </ul>
                                <p class="option-example">類型：戰略收購、私募基金 (PE)</p>
                            </div>
                            
                            <div class="option-card" style="border-left-color: #3182ce;">
                                <h4>👥 C. 員工持股 (ESOP)</h4>
                                <p class="option-scenario"><strong>適合情境：</strong>員工忠誠度高、獲利穩定</p>
                                <ul>
                                    <li><span class="pro">✓</span> 激勵極強、利益一致</li>
                                    <li><span class="pro">✓</span> 保留企業文化</li>
                                    <li><span class="con">✗</span> 財務槓桿高</li>
                                    <li><span class="con">✗</span> 治理結構複雜</li>
                                </ul>
                                <p class="option-example">案例：John Lewis 百貨、Publix 超市</p>
                            </div>
                            
                            <div class="option-card" style="border-left-color: #805ad5;">
                                <h4>🎁 D. 慈善捐贈/信託</h4>
                                <p class="option-scenario"><strong>適合情境：</strong>財富無虞、重視公益使命</p>
                                <ul>
                                    <li><span class="pro">✓</span> 永久名聲、稅務優惠</li>
                                    <li><span class="pro">✓</span> 使命永續</li>
                                    <li><span class="con">✗</span> 無現金收入</li>
                                    <li><span class="con">✗</span> 管理可能鬆散</li>
                                </ul>
                                <p class="option-example">案例：Patagonia 捐給環保信託</p>
                            </div>
                            
                            <div class="option-card" style="border-left-color: #e53e3e;">
                                <h4>🔀 E. 混合模式</h4>
                                <p class="option-scenario"><strong>適合情境：</strong>目標多元、想兼顧各方利益</p>
                                <ul>
                                    <li><span class="pro">✓</span> 彈性最高、可客製化</li>
                                    <li><span class="pro">✓</span> 平衡各方利益</li>
                                    <li><span class="con">✗</span> 架構複雜</li>
                                    <li><span class="con">✗</span> 需要專業設計</li>
                                </ul>
                                <p class="option-example">範例：家族35% + 員工30% + 基金會15% + 出售20%</p>
                            </div>
                        </div>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 手工具產業推薦</h4>
                            <p>根據產業特性，<strong>「家族+員工」混合模式</strong>最適合：家族持股 30-50% 確保控制權，員工持股 (ESOP) 20-30% 激勵核心幹部留任，其餘可考慮公益基金會或保留出售彈性。</p>
                        </div>
                    `
                },
                {
                    title: '財務情境模擬',
                    summary: '模擬樂觀、基準、悲觀三種情境下的財務狀況。',
                    content: `
                        <h3>模擬重點</h3>
                        <p>預測未來10年的現金流，特別是採行ESOP時的還款能力。</p>
                        <ul>
                            <li><strong>樂觀情境</strong>：營收成長10%，現金流充裕。</li>
                            <li><strong>基準情境</strong>：營收持平，勉強應付還款。</li>
                            <li><strong>悲觀情境</strong>：營收衰退5% (如大客戶流失)，是否會導致資金斷裂？</li>
                        </ul>
                    `,
                    examples: `
                        <div class="example-box warning">
                            <h4>⚠️ 案例教訓</h4>
                            <p>某螺絲廠過度樂觀，未預留緩衝金，遇到景氣反轉時因還不出ESOP貸款而面臨破產危機。</p>
                        </div>
                    `
                },
                {
                    title: '法律可行性評估',
                    summary: '檢視土地、勞資、環保等法律潛在風險。',
                    content: `
                        <h3>必查項目</h3>
                        <ul>
                            <li><strong>土地產權</strong>：是否有違建？工業用地是否合法使用？</li>
                            <li><strong>勞資關係</strong>：舊制退休金是否提撥足額？</li>
                            <li><strong>稅務風險</strong>：遺產稅與贈與稅的試算。</li>
                        </ul>
                    `,
                    examples: ''
                },
                {
                    title: '家族成員意見收集',
                    summary: '透過個別訪談，了解家族成員的真實想法。',
                    content: `
                        <h3>溝通策略</h3>
                        <p>不要在餐桌上談，要正式一對一訪談。</p>
                        <ul>
                            <li>確認子女接班意願 (是真的想接，還是被強迫？)。</li>
                            <li>了解配偶對退休生活的期望。</li>
                            <li>安撫非接班子女的剝奪感。</li>
                        </ul>
                    `,
                    examples: ''
                }
            ],
            deliverables: [
                {
                    title: '接班方案比較報告',
                    summary: '針對企業體質量身訂做的方案分析。',
                    content: `
                        <h3>📋 報告架構</h3>
                        <ol>
                            <li><strong>企業背景摘要</strong>：規模、產業、財務狀況</li>
                            <li><strong>遺澤目標回顧</strong>：創辦人優先順序</li>
                            <li><strong>五大方案適用性評估</strong>：逐一評分</li>
                            <li><strong>推薦方案</strong>：建議混合比例</li>
                            <li><strong>下一步行動</strong>：進入Phase 3的準備工作</li>
                        </ol>
                        
                        <h3>📊 評估矩陣範例</h3>
                        <table class="wiki-table">
                            <tr><th>方案</th><th>遺澤符合度</th><th>財務可行性</th><th>法律複雜度</th><th>推薦度</th></tr>
                            <tr><td>家族傳承</td><td>⭐⭐⭐⭐</td><td>⭐⭐⭐⭐⭐</td><td>⭐⭐⭐</td><td>高</td></tr>
                            <tr><td>出售/IPO</td><td>⭐⭐</td><td>⭐⭐⭐⭐</td><td>⭐⭐⭐⭐</td><td>低</td></tr>
                            <tr><td>員工持股</td><td>⭐⭐⭐⭐</td><td>⭐⭐⭐</td><td>⭐⭐</td><td>中高</td></tr>
                            <tr><td>混合模式</td><td>⭐⭐⭐⭐⭐</td><td>⭐⭐⭐</td><td>⭐⭐</td><td>最高</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 推薦結論範例</h4>
                            <p>建議採用「混合模式」：長女持股 40%（經營權）、長子持股 25%（財務投資）、員工持股 25%（ESOP）、公益基金 10%。</p>
                        </div>
                    `
                },
                {
                    title: '財務影響模擬表',
                    summary: '10年現金流預測模型。',
                    content: `
                        <h3>📋 模擬表格式</h3>
                        <table class="wiki-table">
                            <tr><th>年度</th><th>預估營收</th><th>ESOP還款</th><th>自由現金流</th><th>累計股權移轉%</th></tr>
                            <tr><td>Year 1</td><td>5.0億</td><td>2,000萬</td><td>3,000萬</td><td>10%</td></tr>
                            <tr><td>Year 2</td><td>5.2億</td><td>2,000萬</td><td>3,500萬</td><td>20%</td></tr>
                            <tr><td>Year 3</td><td>5.5億</td><td>2,000萬</td><td>4,000萬</td><td>30%</td></tr>
                            <tr><td>...</td><td>...</td><td>...</td><td>...</td><td>...</td></tr>
                            <tr><td>Year 10</td><td>7.0億</td><td>0</td><td>6,000萬</td><td>100%</td></tr>
                        </table>
                        
                        <h3>📈 三種情境比較</h3>
                        <ul>
                            <li><strong>樂觀</strong>：營收年成長 8%，第7年還清貸款</li>
                            <li><strong>基準</strong>：營收成長 3%，第10年還清貸款</li>
                            <li><strong>悲觀</strong>：營收衰退 5%，需延長至第15年</li>
                        </ul>
                    `,
                    examples: `
                        <div class="example-box warning">
                            <h4>⚠️ 壓力測試結果</h4>
                            <p>若第3年流失最大客戶（佔營收20%），現金流將轉負，需提前準備 1,500 萬緊急備用金。</p>
                        </div>
                    `
                },
                {
                    title: '法律風險評估書',
                    summary: '盡職調查 (DD) 報告摘要。',
                    content: `
                        <h3>📋 評估書架構</h3>
                        <ol>
                            <li><strong>土地與建物</strong>：產權狀態、違建風險</li>
                            <li><strong>勞資關係</strong>：退休金提撥、勞資糾紛歷史</li>
                            <li><strong>稅務</strong>：遺產稅/贈與稅試算、欠稅風險</li>
                            <li><strong>智慧財產</strong>：專利、商標歸屬</li>
                            <li><strong>環保</strong>：污染整治責任</li>
                        </ol>
                        
                        <h3>🚨 風險燈號</h3>
                        <table class="wiki-table">
                            <tr><th>項目</th><th>風險等級</th><th>說明</th><th>建議處置</th></tr>
                            <tr><td>土地</td><td>🟢 低</td><td>產權清晰</td><td>無</td></tr>
                            <tr><td>勞資</td><td>🟡 中</td><td>舊制退休金差額500萬</td><td>3年內補足</td></tr>
                            <tr><td>稅務</td><td>🔴 高</td><td>股權移轉恐觸發贈與稅</td><td>需規劃分年贈與</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box info">
                            <h4>💡 處置建議</h4>
                            <p>建議於移轉前 3 年開始規劃，每年贈與 244 萬（免稅額度內），搭配閉鎖性公司股權轉讓規劃。</p>
                        </div>
                    `
                },
                {
                    title: '家族共識會議紀錄',
                    summary: '家族內部對方案的初步共識決議。',
                    content: `
                        <h3>📋 會議紀錄格式</h3>
                        <ul>
                            <li><strong>會議日期</strong>：YYYY/MM/DD</li>
                            <li><strong>出席人員</strong>：創辦人、配偶、長子、次女</li>
                            <li><strong>會議主題</strong>：接班方案第一次家族討論</li>
                            <li><strong>討論要點</strong>：各方立場與關切</li>
                            <li><strong>決議事項</strong>：達成共識的項目</li>
                            <li><strong>待議事項</strong>：需要再討論的項目</li>
                        </ul>
                        
                        <h3>✍️ 紀錄範例</h3>
                        <blockquote style="background: #f7fafc; padding: 15px; border-radius: 8px;">
                            <strong>決議事項</strong>：<br>
                            1. 同意以「企業永續」為最高原則 ✓<br>
                            2. 同意長女擔任接班人 ✓<br>
                            3. 長子補償方案待議 ⏳
                        </blockquote>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 共識達成技巧</h4>
                            <p>使用「書面投票」讓每位家族成員先獨立表態，避免現場壓力導致違心附和。</p>
                        </div>
                    `
                }
            ]
        },
        {
            id: 'phase3',
            title: 'Phase 3: 方案選定與計畫制定',
            duration: '2-3個月',
            purpose: '確定最適方案，建立執行藍圖',
            color: '#3182ce',
            icon: '📝',
            storyScenario: `
                <div class="story-box">
                    <h4>📖 情境故事：拍板定案</h4>
                    <p>經過三個月的研究，王老闆終於做出決定。他召開家族會議宣布：「阿美接班，主導經營。阿凱擔任董事，監督角色。核心幹部可以認購 20% 股權，一起打拼。」</p>
                    <p>兒子阿凱起初不服：「憑什麼姊姊拿比較多？」王老闆回答：「這不是分家產，是選誰最適合帶領公司。你會拿到同等價值的股利，但經營權歸阿美。」</p>
                    <blockquote>「公平不等於平均。能者多勞，勞者多得。」— 王志明</blockquote>
                </div>
            `,
            tasks: [
                {
                    title: '方案選定與混合設計',
                    summary: '依據遺澤目標，量身打造混合股權結構。',
                    content: `
                        <h3>混合模式決策樹</h3>
                        <ol>
                            <li>家族有人接嗎？ → 有：家族持股 30-50%。</li>
                            <li>員工值得留嗎？ → 是：ESOP 20-40%。</li>
                            <li>想做公益嗎？ → 是：基金會 10-20%。</li>
                            <li>需要現金嗎？ → 是：出售部分老股 10-20%。</li>
                        </ol>
                    `,
                    examples: `
                        <div class="example-box info">
                            <h4>📊 設計範例</h4>
                            <p>長子接班 (35%) + 次女投資 (20%) + 員工持股 (30%) + 公益基金 (15%)。兼顧了傳承、公平、激勵與社會責任。</p>
                        </div>
                    `
                },
                {
                    title: '5-10年執行路徑規劃',
                    summary: '設定短中長期里程碑，分階段移轉權力與股權。',
                    content: `
                        <h3>階段劃分</h3>
                        <ul>
                            <li><strong>Phase I (1-3年)</strong>：創辦人帶領，接班人擔任特助/副總，建立制度。</li>
                            <li><strong>Phase II (4-6年)</strong>：共治時期，接班人升任總經理，創辦人任董事長 (保留否決權)。</li>
                            <li><strong>Phase III (7-10年)</strong>：全面交棒，創辦人轉榮譽職，僅參與重大策略。</li>
                        </ul>
                    `,
                    examples: ''
                },
                {
                    title: '治理架構設計',
                    summary: '從「老闆說了算」轉型為「董事會治理」。',
                    content: `
                        <h3>三層治理架構</h3>
                        <ol>
                            <li><strong>股東會</strong>：決定股利、章程修改。</li>
                            <li><strong>董事會</strong>：包含家族董事、獨立董事(外部專家)、員工董事。負責策略審核。</li>
                            <li><strong>經營團隊</strong>：總經理負責日常營運。</li>
                        </ol>
                    `,
                    examples: ''
                }
            ],
            deliverables: [
                {
                    title: '接班執行計畫書',
                    summary: '包含時程表、責任分工與預算。',
                    content: `
                        <h3>📋 計畫書架構</h3>
                        <ol>
                            <li><strong>計畫摘要</strong>：目標、範圍、時程</li>
                            <li><strong>里程碑時程表</strong>：10年大事記</li>
                            <li><strong>責任分工矩陣</strong>：誰負責什麼</li>
                            <li><strong>預算編列</strong>：法律、顧問、教育訓練費用</li>
                            <li><strong>風險與應變</strong>：Plan B 清單</li>
                        </ol>
                        
                        <h3>📅 里程碑範例</h3>
                        <table class="wiki-table">
                            <tr><th>年份</th><th>里程碑</th><th>負責人</th><th>完成標準</th></tr>
                            <tr><td>Year 1</td><td>完成法律架構</td><td>律師團隊</td><td>合約簽署</td></tr>
                            <tr><td>Year 2</td><td>接班人完成EMBA</td><td>長女</td><td>取得學位</td></tr>
                            <tr><td>Year 3</td><td>ESOP第一期認購</td><td>人資</td><td>認購率>80%</td></tr>
                            <tr><td>Year 5</td><td>創辦人退居董事長</td><td>創辦人</td><td>總經理交接典禮</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box info">
                            <h4>💰 預算編列範例</h4>
                            <p>律師顧問費：50萬/年 × 3年 = 150萬<br>
                            接班人培訓：EMBA 60萬 + 海外參訪 30萬 = 90萬<br>
                            ESOP 設計費：80萬 (一次性)<br>
                            <strong>總計：約 320 萬</strong></p>
                        </div>
                    `
                },
                {
                    title: '治理架構設計圖',
                    summary: '董事會席次分配與權責劃分表。',
                    content: `
                        <h3>📋 架構圖範例</h3>
                        <pre style="background: #f7fafc; padding: 15px; border-radius: 8px; font-family: monospace;">
┌─────────────────────────────────────┐
│           股東會 (最高權力)           │
│   家族 60% + 員工 25% + 基金會 15%   │
└─────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────┐
│           董事會 (7席)               │
│   家族3席 + 獨立2席 + 員工2席        │
│   創辦人任榮譽董事 (無投票權)         │
└─────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────┐
│           經營團隊                   │
│   總經理 (長女) + 各部門主管         │
└─────────────────────────────────────┘
                        </pre>
                        
                        <h3>🔑 權責劃分</h3>
                        <table class="wiki-table">
                            <tr><th>決策層級</th><th>決策事項</th><th>表決門檻</th></tr>
                            <tr><td>股東會</td><td>章程修改、重大併購</td><td>2/3多數</td></tr>
                            <tr><td>董事會</td><td>年度預算、高階人事</td><td>過半數</td></tr>
                            <tr><td>總經理</td><td>日常營運、500萬以下採購</td><td>獨立決策</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 設計原則</h4>
                            <p>獨立董事應包含：會計師、律師、產業專家各1人，確保專業監督與中立建議。</p>
                        </div>
                    `
                },
                {
                    title: '風險應變手冊',
                    summary: '針對關鍵變數 (如客戶流失) 的SOP。',
                    content: `
                        <h3>📋 手冊架構</h3>
                        <ol>
                            <li><strong>風險識別清單</strong>：可能發生的噩夢</li>
                            <li><strong>觸發條件</strong>：什麼情況啟動應變？</li>
                            <li><strong>應變SOP</strong>：誰做什麼、在幾天內？</li>
                            <li><strong>聯絡清單</strong>：緊急聯絡人電話</li>
                        </ol>
                        
                        <h3>🚨 風險矩陣範例</h3>
                        <table class="wiki-table">
                            <tr><th>風險事件</th><th>觸發條件</th><th>應變措施</th><th>負責人</th></tr>
                            <tr><td>創辦人健康惡化</td><td>無法工作>30天</td><td>啟動代理人機制</td><td>律師</td></tr>
                            <tr><td>大客戶流失</td><td>營收下降>20%</td><td>啟動緊急融資</td><td>財務長</td></tr>
                            <tr><td>接班人離職</td><td>正式提出辭呈</td><td>啟動備選方案</td><td>創辦人</td></tr>
                            <tr><td>家族內訌</td><td>法律訴訟或公開衝突</td><td>召開緊急家族會議</td><td>獨立董事</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box warning">
                            <h4>⚠️ 應變範例</h4>
                            <p><strong>情境：創辦人突發心臟病住院</strong><br>
                            Day 1：財務長代理簽核權<br>
                            Day 3：召開緊急董事會<br>
                            Day 7：對外發布新聞稿穩定客戶信心</p>
                        </div>
                    `
                }
            ]
        },
        {
            id: 'phase4',
            title: 'Phase 4: 試點執行與機制建立',
            duration: '3-4個月',
            purpose: '小規模測試方案，建立長期機制',
            color: '#805ad5',
            icon: '🚀',
            storyScenario: `
                <div class="story-box">
                    <h4>📖 情境故事：小步試行</h4>
                    <p>計畫寫好了，但王老闆還是不放心。顧問建議：「先拿 10% 股權做試點，讓核心幹部認購，觀察半年再決定是否擴大。」</p>
                    <p>半年後，試點結果超乎預期：參與認股的資深師傅離職率降為零，甚至主動加班趕貨。唯一意外是，有員工反映「股東會太複雜，我們只想分紅，不想管決策。」</p>
                    <p>於是，方案調整為「分紅信託」取代「表決權持股」，員工反應更正面。</p>
                    <blockquote>「試點就像試婚，先同居半年，合得來再正式結婚。」— 顧問</blockquote>
                </div>
            `,
            tasks: [
                {
                    title: '10-20%股權試點移轉',
                    summary: '先行移轉小部分股權給核心員工或接班人，測試運作機制。',
                    content: `
                        <h3>試點計畫</h3>
                        <p>不要一次到位，先拿 10% 出來做小型 ESOP 或贈與。</p>
                        <ul>
                            <li><strong>目的</strong>：測試員工是否真的有「股東意識」？家族成員是否能接受？</li>
                            <li><strong>觀察指標</strong>：離職率變化、會議參與度、財務報表理解度。</li>
                        </ul>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 試點效益</h4>
                            <p>某工廠先開放 10% 認股，發現員工對於「分紅」很感興趣但對「決策」無感，因此調整後續方案為「分紅導向」而非「決策導向」的持股信託。</p>
                        </div>
                    `
                },
                {
                    title: '家族會議機制建立',
                    summary: '將「過年吵架」轉變為「正式家族會議」。',
                    content: `
                        <h3>家族會議憲章</h3>
                        <p>規範開會頻率、參與人員與決策方式。</p>
                        <ul>
                            <li><strong>頻率</strong>：每季一次。</li>
                            <li><strong>規則</strong>：對事不對人，重大決策需 2/3 同意。</li>
                            <li><strong>教育</strong>：安排家族成員上財務課、參訪工廠。</li>
                        </ul>
                    `,
                    examples: ''
                },
                {
                    title: '溝通計畫執行',
                    summary: '對內安撫員工，對外穩住客戶與銀行。',
                    content: `
                        <h3>溝通重點</h3>
                        <ul>
                            <li><strong>對員工</strong>：保證工作權，說明未來願景 (Town Hall Meeting)。</li>
                            <li><strong>對客戶</strong>：創辦人帶著接班人親自拜訪，承諾「品質不變、服務升級」。</li>
                            <li><strong>對銀行</strong>：主動說明接班計畫，確保融資額度不被縮減。</li>
                        </ul>
                    `,
                    examples: ''
                }
            ],
            deliverables: [
                {
                    title: '試點執行報告',
                    summary: '試點期間的成效檢討與方案修正建議。',
                    content: `
                        <h3>📋 報告架構</h3>
                        <ol>
                            <li><strong>試點概述</strong>：範圍、時間、參與人數</li>
                            <li><strong>量化成效</strong>：KPI達成情況</li>
                            <li><strong>質化回饋</strong>：員工/家族意見彙整</li>
                            <li><strong>問題與挑戰</strong>：遇到的障礙</li>
                            <li><strong>修正建議</strong>：Phase 5 調整方向</li>
                        </ol>
                        
                        <h3>📊 成效對比表</h3>
                        <table class="wiki-table">
                            <tr><th>指標</th><th>試點前</th><th>試點後</th><th>變化</th></tr>
                            <tr><td>核心員工離職率</td><td>15%</td><td>3%</td><td>🟢 -12%</td></tr>
                            <tr><td>員工滿意度</td><td>65分</td><td>82分</td><td>🟢 +17分</td></tr>
                            <tr><td>生產效率</td><td>100</td><td>108</td><td>🟢 +8%</td></tr>
                            <tr><td>股東會參與意願</td><td>100%</td><td>60%</td><td>🟡 需簡化流程</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box info">
                            <h4>💡 修正建議範例</h4>
                            <p>原方案：員工持股需參與股東會投票<br>
                            問題：多數員工反映「太複雜，只想分紅」<br>
                            修正：改為「分紅信託」，員工只領錢不管決策</p>
                        </div>
                    `
                },
                {
                    title: '家族會議章程',
                    summary: '明文規定的家族治理規則。',
                    content: `
                        <h3>📋 章程範本</h3>
                        <div style="background: #f7fafc; padding: 15px; border-radius: 8px;">
                            <strong>【XX家族會議章程】</strong><br><br>
                            <strong>第一條 宗旨</strong><br>
                            維護家族和諧、確保企業永續、公平對待所有成員。<br><br>
                            <strong>第二條 成員資格</strong><br>
                            創辦人、配偶、所有成年子女（18歲以上）。<br><br>
                            <strong>第三條 會議頻率</strong><br>
                            • 例行會議：每季一次（3/6/9/12月第一個週日）<br>
                            • 臨時會議：經1/3成員連署可召開<br><br>
                            <strong>第四條 決策機制</strong><br>
                            • 一般事項：過半數同意<br>
                            • 重大事項（股權移轉、高階人事）：2/3同意<br>
                            • 創辦人保有最終否決權（限5年內）
                        </div>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 運作要點</h4>
                            <p>會議全程錄音存檔，決議事項書面簽名確認，避免日後「你說、我說」的爭議。</p>
                        </div>
                    `
                },
                {
                    title: '溝通手冊',
                    summary: '針對各利害關係人的Q&A標準說帖。',
                    content: `
                        <h3>📋 手冊架構</h3>
                        <ol>
                            <li><strong>員工版 Q&A</strong>：我的工作會不會沒了？</li>
                            <li><strong>客戶版 Q&A</strong>：品質會不會變差？</li>
                            <li><strong>供應商版</strong>：付款條件會不會變？</li>
                            <li><strong>銀行版</strong>：融資額度會不會被調整？</li>
                        </ol>
                        
                        <h3>💬 員工 Q&A 範例</h3>
                        <table class="wiki-table">
                            <tr><th>常見問題</th><th>標準回答</th></tr>
                            <tr><td>我的工作會沒了嗎？</td><td>不會。接班規劃正是為了確保公司永續，保障所有人的工作。</td></tr>
                            <tr><td>新老闆會換掉我們嗎？</td><td>長女將延續創辦人理念，重視資深員工的經驗。</td></tr>
                            <tr><td>我可以買公司股票嗎？</td><td>核心員工將有機會參與ESOP，詳情另行公告。</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box warning">
                            <h4>⚠️ 溝通禁忌</h4>
                            <p>千萬不要在正式公告前「走漏風聲」，否則會引發恐慌與謠言。統一口徑，由指定發言人對外說明。</p>
                        </div>
                    `
                }
            ]
        },
        {
            id: 'phase5',
            title: 'Phase 5: 長期追蹤與持續優化',
            duration: '2-4個月',
            purpose: '確保計畫落實，提供持續支援',
            color: '#38a169',
            icon: '🌱',
            storyScenario: `
                <div class="story-box">
                    <h4>📖 情境故事：謝幕與新生</h4>
                    <p>三年後，王老闆在「精銳扳手」40 週年慶典上正式宣布退休。他把象徵權力的「金扳手獎座」交給女兒阿美，全場 200 位員工起立鼓掌。</p>
                    <p>退休後，他搬進了隔壁的小辦公室，偶爾來看看，但不再插手日常事務。阿美每季會向他簡報，他只在重大策略上提供建議。</p>
                    <p>一年後，阿凱打電話給爸爸：「老實說，當初我很不爽。但現在看姊經營得有聲有色，我的股利也年年增加，我服了。」</p>
                    <blockquote>「最好的謝幕，是讓所有人都覺得這是一個新的開始。」— 王志明</blockquote>
                </div>
            `,
            tasks: [
                {
                    title: '季度檢核會議',
                    summary: '定期檢視里程碑達成率，動態調整計畫。',
                    content: `
                        <h3>檢核重點</h3>
                        <ul>
                            <li><strong>財務指標</strong>：實際獲利 vs. 預測模型。</li>
                            <li><strong>質化指標</strong>：接班人領導力評分、員工滿意度、家族氣氛。</li>
                            <li><strong>紅綠燈機制</strong>：進度落後項目亮黃燈，需提出改善對策。</li>
                        </ul>
                    `,
                    examples: ''
                },
                {
                    title: '突發狀況應變',
                    summary: '當發生重大變故 (如創辦人健康惡化) 時的緊急處置。',
                    content: `
                        <h3>啟動備援計畫</h3>
                        <p>若原定接班人突然無法接班，或公司營運急轉直下：</p>
                        <ul>
                            <li>啟動「緊急出售」流程。</li>
                            <li>啟動「代理人機制」，由專業經理人暫代。</li>
                        </ul>
                    `,
                    examples: ''
                },
                {
                    title: '傳承儀式規劃',
                    summary: '透過公開儀式確立接班人地位，並表彰創辦人貢獻。',
                    content: `
                        <h3>儀式意義</h3>
                        <p>這是一個「權力移交」的象徵，也是凝聚人心的時刻。</p>
                        <ul>
                            <li><strong>內部</strong>：員工大會上交接印信。</li>
                            <li><strong>外部</strong>：週年慶或感恩餐會，向合作夥伴正式介紹新領導者。</li>
                        </ul>
                    `,
                    examples: ''
                }
            ],
            deliverables: [
                {
                    title: '季度檢核報告',
                    summary: '執行進度追蹤表。',
                    content: `
                        <h3>📋 報告架構</h3>
                        <ol>
                            <li><strong>上季回顧</strong>：計畫 vs. 實際</li>
                            <li><strong>里程碑追蹤</strong>：紅黃綠燈狀態</li>
                            <li><strong>問題與對策</strong>：遇到的挑戰與解決方案</li>
                            <li><strong>下季目標</strong>：90天衝刺計畫</li>
                            <li><strong>財務/人事變動</strong>：重要數據更新</li>
                        </ol>
                        
                        <h3>📊 進度追蹤表範例</h3>
                        <table class="wiki-table">
                            <tr><th>里程碑</th><th>預定完成</th><th>實際進度</th><th>狀態</th></tr>
                            <tr><td>ESOP第二期認購</td><td>Q1</td><td>已完成</td><td>🟢</td></tr>
                            <tr><td>獨立董事聘任</td><td>Q2</td><td>面談中</td><td>🟡</td></tr>
                            <tr><td>接班人海外參訪</td><td>Q2</td><td>延至Q3</td><td>🟡</td></tr>
                            <tr><td>創辦人辦公室設立</td><td>Q4</td><td>規劃中</td><td>🟢</td></tr>
                        </table>
                    `,
                    examples: `
                        <div class="example-box info">
                            <h4>💡 檢核要點</h4>
                            <p>每季會議固定時間：每季第一週週五下午。與會者：創辦人、接班人、財務長、獨立董事。會議時間控制在 2 小時內。</p>
                        </div>
                    `
                },
                {
                    title: '應變處理紀錄',
                    summary: '突發事件的處理過程與檢討。',
                    content: `
                        <h3>📋 紀錄格式</h3>
                        <table class="wiki-table">
                            <tr><th>欄位</th><th>說明</th></tr>
                            <tr><td>事件日期</td><td>YYYY/MM/DD</td></tr>
                            <tr><td>事件描述</td><td>發生什麼事？</td></tr>
                            <tr><td>影響評估</td><td>財務/營運/聲譽損失</td></tr>
                            <tr><td>應變措施</td><td>採取了什麼行動？</td></tr>
                            <tr><td>處理結果</td><td>最終狀態</td></tr>
                            <tr><td>教訓與改進</td><td>下次如何預防？</td></tr>
                        </table>
                        
                        <h3>📝 紀錄範例</h3>
                        <blockquote style="background: #f7fafc; padding: 15px; border-radius: 8px;">
                            <strong>事件：</strong>最大客戶威脅轉單<br>
                            <strong>原因：</strong>新任業務主管得罪客戶<br>
                            <strong>應變：</strong>創辦人親自登門道歉 + 優惠方案<br>
                            <strong>結果：</strong>保住訂單，客戶同意繼續合作<br>
                            <strong>教訓：</strong>交接期間客戶關係需共同維護
                        </blockquote>
                    `,
                    examples: `
                        <div class="example-box warning">
                            <h4>⚠️ 記取教訓</h4>
                            <p>每次應變處理後，須於 7 天內完成書面檢討，並在下次季度會議報告。建立組織記憶，避免重蹈覆轍。</p>
                        </div>
                    `
                },
                {
                    title: '傳承故事手冊',
                    summary: '編纂企業史與創辦人語錄，傳承文化。',
                    content: `
                        <h3>📋 手冊架構</h3>
                        <ol>
                            <li><strong>創業故事</strong>：當年如何白手起家？</li>
                            <li><strong>轉捩點</strong>：差點倒閉的那一年、翻身的關鍵</li>
                            <li><strong>核心價值</strong>：我們為什麼堅持品質？</li>
                            <li><strong>創辦人語錄</strong>：經典金句整理</li>
                            <li><strong>未來願景</strong>：接班人寄語</li>
                        </ol>
                        
                        <h3>💬 語錄範例</h3>
                        <div style="background: linear-gradient(135deg, #ebf4ff, #f0fff4); padding: 20px; border-radius: 10px;">
                            <p style="font-size: 1.1rem; font-style: italic;">「一支扳手賣 50 元，別人可能賣 30 元。但我們的扳手用 30 年，他們的用 3 年。算下來，誰貴？」</p>
                            <p style="text-align: right; color: #666;">— 王志明，2005年</p>
                        </div>
                        
                        <h3>📸 建議素材</h3>
                        <ul>
                            <li>創業初期老照片</li>
                            <li>第一張訂單複印本</li>
                            <li>重要獎狀與認證</li>
                            <li>創辦人口述歷史錄影</li>
                        </ul>
                    `,
                    examples: `
                        <div class="example-box success">
                            <h4>✅ 傳承意義</h4>
                            <p>這本手冊不是給外人看的，是給第二代、第三代、新進員工看的。讓所有人知道「我們是誰、我們從哪裡來」，這就是企業文化的根。</p>
                        </div>
                    `
                }
            ]
        }
    ],
    forms: [
        {
            id: 'self-assessment',
            title: '創辦人自我檢視清單',
            description: '評估您是否已經準備好啟動接班規劃。',
            type: 'checkbox',
            content: [
                { text: '我的年齡是否超過50歲？' },
                { text: '距離預計退休還有多少年？（建議至少5-10年前啟動）' },
                { text: '我是否有明確的接班人選？' },
                { text: '家族成員對接班有共識嗎？' },
                { text: '我是否已經開始減少日常營運參與？' },
                { text: '公司是否過度依賴我個人？' },
                { text: '我是否有緊急健康或家族因素需要加速規劃?' }
            ],
            note: '勾選0-2項：極度緊急 (紅燈)；3-4項：需要開始規劃 (黃燈)。'
        },
        {
            id: 'stakeholder-matrix',
            title: '利害關係人期望與衝突矩陣',
            description: '分析五大利害關係人的期望並找出衝突點。',
            type: 'table',
            columns: ['利害關係人', '期望項目 (Key Expectation)', '重要性 (1-5)', '潛在衝突'],
            rows: [
                ['創辦人 (自己)', '安心退休、保有影響力', '5', ''],
                ['家族', '財務安全、股權公平', '5', '與企業永續衝突'],
                ['員工', '工作穩定、分紅', '4', '與股東獲利衝突'],
                ['商業夥伴', '品質穩定、供貨正常', '5', ''],
                ['社會', '在地就業、環保', '3', '']
            ]
        },
        {
            id: 'family-meeting-charter',
            title: '家族會議章程範本',
            description: '建立家族治理的基礎規則。',
            type: 'text_template',
            content: `【家族會議章程】

第一條：宗旨
維護家族和諧、確保企業永續、公平對待所有成員

第二條：成員
創辦人、配偶、所有成年子女（18歲以上）

第三條：會議頻率
- 例行會議：每季一次
- 重大事項：臨時召開

第四條：討論事項
- 企業經營狀況報告
- 重大投資決策
- 股權移轉計畫

第五條：決策機制
- 一般事項：多數決
- 重大事項：2/3以上同意
- 創辦人保有最終否決權

第六條：保密義務
會議內容不得對外透露`
        },
        {
            id: 'stage1-legacy',
            title: '階段一：定義遺澤 確認清單',
            description: '協助創辦人釐清最重視的價值，並為各利害關係人設定具體目標。',
            phase: 1,
            type: 'stage_checklist',
            sections: [
                {
                    title: '步驟 1.1 利害關係人盤點',
                    items: [
                        { text: '識別五大利害關係人群體', done: false },
                        { text: '　├ 創辦人本人', done: false },
                        { text: '　├ 家族成員', done: false },
                        { text: '　├ 公司員工', done: false },
                        { text: '　├ 商業伙伴(顧客與供應商)', done: false },
                        { text: '　└ 社會/社群', done: false }
                    ]
                },
                {
                    title: '步驟 1.2 目標清單建立 - 對自己',
                    items: [
                        { text: '是否極力增加個人財富？', done: false },
                        { text: '成就是否需要獲得肯定？', done: false },
                        { text: '是否需要保密公司各項資訊？', done: false },
                        { text: '是否要對公司未來保有控制權或影響力？', done: false },
                        { text: '交棒過程是否需要順利？', done: false },
                        { text: '是否需要保留調整接班計畫的彈性？', done: false }
                    ]
                },
                {
                    title: '步驟 1.2 目標清單建立 - 對家族',
                    items: [
                        { text: '是否讓家族持續掌握公司控制權？', done: false },
                        { text: '是否確保各代財富與財務安全？', done: false },
                        { text: '是否讓家族成員能參與/影響公司？', done: false },
                        { text: '是否公平對待每位繼承人？', done: false }
                    ]
                },
                {
                    title: '步驟 1.2 目標清單建立 - 對員工',
                    items: [
                        { text: '是否長期保障工作穩定？', done: false },
                        { text: '是否讓員工分享公司財富與經濟利益？', done: false },
                        { text: '是否保留公司文化與傳統？', done: false },
                        { text: '是否讓忠誠員工有機會領導？', done: false }
                    ]
                },
                {
                    title: '步驟 1.2 目標清單建立 - 對商業關係',
                    items: [
                        { text: '是否維持與重要商業伙伴的長期關係？', done: false },
                        { text: '是否維護公司聲譽與品牌形象？', done: false },
                        { text: '是否保護公司調適能力與演進能力？', done: false },
                        { text: '是否在業界留下長遠影響？', done: false }
                    ]
                },
                {
                    title: '步驟 1.2 目標清單建立 - 對社群/社會',
                    items: [
                        { text: '是否讓公司持續出現於在地社群？', done: false },
                        { text: '是否促進地區長期經濟/社會/文化實力？', done: false },
                        { text: '是否讓公司成為社群長久支柱？', done: false },
                        { text: '是否提供一次性大筆資金捐贈？', done: false },
                        { text: '是否透過持續營運推動社會公益？', done: false }
                    ]
                },
                {
                    title: '步驟 1.3 優先順序排序',
                    items: [
                        { text: '刪除不重要的目標', done: false },
                        { text: '將剩餘目標分類為：不可或缺/可有可無/不太重要', done: false },
                        { text: '識別目標間的衝突與互補關係', done: false },
                        { text: '形成「遺澤定義文件」', done: false }
                    ]
                }
            ],
            deliverables: ['利害關係人分析報告', '遺澤目標優先順序矩陣', '遺澤定義文件(1-2頁)'],
            note: '本階段建議時間：2-3個月'
        },
        {
            id: 'stage2-options',
            title: '階段二：探索選項 確認清單',
            description: '根據遺澤目標，評估各種所有權移轉方案的可行性。',
            phase: 2,
            type: 'stage_checklist',
            sections: [
                {
                    title: '步驟 2.1 判斷公司定位',
                    items: [
                        { text: '判斷公司在遺澤中的角色：阻礙型/工具型/載體型', done: false },
                        { text: '阻礙型：公司存續反而阻礙遺澤實現 → 考慮清算/結束營業', done: false },
                        { text: '工具型：公司是可變現的資產 → 考慮出售變現', done: false },
                        { text: '載體型：公司延續是實現遺澤的載體 → 尋找長期持有者', done: false }
                    ]
                },
                {
                    title: '步驟 2.2 選項A：傳承給家族成員',
                    items: [
                        { text: '評估家族成員意願與能力', done: false },
                        { text: '分析優勢：公司存續養活後代、避免富貴病、保持家族控制', done: false },
                        { text: '分析風險：繼承人衝突、公平性問題、能力不足風險', done: false }
                    ]
                },
                {
                    title: '步驟 2.2 選項B：上市或出售股權給投資人',
                    items: [
                        { text: '評估公司上市可行性', done: false },
                        { text: '分析優勢：取得成長資金、透過配股激勵員工、財報透明', done: false },
                        { text: '分析風險：被迫短視近利、可能偏離使命、私人投資者利益衝突', done: false }
                    ]
                },
                {
                    title: '步驟 2.2 選項C：交給員工持有 (ESOP)',
                    items: [
                        { text: '評估員工持股計畫可行性', done: false },
                        { text: '分析優勢：維持私營堅守初衷、與員工分享價值、可能享稅務優惠', done: false },
                        { text: '分析風險：公司需舉債買回股份、額外監管要求、員工間目標衝突', done: false }
                    ]
                },
                {
                    title: '步驟 2.2 選項D：交給顧客持有(合作社/互助模式)',
                    items: [
                        { text: '評估產業適合度', done: false },
                        { text: '分析優勢：高階主管與客戶利益一致、價值導向決策', done: false },
                        { text: '分析風險：適合產業較少、募資困難、缺乏財務績效壓力', done: false }
                    ]
                },
                {
                    title: '步驟 2.2 選項E：捐給慈善機構',
                    items: [
                        { text: '評估法律可行性（各國規定不同）', done: false },
                        { text: '分析優勢：創造永久歸宿、專注利害關係人價值、盈餘用於公益', done: false },
                        { text: '分析風險：美國選項有限、財務績效動力不足、管理效能問題', done: false }
                    ]
                },
                {
                    title: '步驟 2.3 探索混合模式',
                    items: [
                        { text: '評估組合方案可行性', done: false },
                        { text: '範例：80%員工持股 + 20%家族持股', done: false },
                        { text: '範例：上市公司 + 信託控制權', done: false },
                        { text: '範例：永久目的信託(PPT) + 非營利組織', done: false },
                        { text: '研究標竿案例', done: false }
                    ]
                },
                {
                    title: '步驟 2.4 初步方案篩選',
                    items: [
                        { text: '對照遺澤目標評分', done: false },
                        { text: '排除明顯不適合的選項', done: false },
                        { text: '保留2-3個可深入研究的方案', done: false }
                    ]
                }
            ],
            deliverables: ['所有權移轉選項評估報告', '各方案優劣勢比較矩陣', '標竿案例研究報告', '推薦方案(2-3個)'],
            note: '本階段建議時間：3-4個月'
        },
        {
            id: 'stage3-pilot',
            title: '階段三：實測與學習 確認清單',
            description: '深入測試假設，評估可行性，在策略抱負與執行現實間取得平衡。',
            phase: 3,
            type: 'stage_checklist',
            sections: [
                {
                    title: '步驟 3.1 情境測試 - 財務模擬',
                    items: [
                        { text: '各方案對公司現金流的影響', done: false },
                        { text: '創辦人退休後的財務安全', done: false },
                        { text: '家族成員的財富分配', done: false },
                        { text: '員工薪酬與福利變化', done: false }
                    ]
                },
                {
                    title: '步驟 3.1 情境測試 - 營運影響',
                    items: [
                        { text: '領導團隊轉換的適應性', done: false },
                        { text: '關鍵人才留任風險', done: false },
                        { text: '供應商/客戶關係穩定性', done: false },
                        { text: '公司文化延續性', done: false }
                    ]
                },
                {
                    title: '步驟 3.1 情境測試 - 所有權結構',
                    items: [
                        { text: '投票權分配模擬', done: false },
                        { text: '決策機制設計', done: false },
                        { text: '衝突解決機制', done: false }
                    ]
                },
                {
                    title: '步驟 3.2 可行性評估',
                    items: [
                        { text: '稅務規劃：遺產稅/贈與稅影響、各方案稅務優惠、節稅策略', done: false },
                        { text: '公司估值：聘請專業顧問、多種估值方法、合理性驗證', done: false },
                        { text: '交易結構設計：股權移轉時程、付款融資安排、或有條款', done: false },
                        { text: '治理架構規劃：董事會組成、家族委員會、決策權限', done: false },
                        { text: '法律風險評估：法規遵循、合約審查、爭議預防', done: false }
                    ]
                },
                {
                    title: '步驟 3.3 利害關係人溝通',
                    items: [
                        { text: '家族成員深度訪談：了解期望、評估意願、建立共識', done: false },
                        { text: '關鍵員工意見徵詢：了解看法、評估留任、收集建議', done: false },
                        { text: '重要客戶/供應商溝通：測試反應、確保關係延續', done: false }
                    ]
                },
                {
                    title: '步驟 3.4 標竿學習',
                    items: [
                        { text: '參加家族企業大會', done: false },
                        { text: '拜訪成功接班案例', done: false },
                        { text: '研究失敗案例教訓', done: false },
                        { text: '建立顧問網絡', done: false }
                    ]
                },
                {
                    title: '步驟 3.5 方案優化',
                    items: [
                        { text: '根據測試結果調整方案', done: false },
                        { text: '解決發現的問題', done: false },
                        { text: '強化薄弱環節', done: false },
                        { text: '確定最終方案', done: false }
                    ]
                }
            ],
            deliverables: ['財務模擬分析報告', '稅務規劃建議書', '公司估值報告', '交易結構設計書', '治理架構方案', '法律風險評估報告', '利害關係人溝通記錄', '最終接班方案書'],
            note: '本階段建議時間：12-36個月（需迭代進行）'
        },
        {
            id: 'stage4-execute',
            title: '階段四：執行與調整 確認清單',
            description: '制定詳細執行計畫，確保順利交棒，並保留調整彈性。',
            phase: 4,
            type: 'stage_checklist',
            sections: [
                {
                    title: '步驟 4.1 制定執行計畫',
                    items: [
                        { text: '建立詳細時程表：列出關鍵里程碑、設定完成日期、標示關鍵路徑', done: false },
                        { text: '明確責任分工：指定負責人、建立RACI矩陣、確保資源配置', done: false },
                        { text: '識別潛在風險：列出障礙、評估機率影響、制定應對預案', done: false },
                        { text: '設定追蹤指標：財務(營收獲利)、營運(客戶滿意)、治理(決策效率)', done: false }
                    ]
                },
                {
                    title: '步驟 4.2 所有權移轉 - 若選擇出售',
                    items: [
                        { text: '聘請投資銀行/併購顧問', done: false },
                        { text: '準備盡職調查資料', done: false },
                        { text: '尋找潛在買家（預計12-24個月）', done: false },
                        { text: '進行談判與交易', done: false },
                        { text: '完成法律程序', done: false }
                    ]
                },
                {
                    title: '步驟 4.2 所有權移轉 - 若選擇家族傳承',
                    items: [
                        { text: '執行財產規劃', done: false },
                        { text: '進行股權移轉（可能分階段）', done: false },
                        { text: '建立家族治理機制', done: false },
                        { text: '培養接班人領導能力', done: false },
                        { text: '逐步移交經營權', done: false }
                    ]
                },
                {
                    title: '步驟 4.2 所有權移轉 - 若選擇員工持股',
                    items: [
                        { text: '設立ESOP信託', done: false },
                        { text: '安排融資（公司舉債買回股份）', done: false },
                        { text: '進行股權估值與移轉', done: false },
                        { text: '建立員工持股管理機制', done: false },
                        { text: '教育員工股東權利義務', done: false }
                    ]
                },
                {
                    title: '步驟 4.2 所有權移轉 - 若選擇慈善信託',
                    items: [
                        { text: '設立信託/基金會', done: false },
                        { text: '完成股權捐贈', done: false },
                        { text: '建立治理架構', done: false },
                        { text: '設計盈餘分配機制', done: false },
                        { text: '確保公益目標執行', done: false }
                    ]
                },
                {
                    title: '步驟 4.3 領導層接班',
                    items: [
                        { text: '逐步移交日常管理職責', done: false },
                        { text: '保留重大決策參與權（過渡期）', done: false },
                        { text: '設立「創辦人辦公室」（如適用）', done: false },
                        { text: '建立新領導團隊', done: false },
                        { text: '確保知識與經驗傳承', done: false }
                    ]
                },
                {
                    title: '步驟 4.4 建立檢核機制',
                    items: [
                        { text: '設定定期檢核會議（建議每季一次）', done: false },
                        { text: '檢核：各里程碑是否達成？', done: false },
                        { text: '檢核：外部環境是否變化？', done: false },
                        { text: '檢核：公司能否適應領導轉換？', done: false },
                        { text: '檢核：利害關係人是否滿意？', done: false },
                        { text: '檢核：是否出現預期外的問題？', done: false },
                        { text: '記錄檢核結果', done: false },
                        { text: '必要時召開臨時會議', done: false }
                    ]
                },
                {
                    title: '步驟 4.5 彈性調整',
                    items: [
                        { text: '根據檢核結果評估計畫有效性', done: false },
                        { text: '若未產生預期效果，調整：所有權結構/治理模式/財務策略/執行時程', done: false },
                        { text: '與利害關係人溝通調整內容', done: false },
                        { text: '更新執行計畫文件', done: false }
                    ]
                },
                {
                    title: '步驟 4.6 完成交棒',
                    items: [
                        { text: '確認所有法律程序完成', done: false },
                        { text: '確認新領導團隊運作順暢', done: false },
                        { text: '對外正式宣布', done: false },
                        { text: '慶祝與感謝儀式', done: false },
                        { text: '創辦人角色轉換（顧問/董事/完全退出）', done: false }
                    ]
                }
            ],
            deliverables: ['詳細執行計畫書', 'RACI責任矩陣', '風險應變預案', '里程碑追蹤表', '法律合約文件', '溝通公告稿', '交接儀式規劃'],
            note: '本階段建議時間：依方案而定，保留調整彈性'
        }
    ],
    glossary: [
        { term: '接班規劃 (Succession Planning)', definition: '不是退休前的收尾，而是企業戰略管理的核心。決定企業能否延續創辦人價值。' },
        { term: '遺澤 (Legacy)', definition: '創辦人留下的長期影響，包含有形資產(錢)與無形資產(價值觀)。' },
        { term: '銀髮海嘯 (Silver Tsunami)', definition: '指戰後嬰兒潮世代企業主集體退休的現象，造成大量企業面臨交棒危機。' },
        { term: 'ESOP (員工持股計畫)', definition: 'Employee Stock Ownership Plan，讓員工持有公司股份，共享成長果實的機制。' },
        { term: '富貴病 (Affluenza)', definition: '繼承人因擁有巨額財富而失去奮鬥動力，產生過度消費或缺乏責任感的現象。' },
        { term: '影子董事會', definition: '讓接班人列席董事會但不投票，旨在學習決策過程的培訓機制。' },
        { term: '閉鎖性公司', definition: '股東人數有限制，且股份轉讓受限的股份有限公司，適合家族企業維持控制權。' }
    ]
};
