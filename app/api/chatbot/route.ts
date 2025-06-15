import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message, conversation_id } = await req.json();
    
    // Forward to your Python backend
    const pythonApiResponse = await fetch('https://fyp-chatbot.onrender.com/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, conversation_id }),
    });

    if (!pythonApiResponse.ok) {
      throw new Error('Python API error');
    }

    const data = await pythonApiResponse.json();
    return NextResponse.json({ response: data.response });
    
  } catch (error) {
    console.error('Chatbot API error:', error);
    return NextResponse.json(
      { response: "Sorry, I'm having trouble processing your request." },
      { status: 500 }
    );
  }
}
