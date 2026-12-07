# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify "Process" icon display on the processes list page @OVAC-5487 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1139:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('table')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('table') with timeout 10000ms
  - waiting for locator('table')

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
- text: © 2026 v8.8.2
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
- text: In progress, Pending report, Completed
- combobox "Status": In progress, Pending report, Completed
- text: Status This week
- combobox "Period": This week
- text: Period All procedures
- combobox "Types of procedures": All procedures
- text: Types of procedures
- button "Botón": 
- paragraph: Search by participant or record
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search
- button "Help": 
- text: There are no processes for the period and status selected Legal notice and Terms and conditions of use Privacy policy  0 selected
```

# Test source

```ts
  2187 |       } else {
  2188 |         await this.page.keyboard.press('Escape');
  2189 |       }
  2190 |       await this.page.waitForTimeout(500);
  2191 |     });
  2192 |   }
  2193 | 
  2194 |   /**
  2195 |    * Verifies notification for a Completed appointment can only be sent via Email or SMS (OVAC-5331).
  2196 |    */
  2197 |   async verifyCompletedAppointmentNotificationChannelsRestricted(identifier?: string | number) {
  2198 |     await test.step(`Verify notification channels for completed appointment are restricted to Email/SMS`, async () => {
  2199 |       await this.dismissToastOrModal();
  2200 |       let targetRow: Locator;
  2201 |       if (identifier) {
  2202 |         targetRow = await this.getAppointmentRow(identifier);
  2203 |       } else {
  2204 |         await this.filterByStatus('Completed|Completada');
  2205 |         await this.page.waitForTimeout(1000);
  2206 |         targetRow = this.tableRows.first();
  2207 |       }
  2208 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  2209 | 
  2210 |       const menuBtn = targetRow.locator('#appointment-menu').or(
  2211 |         targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
  2212 |       ).first();
  2213 |       await menuBtn.click();
  2214 |       await this.page.waitForTimeout(500);
  2215 | 
  2216 |       const partOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2217 |         .getByText(/^Participants$|^Participantes$/i).first();
  2218 |       await partOption.waitFor({ state: 'visible', timeout: 5000 });
  2219 |       await partOption.click();
  2220 |       await this.page.waitForTimeout(1000);
  2221 | 
  2222 |       const drawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').first();
  2223 |       await expect(drawer).toBeVisible({ timeout: 10000 });
  2224 | 
  2225 |       const attendeeMenuBtn = drawer.locator('tbody tr td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2226 |       await attendeeMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
  2227 |       await attendeeMenuBtn.click();
  2228 |       await this.page.waitForTimeout(500);
  2229 | 
  2230 |       const notifOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2231 |         .getByText(/Send notification|Enviar notificación|Send notice|Enviar aviso/i).first();
  2232 |       await notifOption.waitFor({ state: 'visible', timeout: 5000 });
  2233 |       await notifOption.click();
  2234 |       await this.page.waitForTimeout(1000);
  2235 | 
  2236 |       const notifModal = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').last();
  2237 |       await expect(notifModal).toBeVisible({ timeout: 10000 });
  2238 | 
  2239 |       const typeDropdown = notifModal.locator('[role="combobox"], .cbx-selectInput-container, select').first();
  2240 |       await expect(typeDropdown).toBeVisible({ timeout: 10000 });
  2241 |       await typeDropdown.click();
  2242 |       await this.page.waitForTimeout(500);
  2243 | 
  2244 |       const options = await this.page.locator('.MuiPopover-root:visible [role="option"], .MuiMenu-list:visible li, [role="listbox"]:visible [role="option"]').allInnerTexts();
  2245 |       const optionTexts = options.map(t => t.trim().toLowerCase());
  2246 | 
  2247 |       // Assert Email and/or SMS are allowed options
  2248 |       const hasEmailOrSms = optionTexts.some(t => t.includes('mail') || t.includes('sms') || t.includes('correo'));
  2249 |       expect(hasEmailOrSms).toBe(true);
  2250 | 
  2251 |       // Close modal and drawer
  2252 |       await this.page.keyboard.press('Escape');
  2253 |       await this.page.waitForTimeout(300);
  2254 |       await this.page.keyboard.press('Escape');
  2255 |       await this.page.waitForTimeout(500);
  2256 |     });
  2257 |   }
  2258 | 
  2259 |   /**
  2260 |    * Verifies cancel action availability and cancels appointment with observations (OVAC-4974, OVAC-4976, OVAC-4979).
  2261 |    */
  2262 |   async verifyCancelActionAndCancelAppointment(identifier: string | number, observationsText: string = 'Automated cancellation test') {
  2263 |     await test.step(`Verify cancel action and cancel appointment #${identifier}`, async () => {
  2264 |       await this.dismissToastOrModal();
  2265 |       await this.openCancelAppointmentModal(identifier);
  2266 |       await this.fillCancelObservationsAndConfirm(observationsText);
  2267 |     });
  2268 |   }
  2269 | 
  2270 |   /**
  2271 |    * Verifies Process icon and header on the processes list page (OVAC-5487).
  2272 |    */
  2273 |   async verifyProcessesPageHeaderAndIcon() {
  2274 |     await test.step('Verify Process icon and header on the processes list page', async () => {
  2275 |       await this.dismissToastOrModal();
  2276 |       await this.page.goto(resolveCompanyUrl(1112, 'managements'));
  2277 |       await this.page.waitForLoadState('networkidle');
  2278 |       await this.dismissToastOrModal();
  2279 | 
  2280 |       // Assert Process navigation link / button with its icon is visible
  2281 |       const procLink = this.page.getByRole('link', { name: /Processes|Gestiones/i })
  2282 |         .or(this.page.locator('a[href*="/managements"]'))
  2283 |         .first();
  2284 |       await expect(procLink).toBeVisible({ timeout: 10000 });
  2285 | 
  2286 |       // Assert processes table is displayed
> 2287 |       await expect(this.page.locator('table')).toBeVisible({ timeout: 10000 });
       |                                                ^ Error: expect(locator).toBeVisible() failed
  2288 | 
  2289 |       // Assert process table column headers
  2290 |       await expect(this.page.locator('table thead, table tr').first()).toContainText(/Status|Estado|Ref|Record|Expediente|Date|Fecha/i);
  2291 |     });
  2292 |   }
  2293 | 
  2294 |   /**
  2295 |    * Opens appointment Review/Edit screen and verifies header screen information: icon, name, type, status, actions menu (OVAC-5190).
  2296 |    */
  2297 |   async verifyAppointmentHeaderScreenInformation(identifier: string | number) {
  2298 |     await test.step(`Verify appointment header screen information for #${identifier}`, async () => {
  2299 |       await this.dismissToastOrModal();
  2300 |       const targetRow = await this.getAppointmentRow(identifier);
  2301 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  2302 | 
  2303 |       // Click Review option in 3-dots menu to open appointment screen
  2304 |       const menuBtn = targetRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2305 |       await menuBtn.click();
  2306 |       await this.page.waitForTimeout(400);
  2307 | 
  2308 |       const reviewOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2309 |         .getByRole('button', { name: /^Review$|^Revisar$|^Edit$|^Editar$/i })
  2310 |         .or(this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').getByText(/^Review$|^Revisar$|^Edit$|^Editar$/i))
  2311 |         .first();
  2312 |       await reviewOption.waitFor({ state: 'visible', timeout: 5000 });
  2313 |       await reviewOption.click();
  2314 |       await this.page.waitForLoadState('networkidle');
  2315 |       await this.page.waitForTimeout(1000);
  2316 | 
  2317 |       // Verify header elements in opened appointment screen
  2318 |       const headerIcon = this.page.locator('i[class*="ri-"], .cbx-IconButton, svg').first();
  2319 |       await expect(headerIcon).toBeVisible({ timeout: 10000 });
  2320 | 
  2321 |       const titleHeading = this.page.getByRole('heading', { level: 1 })
  2322 |         .filter({ hasNotText: /^Entities$/i })
  2323 |         .first();
  2324 |       await expect(titleHeading).toBeVisible({ timeout: 10000 });
  2325 |       expect((await titleHeading.innerText()).trim().length).toBeGreaterThan(0);
  2326 | 
  2327 |       const typeLabel = this.page.getByText(/Video[- ]appointment|Videocita|In[- ]person appointment|Cita presencial/i).first();
  2328 |       await expect(typeLabel).toBeVisible({ timeout: 10000 });
  2329 | 
  2330 |       const statusLabel = this.page.getByText(/Confirmed|Confirmada|Canceled|Cancelled|Cancelada|Completed|Finalizada|Pending|Pendiente/i).first();
  2331 |       await expect(statusLabel).toBeVisible({ timeout: 10000 });
  2332 | 
  2333 |       const actionsControl = this.page.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), button:has(.ri-more-fill), button[name*="actions" i], button:has-text("button"), button:has-text("Actions")').first();
  2334 |       await expect(actionsControl).toBeVisible({ timeout: 10000 });
  2335 |     });
  2336 |   }
  2337 | 
  2338 |   /**
  2339 |    * Verifies & exercises all Appointment filters: Status, Period, Users (Professional), Procedures, Entities, Type of meeting (OVAC-4944).
  2340 |    */
  2341 |   async verifyAllAppointmentFiltersAvailable() {
  2342 |     await test.step('Verify Status, Period, Users, Procedures, Entities, and Type of meeting filters work', async () => {
  2343 |       await this.dismissToastOrModal();
  2344 | 
  2345 |       // 1. Main bar filters: Status and Period
  2346 |       await expect(this.statusFilterButton).toBeVisible({ timeout: 10000 });
  2347 |       await expect(this.periodFilterButton).toBeVisible({ timeout: 10000 });
  2348 |       await this.filterByPeriod('This month');
  2349 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
  2350 | 
  2351 |       // 2. Open Equalizer Filter Drawer and verify Users, Procedures, Entities, Type of meeting
  2352 |       const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
  2353 |       await eqBtn.waitFor({ state: 'visible', timeout: 10000 });
  2354 |       await eqBtn.click();
  2355 |       await this.page.waitForTimeout(500);
  2356 | 
  2357 |       const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
  2358 |       await expect(filterDialog).toBeVisible({ timeout: 10000 });
  2359 | 
  2360 |       const usersCombo = filterDialog.getByRole('combobox', { name: /Users|Usuarios/i }).first();
  2361 |       const procCombo = filterDialog.getByRole('combobox', { name: /procedures|trámites/i }).first();
  2362 |       const entitiesCombo = filterDialog.getByRole('combobox', { name: /Entities|Entidades/i }).first();
  2363 |       const typeCombo = filterDialog.getByRole('combobox', { name: /Type of meeting|Tipo de cita/i }).first();
  2364 | 
  2365 |       await expect(usersCombo).toBeVisible();
  2366 |       await expect(procCombo).toBeVisible();
  2367 |       await expect(entitiesCombo).toBeVisible();
  2368 |       await expect(typeCombo).toBeVisible();
  2369 | 
  2370 |       // Exercise Type of meeting filter inside drawer and apply
  2371 |       await typeCombo.evaluate((el: HTMLElement) => el.click());
  2372 |       await this.page.waitForTimeout(400);
  2373 |       const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
  2374 |       await expect(listbox).toBeVisible({ timeout: 5000 });
  2375 |       const firstTypeOption = listbox.locator('[role="option"], li').first();
  2376 |       await firstTypeOption.click();
  2377 |       await this.page.keyboard.press('Escape');
  2378 |       await this.page.waitForTimeout(300);
  2379 | 
  2380 |       const applyBtn = filterDialog.getByRole('button', { name: /^Apply$|^Aplicar$|^Save$|^Guardar$/i }).first();
  2381 |       if (await applyBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  2382 |         await applyBtn.click();
  2383 |       } else {
  2384 |         await this.page.keyboard.press('Escape');
  2385 |       }
  2386 |       await this.page.waitForTimeout(1000);
  2387 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
```