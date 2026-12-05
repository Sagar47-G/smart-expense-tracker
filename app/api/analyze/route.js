
export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "GEMINI_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const { transactions } = await request.json();

    if (!Array.isArray(transactions) || transactions.length === 0) {
      return Response.json(
        { error: "No transactions found." },
        { status: 400 }
      );
    }

    const prompt = `
      Act as a personal finance advisor.
      Analyze these Indian rupee transactions.

      Give:
      1. Spending summary
      2. Biggest spending categories
      3. Unnecessary expenses
      4. Three practical saving suggestions

      Transactions:
      ${JSON.stringify(transactions.slice(0, 250))}
    `;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          model: "gemini-3.8-flash",
          input: prompt
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "Gemini API request failed" },
        { status: response.status }
      );
    }

    const analysis = (data.steps || [])
      .filter(step => step.type === "model_output")
      .flatMap(step => step.content || [])
      .filter(part => part.type === "text")
      .map(part => part.text || "")
      .join("\n");

    if (!analysis) {
      return Response.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      );
    }

    return Response.json({ analysis });

  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Server error while analyzing expenses." },
      { status: 500 }
    );
  }
}
