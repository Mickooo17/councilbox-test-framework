# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/activity/activityTests.spec.ts >> Activity & Dashboard Tests >> The Activity page accurately displays the In pause status on the pie chart @XR-3281 @OVAC-5709 @regression
- Location: tests/activity/activityTests.spec.ts:259:3

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('div, section').filter({ hasText: /STATUSES/i }).filter({ has: locator('canvas') }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - button "" [ref=e5] [cursor=pointer]
      - generic [ref=e10]:
        - link [ref=e12] [cursor=pointer]:
          - /url: ""
          - button " Actividad" [active] [ref=e13]:
            - generic [ref=e14]: 
            - generic [ref=e16]: Actividad
        - link [ref=e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Citas" [ref=e19]:
            - generic [ref=e20]: 
            - generic [ref=e22]: Citas
        - link [ref=e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Gestiones" [ref=e25]:
            - generic [ref=e26]: 
            - generic [ref=e28]: Gestiones
        - link [ref=e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Trámites" [ref=e31]:
            - generic [ref=e32]: 
            - generic [ref=e34]: Trámites
        - link [ref=e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Plantillas" [ref=e37]:
            - generic [ref=e38]: 
            - generic [ref=e40]: Plantillas
        - link [ref=e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documentación" [ref=e43]:
            - generic [ref=e44]: 
            - generic [ref=e46]: Documentación
        - link [ref=e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entidades" [ref=e49]:
            - generic [ref=e50]: 
            - generic [ref=e52]: Entidades
        - link [ref=e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Usuarios" [ref=e55]:
            - generic [ref=e56]: 
            - generic [ref=e58]: Usuarios
      - generic [ref=e60]:
        - img "CBX white Logo" [ref=e61]
        - generic [ref=e62]: © 2026 v8.8.5
    - generic [ref=e64]:
      - banner [ref=e65]:
        - button [ref=e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=e68]
        - generic [ref=e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=e75]:
          - button [ref=e78] [cursor=pointer]:
            - button "Notifications" [ref=e79]:
              - generic [ref=e80]: 
          - button [ref=e82] [cursor=pointer]:
            - button "Button user" [ref=e84]:
              - generic [ref=e87]:
                - img "Logo Oficina Virtual de Atención al Ciudadano" [ref=e89]
                - generic [ref=e90]: 
      - generic [ref=e93]:
        - tablist "Pestañas" [ref=e96]:
          - tab [selected] [ref=e97] [cursor=pointer]:
            - paragraph [ref=e99]: Citas
          - tab "Citas presenciales" [ref=e100] [cursor=pointer]:
            - paragraph [ref=e102]: Citas presenciales
          - tab [ref=e103] [cursor=pointer]:
            - paragraph [ref=e105]: Gestiones
          - tab "Datos por participante" [ref=e106] [cursor=pointer]:
            - paragraph [ref=e108]: Datos por participante
          - tab "Buscador de expedientes" [ref=e109] [cursor=pointer]:
            - paragraph [ref=e111]: Buscador de expedientes
          - tab [ref=e112] [cursor=pointer]:
            - paragraph [ref=e114]: Gamificación
        - generic [ref=e117]:
          - generic [ref=e118]:
            - button "Aplicar" [disabled] [ref=e121]
            - generic [ref=e124]:
              - generic [ref=e128]:
                - generic [ref=e129] [cursor=pointer]:
                  - generic [ref=e130]: Este mes
                  - combobox "Campo de texto": Este mes
                - group [aria-hidden]
              - generic [ref=e135]:
                - generic [ref=e136] [cursor=pointer]:
                  - generic [ref=e137]: Todas las entidades
                  - combobox "Entidades": Todas las entidades
                  - generic [ref=e138]: Entidades
                - group [aria-hidden]
              - generic [ref=e144]:
                - generic [ref=e145] [cursor=pointer]:
                  - generic [ref=e146]: Todos los trámites
                  - combobox "Tipos de trámites": Todos los trámites
                  - generic [ref=e147]: Tipos de trámites
                - group [aria-hidden]
              - generic [ref=e153]:
                - combobox "Usuarios" [ref=e154]: Todos
                - generic [ref=e155]: Usuarios
                - button "Open options" [ref=e157] [cursor=pointer]
                - group [aria-hidden]
                - button "Botón" [ref=e158] [cursor=pointer]:
                  - generic [ref=e159]: 
              - button "Botón" [ref=e161] [cursor=pointer]:
                - generic [ref=e162]: 
              - button "Ayuda" [ref=e163] [cursor=pointer]:
                - generic [ref=e164]: 
              - button "Exportar" [ref=e166] [cursor=pointer]
            - generic [ref=e172]:
              - generic [ref=e173]: Diciembre, 2026
              - generic [ref=e174]:
                - generic [ref=e175] [cursor=pointer]: 
                - generic [ref=e176]: 
            - generic [ref=e178]:
              - generic [ref=e183]:
                - generic [ref=e184]:
                  - generic [ref=e185]: "1324"
                  - generic [ref=e186]: Citas totales
                - generic "Usuarios atendidos" [ref=e187]:
                  - button "Botón" [ref=e188] [cursor=pointer]:
                    - generic [ref=e189]: 
              - generic [ref=e194]:
                - generic [ref=e195]:
                  - generic [ref=e196]: 00:03:44
                  - generic [ref=e197]: Media por sesión
                - generic "Tiempo medio por sesión desde que se inicia la cita hasta que termina" [ref=e198]:
                  - button "Botón" [ref=e199] [cursor=pointer]:
                    - generic [ref=e200]: 
              - generic [ref=e205] [cursor=pointer]:
                - generic [ref=e206]: 11:06:00
                - generic [ref=e207]: Media de adelanto
              - generic [ref=e213] [cursor=pointer]:
                - generic [ref=e214]: "4.00"
                - generic [ref=e215]: Satisfacción alta
              - heading "Citas" [level=1] [ref=e217]
              - generic [ref=e222]:
                - generic [ref=e223]: Alertas
                - generic [ref=e224]: "2286"
                - generic [ref=e227]:
                  - generic [ref=e228]: ·
                  - generic [ref=e229]: Sin asignar
                  - generic [ref=e232]: ·
                  - generic [ref=e233]: En curso
                  - generic [ref=e236]: ·
                  - generic [ref=e237]: Retraso
                - button "Detalles" [ref=e241] [cursor=pointer]
              - generic [ref=e245]:
                - generic [ref=e246]:
                  - generic [ref=e249]:
                    - generic [ref=e250]: Total
                    - generic [ref=e251]: Ocupación
                    - generic [ref=e252]:
                      - generic [ref=e257]:
                        - heading "0%" [level=2] [ref=e258]
                        - paragraph [ref=e259]: Ocupación
                      - generic [ref=e260]:
                        - generic [ref=e261]: ·
                        - generic [ref=e262]: Citas agendadas
                        - generic [ref=e263]: ·
                        - generic [ref=e264]: Huecos disponibles
                  - generic [ref=e265]: Trámites más solicitados
                  - generic [ref=e272]:
                    - generic [ref=e273]: Estados
                    - generic [ref=e278]:
                      - generic [ref=e279]: ·
                      - generic [ref=e280]: Confirmado
                      - generic [ref=e281]: ·
                      - generic [ref=e282]: En curso
                      - generic [ref=e283]: ·
                      - generic [ref=e284]: Pendiente de informe
                      - generic [ref=e285]: ·
                      - generic [ref=e286]: Completado
                      - generic [ref=e287]: ·
                      - generic [ref=e288]: Incompleto
                      - generic [ref=e289]: ·
                      - generic [ref=e290]: Cancelado
                - generic [ref=e291]:
                  - generic [ref=e294]:
                    - generic [ref=e295]: Total
                    - generic [ref=e296]: Canceladas
                    - generic [ref=e297]:
                      - generic [ref=e302]:
                        - heading "51%" [level=2] [ref=e303]
                        - paragraph [ref=e304]: Cancelación
                      - generic [ref=e305]:
                        - generic [ref=e306]: ·
                        - generic [ref=e307]: Canceladas
                        - generic [ref=e308]: ·
                        - generic [ref=e309]: Programadas o realizadas
                  - generic [ref=e310]:
                    - generic [ref=e311]: Motivo de cancelación
                    - button "Detalles" [ref=e315] [cursor=pointer]
                  - generic [ref=e318]:
                    - generic [ref=e319]: Estados de resolución
                    - generic [ref=e320]:
                      - generic [ref=e324]:
                        - heading "10" [level=2] [ref=e325]
                        - paragraph [ref=e326]: Estados de resolución
                      - generic [ref=e327]:
                        - generic [ref=e328]: ·
                        - generic [ref=e329]: En trámite - Pendiente de calificación notarial
                        - generic [ref=e330]: ·
                        - generic [ref=e331]: Favorable - Pendiente de firma notarial
                        - generic [ref=e332]: ·
                        - generic [ref=e333]: Denegado - No conforme a derecho
                - generic [ref=e334]:
                  - generic [ref=e335]:
                    - generic [ref=e342]:
                      - generic [ref=e343]: 91.67%
                      - generic [ref=e344]: Citas en ordenador
                    - generic [ref=e349]:
                      - generic [ref=e350]: 8.33%
                      - generic [ref=e351]: Citas en móvil
                  - generic [ref=e352]: Sistemas Operativos utilizados
                  - generic [ref=e359]: Navegadores más utilizados
                - generic [ref=e368]:
                  - generic [ref=e369]: Identificación biométrica
                  - generic [ref=e370]:
                    - generic [ref=e375]:
                      - paragraph
                    - generic [ref=e376]:
                      - generic [ref=e377]: ·
                      - generic [ref=e378]: Error
                  - button "Detalles" [ref=e382] [cursor=pointer]
          - generic [ref=e385]:
            - generic [ref=e386] [cursor=pointer]: Aviso legal y Términos y condiciones de uso
            - generic [ref=e387] [cursor=pointer]: Política de privacidad de Councilbox Technology S.L.
  - generic [ref=e388]:
    - generic [ref=e392]:
      - generic [ref=e393]: Nueva versión OVAC 8.8
      - generic [ref=e394]:
        - generic [ref=e395]: Hemos actualizado la aplicación a su última versión para ofrecerte una mejor experiencia. Esta actualización incluye importantes mejoras, correcciones de errores y optimizaciones que harán más fácil y agradable su uso.
        - generic [ref=e396]: Revisar novedades
    - button [ref=e402] [cursor=pointer]
```

# Test source

```ts
  546 |       const checkbox = drawer.locator('input[type="checkbox"]').first();
  547 |       if (await checkbox.isVisible({ timeout: 3000 }).catch(() => false)) {
  548 |         if (!(await checkbox.isChecked())) {
  549 |           await checkbox.check();
  550 |         }
  551 |       }
  552 | 
  553 |       // Click EXPORT inside drawer and verify download
  554 |       const exportBtn = drawer.getByRole('button', { name: /^EXPORT$|^EXPORTAR$/i }).first();
  555 |       await exportBtn.waitFor({ state: 'visible', timeout: 5000 });
  556 | 
  557 |       const [download] = await Promise.all([
  558 |         this.page.waitForEvent('download', { timeout: 15000 }),
  559 |         exportBtn.click()
  560 |       ]);
  561 | 
  562 |       expect(download).toBeTruthy();
  563 |       expect(download.suggestedFilename()).toBeTruthy();
  564 | 
  565 |       // Close drawer if still open
  566 |       await this.closeExportDrawer();
  567 |     });
  568 |   }
  569 | 
  570 |   /**
  571 |    * Opens Professionals / Agents export drawer and exports file (XR-2885 / OVAC-5596).
  572 |    */
  573 |   async exportProfessionalsReport(agentName: string = 'Test Agent') {
  574 |     await test.step(`Export professionals report for agent "${agentName}"`, async () => {
  575 |       await this.openExportMenu();
  576 |       const userReports = this.page.getByText(/User reports|Informes de usuarios/i).first();
  577 |       await userReports.waitFor({ state: 'visible', timeout: 5000 });
  578 |       await userReports.hover();
  579 |       await this.page.waitForTimeout(300);
  580 | 
  581 |       const agentsOption = this.page.getByText(/Agents with video attention|Agentes con videoatención/i).first();
  582 |       if (await agentsOption.isVisible({ timeout: 2000 }).catch(() => false)) {
  583 |         await agentsOption.click();
  584 |       } else {
  585 |         await userReports.click();
  586 |       }
  587 | 
  588 |       // Drawer panel appears
  589 |       const drawer = this.page.locator('.MuiDrawer-paper, [role="dialog"], div[class*="drawer"]').last();
  590 |       await expect(drawer).toBeVisible({ timeout: 10000 });
  591 |       await expect(drawer.getByText(/Professional|Profesional|Report|Informe/i).first()).toBeVisible({ timeout: 5000 });
  592 | 
  593 |       // Enter professional / agent name
  594 |       const nameInput = drawer.locator('input[type="text"]').last();
  595 |       if (await nameInput.isVisible({ timeout: 3000 }).catch(() => false)) {
  596 |         await nameInput.fill(agentName);
  597 |       }
  598 | 
  599 |       // Select field checkbox
  600 |       const checkbox = drawer.locator('input[type="checkbox"]').first();
  601 |       if (await checkbox.isVisible({ timeout: 3000 }).catch(() => false)) {
  602 |         if (!(await checkbox.isChecked())) {
  603 |           await checkbox.check();
  604 |         }
  605 |       }
  606 | 
  607 |       // Click EXPORT inside drawer and verify download
  608 |       const exportBtn = drawer.getByRole('button', { name: /^EXPORT$|^EXPORTAR$/i }).first();
  609 |       await exportBtn.waitFor({ state: 'visible', timeout: 5000 });
  610 | 
  611 |       const [download] = await Promise.all([
  612 |         this.page.waitForEvent('download', { timeout: 15000 }),
  613 |         exportBtn.click()
  614 |       ]);
  615 | 
  616 |       expect(download).toBeTruthy();
  617 |       expect(download.suggestedFilename()).toBeTruthy();
  618 | 
  619 |       // Close drawer if still open
  620 |       await this.closeExportDrawer();
  621 |     });
  622 |   }
  623 | 
  624 |   /**
  625 |    * Closes any open export drawer or popover.
  626 |    */
  627 |   async closeExportDrawer() {
  628 |     await test.step('Close open export drawer or popover', async () => {
  629 |       const closeBtn = this.page.locator('.MuiDrawer-paper, [role="dialog"]').locator('button:has(.ri-close-line), button[aria-label*="close" i]').first();
  630 |       if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  631 |         await closeBtn.click();
  632 |       } else {
  633 |         await this.page.keyboard.press('Escape');
  634 |       }
  635 |       await this.page.waitForTimeout(400);
  636 |     });
  637 |   }
  638 | 
  639 |   /**
  640 |    * Hovers over the Statuses pie chart on Dashboard (XR-2408).
  641 |    */
  642 |   async hoverDashboardStatusesChart() {
  643 |     await test.step('Hover over Statuses pie chart on Dashboard', async () => {
  644 |       await this.page.locator('.MuiCircularProgress-root').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  645 |       const statusesSection = this.page.locator('div, section').filter({ hasText: /STATUSES/i }).filter({ has: this.page.locator('canvas') }).first();
> 646 |       await statusesSection.waitFor({ state: 'visible', timeout: 15000 });
      |                             ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  647 |       const canvas = statusesSection.locator('canvas').first();
  648 |       await canvas.waitFor({ state: 'visible', timeout: 10000 });
  649 |       const box = await canvas.boundingBox();
  650 |       expect(box, 'Statuses chart canvas bounding box should exist').toBeTruthy();
  651 |       expect(box?.width, 'Statuses chart canvas width must be greater than 0').toBeGreaterThan(0);
  652 |       expect(box?.height, 'Statuses chart canvas height must be greater than 0').toBeGreaterThan(0);
  653 |       await canvas.hover({ position: { x: box!.width / 2, y: box!.height / 2 } });
  654 |       await this.page.waitForTimeout(500);
  655 |       await expect(canvas).toBeVisible();
  656 |     });
  657 |   }
  658 | 
  659 |   /**
  660 |    * Hovers over Most requested procedures pie chart on Dashboard (XR-2407).
  661 |    */
  662 |   async hoverDashboardProceduresChart() {
  663 |     await test.step('Hover over Most requested procedures pie chart on Dashboard', async () => {
  664 |       await this.page.locator('.MuiCircularProgress-root').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  665 |       const proceduresSection = this.page.locator('div, section').filter({ hasText: /MOST REQUESTED PROCEDURES/i }).filter({ has: this.page.locator('canvas') }).first();
  666 |       await proceduresSection.waitFor({ state: 'visible', timeout: 15000 });
  667 |       const canvas = proceduresSection.locator('canvas').first();
  668 |       await canvas.waitFor({ state: 'visible', timeout: 10000 });
  669 |       const box = await canvas.boundingBox();
  670 |       expect(box, 'Procedures chart canvas bounding box should exist').toBeTruthy();
  671 |       expect(box?.width, 'Procedures chart canvas width must be greater than 0').toBeGreaterThan(0);
  672 |       expect(box?.height, 'Procedures chart canvas height must be greater than 0').toBeGreaterThan(0);
  673 |       await canvas.hover({ position: { x: box!.width / 2, y: box!.height / 2 } });
  674 |       await this.page.waitForTimeout(500);
  675 |       await expect(canvas).toBeVisible();
  676 |     });
  677 |   }
  678 | 
  679 |   /**
  680 |    * Hovers over points on the graphic of appointments on Dashboard (XR-2406).
  681 |    */
  682 |   async hoverDashboardAppointmentsGraphic() {
  683 |     await test.step('Hover over graphic points of appointments on Dashboard', async () => {
  684 |       await this.page.locator('.MuiCircularProgress-root').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  685 |       const appointmentsSection = this.page.locator('div, section').filter({ hasText: /Total appointments/i }).filter({ has: this.page.locator('canvas') }).first();
  686 |       await appointmentsSection.waitFor({ state: 'visible', timeout: 15000 });
  687 |       const canvas = appointmentsSection.locator('canvas').first();
  688 |       await canvas.waitFor({ state: 'visible', timeout: 10000 });
  689 |       const box = await canvas.boundingBox();
  690 |       expect(box, 'Appointments graphic canvas bounding box should exist').toBeTruthy();
  691 |       expect(box?.width, 'Appointments graphic canvas width must be greater than 0').toBeGreaterThan(0);
  692 |       expect(box?.height, 'Appointments graphic canvas height must be greater than 0').toBeGreaterThan(0);
  693 |       for (const offset of [0.25, 0.5, 0.75]) {
  694 |         await canvas.hover({ position: { x: box!.width * offset, y: box!.height / 2 } });
  695 |         await this.page.waitForTimeout(300);
  696 |       }
  697 |       await expect(canvas).toBeVisible();
  698 |     });
  699 |   }
  700 | 
  701 |   /**
  702 |    * Modifies month on Dashboard and asserts month changes (XR-2405).
  703 |    */
  704 |   async modifyDashboardMonth() {
  705 |     await test.step('Modify month on Dashboard and verify update', async () => {
  706 |       await this.page.locator('.MuiCircularProgress-root').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  707 |       const leftArrow = this.page.locator('.ri-arrow-left-s-line, button:has(.ri-arrow-left-s-line)').first();
  708 |       const rightArrow = this.page.locator('.ri-arrow-right-s-line, button:has(.ri-arrow-right-s-line)').first();
  709 |       const monthLocator = this.page.locator('text=/\\b(January|February|March|April|May|June|July|August|September|October|November|December|Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre)\\b.*\\d{4}/i').first();
  710 | 
  711 |       await monthLocator.waitFor({ state: 'visible', timeout: 10000 });
  712 |       const initialMonth = (await monthLocator.innerText()).trim();
  713 |       expect(initialMonth).toBeTruthy();
  714 | 
  715 |       // Click left arrow to navigate to previous month
  716 |       await leftArrow.waitFor({ state: 'visible', timeout: 5000 });
  717 |       await leftArrow.click();
  718 |       await this.page.waitForTimeout(1000);
  719 |       await expect(monthLocator).not.toHaveText(initialMonth, { timeout: 5000 });
  720 | 
  721 |       // Click right arrow to return to original month
  722 |       await rightArrow.waitFor({ state: 'visible', timeout: 5000 });
  723 |       await rightArrow.click();
  724 |       await this.page.waitForTimeout(1000);
  725 |       await expect(monthLocator).toHaveText(initialMonth, { timeout: 5000 });
  726 |     });
  727 |   }
  728 | 
  729 |   /**
  730 |    * Selects "Dashboard" from the left navigation menu and verifies the Dashboard page opens (XR-2401 / OVAC-5566).
  731 |    */
  732 |   async openDashboardFromLeftMenu() {
  733 |     await test.step('From the menu on the left, select "Dashboard" and verify Dashboard opened', async () => {
  734 |       await this.dismissToastOrModal();
  735 |       const menuLink = this.page.locator('a[href*="/activity/dashboardCouncils"], nav a:has-text("Dashboard"), button:has-text("Dashboard")').first();
  736 |       if (await menuLink.isVisible({ timeout: 3000 }).catch(() => false)) {
  737 |         await menuLink.click();
  738 |       } else {
  739 |         await this.page.goto(resolveCompanyUrl(envConfig.defaults.companyId, 'activity/dashboardCouncils'), { waitUntil: 'domcontentloaded' });
  740 |       }
  741 |       await this.page.waitForURL(/.*\/activity\/dashboardCouncils/i, { timeout: 15000 });
  742 |       await expect(this.page).toHaveURL(/.*\/activity\/dashboardCouncils/i);
  743 |       await expect(this.page.locator('canvas, svg, .cbx-selectInput-container').first()).toBeVisible({ timeout: 15000 });
  744 |     });
  745 |   }
  746 | 
```