# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/homePageTests.spec.ts >> HomePage - User Profile Tests >> Only the Super administrator and Administrator can configure the organization/entity from the "Account" icon @XR-2521 @OVAC-5603 @smoke @regression
- Location: tests/homePageTests.spec.ts:47:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown').getByText(/Grupo Castelar|Organization|Organisation|Entidad|Organización/i).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown').getByText(/Grupo Castelar|Organization|Organisation|Entidad|Organización/i).first() with timeout 5000ms
  - waiting for locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown').getByText(/Grupo Castelar|Organization|Organisation|Entidad|Organización/i).first()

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
- text: © 2026 v8.8.5
- banner:
  - button "Logo Grupo Castelar Servicios Legales y Financieros S.A":
    - img "Logo Grupo Castelar Servicios Legales y Financieros S.A"
  - text: Grupo Castelar Servicios Legales y Financieros S.A
  - button "Notifications":
    - button "Notifications": 
  - button "Button user" [expanded]:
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
- button "Help": 
- table:
  - rowgroup:
    - row "Selection Date Date  Ref. Ref.  External ID External ID  Record Record  Documents Type Type  Status Status  Actions Actions [object Object]":
      - columnheader "Selection"
      - columnheader "Date Date ":
        - text: Date
        - button "Date "
      - columnheader "Ref. Ref. ":
        - text: Ref.
        - button "Ref. "
      - columnheader "External ID External ID ":
        - text: External ID
        - button "External ID "
      - columnheader "Record Record ":
        - text: Record
        - button "Record "
      - columnheader "Documents"
      - columnheader "Type Type ":
        - text: Type
        - button "Type "
      - columnheader "Status Status ":
        - text: Status
        - button "Status "
      - columnheader "Actions"
      - columnheader "Actions [object Object]":
        - text: Actions
        - combobox "Settings": "[object Object]"
  - rowgroup:
    - row "Select  26/12/2026 15:30 68888 111211126888820267c7ae 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 26/12/2026 15:30"
      - cell "68888"
      - cell
      - cell "111211126888820267c7ae"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  26/12/2026 13:30 68885 1112111268885202602f08 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 26/12/2026 13:30"
      - cell "68885"
      - cell
      - cell "1112111268885202602f08"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  26/12/2026 10:45 68882 111211126888220269f42b 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 26/12/2026 10:45"
      - cell "68882"
      - cell
      - cell "111211126888220269f42b"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  26/12/2026 08:45 69605 111211126960520261dc92 4 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 26/12/2026 08:45"
      - cell "69605"
      - cell
      - cell "111211126960520261dc92"
      - cell "4":
        - button "4"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  26/12/2026 08:00 69604 1112111269604202634f57 4 Appointment Pending report Send notification More":
      - cell "Select":
        - checkbox "Select"
      - cell " 26/12/2026 08:00"
      - cell "69604"
      - cell
      - cell "1112111269604202634f57"
      - cell "4":
        - button "4"
      - cell "Appointment"
      - cell "Pending report"
      - cell "Send notification":
        - button "Send notification"
      - cell "More":
        - button "More": 
    - row "Select  25/12/2026 08:00  68682 11121112686822026e0c5a 0 Appointment In progress Send notification Join More":
      - cell "Select":
        - checkbox "Select"
      - cell " 25/12/2026 08:00 "
      - cell "68682"
      - cell
      - cell "11121112686822026e0c5a"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "In progress"
      - cell "Send notification Join":
        - button "Send notification"
        - button "Join"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 16:30 68867 1112111268867202685b35 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 16:30"
      - cell "68867"
      - cell
      - cell "1112111268867202685b35"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 15:45 68873 1112111268873202620788 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 15:45"
      - cell "68873"
      - cell
      - cell "1112111268873202620788"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 13:30 68870 11121112688702026eb3b9 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 13:30"
      - cell "68870"
      - cell
      - cell "11121112688702026eb3b9"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 13:15 68864 11121112688642026767bd 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 13:15"
      - cell "68864"
      - cell
      - cell "11121112688642026767bd"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 10:00  69630 1112111269630202638bd7 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 10:00 "
      - cell "69630"
      - cell
      - cell "1112111269630202638bd7"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 10:00  69628 1112111269628202613ae0 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 10:00 "
      - cell "69628"
      - cell
      - cell "1112111269628202613ae0"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 10:00  69631 11121112696312026aa494 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 10:00 "
      - cell "69631"
      - cell
      - cell "11121112696312026aa494"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 10:00  69629 111211126962920262f09d 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 10:00 "
      - cell "69629"
      - cell
      - cell "111211126962920262f09d"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 10:00  69627 11121112696272026d69cc 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 10:00 "
      - cell "69627"
      - cell
      - cell "11121112696272026d69cc"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 10:00  69621 11121112696212026a2136 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 10:00 "
      - cell "69621"
      - cell
      - cell "11121112696212026a2136"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  24/12/2026 10:00  69622 111211126962220267db55 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 24/12/2026 10:00 "
      - cell "69622"
      - cell
      - cell "111211126962220267db55"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  23/12/2026 15:00   69625 1112111269625202605f75 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 23/12/2026 15:00  "
      - cell "69625"
      - cell
      - cell "1112111269625202605f75"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  23/12/2026 10:45  68912 1112111268912202634d1f 0 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 23/12/2026 10:45 "
      - cell "68912"
      - cell
      - cell "1112111268912202634d1f"
      - cell "0":
        - button "0"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
    - row "Select  23/12/2026 10:00   69544 11121112695442026880bc 1 Appointment Confirmed Send notification Open More":
      - cell "Select":
        - checkbox "Select"
      - cell " 23/12/2026 10:00  "
      - cell "69544"
      - cell
      - cell "11121112695442026880bc"
      - cell "1":
        - button "1"
      - cell "Appointment"
      - cell "Confirmed"
      - cell "Send notification Open":
        - button "Send notification"
        - button "Open"
      - cell "More":
        - button "More": 
- text: 1 - 20 of 204
- navigation "Paginación de resultados":
  - button "Página 1": "1"
  - button "Página 2": "2"
  - button "Página 3": "3"
  - text: ...
  - combobox "Ir a otra página": ...
  - button "Página 9": "9"
  - button "Página 10": "10"
  - button "Página 11": "11"
  - button "Página siguiente"
- text: Legal notice and Terms and conditions of use Privacy policy  0 selected SELECT ALL
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
- menu:
  - menuitem " Ammar Micijevic +387-61072094 ammar.micijevic@councilbox.com":
    - paragraph:  Ammar Micijevic +387-61072094 ammar.micijevic@councilbox.com
  - separator
  - menuitem "Support":
    - paragraph: Support
  - separator
  - menuitem "Help":
    - paragraph: Help
  - separator
  - menuitem "End session":
    - paragraph: End session
  - separator
  - menuitem "Logo councilbox © 2026 OVAC v8.8.5":
    - img "Logo councilbox"
    - paragraph:
      - paragraph: © 2026 OVAC v8.8.5
```

# Test source

```ts
  1   | import { Page, Locator, expect, test } from '@playwright/test';
  2   | import { BasePage } from './BasePage';
  3   | 
  4   | export class HomePage extends BasePage {
  5   |   readonly profileIcon: Locator;
  6   | 
  7   |   constructor(page: Page) {
  8   |     super(page);
  9   |     this.profileIcon = page.locator('#cbx-header-third-dropdown-user')
  10  |       .or(page.getByRole('button', { name: 'Actions Button' }).first())
  11  |       .or(page.locator('header button:has(img)'))
  12  |       .or(page.locator('[class*="dropdown-user"]'))
  13  |       .first();
  14  |   }
  15  | 
  16  |   async verifyProfileIconIsAccessible() {
  17  |     await test.step('Verify profile icon is accessible', async () => {
  18  |       await expect(this.profileIcon).toBeVisible({ timeout: 15000 });
  19  |       await expect(this.profileIcon).toBeEnabled();
  20  |     });
  21  |   }
  22  | 
  23  |   async validateHomePageIsOpened() {
  24  |     await test.step('Validate home page is opened', async () => {
  25  |       const currentUrl = this.page.url();
  26  |       if (!currentUrl.includes('/company') && !currentUrl.includes('/admin')) {
  27  |         await expect(this.page).toHaveURL(/\/company|\/admin/i, { timeout: 15000 });
  28  |       }
  29  |       await this.verifyProfileIconIsAccessible();
  30  |       await this.dismissToastOrModal();
  31  |     });
  32  |   }
  33  | 
  34  |   async verifyHeaderLogoVisible() {
  35  |     await test.step('Verify entity/organization logo is visible at the top of the page', async () => {
  36  |       const logo = this.page.locator('header img, #cbx-header-third-logo-right, img[alt*="Logo"]').first();
  37  |       await expect(logo).toBeVisible({ timeout: 10000 });
  38  |     });
  39  |   }
  40  | 
  41  |   async hoverAccountIcon() {
  42  |     await test.step('Hover over Account icon in header', async () => {
  43  |       await this.profileIcon.waitFor({ state: 'visible', timeout: 10000 });
  44  |       await this.profileIcon.hover();
  45  |     });
  46  |   }
  47  | 
  48  |   async openAccountMenu() {
  49  |     await test.step('Open Account dropdown menu', async () => {
  50  |       await this.profileIcon.waitFor({ state: 'visible', timeout: 10000 });
  51  |       await this.profileIcon.click();
  52  |       // The Account dropdown is open once its items are shown
  53  |       const accountMenu = this.page.locator('#user-menu-settings, .cbx-dropdown-presentation, [role="menu"], .MuiPopover-root')
  54  |         .filter({ visible: true })
  55  |         .first();
  56  |       await expect(accountMenu).toBeVisible({ timeout: 10000 });
  57  |     });
  58  |   }
  59  | 
  60  |   async verifyOrganizationConfigOptionVisible(shouldBeVisible: boolean = true) {
  61  |     await test.step(`Verify organization/entity configuration option in account menu is ${shouldBeVisible ? 'visible' : 'hidden'}`, async () => {
  62  |       const orgOption = this.page.locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown')
  63  |         .getByText(/Grupo Castelar|Organization|Organisation|Entidad|Organización/i)
  64  |         .first();
  65  | 
  66  |       if (shouldBeVisible) {
> 67  |         await expect(orgOption).toBeVisible({ timeout: 5000 });
      |                                 ^ Error: expect(locator).toBeVisible() failed
  68  |       } else {
  69  |         await expect(orgOption).not.toBeVisible({ timeout: 5000 });
  70  |       }
  71  |     });
  72  |   }
  73  | 
  74  |   async clickOrganizationConfigOption() {
  75  |     await test.step('Click organization configuration option in account menu', async () => {
  76  |       const orgOption = this.page.locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown')
  77  |         .getByText(/Grupo Castelar|Organization|Organisation|Entidad|Organización/i)
  78  |         .first();
  79  |       await expect(orgOption).toBeVisible({ timeout: 5000 });
  80  |       await orgOption.click();
  81  |       await this.page.waitForURL(/.*\/(companies|entities)\/edit\/.*/i, { timeout: 15000 });
  82  |     });
  83  |   }
  84  | 
  85  |   async clickSignOff() {
  86  |     await test.step('Click Sign off button in account menu', async () => {
  87  |       // Intercept Logout mutation to prevent invalidating shared session for parallel test workers
  88  |       await this.page.route('**/graphql', async (route) => {
  89  |         const postData = route.request().postDataJSON();
  90  |         if (postData?.operationName === 'Logout') {
  91  |           await route.fulfill({
  92  |             status: 200,
  93  |             contentType: 'application/json',
  94  |             body: JSON.stringify({ data: { logout: { success: true, __typename: 'LogoutResponse' } } }),
  95  |           });
  96  |         } else {
  97  |           await route.continue();
  98  |         }
  99  |       });
  100 | 
  101 |       const signOffBtn = this.page.locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown')
  102 |         .getByText(/End session|Cerrar sesión|Sign off|Log out/i)
  103 |         .or(this.page.getByRole('menuitem', { name: /End session|Cerrar sesión|Sign off|Log out/i }))
  104 |         .first();
  105 |       await expect(signOffBtn).toBeVisible({ timeout: 5000 });
  106 |       await signOffBtn.click();
  107 |       await this.page.waitForURL(/.*(\/login|\/admin)/i, { timeout: 15000 });
  108 |       await expect(this.page).toHaveURL(/.*(\/login|\/admin)/i);
  109 |       const loginFormIndicator = this.page.getByRole('heading', { name: /Login/i })
  110 |         .or(this.page.getByRole('button', { name: /Access|Acceder/i }))
  111 |         .or(this.page.getByText(/^Login$/i))
  112 |         .or(this.page.locator('button:has-text("ACCESS"), button[type="submit"], #username, input[type="password"]'))
  113 |         .first();
  114 |       await expect(loginFormIndicator).toBeVisible({ timeout: 15000 });
  115 |     });
  116 |   }
  117 | 
  118 |   async verifyRoleDisplayedOnHover(expectedRolePattern: RegExp = /administrator|admin|super administrator|global administrator|professional|calendar manager/i) {
  119 |     await test.step('Verify user role is displayed when hovering over Account icon', async () => {
  120 |       const tooltip = this.page.locator('.cbx-tooltip-options-container, [class*="cbx-tooltip"]').first();
  121 |       await expect(tooltip).toBeVisible({ timeout: 5000 });
  122 |       await expect(tooltip).toContainText(expectedRolePattern, { timeout: 5000 });
  123 |     });
  124 |   }
  125 | 
  126 |   /**
  127 |    * Simulates a user role (e.g. 'professional' or 'calendarManager') via GraphQL interception (XR-2522).
  128 |    */
  129 |   async simulateUserRole(role: 'professional' | 'appointmentAgent' | 'calendarManager' | 'admin' | 'superadmin') {
  130 |     await test.step(`Simulate user role as "${role}" via GraphQL interception`, async () => {
  131 |       await this.page.route('**/graphql', async route => {
  132 |         const postData = route.request().postDataJSON();
  133 |         if (postData?.operationName === 'Me') {
  134 |           const response = await route.fetch();
  135 |           const json = await response.json();
  136 |           if (json?.data?.me) {
  137 |             json.data.me.roles = role;
  138 |           }
  139 |           await route.fulfill({ json });
  140 |         } else if (postData?.operationName === 'UserCompanies') {
  141 |           const response = await route.fetch();
  142 |           const json = await response.json();
  143 |           if (json?.data?.paginatedUserCompanies?.list) {
  144 |             json.data.paginatedUserCompanies.list.forEach((item: any) => {
  145 |               item.role = role;
  146 |             });
  147 |           }
  148 |           await route.fulfill({ json });
  149 |         } else {
  150 |           await route.continue();
  151 |         }
  152 |       });
  153 |       await this.page.reload({ waitUntil: 'domcontentloaded' });
  154 |       await this.dismissToastOrModal();
  155 |     });
  156 |   }
  157 | }
  158 | 
```