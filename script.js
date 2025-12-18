document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements - Keys match the HTML IDs
    const views = {
        'tasks-view': document.getElementById('tasks-view'),
        'task-detail-view': document.getElementById('task-detail-view'),
        'forms-view': document.getElementById('forms-view'),
        'form-detail-view': document.getElementById('form-detail-view'),
        'glossary-view': document.getElementById('glossary-view')
    };

    const containers = {
        tasks: document.getElementById('tasks-container'),
        forms: document.getElementById('forms-container'),
        glossary: document.getElementById('glossary-container'),
        taskDetailContent: document.getElementById('task-detail-content'),
        formRenderArea: document.getElementById('form-render-area')
    };

    const navBtns = document.querySelectorAll('.nav-btn');
    const backBtns = {
        task: document.getElementById('task-back-btn'),
        form: document.getElementById('form-back-btn')
    };

    const glossarySearchInput = document.getElementById('glossary-search');

    // --- Navigation Logic ---

    function switchView(viewId) {
        // Hide all views
        Object.values(views).forEach(el => {
            if (el) {
                el.classList.add('hidden');
                el.classList.remove('active');
            }
        });

        // Show target view
        if (views[viewId]) {
            views[viewId].classList.remove('hidden');
            setTimeout(() => {
                views[viewId].classList.add('active');
            }, 10); // Trigger transition
        } else {
            console.error(`View not found: ${viewId}`);
        }

        updateNavState(viewId);

        // Reset scroll
        window.scrollTo(0, 0);
    }

    function updateNavState(currentViewId) {
        // Define mapping: which nav button should be active for which view?
        // Default: match data-target. 
        // Overrides: detail views map to their parent list view.
        let activeTarget = currentViewId;

        if (currentViewId === 'task-detail-view') {
            activeTarget = 'tasks-view';
        } else if (currentViewId === 'form-detail-view') {
            activeTarget = 'forms-view';
        }

        navBtns.forEach(btn => {
            if (btn.dataset.target === activeTarget) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Nav Click Events
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            switchView(target);
        });
    });

    // Back Buttons
    backBtns.task.addEventListener('click', () => switchView('tasks-view'));
    backBtns.form.addEventListener('click', () => switchView('forms-view'));


    // --- Rendering Logic ---

    // --- Rendering Logic ---

    // 1. Tasks (Phase List)
    function renderTasks() {
        if (!projectData || !projectData.phases) return;
        containers.tasks.innerHTML = '';
        projectData.phases.forEach(phase => {
            const card = document.createElement('div');
            card.className = 'task-card';
            card.style.borderLeftColor = phase.color;
            card.innerHTML = `
                <span class="icon">${phase.icon}</span>
                <span class="meta">${phase.duration}</span>
                <h3 style="color: ${phase.color}">${phase.title}</h3>
                <p>${phase.purpose}</p>
            `;
            card.addEventListener('click', () => showTaskDetail(phase));
            containers.tasks.appendChild(card);
        });
    }

    // Phase Detail View
    function showTaskDetail(phase) {
        containers.taskDetailContent.innerHTML = `
            <div class="task-detail-container" style="border-top-color: ${phase.color}">
                <div class="task-detail-header">
                    <span class="icon">${phase.icon}</span>
                    <div>
                        <h2 style="color: ${phase.color}">${phase.title}</h2>
                        <p style="font-size: 1.2rem; color: #718096;">目的：${phase.purpose}</p>
                        <span class="meta" style="margin-top: 10px; display: inline-block;">建議時間：${phase.duration}</span>
                    </div>
                </div>
                
                ${phase.storyScenario ? phase.storyScenario : ''}
                
                <div class="detail-columns">
                    <div class="detail-col">
                        <h3>📋 執行清單 (Tasks) - 點擊查看詳情</h3>
                        <ul class="detail-list interactive-list">
                            ${phase.tasks.map((t, index) => `
                                <li class="clickable-item" data-type="task" data-index="${index}">
                                    <span class="arrow">➤</span> 
                                    <strong>${t.title}</strong>
                                    <div style="font-size:0.9em; color:#666; margin-top:4px;">${t.summary || ''}</div>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <div class="detail-col">
                        <h3>📦 產出成果 (Deliverables)</h3>
                        <ul class="detail-list interactive-list">
                            ${phase.deliverables.map((d, index) => `
                                <li class="clickable-item" data-type="deliverable" data-index="${index}">
                                    <span class="arrow">➤</span>
                                    <strong>${d.title}</strong>
                                    <div style="font-size:0.9em; color:#666; margin-top:4px;">${d.summary || ''}</div>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;

        // Add click events to list items
        const listItems = containers.taskDetailContent.querySelectorAll('.clickable-item');
        listItems.forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('mouseenter', () => item.style.backgroundColor = '#f7fafc');
            item.addEventListener('mouseleave', () => item.style.backgroundColor = 'transparent');
            item.addEventListener('click', () => {
                const type = item.dataset.type;
                const index = item.dataset.index;
                const data = type === 'task' ? phase.tasks[index] : phase.deliverables[index];
                showWikiContent(phase, data, type);
            });
        });

        switchView('task-detail-view');

        // Update Back Button to return to List
        backBtns.task.onclick = () => switchView('tasks-view');
        backBtns.task.innerText = `← 返回任務列表`;
    }

    // Wiki Content View (Deep Drill-down)
    function showWikiContent(phase, itemData, type) {
        // We reuse task-detail-view but replace content, or create a new layer.
        // For simplicity, we render into the same container but change the back button logic.

        const typeLabel = type === 'task' ? '執行清單' : '產出成果';

        containers.taskDetailContent.innerHTML = `
            <div class="wiki-breadcrumbs">
                <span id="bc-home">任務列表</span> > 
                <span id="bc-phase" style="color: ${phase.color}">${phase.title}</span> > 
                <span class="current">${typeLabel}</span>
            </div>

            <div class="content-detail-view">
                <h1 style="color: ${phase.color}; margin-bottom: 10px;">${itemData.title}</h1>
                <p class="meta" style="font-size: 1.1rem; color: #555;">${itemData.summary || ''}</p>
                <hr style="margin: 20px 0; border: 0; border-top: 1px solid #eee;">
                
                <div class="wiki-content">
                    ${itemData.content || '<p>尚無詳細說明內容。</p>'}
                    
                    ${itemData.examples ? `
                        <h3 style="margin-top:40px;">💡 實務範例</h3>
                        ${itemData.examples}
                    ` : ''}
                </div>
            </div>
        `;

        // Breadcrumb Navigation
        document.getElementById('bc-home').onclick = () => switchView('tasks-view');
        document.getElementById('bc-phase').onclick = () => showTaskDetail(phase);

        // Update Back Button
        backBtns.task.innerText = `← 返回 ${phase.title}`;
        backBtns.task.onclick = () => showTaskDetail(phase);

        window.scrollTo(0, 0);
    }

    // 2. Forms
    function renderForms() {
        if (!projectData || !projectData.forms) return;
        containers.forms.innerHTML = '';
        projectData.forms.forEach(form => {
            const item = document.createElement('div');
            item.className = 'form-item';
            item.innerHTML = `
                <div class="form-content">
                    <h3>📄 ${form.title}</h3>
                    <p>${form.description}</p>
                </div>
                <button class="action-btn">開啟表單</button>
            `;
            item.addEventListener('click', () => showFormPaper(form));
            containers.forms.appendChild(item);
        });
    }

    function showFormPaper(form) {
        let contentHtml = '';

        if (form.type === 'checkbox') {
            contentHtml = `
                <div class="form-section">
                    ${form.content.map(item => `
                        <label class="checklist-item">
                            <input type="checkbox">
                            <span>${item.text}</span>
                        </label>
                    `).join('')}
                </div>
                ${form.note ? `<p style="margin-top: 20px; color: red;">${form.note}</p>` : ''}
            `;
        } else if (form.type === 'table') {
            contentHtml = `
                <table class="form-table">
                    <thead>
                        <tr>
                            ${form.columns.map(col => `<th>${col}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${form.rows.map(row => `
                            <tr>
                                ${row.map(cell => `<td contenteditable="true">${cell}</td>`).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <p style="text-align: center; color: #999; font-size: 0.9rem;">(表格內容可直接點擊編輯)</p>
            `;
        } else if (form.type === 'text_template') {
            contentHtml = `
                <div style="white-space: pre-wrap; font-family: 'Courier New', monospace; line-height: 1.8;">${form.content}</div>
                <p style="text-align: center; color: #999; font-size: 0.9rem; margin-top: 20px;">(此為文字範本，建議列印後手寫或複製使用)</p>
            `;
        } else if (form.type === 'stage_checklist') {
            // Handle new sections format or legacy content format
            let sectionsHtml = '';
            if (form.sections) {
                sectionsHtml = form.sections.map(section => `
                    <div class="checklist-section">
                        <h4 class="section-title">${section.title}</h4>
                        ${section.items.map(item => `
                            <label class="checklist-item">
                                <input type="checkbox">
                                <span>${item.text}</span>
                            </label>
                        `).join('')}
                    </div>
                `).join('');
            } else if (form.content) {
                sectionsHtml = form.content.map(item => `
                    <label class="checklist-item">
                        <input type="checkbox">
                        <span>${item.text}</span>
                    </label>
                `).join('');
            }

            contentHtml = `
                <div class="stage-checklist-card">
                    <span class="phase-badge">階段 ${form.phase}</span>
                    <div class="form-section">
                        ${sectionsHtml}
                    </div>
                    ${form.deliverables ? `
                        <div class="deliverables-list">
                            <strong>📦 本階段交付成果：</strong><br>
                            ${form.deliverables.map(d => `<span>${d}</span>`).join('')}
                        </div>
                    ` : ''}
                    ${form.note ? `<p style="margin-top: 20px; color: #ed8936; font-style: italic;">⏰ ${form.note}</p>` : ''}
                </div>
            `;
        }

        containers.formRenderArea.innerHTML = `
            <h1 class="form-title">${form.title}</h1>
            <div class="form-description">${form.description}</div>
            ${contentHtml}
            <div style="margin-top: 40px; border-top: 1px dashed #ccc; padding-top: 20px;">
                <p>填表人：_________________ &nbsp;&nbsp;&nbsp;&nbsp; 日期：_________________</p>
            </div>
        `;
        switchView('form-detail-view');
    }

    // 3. Glossary
    function renderGlossary(filterText = '') {
        if (!projectData || !projectData.glossary) return;
        containers.glossary.innerHTML = '';
        const filtered = projectData.glossary.filter(item =>
            item.term.toLowerCase().includes(filterText.toLowerCase()) ||
            item.definition.toLowerCase().includes(filterText.toLowerCase())
        );

        if (filtered.length === 0) {
            containers.glossary.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">沒有找到相關的名詞。</p>';
            return;
        }

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'glossary-card';
            card.innerHTML = `
                <h3>${item.term}</h3>
                <p>${item.definition}</p>
            `;
            containers.glossary.appendChild(card);
        });
    }

    glossarySearchInput.addEventListener('input', (e) => {
        renderGlossary(e.target.value);
    });

    // Initial Render
    try {
        renderTasks();
        renderForms();
        renderGlossary();
        // Switch to first view explicitly
        switchView('tasks-view');
    } catch (e) {
        console.error("Initialization error:", e);
    }
});
