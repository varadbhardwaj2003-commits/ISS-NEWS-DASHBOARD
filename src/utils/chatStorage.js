const CHAT_KEY = 'iss_dashboard_chat_history';
const MAX_MESSAGES = 30;

export function getChatHistory() {
  try {
    const stored = localStorage.getItem(CHAT_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveChatHistory(messages) {
  try {
    const trimmed = messages.slice(-MAX_MESSAGES);
    localStorage.setItem(CHAT_KEY, JSON.stringify(trimmed));
  } catch (e) {
    console.warn('Failed to save chat history:', e);
  }
}

export function clearChatHistory() {
  localStorage.removeItem(CHAT_KEY);
}
