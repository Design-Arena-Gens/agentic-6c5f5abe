import { NextRequest, NextResponse } from 'next/server';
import { forgeOrchestrator } from '@/lib/agents/forge-orchestrator';

export async function POST(request: NextRequest) {
  try {
    const { userInput } = await request.json();

    if (!userInput || typeof userInput !== 'string') {
      return NextResponse.json(
        { error: 'Invalid input' },
        { status: 400 }
      );
    }

    // Run the Forge orchestrator
    const result = await forgeOrchestrator(userInput);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Forge API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate website' },
      { status: 500 }
    );
  }
}
