# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/apiCreateAppointmentTest.spec.ts >> OVAC Appointment API Creation & UI Verification >> Create appointment via API and verify in UI by appointment ID @XR-API-APPOINTMENT
- Location: tests/appointments/apiCreateAppointmentTest.spec.ts:7:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('tr').filter({ hasText: '69535' })
Expected pattern: /QA DEV|Grupo Castelar/i
Received string:  "23/12/202610:0069535111211126953520265674b1AppointmentConfirmedOpen"
Timeout: 5000ms

Call log:
  - Expect "toContainText" locator('tr').filter({ hasText: '69535' }) with timeout 5000ms
  - waiting for locator('tr').filter({ hasText: '69535' })
    14 × locator resolved to <tr tabindex="0" id="appointment-row-0" class="cbx-table-row csfq-cbx-table-row cursor-pointer csfq-cursor-pointer hover csfq-hover">…</tr>
       - unexpected value "23/12/202610:0069535111211126953520265674b1AppointmentConfirmedOpen"

```

```yaml
- row "Select  23/12/2026 10:00  69535 111211126953520265674b 1 Appointment Confirmed Send notification Open More":
  - cell "Select":
    - checkbox "Select"
  - cell " 23/12/2026 10:00 "
  - cell "69535"
  - cell
  - cell "111211126953520265674b"
  - cell "1":
    - button "1"
  - cell "Appointment"
  - cell "Confirmed"
  - cell "Send notification Open":
    - button "Send notification"
    - button "Open"
  - cell "More":
    - button "More": 
```

# Test source

```ts
  1  | import envConfig from '../../global-env';
  2  | import { test, expect } from '../fixtures';
  3  | import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';
  4  | import { resolveCompanyUrl } from '../../utils/UrlHelper';
  5  | 
  6  | test.describe('OVAC Appointment API Creation & UI Verification', () => {
  7  |   test('Create appointment via API and verify in UI by appointment ID @XR-API-APPOINTMENT', async ({ page, request }) => {
  8  |     // 1. Create appointment via API (automatically saved to AppointmentDataStore)
  9  |     const createdAppointment = await AppointmentApiHelper.createAppointment(request, {
  10 |       procedureId: 3955,
  11 |       procedureTitle: 'Prueba iñaki',
  12 |       participant: {
  13 |         dni: 'ammarpass',
  14 |         idCardType: 'passport',
  15 |         name: 'Ammar',
  16 |         surname: 'Micijevic',
  17 |       },
  18 |       observations: 'Created via Automated Playwright API Test',
  19 |     });
  20 | 
  21 |     expect(createdAppointment).toBeDefined();
  22 |     expect(createdAppointment.id).toBeGreaterThan(0);
  23 | 
  24 |     const appointmentId = createdAppointment.id.toString();
  25 |     console.log(`[API Test] Successfully created Appointment ID: ${appointmentId}, Case: ${createdAppointment.caseNumber}`);
  26 | 
  27 |     // 2. Open UI and verify appointment exists in list
  28 |     await page.goto(resolveCompanyUrl(envConfig.defaults.companyId));
  29 | 
  30 |     // Search by Appointment ID
  31 |     const searchInput = page.locator('input[placeholder="Search"]');
  32 |     await searchInput.waitFor({ state: 'visible' });
  33 |     await searchInput.fill(appointmentId);
  34 |     await searchInput.press('Enter');
  35 | 
  36 |     // Verify appointment row in UI
  37 |     const appointmentRow = page.locator('tr').filter({ hasText: appointmentId });
  38 |     await expect(appointmentRow).toBeVisible({ timeout: 10000 });
  39 |     await expect(appointmentRow).toContainText(appointmentId);
> 40 |     await expect(appointmentRow).toContainText(/QA DEV|Grupo Castelar/i);
     |                                  ^ Error: expect(locator).toContainText(expected) failed
  41 |   });
  42 | });
  43 | 
```