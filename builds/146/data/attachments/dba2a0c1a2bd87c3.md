# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Edit Language Tests >> The user is able to change the Language to Italiano @smoke @regression @XR-2540
- Location: tests/users/usersTests.spec.ts:456:7

# Error details

```
Error: CreateUserWithoutPassword GraphQL error: [
  {
    "message": "Invalid token",
    "code": 440,
    "locations": [
      {
        "line": 8,
        "column": 9
      }
    ],
    "path": [
      "createUserWithoutPassword"
    ],
    "originalError": {
      "name": "AuthError",
      "code": 440
    }
  }
]
```

# Test source

```ts
  63  |       }
  64  |     }
  65  | 
  66  |     if (!tokens) {
  67  |       tokens = await ApiAuthHelper.getTokensForUser(
  68  |         requestContext,
  69  |         adminProfessionalUser.username,
  70  |         adminProfessionalUser.password
  71  |       );
  72  |     }
  73  | 
  74  |     const graphqlUrl = ApiAuthHelper.getGraphqlUrl();
  75  | 
  76  |     return {
  77  |       graphqlUrl,
  78  |       headers: {
  79  |         'Content-Type': 'application/json',
  80  |         'Authorization': `Bearer ${tokens.token}`,
  81  |         'x-jwt-token': tokens.token,
  82  |         'cbx-client-v': ApiAuthHelper.CLIENT_VERSION,
  83  |       },
  84  |     };
  85  |   }
  86  | 
  87  |   /**
  88  |    * Creates a user via GraphQL API (CreateUserWithoutPassword) and returns user metadata.
  89  |    */
  90  |   static async createUser(
  91  |     requestContext: APIRequestContext,
  92  |     options: CreateUserApiOptions = {}
  93  |   ): Promise<CreatedUserData> {
  94  |     const randomData = DataGenerator.randomUserData();
  95  |     const corporationId = options.corporationId ?? 1112;
  96  |     const name = options.name ?? randomData.name;
  97  |     const surname = options.surname ?? randomData.surname;
  98  |     const email = options.email ?? randomData.email;
  99  |     const idCard = options.idCard ?? randomData.idCard;
  100 |     const phone = options.phone ?? `+387-${randomData.phone}`;
  101 |     const preferredLanguage = options.preferredLanguage ?? 'es';
  102 |     const role: UserRole = options.role ?? 'professionalAdmin';
  103 |     const companies = options.companies ?? [];
  104 | 
  105 |     const userOptions = {
  106 |       appointments: options.options?.appointments ?? true,
  107 |       managements: options.options?.managements ?? true,
  108 |       ...(options.options?.immediateAppointments ? { immediate_appointments: true } : {}),
  109 |     };
  110 | 
  111 |     const { graphqlUrl, headers } = await this.getAuthHeaders(requestContext);
  112 | 
  113 |     const mutationQuery = `
  114 |       mutation CreateUserWithoutPassword(
  115 |         $user: UserInput!,
  116 |         $companies: [Int],
  117 |         $corporationId: Int,
  118 |         $variant: String
  119 |       ) {
  120 |         createUserWithoutPassword(
  121 |           user: $user
  122 |           companies: $companies
  123 |           corporationId: $corporationId
  124 |           variant: $variant
  125 |         ) {
  126 |           id
  127 |           __typename
  128 |         }
  129 |       }
  130 |     `;
  131 | 
  132 |     const response = await requestContext.post(graphqlUrl, {
  133 |       headers,
  134 |       data: {
  135 |         operationName: 'CreateUserWithoutPassword',
  136 |         query: mutationQuery,
  137 |         variables: {
  138 |           user: {
  139 |             name,
  140 |             surname,
  141 |             email,
  142 |             phone,
  143 |             idCard,
  144 |             preferredLanguage,
  145 |             roles: role,
  146 |             options: userOptions,
  147 |             usr: options.usr ?? '',
  148 |             licenseId: options.licenseId ?? null,
  149 |           },
  150 |           companies,
  151 |           corporationId,
  152 |           variant: options.variant ?? null,
  153 |         },
  154 |       },
  155 |     });
  156 | 
  157 |     if (!response.ok()) {
  158 |       throw new Error(`CreateUserWithoutPassword HTTP error status ${response.status()}: ${await response.text()}`);
  159 |     }
  160 | 
  161 |     const body = await response.json();
  162 |     if (body.errors && body.errors.length > 0) {
> 163 |       throw new Error(`CreateUserWithoutPassword GraphQL error: ${JSON.stringify(body.errors, null, 2)}`);
      |             ^ Error: CreateUserWithoutPassword GraphQL error: [
  164 |     }
  165 | 
  166 |     const createdId = body.data?.createUserWithoutPassword?.id;
  167 |     if (!createdId) {
  168 |       throw new Error(`CreateUserWithoutPassword returned invalid data: ${JSON.stringify(body)}`);
  169 |     }
  170 | 
  171 |     const createdUserData: CreatedUserData = {
  172 |       id: Number(createdId),
  173 |       name,
  174 |       surname,
  175 |       fullName: `${name} ${surname}`,
  176 |       email,
  177 |       phone,
  178 |       idCard,
  179 |       role,
  180 |       corporationId,
  181 |     };
  182 | 
  183 |     UserDataStore.saveUser(createdUserData);
  184 | 
  185 |     return createdUserData;
  186 |   }
  187 | 
  188 |   /**
  189 |    * Helper to create an Admin Agent user (role: 'professionalAdmin').
  190 |    */
  191 |   static async createAdminAgentUser(
  192 |     requestContext: APIRequestContext,
  193 |     options: Omit<CreateUserApiOptions, 'role'> = {}
  194 |   ): Promise<CreatedUserData> {
  195 |     return this.createUser(requestContext, {
  196 |       ...options,
  197 |       role: 'professionalAdmin',
  198 |     });
  199 |   }
  200 | 
  201 |   /**
  202 |    * Deletes a user by ID via GraphQL DeleteUser mutation.
  203 |    */
  204 |   static async deleteUser(
  205 |     requestContext: APIRequestContext,
  206 |     userId: number | string
  207 |   ): Promise<boolean> {
  208 |     const numericId = Number(userId);
  209 |     if (!numericId || isNaN(numericId)) {
  210 |       return false;
  211 |     }
  212 | 
  213 |     const { graphqlUrl, headers } = await this.getAuthHeaders(requestContext);
  214 | 
  215 |     const response = await requestContext.post(graphqlUrl, {
  216 |       headers,
  217 |       data: {
  218 |         operationName: 'DeleteUser',
  219 |         variables: {
  220 |           userId: numericId,
  221 |         },
  222 |         query: `mutation DeleteUser($userId: ID!) {
  223 |           deleteUser(userId: $userId) {
  224 |             success
  225 |             message
  226 |             __typename
  227 |           }
  228 |         }`,
  229 |       },
  230 |     });
  231 | 
  232 |     if (!response.ok()) {
  233 |       throw new Error(`DeleteUser HTTP error status ${response.status()}: ${await response.text()}`);
  234 |     }
  235 | 
  236 |     const body = await response.json();
  237 |     if (body.errors && body.errors.length > 0) {
  238 |       throw new Error(`DeleteUser GraphQL error: ${JSON.stringify(body.errors, null, 2)}`);
  239 |     }
  240 | 
  241 |     const isSuccess = body.data?.deleteUser?.success === true;
  242 |     if (isSuccess) {
  243 |       UserDataStore.removeUser(numericId);
  244 |     }
  245 |     return isSuccess;
  246 |   }
  247 | 
  248 |   /**
  249 |    * Deletes multiple users by IDs via GraphQL API.
  250 |    */
  251 |   static async deleteUsers(
  252 |     requestContext: APIRequestContext,
  253 |     userIds: (number | string)[]
  254 |   ): Promise<boolean> {
  255 |     let allSuccess = true;
  256 |     for (const id of userIds) {
  257 |       const res = await this.deleteUser(requestContext, id);
  258 |       if (!res) allSuccess = false;
  259 |     }
  260 |     return allSuccess;
  261 |   }
  262 | 
  263 |   /**
```