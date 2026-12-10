# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> During the appointment, the user has the option to reach out to support @OVAC-4941 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1920:7

# Error details

```
Error: API login GraphQL error: [{"message":"Maximum tries reached","code":405,"locations":[{"line":2,"column":11}],"path":["secureLogin"],"originalError":{"name":"UserError","code":405}}]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]: svg-animation
```

# Test source

```ts
  7   |   token: string;
  8   |   refreshToken: string;
  9   | }
  10  | 
  11  | interface CachedTokens extends AuthTokens {
  12  |   fetchedAt: number;
  13  | }
  14  | 
  15  | const CACHE_FILE = path.join(process.cwd(), 'playwright/.auth/tokens_cache.json');
  16  | const TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour TTL
  17  | 
  18  | export class ApiAuthHelper {
  19  |   static getGraphqlUrl(): string {
  20  |     const baseUrl = resolveLoginUrl();
  21  |     const url = new URL(baseUrl);
  22  |     const hostParts = url.hostname.split('.');
  23  |     if (hostParts.length >= 4 && hostParts[0] === 'qa') {
  24  |       hostParts[0] = 'api';
  25  |     }
  26  |     return `https://${hostParts.join('.')}/graphql`;
  27  |   }
  28  | 
  29  |   private static loadCache(): Record<string, CachedTokens> {
  30  |     try {
  31  |       if (fs.existsSync(CACHE_FILE)) {
  32  |         return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
  33  |       }
  34  |     } catch {
  35  |       // ignore
  36  |     }
  37  |     return {};
  38  |   }
  39  | 
  40  |   private static saveCache(cache: Record<string, CachedTokens>): void {
  41  |     try {
  42  |       const dir = path.dirname(CACHE_FILE);
  43  |       if (!fs.existsSync(dir)) {
  44  |         fs.mkdirSync(dir, { recursive: true });
  45  |       }
  46  |       fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
  47  |     } catch {
  48  |       // ignore
  49  |     }
  50  |   }
  51  | 
  52  |   static async getTokensForUser(requestContext: APIRequestContext, email: string, password: string, forceFresh = false): Promise<AuthTokens> {
  53  |     const cache = this.loadCache();
  54  |     const cached = cache[email];
  55  |     const now = Date.now();
  56  | 
  57  |     if (!forceFresh && cached && cached.token && cached.refreshToken && (now - cached.fetchedAt < TOKEN_TTL_MS)) {
  58  |       return {
  59  |         token: cached.token,
  60  |         refreshToken: cached.refreshToken,
  61  |       };
  62  |     }
  63  | 
  64  |     // Fetch fresh tokens via GraphQL API
  65  |     const tokens = await this.fetchTokens(requestContext, email, password);
  66  |     cache[email] = {
  67  |       ...tokens,
  68  |       fetchedAt: now,
  69  |     };
  70  |     this.saveCache(cache);
  71  | 
  72  |     return tokens;
  73  |   }
  74  | 
  75  |   static async fetchTokens(requestContext: APIRequestContext, email: string, password: string): Promise<AuthTokens> {
  76  |     const graphqlUrl = this.getGraphqlUrl();
  77  |     const origin = resolveOriginUrl();
  78  | 
  79  |     const response = await requestContext.post(graphqlUrl, {
  80  |       data: {
  81  |         operationName: 'Login',
  82  |         query: `mutation Login($email: String!, $password: String!, $recaptchaToken: String) {
  83  |           secureLogin(email: $email, password: $password, recaptchaToken: $recaptchaToken) {
  84  |             token
  85  |             refreshToken
  86  |           }
  87  |         }`,
  88  |         variables: {
  89  |           recaptchaToken: '',
  90  |           email,
  91  |           password,
  92  |         },
  93  |       },
  94  |       headers: {
  95  |         'Content-Type': 'application/json',
  96  |         'cbx-client-v': '8.6.6',
  97  |         'referer': `${origin}/`,
  98  |       },
  99  |     });
  100 | 
  101 |     if (!response.ok()) {
  102 |       throw new Error(`API login failed HTTP status ${response.status()}: ${await response.text()}`);
  103 |     }
  104 | 
  105 |     const body = await response.json();
  106 |     if (body.errors && body.errors.length > 0) {
> 107 |       throw new Error(`API login GraphQL error: ${JSON.stringify(body.errors)}`);
      |             ^ Error: API login GraphQL error: [{"message":"Maximum tries reached","code":405,"locations":[{"line":2,"column":11}],"path":["secureLogin"],"originalError":{"name":"UserError","code":405}}]
  108 |     }
  109 | 
  110 |     const data = body.data?.secureLogin;
  111 |     if (!data || !data.token || !data.refreshToken) {
  112 |       throw new Error(`API login returned incomplete tokens: ${JSON.stringify(body)}`);
  113 |     }
  114 | 
  115 |     return {
  116 |       token: data.token,
  117 |       refreshToken: data.refreshToken,
  118 |     };
  119 |   }
  120 | 
  121 |   static async loginViaApi(page: Page, requestContext: APIRequestContext, email: string, password: string): Promise<AuthTokens> {
  122 |     const tokens = await this.getTokensForUser(requestContext, email, password);
  123 | 
  124 |     await page.addInitScript(({ token, refreshToken }: { token: string; refreshToken: string }) => {
  125 |       window.sessionStorage.setItem('token', token);
  126 |       window.sessionStorage.setItem('refreshUserToken', refreshToken);
  127 |     }, { token: tokens.token, refreshToken: tokens.refreshToken });
  128 | 
  129 |     return tokens;
  130 |   }
  131 | 
  132 |   static async setupContextApiAuth(context: BrowserContext, requestContext: APIRequestContext, email: string, password: string): Promise<AuthTokens> {
  133 |     const tokens = await this.getTokensForUser(requestContext, email, password);
  134 | 
  135 |     await context.addInitScript(({ token, refreshToken }: { token: string; refreshToken: string }) => {
  136 |       window.sessionStorage.setItem('token', token);
  137 |       window.sessionStorage.setItem('refreshUserToken', refreshToken);
  138 |     }, { token: tokens.token, refreshToken: tokens.refreshToken });
  139 | 
  140 |     return tokens;
  141 |   }
  142 | }
  143 | 
```