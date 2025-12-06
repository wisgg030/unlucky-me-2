// 通用工具函数
const Utils = {
    // 格式化日期
    formatDate(date) {
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return '刚刚';
        if (minutes < 60) return `${minutes}分钟前`;
        if (hours < 24) return `${hours}小时前`;
        if (days < 30) return `${days}天前`;
        return date.toLocaleDateString('zh-CN');
    },

    // 获取随机ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // 节流函数
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // 检查是否为空对象
    isEmptyObject(obj) {
        return Object.keys(obj).length === 0 && obj.constructor === Object;
    },

    // 本地存储工具
    storage: {
        set(key, value) {
            localStorage.setItem(key, JSON.stringify(value));
        },
        get(key) {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        },
        remove(key) {
            localStorage.removeItem(key);
        },
        clear() {
            localStorage.clear();
        }
    }
};

// 页面导航工具
const Navigation = {
    // 跳转到指定页面
    goTo(page) {
        window.location.href = page;
    },

    // 返回上一页
    goBack() {
        window.history.back();
    },

    // 刷新页面
    refresh() {
        window.location.reload();
    }
};

// 交互反馈工具
const Feedback = {
    // 显示提示消息
    showToast(message, type = 'info', duration = 2000) {
        // 创建toast元素
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            padding: 16px 32px;
            border-radius: 30px;
            color: white;
            font-size: 16px;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s, transform 0.3s;
            background-color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        `;

        // 添加到页面
        document.body.appendChild(toast);

        // 显示动画
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        }, 100);

        // 隐藏动画并移除
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(-20px)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, duration);
    },

    // 显示加载提示
    showLoading(message = '加载中...') {
        // 创建loading元素
        const loading = document.createElement('div');
        loading.id = 'globalLoading';
        loading.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            color: white;
            font-size: 18px;
        `;

        // 添加loading动画
        const spinner = document.createElement('div');
        spinner.style.cssText = `
            width: 50px;
            height: 50px;
            border: 4px solid rgba(255, 255, 255, 0.3);
            border-top: 4px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 16px;
        `;

        // 添加动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);

        // 组装loading
        loading.appendChild(spinner);
        loading.appendChild(document.createTextNode(message));

        // 添加到页面
        document.body.appendChild(loading);
    },

    // 隐藏加载提示
    hideLoading() {
        const loading = document.getElementById('globalLoading');
        if (loading) {
            document.body.removeChild(loading);
        }
    }
};

// 初始化页面通用功能
function initCommon() {
    // 监听所有带data-href属性的元素
    document.addEventListener('click', function(e) {
        if (e.target.hasAttribute('data-href') || e.target.parentElement.hasAttribute('data-href')) {
            const href = e.target.hasAttribute('data-href') 
                ? e.target.getAttribute('data-href') 
                : e.target.parentElement.getAttribute('data-href');
            Navigation.goTo(href);
        }
    });

    // 监听所有带data-back属性的元素
    document.addEventListener('click', function(e) {
        if (e.target.hasAttribute('data-back') || e.target.parentElement.hasAttribute('data-back')) {
            Navigation.goBack();
        }
    });
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCommon);
} else {
    initCommon();
}

// 导出工具函数（用于模块化项目）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Utils, Navigation, Feedback };
}