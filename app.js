// 工具数据
const tools = [
    {
        id: 'image-compress',
        name: '图片压缩',
        desc: '支持 JPG/PNG/WebP 格式，一键压缩图片体积',
        category: 'image',
        icon: 'image',
        badge: '热门',
        stats: { uses: '52K', time: '< 5s' },
        title: '图片压缩',
        descFull: '智能压缩图片文件大小，同时保持最佳画质。支持批量处理。'
    },
    {
        id: 'image-convert',
        name: '图片格式转换',
        desc: '多种图片格式互转，JPG/PNG/WebP/GIF',
        category: 'image',
        icon: 'refresh',
        badge: '',
        stats: { uses: '38K', time: '< 3s' },
        title: '图片格式转换',
        descFull: '在多种图片格式之间自由转换，保持最佳质量。'
    },
    {
        id: 'qrcode',
        name: '二维码生成',
        desc: '生成美观的二维码，支持自定义颜色和Logo',
        category: 'generator',
        icon: 'qrcode',
        badge: '推荐',
        stats: { uses: '45K', time: '< 2s' },
        title: '二维码生成器',
        descFull: '创建自定义二维码，可添加 Logo、设置颜色和尺寸。'
    },
    {
        id: 'json-format',
        name: 'JSON 格式化',
        desc: '美化/压缩 JSON 数据，检测语法错误',
        category: 'dev',
        icon: 'code',
        badge: '开发者必备',
        stats: { uses: '61K', time: '< 1s' },
        title: 'JSON 格式化工具',
        descFull: '格式化、美化、压缩 JSON 数据，支持错误检测。'
    },
    {
        id: 'base64',
        name: 'Base64 编码',
        desc: 'Base64 字符串编解码，图片也能转',
        category: 'dev',
        icon: 'lock',
        badge: '',
        stats: { uses: '34K', time: '< 1s' },
        title: 'Base64 编解码',
        descFull: '快速进行 Base64 编码和解码，支持文本和图片。'
    },
    {
        id: 'url-encode',
        name: 'URL 编解码',
        desc: 'URL 特殊字符编码，告别手动转义',
        category: 'dev',
        icon: 'link',
        badge: '',
        stats: { uses: '29K', time: '< 1s' },
        title: 'URL 编解码工具',
        descFull: '对 URL 中的特殊字符进行编码或解码。'
    },
    {
        id: 'password-gen',
        name: '密码生成器',
        desc: '生成强密码，支持自定义长度和规则',
        category: 'generator',
        icon: 'key',
        badge: '',
        stats: { uses: '41K', time: '< 1s' },
        title: '密码生成器',
        descFull: '生成高强度随机密码，支持自定义长度和字符类型。'
    },
    {
        id: 'uuid-gen',
        name: 'UUID 生成器',
        desc: '批量生成唯一标识符，v1/v4/v5',
        category: 'generator',
        icon: 'hash',
        badge: '',
        stats: { uses: '28K', time: '< 1s' },
        title: 'UUID 生成器',
        descFull: '生成符合标准的 UUID，支持批量创建。'
    },
    {
        id: 'color-convert',
        name: '颜色转换器',
        desc: 'HEX/RGB/HSL 颜色值互转',
        category: 'dev',
        icon: 'palette',
        badge: '',
        stats: { uses: '22K', time: '< 1s' },
        title: '颜色转换器',
        descFull: '在 HEX、RGB、HSL 等颜色格式之间转换。'
    },
    {
        id: 'unit-convert',
        name: '单位转换',
        desc: '长度/重量/温度/面积/体积单位换算',
        category: 'utility',
        icon: 'ruler',
        badge: '',
        stats: { uses: '35K', time: '< 1s' },
        title: '单位转换器',
        descFull: '支持长度、重量、温度、面积、体积等多种单位转换。'
    },
    {
        id: 'countdown',
        name: '倒计时器',
        desc: '在线倒计时，支持自定义时间和提醒',
        category: 'utility',
        icon: 'timer',
        badge: '',
        stats: { uses: '19K', time: '实时' },
        title: '倒计时器',
        descFull: '创建精美的倒计时，支持自定义背景和音效。'
    },
    {
        id: 'watermark',
        name: '图片水印',
        desc: '批量添加文字或图片水印',
        category: 'image',
        icon: 'stamp',
        badge: 'Pro',
        stats: { uses: '27K', time: '< 10s' },
        title: '图片水印工具',
        descFull: '为图片添加文字或图片水印，支持批量处理。'
    }
];

// 图标 SVG
const icons = {
    image: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    refresh: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>',
    qrcode: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    code: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    lock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>',
    link: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>',
    key: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
    hash: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>',
    palette: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/><circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/></svg>',
    ruler: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/></svg>',
    timer: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    stamp: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>',
    upload: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
};

// 状态变量
let currentCategory = 'all';
let isLoginMode = true;
let currentUser = null;
const DAILY_FREE_USES = 10; // 免费用户每日使用次数

// 用户系统
const UserSystem = {
    // 获取用户数据
    getUsers() {
        const users = localStorage.getItem('toolhub_users');
        return users ? JSON.parse(users) : {};
    },
    
    // 保存用户数据
    saveUsers(users) {
        localStorage.setItem('toolhub_users', JSON.stringify(users));
    },
    
    // 获取当前用户
    getCurrentUser() {
        const currentUserId = localStorage.getItem('toolhub_current_user');
        if (!currentUserId) return null;
        
        const users = this.getUsers();
        return users[currentUserId] || null;
    },
    
    // 登录
    login(email, password) {
        const users = this.getUsers();
        const user = Object.values(users).find(u => u.email === email);
        
        if (!user) {
            return { success: false, message: '用户不存在' };
        }
        
        if (user.password !== password) {
            return { success: false, message: '密码错误' };
        }
        
        localStorage.setItem('toolhub_current_user', user.id);
        currentUser = user;
        this.updateUI();
        return { success: true, message: '登录成功', user };
    },
    
    // 注册
    register(name, email, password) {
        const users = this.getUsers();
        
        // 检查邮箱是否已存在
        if (Object.values(users).some(u => u.email === email)) {
            return { success: false, message: '该邮箱已注册' };
        }
        
        const user = {
            id: 'user_' + Date.now(),
            name,
            email,
            password,
            isPro: false,
            createdAt: new Date().toISOString(),
            dailyUses: 0,
            lastUseDate: new Date().toDateString()
        };
        
        users[user.id] = user;
        this.saveUsers(users);
        localStorage.setItem('toolhub_current_user', user.id);
        currentUser = user;
        this.updateUI();
        return { success: true, message: '注册成功', user };
    },
    
    // 升级为 Pro 会员（模拟）
    upgradeToPro() {
        if (!currentUser) {
            openModal('login');
            return;
        }
        
        currentUser.isPro = true;
        const users = this.getUsers();
        users[currentUser.id] = currentUser;
        this.saveUsers(users);
        this.updateUI();
        alert('恭喜！您已成为 Pro 会员');
    },
    
    // 登出
    logout() {
        localStorage.removeItem('toolhub_current_user');
        currentUser = null;
        this.updateUI();
    },
    
    // 检查并更新每日使用次数
    checkDailyUses() {
        if (!currentUser) return true;
        
        const today = new Date().toDateString();
        if (currentUser.lastUseDate !== today) {
            currentUser.dailyUses = 0;
            currentUser.lastUseDate = today;
            const users = this.getUsers();
            users[currentUser.id] = currentUser;
            this.saveUsers(users);
        }
        
        return currentUser.dailyUses < DAILY_FREE_USES || currentUser.isPro;
    },
    
    // 增加使用次数
    incrementUses() {
        if (!currentUser) return;
        
        currentUser.dailyUses++;
        const users = this.getUsers();
        users[currentUser.id] = currentUser;
        this.saveUsers(users);
    },
    
    // 获取剩余使用次数
    getRemainingUses() {
        if (!currentUser) return DAILY_FREE_USES;
        
        this.checkDailyUses();
        return Math.max(0, DAILY_FREE_USES - currentUser.dailyUses);
    },
    
    // 更新 UI
    updateUI() {
        const loginBtn = document.querySelector('.btn-login');
        const registerBtn = document.querySelector('.btn-register');
        
        if (currentUser) {
            if (loginBtn) loginBtn.textContent = currentUser.isPro ? 'Pro 会员' : '会员中心';
            if (loginBtn) loginBtn.onclick = () => showMembershipCard();
            if (registerBtn) registerBtn.textContent = '登出';
            if (registerBtn) registerBtn.onclick = () => this.logout();
            
            // 更新剩余次数显示
            const heroContent = document.querySelector('.hero-content');
            if (heroContent && !document.querySelector('.uses-display')) {
                const usesDiv = document.createElement('div');
                usesDiv.className = 'uses-display';
                usesDiv.style.cssText = 'margin-top: 24px; padding: 12px 20px; background: rgba(99, 102, 241, 0.1); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 12px; font-size: 14px;';
                usesDiv.innerHTML = `今日剩余使用次数: <strong style="color: var(--accent);">${this.getRemainingUses()}</strong> / ${DAILY_FREE_USES}`;
                heroContent.appendChild(usesDiv);
            } else {
                const usesDisplay = document.querySelector('.uses-display');
                if (usesDisplay) {
                    usesDisplay.innerHTML = `今日剩余使用次数: <strong style="color: var(--accent);">${this.getRemainingUses()}</strong> / ${DAILY_FREE_USES}`;
                }
            }
        } else {
            if (loginBtn) {
                loginBtn.textContent = '登录';
                loginBtn.onclick = () => openModal('login');
            }
            if (registerBtn) {
                registerBtn.textContent = '立即开始';
                registerBtn.onclick = () => openModal('register');
            }
            
            const usesDisplay = document.querySelector('.uses-display');
            if (usesDisplay) usesDisplay.remove();
        }
    }
};

// 会员卡片
function showMembershipCard() {
    if (!currentUser) return;
    
    alert(`
会员信息
━━━━━━━━━━━━━━
用户名: ${currentUser.name}
邮箱: ${currentUser.email}
会员类型: ${currentUser.isPro ? 'Pro 会员' : '免费会员'}
今日使用: ${currentUser.dailyUses} / ${DAILY_FREE_USES}
━━━━━━━━━━━━━━
${currentUser.isPro ? '感谢您的支持！' : '升级 Pro 解锁全部功能'}
    `);
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    currentUser = UserSystem.getCurrentUser();
    renderTools(tools);
    setupCategoryTabs();
    UserSystem.updateUI();
});

// 渲染工具卡片
function renderTools(toolsToRender) {
    const grid = document.getElementById('toolsGrid');
    grid.innerHTML = toolsToRender.map(tool => `
        <div class="tool-card" onclick="openTool('${tool.id}')">
            <div class="tool-card-header">
                <div class="tool-icon">${icons[tool.icon]}</div>
                ${tool.badge ? `<span class="tool-badge">${tool.badge}</span>` : ''}
            </div>
            <h3 class="tool-name">${tool.name}</h3>
            <p class="tool-desc">${tool.desc}</p>
            <div class="tool-card-footer">
                <div class="tool-stats">
                    <span class="tool-stat">${icons.upload} ${tool.stats.uses}</span>
                    <span class="tool-stat">${icons.timer} ${tool.stats.time}</span>
                </div>
                <button class="tool-use-btn">立即使用</button>
            </div>
        </div>
    `).join('');
}

// 分类切换
function setupCategoryTabs() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.category;
            filterTools();
        });
    });
}

// 筛选工具
function filterTools() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    let filtered = tools;
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(tool => tool.category === currentCategory);
    }
    
    if (searchText) {
        filtered = filtered.filter(tool => 
            tool.name.toLowerCase().includes(searchText) ||
            tool.desc.toLowerCase().includes(searchText)
        );
    }
    
    renderTools(filtered);
}

// 打开工具弹窗
function openTool(toolId) {
    const tool = tools.find(t => t.id === toolId);
    if (!tool) return;
    
    // 检查 Pro 功能
    if (tool.badge === 'Pro') {
        if (!currentUser) {
            if (confirm('此功能需要登录后使用，是否登录？')) {
                openModal('login');
            }
            return;
        }
        if (!currentUser.isPro) {
            if (confirm('此功能为 Pro 会员专属。升级 Pro 会员？')) {
                UserSystem.upgradeToPro();
            }
            return;
        }
    }
    
    // 检查使用次数
    if (!UserSystem.checkDailyUses()) {
        alert('今日免费使用次数已用完，请明天再来或升级 Pro 会员');
        return;
    }
    
    document.getElementById('toolModalTitle').textContent = tool.title;
    document.getElementById('toolModalDesc').textContent = tool.descFull;
    document.getElementById('toolModalIcon').innerHTML = icons[tool.icon];
    
    // 根据工具类型生成不同界面
    let bodyContent = '';
    
    switch(toolId) {
        case 'json-format':
            bodyContent = `
                <div class="tool-input-area">
                    <textarea id="jsonInput" placeholder="粘贴 JSON 数据..."></textarea>
                    <div class="option-group">
                        <span class="option-label">选项</span>
                        <div class="option-cards">
                            <button class="option-card active" onclick="this.classList.toggle('active')">美化</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">压缩</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">校验</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'base64':
            bodyContent = `
                <div class="tool-input-area">
                    <div class="option-group">
                        <span class="option-label">模式</span>
                        <div class="option-cards">
                            <button class="option-card active" onclick="this.classList.toggle('active')">编码</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">解码</button>
                        </div>
                    </div>
                    <textarea id="base64Input" placeholder="输入要编码/解码的文本..."></textarea>
                </div>
            `;
            break;
        case 'url-encode':
            bodyContent = `
                <div class="tool-input-area">
                    <div class="option-group">
                        <span class="option-label">模式</span>
                        <div class="option-cards">
                            <button class="option-card active" onclick="this.classList.toggle('active')">编码</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">解码</button>
                        </div>
                    </div>
                    <textarea id="urlInput" placeholder="输入 URL..."></textarea>
                </div>
            `;
            break;
        case 'password-gen':
            bodyContent = `
                <div class="tool-input-area">
                    <div class="option-group">
                        <span class="option-label">密码长度</span>
                        <div class="option-cards">
                            <button class="option-card" onclick="this.classList.toggle('active')">8</button>
                            <button class="option-card active" onclick="this.classList.toggle('active')">12</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">16</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">20</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">32</button>
                        </div>
                    </div>
                    <div class="option-group">
                        <span class="option-label">包含</span>
                        <div class="option-cards">
                            <button class="option-card active" onclick="this.classList.toggle('active')">大写字母</button>
                            <button class="option-card active" onclick="this.classList.toggle('active')">小写字母</button>
                            <button class="option-card active" onclick="this.classList.toggle('active')">数字</button>
                            <button class="option-card active" onclick="this.classList.toggle('active')">特殊字符</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'uuid-gen':
            bodyContent = `
                <div class="tool-input-area">
                    <div class="option-group">
                        <span class="option-label">UUID 版本</span>
                        <div class="option-cards">
                            <button class="option-card active" onclick="this.classList.toggle('active')">v4 (随机)</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">v1 (时间戳)</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">v5 (命名)</button>
                        </div>
                    </div>
                    <div class="option-group">
                        <span class="option-label">生成数量</span>
                        <div class="option-cards">
                            <button class="option-card active" onclick="this.classList.toggle('active')">1</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">5</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">10</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'color-convert':
            bodyContent = `
                <div class="tool-input-area">
                    <input type="text" id="colorInput" placeholder="输入颜色值，如 #6366F1 或 rgb(99, 102, 241)" value="#6366F1">
                    <div id="colorPreview" style="width: 100%; height: 60px; background: #6366F1; border-radius: 8px; margin-top: 16px;"></div>
                </div>
            `;
            break;
        case 'qrcode':
            bodyContent = `
                <div class="tool-input-area">
                    <input type="text" id="qrContent" placeholder="输入二维码内容（URL、文字等）...">
                    <div class="option-group">
                        <span class="option-label">尺寸</span>
                        <div class="option-cards">
                            <button class="option-card" onclick="this.classList.toggle('active')">150px</button>
                            <button class="option-card active" onclick="this.classList.toggle('active')">200px</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">300px</button>
                            <button class="option-card" onclick="this.classList.toggle('active')">500px</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        default:
            bodyContent = `
                <div class="tool-input-area">
                    <textarea placeholder="输入内容..."></textarea>
                </div>
            `;
    }
    
    document.getElementById('toolModalBody').innerHTML = bodyContent;
    document.getElementById('toolModal').classList.add('show');
    
    // 处理按钮事件
    const processBtn = document.querySelector('.btn-process');
    processBtn.onclick = () => processTool(toolId);
    
    const resetBtn = document.querySelector('.btn-reset');
    resetBtn.onclick = () => resetTool(toolId);
}

// 处理工具
function processTool(toolId) {
    // 增加使用次数
    if (currentUser && !currentUser.isPro) {
        UserSystem.incrementUses();
        UserSystem.updateUI();
    }
    
    let result = '';
        case 'json-format':
            try {
                const input = document.getElementById('jsonInput').value;
                const json = JSON.parse(input);
                result = JSON.stringify(json, null, 2);
                showResult(result);
            } catch (e) {
                alert('JSON 格式错误: ' + e.message);
            }
            break;
        case 'base64':
            const base64Input = document.getElementById('base64Input').value;
            result = btoa(unescape(encodeURIComponent(base64Input)));
            showResult(result);
            break;
        case 'url-encode':
            const urlInput = document.getElementById('urlInput').value;
            result = encodeURIComponent(urlInput);
            showResult(result);
            break;
        case 'password-gen':
            const length = 12;
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
            result = Array.from(crypto.getRandomValues(new Uint8Array(length)))
                .map(x => chars[x % chars.length])
                .join('');
            showResult(result);
            break;
        case 'uuid-gen':
            // 简单的 UUID v4 生成
            result = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
                const r = Math.random() * 16 | 0;
                return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
            });
            showResult(result);
            break;
        case 'qrcode':
            const content = document.getElementById('qrContent').value;
            if (!content) {
                alert('请输入二维码内容');
                return;
            }
            // 使用 qrcode.js 库生成
            const qrContainer = document.createElement('div');
            qrContainer.style.cssText = 'text-align: center; padding: 20px;';
            qrContainer.innerHTML = `
                <div id="qrcode" style="display: inline-block;"></div>
                <p style="margin-top: 16px; font-size: 12px; color: var(--text-muted);">二维码已生成</p>
            `;
            document.getElementById('toolModalBody').innerHTML = '';
            document.getElementById('toolModalBody').appendChild(qrContainer);
            
            // 动态加载 QRCode.js
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
            script.onload = () => {
                new QRCode(document.getElementById('qrcode'), {
                    text: content,
                    width: 200,
                    height: 200
                });
            };
            document.head.appendChild(script);
            return;
        default:
            showResult('处理完成！');
    }
}

// 显示结果
function showResult(result) {
    const body = document.getElementById('toolModalBody');
    body.innerHTML += `
        <div class="result-area">
            <div class="result-header">
                <h4>处理结果</h4>
            </div>
            <div class="result-content">${escapeHtml(result)}</div>
            <div class="result-actions">
                <button class="btn-copy" onclick="copyResult('${escapeHtml(result)}')">
                    ${icons.copy} 复制
                </button>
            </div>
        </div>
    `;
}

// 重置工具
function resetTool(toolId) {
    openTool(toolId);
}

// 关闭工具弹窗
function closeToolModal() {
    document.getElementById('toolModal').classList.remove('show');
}

// HTML 转义
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 复制结果
function copyResult(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('已复制到剪贴板');
    });
}

// 登录/注册弹窗
function openModal(mode) {
    isLoginMode = mode === 'login';
    updateModalContent();
    document.getElementById('authModal').classList.add('show');
}

function closeModal() {
    document.getElementById('authModal').classList.remove('show');
}

function switchAuthMode() {
    isLoginMode = !isLoginMode;
    updateModalContent();
}

function updateModalContent() {
    document.getElementById('modalTitle').textContent = isLoginMode ? '登录' : '注册';
    document.getElementById('modalDesc').textContent = isLoginMode ? '欢迎回来！请登录您的账户' : '创建新账户，开始使用';
    document.getElementById('submitBtn').textContent = isLoginMode ? '登录' : '注册';
    document.getElementById('switchText').textContent = isLoginMode ? '还没有账户？' : '已有账户？';
    document.querySelector('.auth-switch a').textContent = isLoginMode ? '立即注册' : '立即登录';
    document.getElementById('nameGroup').style.display = isLoginMode ? 'none' : 'flex';
}

function handleAuth(e) {
    e.preventDefault();
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    const nameInput = form.querySelector('input[type="text"]');
    const name = nameInput ? nameInput.value : '';
    
    let result;
    if (isLoginMode) {
        result = UserSystem.login(email, password);
    } else {
        if (!name) {
            alert('请输入用户名');
            return;
        }
        result = UserSystem.register(name, email, password);
    }
    
    if (result.success) {
        closeModal();
        alert(result.message + '！欢迎 ' + result.user.name);
    } else {
        alert(result.message);
    }
}

// 移动端菜单
function toggleMobileMenu() {
    // 简单实现，可以扩展
    alert('移动端菜单');
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
