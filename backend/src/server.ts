// src/server.ts
import express, { Express } from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import { PrismaClient } from "./generated/prisma/client"; // 🌟 v7仕様のパスで追加
import { PrismaMariaDb } from "@prisma/adapter-mariadb"; // 🌟 v7では接続用のアダプターが必須

async function main() {
  dotenv.config();
  const { PORT, MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE } = process.env;
  const app: Express = express();

  // サーバーの立ち上げ
  app.listen(parseInt(PORT as string), function () {
    console.log("Node.js is listening to PORT: " + PORT);
  });

  // ミドルウェア設定
  app.disable("x-powered-by");
  app.use(cors()).use(express.json());

  // 1. データベースへの接続経路（アダプター）を作成する
  //    🌟 Prisma v7から、PrismaClientは接続方法を明示的に渡さないと動かなくなりました
  const adapter = new PrismaMariaDb({
    host: MYSQL_HOST,
    port: parseInt(MYSQL_PORT as string),
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
    database: MYSQL_DATABASE,
  });

  // 2. 作成したアダプターを渡して、Prismaクライアントを初期化する
  const prisma = new PrismaClient({ adapter });

  // 取得するAPI (GET: /messages)
 app.get('/api/messages', async (req, res) => {
  try {
    const firstMessage = await prisma.message.findFirst();
    
    // 取得したデータをJSONで返す
    res.json(firstMessage);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "データベース・エラーが発生しました" });
  }
 });

}

main();