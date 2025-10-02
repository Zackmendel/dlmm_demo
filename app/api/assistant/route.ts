import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY);
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const { portfolio, prompt } = await req.json();

    if (!portfolio || !prompt) {
      return NextResponse.json({ error: 'Missing portfolio or prompt in request body' }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful AI assistant that analyzes cryptocurrency liquidity provider portfolios and provides insights and recommendations.',
        },
        {
          role: 'user',
          content: `Analyze the following liquidity provider portfolio and respond to the user's prompt:

Portfolio: ${JSON.stringify(portfolio, null, 2)}

User's prompt: ${prompt}`,
        },
      ],
    });

    return NextResponse.json({ response: completion.choices[0].message.content });
  } catch (error) {
    console.error('AI assistant API error:', error);
    return NextResponse.json({ error: 'Failed to get AI assistant response' }, { status: 500 });
  }
}
