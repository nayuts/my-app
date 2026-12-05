// src/App.tsx
import { useState, useEffect } from "react";
import axios from "axios";

export function App() {
  // 取得したデータを保存するためのState
  const [message, setMessage] = useState<string>("まだデータがありません");

  // useEffectを使って「画面が開いた瞬間に1回だけ」処理をする
  useEffect(() => {
    const fetchMessage = async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/messages`);
      
      // データが取れたら、Stateを上書きする
      setMessage(res.data.message);
    };

    // 作った関数をすぐに呼び出す
    fetchMessage();
  }, []); // 👈 【超重要】この「空の配列」が「1回だけ動かす」ための指定です！

  return (
    <div style={{ padding: "20px" }}>
      <h1>家事記録アプリ</h1>
      
      <h2>サーバーメッセージ：</h2>
      <p style={{ fontSize: "20px", color: "blue", fontWeight: "bold" }}>
        {message}
      </p>
    </div>
  );
}

export default App;