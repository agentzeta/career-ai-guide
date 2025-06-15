
export const getAPIKey = (provider: string): string | null => {
  const savedKeys = localStorage.getItem('user_api_keys');
  if (savedKeys) {
    const keys = JSON.parse(savedKeys);
    return keys[provider] || null;
  }
  return null;
};

export const getAllAPIKeys = (): Record<string, string> => {
  const savedKeys = localStorage.getItem('user_api_keys');
  if (savedKeys) {
    return JSON.parse(savedKeys);
  }
  return {};
};

export const hasValidAPIKey = (provider: string): boolean => {
  const key = getAPIKey(provider);
  return key !== null && key.length > 10;
};

export const getAvailableProviders = (): string[] => {
  const keys = getAllAPIKeys();
  return Object.keys(keys).filter(provider => hasValidAPIKey(provider));
};
