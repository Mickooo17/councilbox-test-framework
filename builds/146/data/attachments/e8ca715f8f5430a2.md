# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify administrators and super administrators are not displayed in Professionals drop-down while creating/assignee professional @OVAC-5682 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1565:3

# Error details

```
Error: CreateAppointment GraphQL error: [
  {
    "message": "Invalid token",
    "code": 401,
    "locations": [
      {
        "line": 7,
        "column": 9
      }
    ],
    "path": [
      "createAppointment"
    ],
    "originalError": {
      "name": "AuthError",
      "code": 401
    }
  }
]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]: svg-animation
```

# Test source

```ts
  33  |     if (procedureId === 3524) {
  34  |       procedureId = 3955;
  35  |       if (procedureTitle === 'ALL in ONE') {
  36  |         procedureTitle = 'Prueba iñaki';
  37  |       }
  38  |     }
  39  | 
  40  |     // Calculate appointment start and end times (default: tomorrow at 10:00 AM UTC)
  41  |     const startDate = options.dateStart ?? new Date(Date.now() + 24 * 60 * 60 * 1000);
  42  |     if (!options.dateStart) {
  43  |       startDate.setHours(10, 0, 0, 0);
  44  |     }
  45  |     const durationMs = (options.durationMinutes ?? 15) * 60 * 1000;
  46  |     const endDate = new Date(startDate.getTime() + durationMs);
  47  | 
  48  |     const participant: ParticipantDetails = {
  49  |       dni: options.participant?.dni ?? 'ammarpass',
  50  |       idCardType: options.participant?.idCardType ?? 'passport',
  51  |       name: options.participant?.name ?? 'Ammar',
  52  |       surname: options.participant?.surname ?? 'Micijevic',
  53  |       phone: options.participant?.phone ?? '+38761123456',
  54  |       email: options.participant?.email ?? 'ammar.micijevic@councilbox.com',
  55  |       zipcode: options.participant?.zipcode ?? '71000',
  56  |       country: options.participant?.country ?? 'Spain',
  57  |       prefix: options.participant?.prefix ?? '+387',
  58  |     };
  59  | 
  60  |     // Authenticate and fetch valid token
  61  |     const tokens = await ApiAuthHelper.getTokensForUser(
  62  |       requestContext,
  63  |       adminProfessionalUser.username,
  64  |       adminProfessionalUser.password
  65  |     );
  66  | 
  67  |     const graphqlUrl = ApiAuthHelper.getGraphqlUrl();
  68  | 
  69  |     const mutationQuery = `
  70  |       mutation CreateAppointment(
  71  |         $council: CouncilInput!,
  72  |         $participant: ParticipantInput!,
  73  |         $proceduresIds: [Int]
  74  |       ) {
  75  |         createAppointment(
  76  |           council: $council,
  77  |           participant: $participant,
  78  |           proceduresIds: $proceduresIds
  79  |         ) {
  80  |           id
  81  |           name
  82  |           caseNumber
  83  |           externalId
  84  |           dateStart
  85  |           dateEnd
  86  |           state
  87  |         }
  88  |       }
  89  |     `;
  90  | 
  91  |     const response = await requestContext.post(graphqlUrl, {
  92  |       headers: {
  93  |         'Content-Type': 'application/json',
  94  |         'Authorization': `Bearer ${tokens.token}`,
  95  |         'x-jwt-token': tokens.token,
  96  |         'cbx-client-v': ApiAuthHelper.CLIENT_VERSION,
  97  |       },
  98  |       data: {
  99  |         operationName: 'CreateAppointment',
  100 |         query: mutationQuery,
  101 |         variables: {
  102 |           council: {
  103 |             name: procedureTitle,
  104 |             companyId: companyId,
  105 |             councilType: 5,
  106 |             statuteId: procedureId,
  107 |             dateStart: startDate.toISOString(),
  108 |             dateEnd: endDate.toISOString(),
  109 |             language: 'en',
  110 |             observations: options.observations ?? 'Automated test appointment',
  111 |             internalNotes: options.internalNotes ?? 'Created via AppointmentApiHelper',
  112 |           },
  113 |           proceduresIds: [procedureId],
  114 |           participant: {
  115 |             dni: participant.dni,
  116 |             idCardType: participant.idCardType,
  117 |             name: participant.name,
  118 |             surname: participant.surname,
  119 |             phone: participant.phone,
  120 |             email: participant.email,
  121 |             zipcode: participant.zipcode,
  122 |           },
  123 |         },
  124 |       },
  125 |     });
  126 | 
  127 |     if (!response.ok()) {
  128 |       throw new Error(`CreateAppointment HTTP error status ${response.status()}: ${await response.text()}`);
  129 |     }
  130 | 
  131 |     const body = await response.json();
  132 |     if (body.errors && body.errors.length > 0) {
> 133 |       throw new Error(`CreateAppointment GraphQL error: ${JSON.stringify(body.errors, null, 2)}`);
      |             ^ Error: CreateAppointment GraphQL error: [
  134 |     }
  135 | 
  136 |     const created = body.data?.createAppointment;
  137 |     if (!created || !created.id) {
  138 |       throw new Error(`CreateAppointment returned empty or invalid data: ${JSON.stringify(body)}`);
  139 |     }
  140 | 
  141 |     const appData: CreatedAppointmentData = {
  142 |       id: created.id,
  143 |       name: created.name || procedureTitle,
  144 |       caseNumber: created.caseNumber,
  145 |       externalId: created.externalId || null,
  146 |       dateStart: created.dateStart,
  147 |       dateEnd: created.dateEnd,
  148 |       state: created.state,
  149 |       procedureId,
  150 |       procedureTitle,
  151 |       companyId,
  152 |       participant,
  153 |       createdTimeMs: Date.now(),
  154 |     };
  155 | 
  156 |     // Save to data store
  157 |     AppointmentDataStore.saveAppointment(appData);
  158 | 
  159 |     return appData;
  160 |   }
  161 | 
  162 |   /**
  163 |    * Cancels an appointment via GraphQL API (`cancelAppointment` mutation).
  164 |    * Automatically updates AppointmentDataStore.
  165 |    */
  166 |   static async cancelAppointment(
  167 |     requestContext: APIRequestContext,
  168 |     councilId: number,
  169 |     options: { reason?: string; message?: string } = {}
  170 |   ): Promise<boolean> {
  171 |     const reason = options.reason ?? 'unavailable';
  172 |     const message = options.message ?? 'Canceled for automated test verification';
  173 | 
  174 |     const tokens = await ApiAuthHelper.getTokensForUser(
  175 |       requestContext,
  176 |       adminProfessionalUser.username,
  177 |       adminProfessionalUser.password
  178 |     );
  179 | 
  180 |     const graphqlUrl = ApiAuthHelper.getGraphqlUrl();
  181 | 
  182 |     const mutationQuery = `
  183 |       mutation CancelAppointment($councilId: Int!, $message: String!, $reason: String) {
  184 |         cancelAppointment(councilId: $councilId, message: $message, reason: $reason) {
  185 |           success
  186 |           message
  187 |         }
  188 |       }
  189 |     `;
  190 | 
  191 |     const response = await requestContext.post(graphqlUrl, {
  192 |       headers: {
  193 |         'Content-Type': 'application/json',
  194 |         'Authorization': `Bearer ${tokens.token}`,
  195 |         'x-jwt-token': tokens.token,
  196 |         'cbx-client-v': ApiAuthHelper.CLIENT_VERSION,
  197 |       },
  198 |       data: {
  199 |         operationName: 'CancelAppointment',
  200 |         query: mutationQuery,
  201 |         variables: {
  202 |           councilId,
  203 |           message,
  204 |           reason,
  205 |         },
  206 |       },
  207 |     });
  208 | 
  209 |     if (!response.ok()) {
  210 |       throw new Error(`CancelAppointment HTTP error status ${response.status()}: ${await response.text()}`);
  211 |     }
  212 | 
  213 |     const body = await response.json();
  214 |     if (body.errors && body.errors.length > 0) {
  215 |       throw new Error(`CancelAppointment GraphQL error: ${JSON.stringify(body.errors, null, 2)}`);
  216 |     }
  217 | 
  218 |     const result = body.data?.cancelAppointment;
  219 |     if (!result || !result.success) {
  220 |       throw new Error(`CancelAppointment failed: ${JSON.stringify(body)}`);
  221 |     }
  222 | 
  223 |     AppointmentDataStore.updateAppointment(councilId, {
  224 |       state: 40,
  225 |       cancelReason: reason,
  226 |       cancelMessage: message,
  227 |     });
  228 | 
  229 |     console.log(`[AppointmentApiHelper] Successfully canceled appointment ID #${councilId}`);
  230 |     return true;
  231 |   }
  232 | }
  233 | 
```