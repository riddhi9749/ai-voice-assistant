import { api } from '@/services/api';

const REPLY_TIMEOUT = 90_000;
const MAX_HISTORY_MESSAGES = 20;
const MAX_HISTORY_CONTENT_LENGTH = 40_000;

function buildHistory(turns) {
  return turns
    .filter((turn) => turn.answer)
    .flatMap(({ question, answer }) => [
      { role: 'user', content: question },
      { role: 'assistant', content: answer.slice(0, MAX_HISTORY_CONTENT_LENGTH) },
    ])
    .slice(-MAX_HISTORY_MESSAGES);
}

export const chatService = {
  sendMessage: async ({ message, previousTurns, signal }) => {
    const { data } = await api.post(
      '/chat',
      { message, history: buildHistory(previousTurns) },
      { signal, timeout: REPLY_TIMEOUT },
    );
    return data.response;
  },
};
