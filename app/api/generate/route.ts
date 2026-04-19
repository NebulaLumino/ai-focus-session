import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { taskName, taskType, estimatedDuration, difficulty, energyLevel, interruptions, preferredMethod, tools, context } = await req.json();
    const prompt = `You are a productivity and focus optimization AI. Configure a focus session with distraction blocking strategies.

**Session Setup:**
- Task: ${taskName || 'not specified'}
- Task type: ${taskType || 'general'}
- Duration: ${estimatedDuration || '60'} minutes
- Difficulty: ${difficulty || 'medium'}
- Current energy: ${energyLevel || 'medium'}
- Expected interruptions: ${interruptions || 'moderate'}
- Preferred method: ${preferredMethod || 'pomodoro'}
- Available tools: ${tools || 'none specified'}
- Context: ${context || 'none'}

Provide:

## ⏱️ Session Structure
- Detailed time blocks (e.g., 25min work / 5min break for Pomodoro)
- Warm-up phase (first 5 minutes)
- Deep work phase structure
- End-of-session wind-down

## ✅ Pre-Session Checklist
- Environment setup (8 specific actions)
- Tools preparation
- Mental preparation steps

## 🧠 Focus Technique (adapted to ${taskType})
- Technique tailored to task type and energy level
- Key principles to remember
- Common pitfalls to avoid

## 🚫 Distraction Response Protocol
- When a notification arrives: step-by-step
- When your mind wanders: quick reset technique
- When an interruption occurs: prioritization framework

## 🏁 Post-Session Review
- 3-question debrief template
- What to capture for next session
- Tomorrow's focus preview

## ⚡ Energy Management
- During-session energy boosters
- Break activity suggestions
- Hydration/nutrition tips for sustained focus

Format as clean markdown with emoji. Be specific about timing and steps.`;
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.7 }),
    });
    if (!response.ok) {
      const e = await response.json().catch(() => ({}));
      throw new Error(e.error?.message || `API error ${response.status}`);
    }
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || 'No result generated.' });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Internal error' }, { status: 500 });
  }
}