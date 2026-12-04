import { NextResponse } from 'next/server';

export async function GET() {
  const metrics = [
    '# HELP valor_anchor_generations_total Total number of anchors generated',
    '# TYPE valor_anchor_generations_total counter',
    'valor_anchor_generations_total{node="SAINT_PAUL_NODE",module_id="VALORAI_ANCHOR_GEN_36Ω",gillbtc="GILLBTC"} 144000',
    '',
    '# HELP valor_anchor_last_seconds Time since last anchor generation',
    '# TYPE valor_anchor_last_seconds gauge',
    `valor_anchor_last_seconds{node="SAINT_PAUL_NODE",module_id="VALORAI_ANCHOR_GEN_36Ω",gillbtc="GILLBTC"} ${Math.floor(Date.now() / 1000)}`,
  ].join('\n');

  return new NextResponse(metrics, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; version=0.0.4',
    },
  });
}
