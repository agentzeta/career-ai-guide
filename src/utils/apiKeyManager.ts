
import { encryptedAPIKeyStorage } from './encryptedStorage';

export const getAPIKey = async (provider: string): Promise<string | null> => {
  return await encryptedAPIKeyStorage.getAPIKey(provider);
};

export const getAllAPIKeys = async (): Promise<Record<string, string>> => {
  return await encryptedAPIKeyStorage.getAllAPIKeys();
};

export const hasValidAPIKey = async (provider: string): Promise<boolean> => {
  return await encryptedAPIKeyStorage.hasValidAPIKey(provider);
};

export const getAvailableProviders = async (): Promise<string[]> => {
  return await encryptedAPIKeyStorage.getAvailableProviders();
};

export const setAPIKey = async (provider: string, key: string): Promise<void> => {
  return await encryptedAPIKeyStorage.setAPIKey(provider, key);
};

export const removeAPIKey = async (provider: string): Promise<void> => {
  return await encryptedAPIKeyStorage.removeAPIKey(provider);
};
