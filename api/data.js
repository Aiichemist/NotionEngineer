import { Client } from "@notionhq/client";

const notion = new Client({
  auth: process.env.NOTION_API_KEY
});

const databaseId = process.env.DATABASE_ID;

export default async function handler(req, res) {
  try {
    const response = await notion.databases.query({
      database_id: databaseId
    });

    if (!response.results.length) {
      return res.status(200).json({ labels: [], values: [] });
    }

    const page = response.results[0].properties;

    const labels = [];
    const values = [];

    // 自动读取所有 number 类型字段（避免字段名写死）
    for (const key in page) {
      const prop = page[key];

      if (prop.type === "number") {
        labels.push(key);
        values.push(prop.number || 0);
      }
    }

    res.status(200).json({ labels, values });

  } catch (err) {
    console.error("API Error:", err);
    res.status(500).json({ error: err.message });
  }
}