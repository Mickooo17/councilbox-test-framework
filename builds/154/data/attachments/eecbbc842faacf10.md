# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify new appointment header screen informations @OVAC-5190 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1146:3

# Error details

```
TimeoutError: locator.waitFor: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('.MuiPopover-root:visible, [role="menu"]:visible').getByRole('button', { name: /^Review$|^Revisar$|^Edit$|^Editar$/i }).or(locator('.MuiPopover-root:visible, [role="menu"]:visible').getByText(/^Review$|^Revisar$|^Edit$|^Editar$/i)).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f5e1]:
  - generic [aria-hidden] [ref=f5e2]:
    - generic [ref=f5e3]:
      - generic [ref=f5e4]:
        - button [ref=f5e5] [cursor=pointer]:
          - generic [ref=f5e6]: 
        - generic [ref=f5e10]:
          - link [ref=f5e12] [cursor=pointer]:
            - /url: /company/1112/activity/dashboardCouncils
            - button [ref=f5e13]:
              - generic [ref=f5e14]: 
              - generic [ref=f5e16]: Activity
          - link [ref=f5e18] [cursor=pointer]:
            - /url: /company/1112
            - button [ref=f5e19]:
              - generic [ref=f5e20]: 
              - generic [ref=f5e22]: Appointments
          - link [ref=f5e24] [cursor=pointer]:
            - /url: /company/1112/managements
            - button [ref=f5e25]:
              - generic [ref=f5e26]: 
              - generic [ref=f5e28]: Processes
          - link [ref=f5e30] [cursor=pointer]:
            - /url: /company/1112/procedures
            - button [ref=f5e31]:
              - generic [ref=f5e32]: 
              - generic [ref=f5e34]: Procedures
          - link [ref=f5e36] [cursor=pointer]:
            - /url: /company/1112/drafts
            - button [ref=f5e37]:
              - generic [ref=f5e38]: 
              - generic [ref=f5e40]: Templates
          - link [ref=f5e42] [cursor=pointer]:
            - /url: /company/1112/documentation
            - button [ref=f5e43]:
              - generic [ref=f5e44]: 
              - generic [ref=f5e46]: Documents
          - link [ref=f5e48] [cursor=pointer]:
            - /url: /company/1112/entities
            - button [ref=f5e49]:
              - generic [ref=f5e50]: 
              - generic [ref=f5e52]: Entities
          - link [ref=f5e54] [cursor=pointer]:
            - /url: /company/1112/users
            - button [ref=f5e55]:
              - generic [ref=f5e56]: 
              - generic [ref=f5e58]: Users
        - generic [ref=f5e59]: © 2026 v8.8.5
      - generic [ref=f5e64]:
        - banner [ref=f5e65]:
          - button [ref=f5e67] [cursor=pointer]
          - generic [ref=f5e69]: Grupo Castelar Servicios Legales y Financieros S.A
          - generic [ref=f5e75]:
            - button [ref=f5e78] [cursor=pointer]:
              - button [ref=f5e79]:
                - generic [ref=f5e80]: 
            - button [ref=f5e82] [cursor=pointer]:
              - button [ref=f5e84]:
                - generic [ref=f5e85]: 
        - generic [ref=f5e92]:
          - button [ref=f5e95] [cursor=pointer]:
            - generic [ref=f5e96]: 
          - generic [ref=f5e98]:
            - tablist [ref=f5e102]:
              - tab [selected] [ref=f5e103] [cursor=pointer]:
                - paragraph [ref=f5e105]: Video-appointments
              - tab [ref=f5e106] [cursor=pointer]:
                - paragraph [ref=f5e108]: In-person appointments
            - generic [ref=f5e110]:
              - generic [ref=f5e112]:
                - generic [ref=f5e113]:
                  - generic [ref=f5e115]:
                    - generic [ref=f5e118]:
                      - generic [ref=f5e119] [cursor=pointer]:
                        - generic [ref=f5e121]:
                          - generic [ref=f5e122]: 
                          - generic [ref=f5e123]: List view
                        - combobox: "[object Object]"
                      - group [aria-hidden]
                    - generic [ref=f5e129]:
                      - generic [ref=f5e130] [cursor=pointer]:
                        - generic [ref=f5e131]: Confirmed, In progress, Pending report, Completed, In pause
                        - combobox: Confirmed, In progress, Pending report, Completed, In pause
                        - generic [ref=f5e132]: Status
                      - group [aria-hidden]
                    - generic [ref=f5e138]:
                      - generic [ref=f5e139] [cursor=pointer]:
                        - generic [ref=f5e140]: This week
                        - combobox: This week
                        - generic [ref=f5e141]: Period
                      - group [aria-hidden]
                    - button [ref=f5e145] [cursor=pointer]:
                      - generic [ref=f5e146]: 
                  - generic [ref=f5e147]:
                    - generic [ref=f5e148]:
                      - paragraph [ref=f5e149]: Search by participant or record
                      - generic [ref=f5e152]:
                        - button [ref=f5e154] [cursor=pointer]:
                          - generic [ref=f5e155]: 
                        - textbox [ref=f5e156]:
                          - /placeholder: Search
                          - text: "69563"
                    - button [ref=f5e157] [cursor=pointer]:
                      - generic [ref=f5e158]: 
                - generic [ref=f5e166]:
                  - table [ref=f5e167]:
                    - rowgroup [ref=f5e168]:
                      - row [ref=f5e169]:
                        - columnheader [ref=f5e170]:
                          - generic [ref=f5e171]: Selection
                        - columnheader [ref=f5e172]:
                          - generic [ref=f5e173]: Date
                          - button [ref=f5e174] [cursor=pointer]:
                            - generic [ref=f5e175]: Date
                            - generic [ref=f5e176]: 
                        - columnheader [ref=f5e178]:
                          - generic [ref=f5e179]: Ref.
                          - button [ref=f5e180] [cursor=pointer]:
                            - generic [ref=f5e181]: Ref.
                            - generic [ref=f5e182]: 
                        - columnheader [ref=f5e184]:
                          - generic [ref=f5e185]: External ID
                          - button [ref=f5e186] [cursor=pointer]:
                            - generic [ref=f5e187]: External ID
                            - generic [ref=f5e188]: 
                        - columnheader [ref=f5e190]:
                          - generic [ref=f5e191]: Record
                          - button [ref=f5e192] [cursor=pointer]:
                            - generic [ref=f5e193]: Record
                            - generic [ref=f5e194]: 
                        - columnheader [ref=f5e196]: Documents
                        - columnheader [ref=f5e197]:
                          - generic [ref=f5e198]: Type
                          - button [ref=f5e199] [cursor=pointer]:
                            - generic [ref=f5e200]: Type
                            - generic [ref=f5e201]: 
                        - columnheader [ref=f5e203]:
                          - generic [ref=f5e204]: Status
                          - button [ref=f5e205] [cursor=pointer]:
                            - generic [ref=f5e206]: Status
                            - generic [ref=f5e207]: 
                        - columnheader [ref=f5e209]: Actions
                        - columnheader [ref=f5e210]:
                          - generic [ref=f5e211]: Actions
                          - generic [ref=f5e214]:
                            - generic [ref=f5e215] [cursor=pointer]:
                              - generic [aria-hidden] [ref=f5e217]: 
                              - combobox: "[object Object]"
                            - group [aria-hidden]
                    - rowgroup [ref=f5e219]:
                      - row [ref=f5e220] [cursor=pointer]:
                        - cell [ref=f5e221]:
                          - checkbox [ref=f5e226]
                        - cell [ref=f5e229]:
                          - generic [ref=f5e230]:
                            - generic [ref=f5e231]: 
                            - generic [ref=f5e234]:
                              - generic [ref=f5e235]: 23/12/2026
                              - generic [ref=f5e236]: 10:00
                            - generic [ref=f5e237]: 
                        - cell [ref=f5e240]: "69563"
                        - cell [ref=f5e241]
                        - cell [ref=f5e242]: 11121112695632026f37b7
                        - cell [ref=f5e243]:
                          - button [ref=f5e245]: "1"
                        - cell [ref=f5e246]: Appointment
                        - cell [ref=f5e247]:
                          - generic [ref=f5e248]: Confirmed
                        - cell [ref=f5e255]:
                          - generic [ref=f5e257]:
                            - button [ref=f5e260]:
                              - generic [aria-hidden] [ref=f5e262]: 
                            - button [ref=f5e264]:
                              - generic [ref=f5e265]: Open
                        - cell [ref=f5e267]:
                          - button [expanded] [ref=f5e270]:
                            - generic [ref=f5e271]: 
                  - generic [ref=f5e273]: 1 - 1 of 1
              - generic [ref=f5e277]:
                - generic [ref=f5e278] [cursor=pointer]: Legal notice and Terms and conditions of use
                - generic [ref=f5e279] [cursor=pointer]: Privacy policy
              - generic [ref=f5e280]:
                - generic [ref=f5e281]:
                  - generic [ref=f5e282] [cursor=pointer]: 
                  - generic [ref=f5e284]: 0 selected
                - generic [ref=f5e287] [cursor=pointer]:
                  - generic [ref=f5e289]: 
                  - generic [ref=f5e290]: SELECT ALL
    - generic [ref=f5e291]:
      - generic [ref=f5e295]:
        - generic [ref=f5e296]: New version OVAC 8.8
        - generic [ref=f5e297]:
          - generic [ref=f5e298]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
          - generic [ref=f5e299]: Review upgrades
      - button [ref=f5e305] [cursor=pointer]
  - generic [ref=f5e311]:
    - button " Open video room" [ref=f5e312] [cursor=pointer]:
      - generic [ref=f5e313]: 
      - generic [ref=f5e315]: Open video room
    - button " Mark as trial meeting" [ref=f5e317] [cursor=pointer]:
      - generic [ref=f5e318]: 
      - generic [ref=f5e320]: Mark as trial meeting
    - button " Participants" [ref=f5e322] [cursor=pointer]:
      - generic [ref=f5e323]: 
      - generic [ref=f5e325]: Participants
    - button " Send notification" [ref=f5e327] [cursor=pointer]:
      - generic [ref=f5e328]: 
      - generic [ref=f5e330]: Send notification
    - button " Block access" [ref=f5e332] [cursor=pointer]:
      - generic [ref=f5e333]: 
      - generic [ref=f5e335]: Block access
    - button " Assign" [ref=f5e337] [cursor=pointer]:
      - generic [ref=f5e338]: 
      - generic [ref=f5e340]: Assign
    - button " Reschedule appointment" [ref=f5e342] [cursor=pointer]:
      - generic [ref=f5e343]: 
      - generic [ref=f5e345]: Reschedule appointment
    - button " Change the entity" [ref=f5e347] [cursor=pointer]:
      - generic [ref=f5e348]: 
      - generic [ref=f5e350]: Change the entity
    - button " Cancel the appointment" [ref=f5e352] [cursor=pointer]:
      - generic [ref=f5e353]: 
      - generic [ref=f5e355]: Cancel the appointment
    - button " History" [ref=f5e357] [cursor=pointer]:
      - generic [ref=f5e358]: 
      - generic [ref=f5e360]: History
    - button " Documents" [ref=f5e362] [cursor=pointer]:
      - generic [ref=f5e363]: 
      - generic [ref=f5e365]: Documents
    - button " Messages" [ref=f5e367] [cursor=pointer]:
      - generic [ref=f5e368]: 
      - generic [ref=f5e370]: Messages
    - button " Status" [ref=f5e372] [cursor=pointer]:
      - generic [ref=f5e373]: 
      - generic [ref=f5e375]: Status
    - button " Send access warning" [ref=f5e377] [cursor=pointer]:
      - generic [ref=f5e378]: 
      - generic [ref=f5e380]: Send access warning
```

# Test source

```ts
  2213 |       ).first();
  2214 |       await menuBtn.click();
  2215 |       await this.page.waitForTimeout(500);
  2216 | 
  2217 |       const partOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2218 |         .getByText(/^Participants$|^Participantes$/i).first();
  2219 |       await partOption.waitFor({ state: 'visible', timeout: 5000 });
  2220 |       await partOption.click();
  2221 |       await this.page.waitForTimeout(1000);
  2222 | 
  2223 |       const drawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').first();
  2224 |       await expect(drawer).toBeVisible({ timeout: 10000 });
  2225 | 
  2226 |       const attendeeMenuBtn = drawer.locator('tbody tr td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2227 |       await attendeeMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
  2228 |       await attendeeMenuBtn.click();
  2229 |       await this.page.waitForTimeout(500);
  2230 | 
  2231 |       const notifOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2232 |         .getByText(/Send notification|Enviar notificación|Send notice|Enviar aviso/i).first();
  2233 |       await notifOption.waitFor({ state: 'visible', timeout: 5000 });
  2234 |       await notifOption.click();
  2235 |       await this.page.waitForTimeout(1000);
  2236 | 
  2237 |       const notifModal = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').last();
  2238 |       await expect(notifModal).toBeVisible({ timeout: 10000 });
  2239 | 
  2240 |       const typeDropdown = notifModal.locator('[role="combobox"], .cbx-selectInput-container, select').first();
  2241 |       await expect(typeDropdown).toBeVisible({ timeout: 10000 });
  2242 |       await typeDropdown.click();
  2243 |       await this.page.waitForTimeout(500);
  2244 | 
  2245 |       const options = await this.page.locator('.MuiPopover-root:visible [role="option"], .MuiMenu-list:visible li, [role="listbox"]:visible [role="option"]').allInnerTexts();
  2246 |       const optionTexts = options.map(t => t.trim().toLowerCase());
  2247 | 
  2248 |       // Assert Email and/or SMS are allowed options
  2249 |       const hasEmailOrSms = optionTexts.some(t => t.includes('mail') || t.includes('sms') || t.includes('correo'));
  2250 |       expect(hasEmailOrSms).toBe(true);
  2251 | 
  2252 |       // Close modal and drawer
  2253 |       await this.page.keyboard.press('Escape');
  2254 |       await this.page.waitForTimeout(300);
  2255 |       await this.page.keyboard.press('Escape');
  2256 |       await this.page.waitForTimeout(500);
  2257 |     });
  2258 |   }
  2259 | 
  2260 |   /**
  2261 |    * Verifies cancel action availability and cancels appointment with observations (OVAC-4974, OVAC-4976, OVAC-4979).
  2262 |    */
  2263 |   async verifyCancelActionAndCancelAppointment(identifier: string | number, observationsText: string = 'Automated cancellation test') {
  2264 |     await test.step(`Verify cancel action and cancel appointment #${identifier}`, async () => {
  2265 |       await this.dismissToastOrModal();
  2266 |       await this.openCancelAppointmentModal(identifier);
  2267 |       await this.fillCancelObservationsAndConfirm(observationsText);
  2268 |     });
  2269 |   }
  2270 | 
  2271 |   /**
  2272 |    * Verifies Process icon and header on the processes list page (OVAC-5487).
  2273 |    */
  2274 |   async verifyProcessesPageHeaderAndIcon() {
  2275 |     await test.step('Verify Process icon and header on the processes list page', async () => {
  2276 |       await this.dismissToastOrModal();
  2277 |       await this.page.goto(resolveCompanyUrl(envConfig.defaults.companyId, 'managements'));
  2278 |       await this.page.waitForLoadState('networkidle');
  2279 |       await this.dismissToastOrModal();
  2280 | 
  2281 |       // Assert Process navigation link / button with its icon is visible
  2282 |       const procLink = this.page.getByRole('link', { name: /Processes|Gestiones/i })
  2283 |         .or(this.page.locator('a[href*="/managements"]'))
  2284 |         .first();
  2285 |       await expect(procLink).toBeVisible({ timeout: 10000 });
  2286 | 
  2287 |       // Assert processes table is displayed
  2288 |       await expect(this.page.locator('table')).toBeVisible({ timeout: 10000 });
  2289 | 
  2290 |       // Assert process table column headers
  2291 |       await expect(this.page.locator('table thead, table tr').first()).toContainText(/Status|Estado|Ref|Record|Expediente|Date|Fecha/i);
  2292 |     });
  2293 |   }
  2294 | 
  2295 |   /**
  2296 |    * Opens appointment Review/Edit screen and verifies header screen information: icon, name, type, status, actions menu (OVAC-5190).
  2297 |    */
  2298 |   async verifyAppointmentHeaderScreenInformation(identifier: string | number) {
  2299 |     await test.step(`Verify appointment header screen information for #${identifier}`, async () => {
  2300 |       await this.dismissToastOrModal();
  2301 |       const targetRow = await this.getAppointmentRow(identifier);
  2302 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  2303 | 
  2304 |       // Click Review option in 3-dots menu to open appointment screen
  2305 |       const menuBtn = targetRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2306 |       await menuBtn.click();
  2307 |       await this.page.waitForTimeout(400);
  2308 | 
  2309 |       const reviewOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2310 |         .getByRole('button', { name: /^Review$|^Revisar$|^Edit$|^Editar$/i })
  2311 |         .or(this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').getByText(/^Review$|^Revisar$|^Edit$|^Editar$/i))
  2312 |         .first();
> 2313 |       await reviewOption.waitFor({ state: 'visible', timeout: 5000 });
       |                          ^ TimeoutError: locator.waitFor: Timeout 5000ms exceeded.
  2314 |       await reviewOption.click();
  2315 |       await this.page.waitForLoadState('networkidle');
  2316 |       await this.page.waitForTimeout(1000);
  2317 | 
  2318 |       // Verify header elements in opened appointment screen
  2319 |       const headerIcon = this.page.locator('i[class*="ri-"], .cbx-IconButton, svg').first();
  2320 |       await expect(headerIcon).toBeVisible({ timeout: 10000 });
  2321 | 
  2322 |       const titleHeading = this.page.getByRole('heading', { level: 1 })
  2323 |         .filter({ hasNotText: /^Entities$/i })
  2324 |         .first();
  2325 |       await expect(titleHeading).toBeVisible({ timeout: 10000 });
  2326 |       expect((await titleHeading.innerText()).trim().length).toBeGreaterThan(0);
  2327 | 
  2328 |       const typeLabel = this.page.getByText(/Video[- ]appointment|Videocita|In[- ]person appointment|Cita presencial/i).first();
  2329 |       await expect(typeLabel).toBeVisible({ timeout: 10000 });
  2330 | 
  2331 |       const statusLabel = this.page.getByText(/Confirmed|Confirmada|Canceled|Cancelled|Cancelada|Completed|Finalizada|Pending|Pendiente/i).first();
  2332 |       await expect(statusLabel).toBeVisible({ timeout: 10000 });
  2333 | 
  2334 |       const actionsControl = this.page.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), button:has(.ri-more-fill), button[name*="actions" i], button:has-text("button"), button:has-text("Actions")').first();
  2335 |       await expect(actionsControl).toBeVisible({ timeout: 10000 });
  2336 |     });
  2337 |   }
  2338 | 
  2339 |   /**
  2340 |    * Verifies & exercises all Appointment filters: Status, Period, Users (Professional), Procedures, Entities, Type of meeting (OVAC-4944).
  2341 |    */
  2342 |   async verifyAllAppointmentFiltersAvailable() {
  2343 |     await test.step('Verify Status, Period, Users, Procedures, Entities, and Type of meeting filters work', async () => {
  2344 |       await this.dismissToastOrModal();
  2345 | 
  2346 |       // 1. Main bar filters: Status and Period
  2347 |       await expect(this.statusFilterButton).toBeVisible({ timeout: 10000 });
  2348 |       await expect(this.periodFilterButton).toBeVisible({ timeout: 10000 });
  2349 |       await this.filterByPeriod('This month');
  2350 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
  2351 | 
  2352 |       // 2. Open Equalizer Filter Drawer and verify Users, Procedures, Entities, Type of meeting
  2353 |       const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
  2354 |       await eqBtn.waitFor({ state: 'visible', timeout: 10000 });
  2355 |       await eqBtn.click();
  2356 |       await this.page.waitForTimeout(500);
  2357 | 
  2358 |       const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
  2359 |       await expect(filterDialog).toBeVisible({ timeout: 10000 });
  2360 | 
  2361 |       const usersCombo = filterDialog.getByRole('combobox', { name: /Users|Usuarios/i }).first();
  2362 |       const procCombo = filterDialog.getByRole('combobox', { name: /procedures|trámites/i }).first();
  2363 |       const entitiesCombo = filterDialog.getByRole('combobox', { name: /Entities|Entidades/i }).first();
  2364 |       const typeCombo = filterDialog.getByRole('combobox', { name: /Type of meeting|Tipo de cita/i }).first();
  2365 | 
  2366 |       await expect(usersCombo).toBeVisible();
  2367 |       await expect(procCombo).toBeVisible();
  2368 |       await expect(entitiesCombo).toBeVisible();
  2369 |       await expect(typeCombo).toBeVisible();
  2370 | 
  2371 |       // Exercise Type of meeting filter inside drawer and apply
  2372 |       await typeCombo.evaluate((el: HTMLElement) => el.click());
  2373 |       await this.page.waitForTimeout(400);
  2374 |       const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
  2375 |       await expect(listbox).toBeVisible({ timeout: 5000 });
  2376 |       const firstTypeOption = listbox.locator('[role="option"], li').first();
  2377 |       await firstTypeOption.click();
  2378 |       await this.page.keyboard.press('Escape');
  2379 |       await this.page.waitForTimeout(300);
  2380 | 
  2381 |       const applyBtn = filterDialog.getByRole('button', { name: /^Apply$|^Aplicar$|^Save$|^Guardar$/i }).first();
  2382 |       if (await applyBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  2383 |         await applyBtn.click();
  2384 |       } else {
  2385 |         await this.page.keyboard.press('Escape');
  2386 |       }
  2387 |       await this.page.waitForTimeout(1000);
  2388 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
  2389 |     });
  2390 |   }
  2391 | 
  2392 |   /**
  2393 |    * Verifies that Entities filter is available when linked to multiple entities and filters appointments cleanly (OVAC-5162).
  2394 |    */
  2395 |   async verifyEntitiesFilterWithMultipleEntities() {
  2396 |     await test.step('Verify Entities filter in Appointments drawer displays linked entities and applies filter', async () => {
  2397 |       await this.dismissToastOrModal();
  2398 |       const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
  2399 |       await eqBtn.waitFor({ state: 'visible', timeout: 10000 });
  2400 |       await eqBtn.click();
  2401 |       await this.page.waitForTimeout(500);
  2402 | 
  2403 |       const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
  2404 |       await expect(filterDialog).toBeVisible({ timeout: 10000 });
  2405 | 
  2406 |       const entitiesCombo = filterDialog.getByRole('combobox', { name: /Entities|Entidades/i }).first();
  2407 |       await expect(entitiesCombo).toBeVisible({ timeout: 5000 });
  2408 |       await entitiesCombo.evaluate((el: HTMLElement) => el.click());
  2409 |       await this.page.waitForTimeout(400);
  2410 | 
  2411 |       const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
  2412 |       await expect(listbox).toBeVisible({ timeout: 5000 });
  2413 |       const options = listbox.locator('[role="option"], li');
```