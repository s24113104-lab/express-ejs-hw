const express = require('express');
const path = require('path');
const app = express();

// 1. 設定樣板引擎為 EJS
app.set('view engine', 'ejs');

// 2. 告訴 Express 樣板檔案放在哪裡
app.set('views', path.join(__dirname, 'views'));

// 3. 定義路由：當使用者造訪 http://localhost:3000/hero 時
app.get('/hero', (req, res) => {
    // 這裡準備要送給畫面的「資料」
    const heroList = ['關羽', '張飛', '趙雲', '馬超', '黃忠'];
    
    // 渲染 (render) 名稱為 "hero" 的樣板，並把資料傳進去
    res.render('hero', { 
        heroes: heroList,
        name: '鄧宏駿',
        dept: '資訊工程系',
        studentId: '24113104'
    });
});

// 4. 啟動伺服器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`伺服器跑起來了！請造訪 http://localhost:${PORT}/hero`);
});