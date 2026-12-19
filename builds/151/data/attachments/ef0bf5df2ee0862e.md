# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/apiCreateAppointmentTest.spec.ts >> OVAC Appointment API Creation & UI Verification >> Create appointment via API and verify in UI by appointment ID @XR-API-APPOINTMENT
- Location: tests/appointments/apiCreateAppointmentTest.spec.ts:7:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('tr').filter({ hasText: '69303' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('tr').filter({ hasText: '69303' }) with timeout 10000ms
  - waiting for locator('tr').filter({ hasText: '69303' })

```

```yaml
- button ""
- link " Activity":
  - /url: /company/1112/activity/dashboardCouncils
  - button " Activity"
- link " Appointments":
  - /url: /company/1112
  - button " Appointments"
- link " Processes":
  - /url: /company/1112/managements
  - button " Processes"
- link " Procedures":
  - /url: /company/1112/procedures
  - button " Procedures"
- link " Templates":
  - /url: /company/1112/drafts
  - button " Templates"
- link " Documents":
  - /url: /company/1112/documentation
  - button " Documents"
- link " Entities":
  - /url: /company/1112/entities
  - button " Entities"
- link " Users":
  - /url: /company/1112/users
  - button " Users"
- img "CBX white Logo"
- text: © 2026 v8.8.4
- banner:
  - button "Logo Grupo Castelar Servicios Legales y Financieros S.A":
    - img "Logo Grupo Castelar Servicios Legales y Financieros S.A"
  - text: Grupo Castelar Servicios Legales y Financieros S.A
  - button "Notifications":
    - button "Notifications": 
  - button "Button user":
    - button "Button user":
      - img "Logo Virtual Citizen Service Office"
      - text: 
- button "Actions": 
- tablist "Pestañas":
  - tab "Video-appointments" [selected]:
    - paragraph: Video-appointments
  - tab "In-person appointments":
    - paragraph: In-person appointments
- text:  List view
- combobox "Campo de texto": "[object Object]"
- text: Confirmed, In progress, Pending report, Completed, In pause
- combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
- text: Status This week
- combobox "Period": This week
- text: Period
- button "Botón": 
- paragraph: Search by participant or record
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search
  - text: "69303"
- button "Help": 
- text: No appointments available for the selected period and states. Legal notice and Terms and conditions of use Privacy policy  0 selected
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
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
> 38 |     await expect(appointmentRow).toBeVisible({ timeout: 10000 });
     |                                  ^ Error: expect(locator).toBeVisible() failed
  39 |     await expect(appointmentRow).toContainText(appointmentId);
  40 |     await expect(appointmentRow).toContainText(/QA DEV|Grupo Castelar/i);
  41 |   });
  42 | });
  43 | 
```