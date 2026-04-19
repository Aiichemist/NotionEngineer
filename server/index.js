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

    const page = response.results[0].properties;

    const labels = [];
    const values = [];

    for (const key in page) {
      if (page[key].type === "number") {
        labels.push(key);
        values.push(page[key].number || 0);
      }
    }

    res.status(200).json({ labels, values });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}