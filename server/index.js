const express = require('express');
const cors = require('cors');
const { Client } = require('@notionhq/client');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, '../public')));

// 🔑 替换这里
const notion = new Client({
  auth: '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'
});

const databaseId = '347ce33a7c0080a892ffd88f9db0c685';

// 获取数据接口
app.get('/api/data', async (req, res) => {
  try {
    const response = await notion.databases.query({
      database_id: databaseId
    });

    const page = response.results[0].properties;

    res.json({
      labels: ['学习能力', '编程能力', '沟通能力', '自律', '创造力'],
      values: [
        page['学习能力'].number || 0,
        page['编程能力'].number || 0,
        page['沟通能力'].number || 0,
        page['自律'].number || 0,
        page['创造力'].number || 0
      ]
    });

  } catch (err) {
    console.error("❌ 真正错误：", err);   // 👈 加这一行
    res.status(500).send(err.message);     // 👈 把错误返回给前端
  }
});

// 前端页面
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});