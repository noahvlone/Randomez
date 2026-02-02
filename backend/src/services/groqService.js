import Groq from 'groq-sdk';

let groqClient = null;

const getGroqClient = () => {
    if (!groqClient) {
        groqClient = new Groq({
            apiKey: process.env.GROQ_API_KEY
        });
    }
    return groqClient;
};

export const chatWithAI = async (messages, systemPrompt = null) => {
    try {
        const groq = getGroqClient();
        const systemMessage = systemPrompt || `You are an intelligent AI assistant in the Knowledge Hub platform. 
You help users learn, understand complex topics, and organize their knowledge.
Be helpful, accurate, and engaging. Format your responses with markdown when appropriate.
When explaining concepts, use clear examples and analogies.`;

        const formattedMessages = [
            { role: 'system', content: systemMessage },
            ...messages.map(m => ({
                role: m.role,
                content: m.content
            }))
        ];

        const completion = await groq.chat.completions.create({
            model: 'compound-beta',
            messages: formattedMessages,
            temperature: 0.7,
            max_tokens: 2048
        });

        return {
            success: true,
            content: completion.choices[0]?.message?.content || '',
            usage: completion.usage
        };
    } catch (error) {
        console.error('Groq API Error:', error);
        return {
            success: false,
            error: error.message
        };
    }
};

export const generateFlashcards = async (content, count = 5) => {
    try {
        const groq = getGroqClient();
        const prompt = `Based on the following content, generate ${count} flashcards for learning.
Each flashcard should have a "front" (question or concept) and "back" (answer or explanation).
Return ONLY a valid JSON array of objects with "front" and "back" properties.

Content:
${content}

Return format example:
[{"front": "Question 1?", "back": "Answer 1"}, {"front": "Concept 2", "back": "Explanation 2"}]`;

        const completion = await groq.chat.completions.create({
            model: 'compound-beta',
            messages: [
                { role: 'system', content: 'You are a flashcard generator. Return ONLY valid JSON arrays, no other text.' },
                { role: 'user', content: prompt }
            ],
            temperature: 0.5,
            max_tokens: 2048
        });

        const responseText = completion.choices[0]?.message?.content || '[]';

        // Extract JSON from response
        const jsonMatch = responseText.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            const flashcards = JSON.parse(jsonMatch[0]);
            return { success: true, flashcards };
        }

        return { success: false, error: 'Could not parse flashcards' };
    } catch (error) {
        console.error('Flashcard Generation Error:', error);
        return { success: false, error: error.message };
    }
};

export const summarizeContent = async (content) => {
    try {
        const groq = getGroqClient();
        const completion = await groq.chat.completions.create({
            model: 'compound-beta',
            messages: [
                { role: 'system', content: 'You are a summarization expert. Create concise, informative summaries.' },
                { role: 'user', content: `Summarize the following content in 2-3 sentences:\n\n${content}` }
            ],
            temperature: 0.3,
            max_tokens: 256
        });

        return {
            success: true,
            summary: completion.choices[0]?.message?.content || ''
        };
    } catch (error) {
        console.error('Summarization Error:', error);
        return { success: false, error: error.message };
    }
};

export const extractTags = async (content) => {
    try {
        const groq = getGroqClient();
        const completion = await groq.chat.completions.create({
            model: 'compound-beta',
            messages: [
                { role: 'system', content: 'Extract 3-5 relevant topic tags from content. Return ONLY a JSON array of strings.' },
                { role: 'user', content: `Extract tags from:\n\n${content}` }
            ],
            temperature: 0.3,
            max_tokens: 100
        });

        const responseText = completion.choices[0]?.message?.content || '[]';
        const jsonMatch = responseText.match(/\[[\s\S]*\]/);

        if (jsonMatch) {
            const tags = JSON.parse(jsonMatch[0]);
            return { success: true, tags };
        }

        return { success: true, tags: [] };
    } catch (error) {
        console.error('Tag Extraction Error:', error);
        return { success: true, tags: [] };
    }
};
