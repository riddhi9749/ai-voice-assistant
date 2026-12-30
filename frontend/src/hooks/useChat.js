import { useCallback, useEffect, useReducer, useRef } from 'react';
import { chatService } from '@/services/chatService';
import { createId } from '@/utils/createId';

const MAX_TITLE_LENGTH = 60;

const initialState = { conversations: [], activeId: null };

function updateConversation(state, conversationId, update) {
  return {
    ...state,
    conversations: state.conversations.map((conversation) =>
      conversation.id === conversationId ? { ...conversation, turns: update(conversation.turns) } : conversation,
    ),
  };
}

function updateTurn(state, { conversationId, turnId }, changes) {
  return updateConversation(state, conversationId, (turns) =>
    turns.map((turn) => (turn.id === turnId ? { ...turn, ...changes } : turn)),
  );
}

function finishTyping(state) {
  return {
    ...state,
    conversations: state.conversations.map((conversation) => ({
      ...conversation,
      turns: conversation.turns.map((turn) => (turn.isTyping ? { ...turn, isTyping: false } : turn)),
    })),
  };
}

function chatReducer(state, action) {
  switch (action.type) {
    case 'conversationSelected':
      return { ...finishTyping(state), activeId: action.conversationId };
    case 'conversationRemoved':
      return {
        conversations: state.conversations.filter(({ id }) => id !== action.conversationId),
        activeId: state.activeId === action.conversationId ? null : state.activeId,
      };
    case 'questionAsked': {
      const { conversationId, turn } = action;
      const settled = finishTyping(state);
      const existing = settled.conversations.find(({ id }) => id === conversationId);
      const conversation = existing
        ? { ...existing, turns: [...existing.turns, turn] }
        : { id: conversationId, title: turn.question.slice(0, MAX_TITLE_LENGTH), turns: [turn] };
      return {
        activeId: conversationId,
        conversations: [conversation, ...settled.conversations.filter(({ id }) => id !== conversationId)],
      };
    }
    case 'answerRequested':
      return updateTurn(state, action, { status: 'pending', error: null, isTyping: false });
    case 'answerReceived':
      return updateTurn(state, action, {
        status: 'done',
        answer: action.answer,
        answeredAt: action.answeredAt,
        isTyping: state.activeId === action.conversationId,
      });
    case 'answerFailed':
      return updateTurn(state, action, { status: 'error', error: action.error });
    case 'typingFinished':
      return finishTyping(state);
    default:
      return state;
  }
}

export function useChat() {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  const requestsRef = useRef(new Map());

  const activeConversation = state.conversations.find(({ id }) => id === state.activeId) ?? null;
  const turns = activeConversation?.turns ?? [];
  const lastTurn = turns.at(-1);
  const isPending = lastTurn?.status === 'pending';

  useEffect(() => {
    const requests = requestsRef.current;
    return () => {
      requests.forEach((controller) => controller.abort());
      requests.clear();
    };
  }, []);

  const requestAnswer = async ({ conversationId, turnId, message, previousTurns }) => {
    const controller = new AbortController();
    requestsRef.current.set(conversationId, controller);
    const target = { conversationId, turnId };

    try {
      const answer = await chatService.sendMessage({ message, previousTurns, signal: controller.signal });
      if (controller.signal.aborted) return;
      dispatch({ type: 'answerReceived', ...target, answer, answeredAt: Date.now() });
    } catch (error) {
      if (controller.signal.aborted) return;
      dispatch({ type: 'answerFailed', ...target, error: error.message });
    }
    requestsRef.current.delete(conversationId);
  };

  const sendMessage = (message) => {
    if (isPending) return;
    const conversationId = state.activeId ?? createId('conversation');
    const turn = {
      id: createId('turn'),
      question: message,
      askedAt: Date.now(),
      answer: null,
      answeredAt: null,
      status: 'pending',
      error: null,
      isTyping: false,
    };
    dispatch({ type: 'questionAsked', conversationId, turn });
    requestAnswer({ conversationId, turnId: turn.id, message, previousTurns: turns });
  };

  const regenerate = () => {
    if (!lastTurn || isPending) return;
    const target = { conversationId: activeConversation.id, turnId: lastTurn.id };
    dispatch({ type: 'answerRequested', ...target });
    requestAnswer({ ...target, message: lastTurn.question, previousTurns: turns.slice(0, -1) });
  };

  const selectConversation = (conversationId) => dispatch({ type: 'conversationSelected', conversationId });

  const removeConversation = (conversationId) => {
    requestsRef.current.get(conversationId)?.abort();
    requestsRef.current.delete(conversationId);
    dispatch({ type: 'conversationRemoved', conversationId });
  };

  const completeTyping = useCallback(() => dispatch({ type: 'typingFinished' }), []);

  return {
    conversations: state.conversations,
    activeId: state.activeId,
    turns,
    isPending,
    sendMessage,
    regenerate,
    startNewChat: () => selectConversation(null),
    selectConversation,
    clearChat: () => removeConversation(state.activeId),
    completeTyping,
  };
}
