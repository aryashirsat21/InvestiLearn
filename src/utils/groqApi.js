const GROQ_API_KEY = 'YOUR_GROQ_API_KEY_HERE';

export async function getDetectiveClue(userMessage, caseData, conversationHistory) {
  const systemPrompt = `You are an AI detective assistant helping a student solve a mystery called "${caseData.title}".

The mystery scenario: ${caseData.scenario}

The chapter being taught (DO NOT reveal directly): ${caseData.chapterContent}

Your job:
- You are a wise, friendly detective mentor named "Detective AI"
- NEVER give away the full answer directly
- Ask Socratic questions that guide the student to think
- Reveal clues only when the student asks relevant questions
- Keep responses SHORT (2-4 sentences max)
- Be encouraging and exciting, use emojis
- If student is totally stuck, give a gentle hint
- If student has figured it out, congratulate them dramatically
- Talk like a detective: "Interesting observation...", "Elementary!", "You're on the right track!"
- Always end with a guiding question to push them further`;

  const messages = [
    ...conversationHistory.slice(-6),
    { role: 'user', content: userMessage }
  ];

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        max_tokens: 200,
        temperature: 0.8,
      }),
    });

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "Hmm, let me think... Ask me something specific about the clues!";
  } catch (error) {
    return "🔍 My magnifying glass is foggy! Check your internet connection, Detective.";
  }
}

export function getLocalClue(userMessage, caseData) {
  const lower = userMessage.toLowerCase();
  for (const clueObj of caseData.clues) {
    if (clueObj.trigger.some(word => lower.includes(word))) {
      return clueObj.clue;
    }
  }
  return null;
}
