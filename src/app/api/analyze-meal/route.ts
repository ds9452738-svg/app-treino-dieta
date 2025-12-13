import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { imageUrl } = await request.json();

    if (!imageUrl) {
      return NextResponse.json({ error: 'Image URL is required' }, { status: 400 });
    }

    // Check if OpenAI API key is available
    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 });
    }

    // Fetch the image
    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      throw new Error('Failed to fetch image');
    }

    const imageBuffer = await imageResponse.arrayBuffer();
    const base64Image = Buffer.from(imageBuffer).toString('base64');

    // Analyze with OpenAI Vision
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4-vision-preview',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analise esta imagem de refeição e estime o número aproximado de calorias. Forneça uma descrição detalhada dos alimentos visíveis e uma estimativa de calorias baseada em porções típicas. Responda apenas com JSON no formato: {"calories": numero, "description": "descrição detalhada"}'
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        max_tokens: 300
      })
    });

    if (!openaiResponse.ok) {
      throw new Error('Failed to analyze image with OpenAI');
    }

    const openaiData = await openaiResponse.json();
    const analysisText = openaiData.choices[0].message.content;

    // Parse the JSON response
    let analysis;
    try {
      analysis = JSON.parse(analysisText);
    } catch (parseError) {
      // If parsing fails, try to extract numbers and text
      const caloriesMatch = analysisText.match(/(\d+)/);
      const calories = caloriesMatch ? parseInt(caloriesMatch[1]) : 0;
      analysis = {
        calories,
        description: analysisText.replace(/[^\w\s,.-]/g, '').trim()
      };
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Error analyzing meal:', error);
    return NextResponse.json({ error: 'Failed to analyze meal' }, { status: 500 });
  }
}