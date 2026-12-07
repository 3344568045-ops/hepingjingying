import OpenAI from 'openai';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: '管理员尚未配置 AI 服务密钥。' }, { status: 503 });
    const body = await req.json();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (!messages.length || messages.length > 30) return NextResponse.json({ error: '消息格式不正确。' }, { status: 400 });
    const safeMessages = messages.slice(-20).map((m:any)=>({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content ?? '').slice(0,8000)
    }));
    const client = new OpenAI({ apiKey });
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [{ role: 'system', content: '你是和平精英 AI 智能学习助手。请用清晰、友善、适合学习者的方式回答；遇到不确定的信息要说明。' }, ...safeMessages],
      temperature: 0.6,
      max_tokens: 1200
    });
    return NextResponse.json({ reply: completion.choices[0]?.message?.content ?? '' });
  } catch {
    return NextResponse.json({ error: 'AI 请求暂时失败，请稍后重试。' }, { status: 500 });
  }
}
