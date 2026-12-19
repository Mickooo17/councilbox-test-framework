import type { APIRequestContext, BrowserContext, Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import envConfig from '../global-env';
import { resolveLoginUrl, resolveOriginUrl } from './UrlHelper';

export interface AuthTokens {
  token: string;
  refreshToken: string;
}

interface CachedTokens extends AuthTokens {
  fetchedAt: number;
}

const CACHE_FILE = path.join(process.cwd(), 'playwright/.auth/tokens_cache.json');
const TOKENS_FILE = path.join(process.cwd(), 'playwright/.auth/tokens.json');
const TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour TTL

export class ApiAuthHelper {
  /**
   * Value of the `cbx-client-v` header the web app sends with every GraphQL request.
   * Keep it in step with the deployed app (staging was on 8.8.3 in Dec 2026), or override it
   * without a code change with the CBX_CLIENT_VERSION environment variable.
   */
  static readonly CLIENT_VERSION = (process.env.CBX_CLIENT_VERSION || '8.8.3').trim();

  static getGraphqlUrl(): string {
    const baseUrl = resolveLoginUrl();
    const url = new URL(baseUrl);
    const hostParts = url.hostname.split('.');
    if (hostParts.length >= 4 && hostParts[0] === 'qa') {
      hostParts[0] = 'api';
    }
    return `https://${hostParts.join('.')}/graphql`;
  }

  private static loadCache(): Record<string, CachedTokens> {
    try {
      if (fs.existsSync(CACHE_FILE)) {
        return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
      }
    } catch {
      // ignore
    }
    return {};
  }

  private static saveCache(cache: Record<string, CachedTokens>): void {
    try {
      const dir = path.dirname(CACHE_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      // Several workers write this file at the same time: write to a temp file and rename it
      // into place, so a reader never sees a half-written (unparseable) JSON file.
      const tmpFile = `${CACHE_FILE}.${process.pid}.${Date.now()}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(cache, null, 2));
      try {
        fs.renameSync(tmpFile, CACHE_FILE);
      } catch {
        fs.rmSync(tmpFile, { force: true });
      }
    } catch {
      // ignore
    }
  }

  static async getTokensForUser(requestContext: APIRequestContext, email: string, password: string, forceFresh = false): Promise<AuthTokens> {
    const cache = this.loadCache();
    const cached = cache[email];
    const now = Date.now();

    if (!forceFresh && cached && cached.token && cached.refreshToken && (now - cached.fetchedAt < TOKEN_TTL_MS)) {
      return {
        token: cached.token,
        refreshToken: cached.refreshToken,
      };
    }

    // Fetch fresh tokens via GraphQL API
    const tokens = await this.fetchTokens(requestContext, email, password);
    cache[email] = {
      ...tokens,
      fetchedAt: now,
    };
    this.saveCache(cache);

    return tokens;
  }

  static async fetchTokens(requestContext: APIRequestContext, email: string, password: string): Promise<AuthTokens> {
    const graphqlUrl = this.getGraphqlUrl();
    const origin = resolveOriginUrl();

    const response = await requestContext.post(graphqlUrl, {
      data: {
        operationName: 'Login',
        query: `mutation Login($email: String!, $password: String!, $recaptchaToken: String) {
          secureLogin(email: $email, password: $password, recaptchaToken: $recaptchaToken) {
            token
            refreshToken
          }
        }`,
        variables: {
          recaptchaToken: '',
          email,
          password,
        },
      },
      headers: {
        'Content-Type': 'application/json',
        'cbx-client-v': ApiAuthHelper.CLIENT_VERSION,
        'referer': `${origin}/`,
      },
    });

    if (!response.ok()) {
      throw new Error(`API login failed HTTP status ${response.status()}: ${await response.text()}`);
    }

    const body = await response.json();
    if (body.errors && body.errors.length > 0) {
      throw new Error(`API login GraphQL error: ${JSON.stringify(body.errors)}`);
    }

    const data = body.data?.secureLogin;
    if (!data || !data.token || !data.refreshToken) {
      throw new Error(`API login returned incomplete tokens: ${JSON.stringify(body)}`);
    }

    return {
      token: data.token,
      refreshToken: data.refreshToken,
    };
  }

  static async getAuthHeaders(
    requestContext: APIRequestContext,
    options: { preferSessionFile?: boolean; user?: { username: string; password: string } } = {}
  ): Promise<{ graphqlUrl: string; headers: Record<string, string>; tokens: AuthTokens }> {
    let tokens: AuthTokens | undefined;

    if (options.preferSessionFile !== false && fs.existsSync(TOKENS_FILE)) {
      try {
        const fileData = JSON.parse(fs.readFileSync(TOKENS_FILE, 'utf-8'));
        if (fileData.token && fileData.refreshToken) {
          tokens = fileData;
        }
      } catch {
        // fallback to cached/fresh API tokens
      }
    }

    if (!tokens) {
      const user = options.user ?? envConfig.users.adminProfessional;
      tokens = await this.getTokensForUser(requestContext, user.username, user.password);
    }

    return {
      graphqlUrl: this.getGraphqlUrl(),
      tokens,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokens.token}`,
        'x-jwt-token': tokens.token,
        'cbx-client-v': ApiAuthHelper.CLIENT_VERSION,
      },
    };
  }

  static async loginViaApi(page: Page, requestContext: APIRequestContext, email: string, password: string): Promise<AuthTokens> {
    const tokens = await this.getTokensForUser(requestContext, email, password);

    await page.addInitScript(({ token, refreshToken }: { token: string; refreshToken: string }) => {
      window.sessionStorage.setItem('token', token);
      window.sessionStorage.setItem('refreshUserToken', refreshToken);
    }, { token: tokens.token, refreshToken: tokens.refreshToken });

    return tokens;
  }

  static async setupContextApiAuth(context: BrowserContext, requestContext: APIRequestContext, email: string, password: string): Promise<AuthTokens> {
    const tokens = await this.getTokensForUser(requestContext, email, password);

    await context.addInitScript(({ token, refreshToken }: { token: string; refreshToken: string }) => {
      window.sessionStorage.setItem('token', token);
      window.sessionStorage.setItem('refreshUserToken', refreshToken);
    }, { token: tokens.token, refreshToken: tokens.refreshToken });

    return tokens;
  }
}
