export async function generateVideo(prompt: string, modelId: string) {
    const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, modelId }),
    });

    if (!response.ok) {
        throw new Error('Failed to generate video');
    }

    return response.json();
}
