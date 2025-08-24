import OpenAI from "openai";

export async function POST(req) {
  const { stock } = await req.json();

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, // from Vercel env vars
  });

  const prompt = `
  You are an expert stock market analyst. Provide a detailed, structured analysis for the Indian stock NSE:${stock} in the following format:

  # 📊 Stock Analysis — {Stock Name} ({Ticker})

  **Stock Name:** {Stock Name}  
  **Ticker:** {Ticker}  
  **Current Price:** {Price}  
  **Change:** {Change Value + Percent}  
  **Is Positive:** {Yes/No with symbol}  
  **Fair Value Estimate:** {Fair Value Price / Range}  

  ## 📈 Trend Analysis
  - **Daily Trend:** {Positive/Negative/Neutral}  
  - **Weekly Trend:** {Positive/Negative/Neutral}  

  ## 🟢 SWOT Analysis
  **Pros (Strengths & Opportunities):**  
  - {Point 1}  
  - {Point 2}  

  **Cons (Weaknesses & Risks):**  
  - {Point 1}  
  - {Point 2}  

  ## 🏦 Analyst Rating
  - **Consensus:** {Buy/Hold/Sell/Accumulate}  
  - **12-Month Target:** {Target Price}  
  - **Upside Potential:** {Upside %}  

  ## 📰 Major News
  - {News 1}  
  - {News 2}  

  ✅ Summary: {Concise conclusion}
  `;

  const response = await client.chat.completions.create({
    model: "gpt-5",
    messages: [{ role: "user", content: prompt }],
  });

  return new Response(
    JSON.stringify({ analysis: response.choices[0].message.content }),
    { status: 200 }
  );
}
