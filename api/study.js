export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: "AI設定がまだ完了していません。管理者がGEMINI_API_KEYを設定してください。" });
  try {
    const { image, mimeType = "image/jpeg", request = "" } = req.body || {};
    if (!image || typeof image !== "string" || image.length > 12_000_000) {
      return res.status(400).json({ error: "画像がありません、またはサイズが大きすぎます。" });
    }
    const prompt = "あなたは日本語の学習サポートAIです。画像の文字を読み取り、読み取れない箇所は推測せず不明と伝えてください。重要ポイント、わかりやすい解説、確認クイズ（可能なら4択）を日本語で作成してください。ユーザーの追加希望: " + request;
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: image } }] }],
        generationConfig: { maxOutputTokens: 1800 }
      })
    });
    const data = await response.json();
    if (!response.ok) {
      const status = response.status === 429 ? 429 : 502;
      return res.status(status).json({ error: response.status === 429 ? "Geminiの無料利用枠に達した可能性があります。AI Studioの利用状況を確認して、枠が回復してから再度試してね。" : "Gemini APIエラー: " + (data.error?.message || response.status) });
    }
    const text = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\n") || "回答を取得できませんでした。";
    return res.status(200).json({ text });
  } catch (error) {
    return res.status(500).json({ error: "サーバーでエラーが発生しました。" });
  }
}