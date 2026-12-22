const usageStore = new Map();

function trackTokenUsage(userId, usage) {
  const currentUsage = usageStore.get(userId) || {
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
  };

  currentUsage.inputTokens += usage.input_tokens || 0;
  currentUsage.outputTokens += usage.output_tokens || 0;
  currentUsage.totalTokens += usage.total_tokens || 0;

  usageStore.set(userId, currentUsage);

  return currentUsage;
}

function getTokenUsage(userId) {
  return usageStore.get(userId) || {
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
  };
}

module.exports = {
  trackTokenUsage,
  getTokenUsage,
};