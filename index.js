import express from "express";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();
const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT;

app.use(express.json());

app.get("/api/search", async (req, res) => {
  try {
    const keyWord = String(req.query.hsCode || "").trim();

    if (!keyWord) {
      return res.status(400).json({ error: "missing-hsCode" });
    }

    const goodsList = await prisma.hsGoods.findMany({
      where: {
        OR: [
          {
            hsCode: {
              contains: keyWord,
            },
          },
          {
            goodsName: {
              contains: keyWord,
            },
          },
        ],
      },
      take: 500,
    });

    return res.json({ goodsList });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "server-error" });
  }
});

app.get("/api/details", async (req, res) => {
  try {
    const keyWord = String(req.query.hsCode || "").trim();
    console.log("this is received detail keyword", keyWord);

    if (!keyWord) {
      return res.status(400).json({ error: "missing-hsCode" });
    }

    const goods = await prisma.hsGoods.findUnique({
      where: {
        hsCode: keyWord,
      },
    });
    console.log("this is detail", goods);
    return res.json({ goods });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "server-error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
