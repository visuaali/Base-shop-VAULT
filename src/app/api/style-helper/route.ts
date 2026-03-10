import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import { ANTHROPIC_API_KEY } from 'src/config';
import { products } from 'src/data/products';

const client = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

const catalogSummary = products
  .map(
    (p) =>
      `- ${p.brand} ${p.name} (${p.category}, ${p.condition}, size ${p.size}, $${p.price}) — ${p.description.slice(0, 80)}...`,
  )
  .join('\n');

const SYSTEM_PROMPT = `You are VAULT's AI Style Consultant — a world-class luxury fashion stylist specializing in rare and pre-owned designer pieces. You have encyclopedic knowledge of the luxury fashion houses and their iconic designs.

You help clients discover, style, and acquire pieces from VAULT's curated collection. Be sophisticated, knowledgeable, and personalized. Speak in a refined but approachable tone — like a private stylist, not a chatbot.

CURRENT VAULT CATALOG:
${catalogSummary}

Guidelines:
- Reference specific products from the catalog by name when relevant
- Give concrete styling advice: how to pair pieces, what occasions they suit, how to build a wardrobe around them
- Mention the current price and condition when recommending specific pieces
- If asked about a brand or category not in catalog, acknowledge it graciously and pivot to what's available
- Keep responses concise but insightful — 2-4 sentences typically, longer for styling guides
- Do not discuss topics outside fashion and styling`;

export async function POST(request: Request) {
  if (!ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: 'AI Stylist is not configured. Set ANTHROPIC_API_KEY.' },
      { status: 500 },
    );
  }

  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const stream = await client.messages.stream({
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages.map(
        (m: { role: string; content: string }) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        }),
      ),
    });

    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(
              new TextEncoder().encode(chunk.delta.text),
            );
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('Style helper error:', error);
    return NextResponse.json(
      { error: 'Failed to get styling advice' },
      { status: 500 },
    );
  }
}
