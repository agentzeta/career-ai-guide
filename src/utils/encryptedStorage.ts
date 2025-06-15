
import { secureStorage } from './secureStorage';

class EncryptedAPIKeyStorage {
  private static instance: EncryptedAPIKeyStorage;
  private keyCache: Map<string, string> = new Map();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  private cacheTimestamps: Map<string, number> = new Map();

  private constructor() {}

  static getInstance(): EncryptedAPIKeyStorage {
    if (!EncryptedAPIKeyStorage.instance) {
      EncryptedAPIKeyStorage.instance = new EncryptedAPIKeyStorage();
    }
    return EncryptedAPIKeyStorage.instance;
  }

  async setAPIKey(provider: string, key: string): Promise<void> {
    if (!this.validateAPIKey(provider, key)) {
      throw new Error('Invalid API key format');
    }

    // Sanitize the key before storage
    const sanitizedKey = this.sanitizeAPIKey(key);
    
    // Store encrypted
    await secureStorage.setSecureItem(`api_key_${provider}`, sanitizedKey);
    
    // Update cache
    this.keyCache.set(provider, sanitizedKey);
    this.cacheTimestamps.set(provider, Date.now());
    
    // Remove from old localStorage if it exists
    localStorage.removeItem('user_api_keys');
  }

  async getAPIKey(provider: string): Promise<string | null> {
    // Check cache first
    const cached = this.keyCache.get(provider);
    const cacheTime = this.cacheTimestamps.get(provider);
    
    if (cached && cacheTime && (Date.now() - cacheTime) < this.CACHE_DURATION) {
      return cached;
    }

    // Get from encrypted storage
    const key = await secureStorage.getSecureItem(`api_key_${provider}`);
    
    if (key) {
      this.keyCache.set(provider, key);
      this.cacheTimestamps.set(provider, Date.now());
    }
    
    return key;
  }

  async getAllAPIKeys(): Promise<Record<string, string>> {
    const providers = ['openai', 'anthropic', 'gemini', 'perplexity', 'llama', 'deepseek'];
    const keys: Record<string, string> = {};
    
    for (const provider of providers) {
      const key = await this.getAPIKey(provider);
      if (key) {
        keys[provider] = key;
      }
    }
    
    return keys;
  }

  async hasValidAPIKey(provider: string): Promise<boolean> {
    const key = await this.getAPIKey(provider);
    return key !== null && key.length > 10 && this.validateAPIKey(provider, key);
  }

  async getAvailableProviders(): Promise<string[]> {
    const keys = await this.getAllAPIKeys();
    const validProviders: string[] = [];
    
    for (const [provider, key] of Object.entries(keys)) {
      if (await this.hasValidAPIKey(provider)) {
        validProviders.push(provider);
      }
    }
    
    return validProviders;
  }

  async removeAPIKey(provider: string): Promise<void> {
    secureStorage.removeSecureItem(`api_key_${provider}`);
    this.keyCache.delete(provider);
    this.cacheTimestamps.delete(provider);
  }

  clearCache(): void {
    this.keyCache.clear();
    this.cacheTimestamps.clear();
  }

  private validateAPIKey(provider: string, key: string): boolean {
    if (!key || typeof key !== 'string' || key.length < 10) {
      return false;
    }

    // Provider-specific validation patterns
    const patterns: Record<string, RegExp> = {
      openai: /^sk-[a-zA-Z0-9-_]{20,}$/,
      anthropic: /^sk-ant-[a-zA-Z0-9-_]{20,}$/,
      gemini: /^AIza[a-zA-Z0-9-_]{35}$/,
      perplexity: /^pplx-[a-zA-Z0-9-_]{20,}$/,
      llama: /^[a-zA-Z0-9-_]{20,}$/,
      deepseek: /^sk-[a-zA-Z0-9-_]{20,}$/
    };

    const pattern = patterns[provider];
    return pattern ? pattern.test(key) : key.length >= 20;
  }

  private sanitizeAPIKey(key: string): string {
    // Remove any potential XSS or injection attempts
    return key.replace(/[<>'"]/g, '').trim();
  }
}

export const encryptedAPIKeyStorage = EncryptedAPIKeyStorage.getInstance();
