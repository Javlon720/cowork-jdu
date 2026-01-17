// Internationalization (i18n) - Multi-language Support

const translations = {
    en: {
        // Navigation
        dashboard: "Dashboard",
        products: "Products",
        stock: "Stock Entry",
        reports: "Reports",
        admin: "Admin",
        logout: "Logout",
        
        // Dashboard
        totalProducts: "Total Products",
        totalValue: "Total Value",
        lowStock: "Low Stock",
        categories: "Categories",
        stockByProducts: "Stock by Products",
        lowStockAlerts: "⚠️ Low Stock Products",
        product: "Product",
        category: "Category",
        remaining: "Remaining",
        minLimit: "Min Limit",
        status: "Status",
        loading: "Loading...",
        noLowStock: "No low stock products",
        
        // Products
        productList: "Products",
        newProduct: "+ New Product",
        search: "Search...",
        allCategories: "All Categories",
        price: "Price",
        stock: "Stock",
        actions: "Actions",
        edit: "Edit",
        delete: "Delete",
        save: "Save",
        cancel: "Cancel",
        name: "Name",
        nameRequired: "Name *",
        categoryLabel: "Category",
        priceLabel: "Price",
        stockLabel: "Stock",
        minLimitLabel: "Min Limit",
        noProducts: "No products found",
        productAdded: "Product added",
        productUpdated: "Product updated",
        productDeleted: "Product deleted",
        confirmDelete: "Are you sure you want to delete this product?",
        outOfStock: "Out of Stock",
        low: "Low",
        good: "Good",
        
        // Stock
        stockEntry: "Stock Entry",
        stockIn: "📥 Stock In",
        stockOut: "📤 Stock Out",
        selectProduct: "Select...",
        quantity: "Quantity",
        comment: "Comment",
        stockInSuccess: "Stock in added successfully",
        stockOutSuccess: "Stock out added successfully",
        insufficientStock: "Insufficient stock",
        fillAllFields: "Please fill all fields",
        stockHistory: "Stock Entry History",
        type: "Type",
        date: "Date",
        noHistory: "No history",
        
        // Reports
        reports: "Reports",
        export: "Export",
        productListExport: "Product List",
        exportProductsDesc: "Export all product data in CSV format",
        stockHistoryExport: "Stock History",
        exportStockDesc: "Export all stock entry history in CSV format",
        downloadCSV: "📥 Download CSV",
        statistics: "Statistics",
        productsExported: "Products CSV file downloaded",
        stockExported: "Stock entries CSV file downloaded",
        
        // Admin
        adminPanel: "Admin Panel",
        users: "Users",
        newUser: "+ New User",
        username: "Username",
        password: "Password",
        role: "Role",
        createdAt: "Created At",
        userAdded: "User added",
        noUsers: "No users found",
        
        // Common
        error: "Error",
        success: "Success",
        warning: "Warning"
    },
    ja: {
        // Navigation
        dashboard: "ダッシュボード",
        products: "商品",
        stock: "入出庫",
        reports: "レポート",
        admin: "管理",
        logout: "ログアウト",
        
        // Dashboard
        totalProducts: "総商品数",
        totalValue: "総価値",
        lowStock: "在庫不足",
        categories: "カテゴリー",
        stockByProducts: "商品別在庫",
        lowStockAlerts: "⚠️ 在庫不足商品",
        product: "商品",
        category: "カテゴリー",
        remaining: "残り",
        minLimit: "最小限界",
        status: "状態",
        loading: "読み込み中...",
        noLowStock: "在庫不足商品はありません",
        
        // Products
        productList: "商品一覧",
        newProduct: "+ 新規商品",
        search: "検索...",
        allCategories: "すべてのカテゴリー",
        price: "価格",
        stock: "在庫",
        actions: "操作",
        edit: "編集",
        delete: "削除",
        save: "保存",
        cancel: "キャンセル",
        name: "名前",
        nameRequired: "名前 *",
        categoryLabel: "カテゴリー",
        priceLabel: "価格",
        stockLabel: "在庫",
        minLimitLabel: "最小限界",
        noProducts: "商品が見つかりません",
        productAdded: "商品が追加されました",
        productUpdated: "商品が更新されました",
        productDeleted: "商品が削除されました",
        confirmDelete: "この商品を削除してもよろしいですか？",
        outOfStock: "在庫切れ",
        low: "少ない",
        good: "良好",
        
        // Stock
        stockEntry: "入出庫",
        stockIn: "📥 入庫",
        stockOut: "📤 出庫",
        selectProduct: "選択...",
        quantity: "数量",
        comment: "コメント",
        stockInSuccess: "入庫が正常に追加されました",
        stockOutSuccess: "出庫が正常に追加されました",
        insufficientStock: "在庫不足",
        fillAllFields: "すべての項目を入力してください",
        stockHistory: "入出庫履歴",
        type: "種類",
        date: "日付",
        noHistory: "履歴がありません",
        
        // Reports
        reports: "レポート",
        export: "エクスポート",
        productListExport: "商品一覧",
        exportProductsDesc: "すべての商品データをCSV形式でエクスポート",
        stockHistoryExport: "在庫履歴",
        exportStockDesc: "すべての入出庫履歴をCSV形式でエクスポート",
        downloadCSV: "📥 CSVダウンロード",
        statistics: "統計",
        productsExported: "商品CSVファイルがダウンロードされました",
        stockExported: "在庫履歴CSVファイルがダウンロードされました",
        
        // Admin
        adminPanel: "管理パネル",
        users: "ユーザー",
        newUser: "+ 新規ユーザー",
        username: "ユーザー名",
        password: "パスワード",
        role: "役割",
        createdAt: "作成日",
        userAdded: "ユーザーが追加されました",
        noUsers: "ユーザーが見つかりません",
        
        // Common
        error: "エラー",
        success: "成功",
        warning: "警告"
    }
};

let currentLang = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    updatePageText();
}

function t(key) {
    return translations[currentLang][key] || key;
}

function updatePageText() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = t(key);
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = t(key);
    });
    
    // Update titles
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        element.title = t(key);
    });
    
    // Trigger custom event for page-specific updates
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: currentLang }));
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    updatePageText();
    updateLanguageSelect();
});

function updateLanguageSelect() {
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = currentLang;
    }
}

// Update language select when language changes
document.addEventListener('languageChanged', () => {
    updateLanguageSelect();
});
