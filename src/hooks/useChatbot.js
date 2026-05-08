import { useState, useCallback } from 'react';
import { getChatHistory, saveChatHistory, clearChatHistory } from '../utils/chatStorage';

const AI_TOKEN = import.meta.env.VITE_AI_TOKEN;
const API_URL = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2';

export function useChatbot(issData, newsData) {
  const [messages, setMessages] = useState(() => getChatHistory());
  const [isTyping, setIsTyping] = useState(false);

  const buildSystemPrompt = useCallback(() => {
    const issContext = issData
      ? `ISS Current Data:
- Latitude: ${issData.position?.lat?.toFixed(4) || 'N/A'}
- Longitude: ${issData.position?.lon?.toFixed(4) || 'N/A'}
- Speed: ${issData.speed || 'N/A'} km/h
- Location: ${issData.placeName || 'N/A'}`
      : 'ISS data is currently loading.';

    const newsContext = newsData?.length
      ? `Recent News Headlines:\n${newsData
          .slice(0, 5)
          .map((a, i) => `${i + 1}. "${a.title}" - ${a.source?.name || 'Unknown'} (${new Date(a.publishedAt).toLocaleDateString()})`)
          .join('\n')}`
      : 'News data is currently loading.';

    return `You are an AI assistant embedded in the ISS & News Dashboard. You must ONLY answer questions based on the dashboard's current data provided below. If a user asks about anything outside of this data (general knowledge, personal questions, coding help, etc.), you MUST politely decline and say: "I can only answer questions about the current ISS data and news displayed on this dashboard."

Current Dashboard Data:
${issContext}

${newsContext}

Remember: ONLY discuss the above data. Be helpful, concise, and informative about ISS statistics and the news articles shown.`;
  }, [issData, newsData]);

  const sendMessage = useCallback(
    async (userMessage) => {
      if (!userMessage.trim()) return;

      const newUserMsg = { role: 'user', content: userMessage, timestamp: Date.now() };
      const updatedMessages = [...messages, newUserMsg];
      setMessages(updatedMessages);
      saveChatHistory(updatedMessages);
      setIsTyping(true);

      try {
        const systemPrompt = buildSystemPrompt();
        const prompt = `<s>[INST] ${systemPrompt}\n\nUser: ${userMessage} [/INST]`;

        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${AI_TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            inputs: prompt,
            parameters: {
              max_new_tokens: 300,
              temperature: 0.7,
              return_full_text: false,
            },
          }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        let aiText = '';

        if (Array.isArray(data) && data[0]?.generated_text) {
          aiText = data[0].generated_text.trim();
        } else if (data.error) {
          aiText = `I'm temporarily unavailable. Error: ${data.error}`;
        } else {
          aiText = 'I apologize, but I could not generate a response. Please try again.';
        }

        const aiMsg = { role: 'assistant', content: aiText, timestamp: Date.now() };
        const finalMessages = [...updatedMessages, aiMsg];
        setMessages(finalMessages);
        saveChatHistory(finalMessages);
      } catch (err) {
        const errMsg = {
          role: 'assistant',
          content: `Sorry, I'm having trouble connecting right now. Please try again later. (${err.message})`,
          timestamp: Date.now(),
        };
        const finalMessages = [...updatedMessages, errMsg];
        setMessages(finalMessages);
        saveChatHistory(finalMessages);
      } finally {
        setIsTyping(false);
      }
    },
    [messages, buildSystemPrompt]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    clearChatHistory();
  }, []);

  return { messages, isTyping, sendMessage, clearChat };
}
