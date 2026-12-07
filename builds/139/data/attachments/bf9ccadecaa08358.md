# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> The user is able to open Confirmed appointment tab - Citas section @XR-1387 @OVAC-5653 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:361:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('table').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('table').first() with timeout 5000ms
  - waiting for locator('table').first()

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
- tablist "Pestañas":
  - tab "Video-appointments" [selected]:
    - paragraph: Video-appointments
  - tab "In-person appointments":
    - paragraph: In-person appointments
- text:  List view
- combobox "Campo de texto": "[object Object]"
- text: In progress, Pending report, Completed, In pause
- combobox "Status": In progress, Pending report, Completed, In pause
- text: Status This week
- combobox "Period": This week
- text: Period
- button "Botón": 
- paragraph: Search by participant or record
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search
- button "Help": 
- text: No appointments available for the selected period and states. Legal notice and Terms and conditions of use Privacy policy  0 selected
```

# Test source

```ts
  269 |   }) => {
  270 |     const passportNumber = 'P' + Date.now().toString().slice(-8);
  271 | 
  272 |     // 1. Create appointment via API with unique passport number
  273 |     const created = await AppointmentApiHelper.createAppointment(request, {
  274 |       companyId: 1112,
  275 |       procedureId: 3955,
  276 |       procedureTitle: 'Prueba iñaki',
  277 |       participant: {
  278 |         dni: passportNumber,
  279 |         idCardType: 'passport',
  280 |         name: 'AutoSearch',
  281 |         surname: 'TestParticipant',
  282 |         email: 'autosearch@example.com',
  283 |       },
  284 |       observations: 'Search by passport test',
  285 |     });
  286 |     expect(created.id).toBeGreaterThan(0);
  287 | 
  288 |     // 2-3. Navigate to Appointments page
  289 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  290 | 
  291 |     // 4. Input participant passport number into search bar and verify appointments retrieved
  292 |     await appointmentsPage.searchAppointmentsByParticipant(passportNumber);
  293 |     const row = await appointmentsPage.getAppointmentRow(created.id);
  294 |     await expect(row).toBeVisible();
  295 |     await expect(row).toContainText(String(created.id));
  296 |   });
  297 | 
  298 |   /**
  299 |    * Test Case XR-2565 / OVAC-5194:
  300 |    * In the Appointments form, the user can filter appointments using filters
  301 |    */
  302 |   test('In the Appointments form, the user can filter appointments using filters @XR-2565 @OVAC-5194 @regression', async ({
  303 |     appointmentsPage,
  304 |   }) => {
  305 |     // 1-3. Navigate to Appointments page
  306 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  307 | 
  308 |     // 4-8. Open table filters and verify filter categories (Users, Procedures, Entities, Types of meeting)
  309 |     await appointmentsPage.verifyTableFilterOptionsDisplayed();
  310 |   });
  311 | 
  312 |   /**
  313 |    * Test Case XR-2525 / OVAC-5599:
  314 |    * On the Appointments form, the super administrator, administrator, or professional can manage Participants for the desired appointment - Appointments
  315 |    */
  316 |   test('On the Appointments form user can manage Participants for the desired appointment @XR-2525 @OVAC-5599 @regression', async ({
  317 |     appointmentsPage,
  318 |   }) => {
  319 |     // 1-3. Navigate to Appointments page
  320 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  321 | 
  322 |     // 4-5. Click 3 dots and select Participants -> List of attendees wizard displayed
  323 |     await appointmentsPage.openParticipantsDrawer();
  324 |   });
  325 | 
  326 |   /**
  327 |    * Test Case XR-12990 / OVAC-5418:
  328 |    * The user is able to see Confirmed appointments - Appointments
  329 |    */
  330 |   test('The user is able to see Confirmed appointments - Appointments @XR-12990 @OVAC-5418 @regression', async ({
  331 |     appointmentsPage,
  332 |   }) => {
  333 |     // 1-3. Navigate to Appointments page
  334 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  335 | 
  336 |     // 4. Select "Confirmed" appointments from dropdown and verify list is displayed
  337 |     await appointmentsPage.filterByStatus('Confirmed');
  338 |     await expect(appointmentsPage.appointmentsTable).toBeVisible();
  339 |   });
  340 | 
  341 |   /**
  342 |    * Test Case XR-12991 / OVAC-5417:
  343 |    * The user is able to see Completed appointments - Appointments
  344 |    */
  345 |   test('The user is able to see Completed appointments - Appointments @XR-12991 @OVAC-5417 @regression', async ({
  346 |     appointmentsPage,
  347 |   }) => {
  348 |     // 1-3. Navigate to Appointments page
  349 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  350 | 
  351 |     // 4. Select "Completed" appointments from dropdown and verify list is displayed
  352 |     await appointmentsPage.filterByStatus('Completed');
  353 |     await expect(appointmentsPage.appointmentsTable).toBeVisible();
  354 |   });
  355 | 
  356 | 
  357 |   /**
  358 |    * Test Case XR-1387 / OVAC-5653:
  359 |    * The user is able to open Confirmed appointment tab - Citas section
  360 |    */
  361 |   test('The user is able to open Confirmed appointment tab - Citas section @XR-1387 @OVAC-5653 @regression', async ({
  362 |     appointmentsPage,
  363 |   }) => {
  364 |     // 1-3. Navigate to Appointments page
  365 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  366 | 
  367 |     // 4. Select "Confirmed" appointments from dropdown and verify list is displayed
  368 |     await appointmentsPage.filterByStatus('Confirmed');
> 369 |     await expect(appointmentsPage.appointmentsTable).toBeVisible();
      |                                                      ^ Error: expect(locator).toBeVisible() failed
  370 |   });
  371 | 
  372 |   /**
  373 |    * Test Case XR-1388 / OVAC-5650:
  374 |    * The user is able to open In progress tab - Citas section
  375 |    */
  376 |   test('The user is able to open In progress tab - Citas section @XR-1388 @OVAC-5650 @regression', async ({
  377 |     appointmentsPage,
  378 |   }) => {
  379 |     // 1-3. Navigate to Appointments page
  380 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  381 | 
  382 |     // 4. Select "In progress" appointments from dropdown and verify list is displayed
  383 |     await appointmentsPage.filterByStatus('In progress');
  384 |     await expect(appointmentsPage.appointmentsTable).toBeVisible();
  385 |   });
  386 | 
  387 |   /**
  388 |    * Test Case XR-1389 / OVAC-5648:
  389 |    * The user is able to open Pending report tab - Citas section
  390 |    */
  391 |   test('The user is able to open Pending report tab - Citas section @XR-1389 @OVAC-5648 @regression', async ({
  392 |     appointmentsPage,
  393 |   }) => {
  394 |     // 1-3. Navigate to Appointments page
  395 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  396 | 
  397 |     // 4. Select "Pending report" appointments from dropdown and verify list is displayed
  398 |     await appointmentsPage.filterByStatus('Pending report');
  399 |     await expect(appointmentsPage.appointmentsTable).toBeVisible();
  400 |   });
  401 | 
  402 |   /**
  403 |    * Test Case XR-1390 / OVAC-5660:
  404 |    * The user is able to open Completed appointments tab - Citas section
  405 |    */
  406 |   test('The user is able to open Completed appointments tab - Citas section @XR-1390 @OVAC-5660 @regression', async ({
  407 |     appointmentsPage,
  408 |   }) => {
  409 |     // 1-3. Navigate to Appointments page
  410 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  411 | 
  412 |     // 4. Select "Completed" appointments from dropdown and verify list is displayed
  413 |     await appointmentsPage.filterByStatus('Completed');
  414 |     await expect(appointmentsPage.appointmentsTable).toBeVisible();
  415 |   });
  416 | 
  417 |   /**
  418 |    * Test Case XR-1401 / OVAC-5519:
  419 |    * The user is able to search appointments by name via search engine in the Scheduled appointments tab - Citas section
  420 |    */
  421 |   test('The user is able to search appointments by name via search engine in the Scheduled appointments tab @XR-1401 @OVAC-5519 @regression', async ({
  422 |     appointmentsPage,
  423 |     page,
  424 |   }) => {
  425 |     // 1-3. Navigate to Appointments page
  426 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  427 |     await appointmentsPage.dismissToastOrModal();
  428 | 
  429 |     // 4. Select "Confirmed" / Scheduled appointments
  430 |     await appointmentsPage.filterByStatus('Confirmed');
  431 | 
  432 |     // 5. Search by appointment name / query
  433 |     await appointmentsPage.searchAppointment('TEST');
  434 |     const tableOrEmpty = appointmentsPage.appointmentsTable.or(page.locator('text=/No appointments|No hay citas|No results/i')).first();
  435 |     await expect(tableOrEmpty).toBeVisible({ timeout: 10000 });
  436 |   });
  437 | 
  438 |   /**
  439 |    * Test Case XR-1402 / OVAC-5542:
  440 |    * The user is able to search appointments by name via search engine in the In progress tab - Citas section
  441 |    */
  442 |   test('The user is able to search appointments by name via search engine in the In progress tab @XR-1402 @OVAC-5542 @regression', async ({
  443 |     appointmentsPage,
  444 |   }) => {
  445 |     // 1-3. Navigate to Appointments page
  446 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  447 | 
  448 |     // 4. Select "In progress" appointments
  449 |     await appointmentsPage.filterByStatus('In progress');
  450 | 
  451 |     // 5. Search by appointment name / term
  452 |     await appointmentsPage.searchAppointment('TEST');
  453 |     await expect(appointmentsPage.appointmentsTable).toBeVisible();
  454 |   });
  455 | 
  456 |   /**
  457 |    * Test Case XR-1403 / OVAC-5541:
  458 |    * The user is able to search appointments by name via search engine in the Pending report tab - Citas section
  459 |    */
  460 |   test('The user is able to search appointments by name via search engine in the Pending report tab @XR-1403 @OVAC-5541 @regression', async ({
  461 |     appointmentsPage,
  462 |   }) => {
  463 |     // 1-3. Navigate to Appointments page
  464 |     await appointmentsPage.navigateToAppointmentsPage(1112);
  465 | 
  466 |     // 4. Select "Pending report" appointments
  467 |     await appointmentsPage.filterByStatus('Pending report');
  468 | 
  469 |     // 5. Search by appointment name / term
```