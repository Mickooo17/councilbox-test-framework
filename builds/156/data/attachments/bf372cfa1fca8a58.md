# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> The user is able to save all changes by clicking on the 'Continue' button - Documentation tab @OVAC-5177 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1884:3

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.goto: Test timeout of 60000ms exceeded.
Call log:
  - navigating to "https://qa.ovac.pre.councilbox.com/company/1112/council/69750/prepare/documentation", waiting until "networkidle"

```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - generic [ref=f3e3]:
    - generic [ref=f3e4]:
      - button "" [ref=f3e5] [cursor=pointer]
      - generic [ref=f3e10]:
        - link [ref=f3e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=f3e13]:
            - generic [ref=f3e14]: 
            - generic [ref=f3e16]: Activity
        - link [ref=f3e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=f3e19]:
            - generic [ref=f3e20]: 
            - generic [ref=f3e22]: Appointments
        - link [ref=f3e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=f3e25]:
            - generic [ref=f3e26]: 
            - generic [ref=f3e28]: Processes
        - link [ref=f3e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=f3e31]:
            - generic [ref=f3e32]: 
            - generic [ref=f3e34]: Procedures
        - link [ref=f3e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=f3e37]:
            - generic [ref=f3e38]: 
            - generic [ref=f3e40]: Templates
        - link [ref=f3e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=f3e43]:
            - generic [ref=f3e44]: 
            - generic [ref=f3e46]: Documents
        - link [ref=f3e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=f3e49]:
            - generic [ref=f3e50]: 
            - generic [ref=f3e52]: Entities
        - link [ref=f3e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=f3e55]:
            - generic [ref=f3e56]: 
            - generic [ref=f3e58]: Users
      - generic [ref=f3e60]:
        - img "CBX white Logo" [ref=f3e61]
        - generic [ref=f3e62]: © 2026 v8.8.5
    - generic [ref=f3e64]:
      - banner [ref=f3e65]:
        - button [ref=f3e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f3e68]
        - generic [ref=f3e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=f3e75]:
          - button [ref=f3e78] [cursor=pointer]:
            - button "Notifications" [ref=f3e79]:
              - generic [ref=f3e80]: 
          - button [ref=f3e82] [cursor=pointer]:
            - button "Button user" [ref=f3e84]:
              - generic [ref=f3e87]:
                - img "Logo Virtual Citizen Service Office" [ref=f3e89]
                - generic [ref=f3e90]: 
      - generic [ref=f3e93]:
        - generic [ref=f3e95]:
          - generic [ref=f3e96]:
            - generic [ref=f3e98]:
              - generic [ref=f3e99] [cursor=pointer]: 
              - generic [ref=f3e100]: 
              - heading "Prueba iñaki" [level=1] [ref=f3e104]
            - generic [ref=f3e105]:
              - button "Help" [ref=f3e106] [cursor=pointer]:
                - generic [ref=f3e107]: 
              - paragraph [ref=f3e112]: Video-appointment
              - generic [ref=f3e113]: Confirmed
              - button "button" [ref=f3e119] [cursor=pointer]:
                - generic [ref=f3e120]: 
              - generic [ref=f3e122]:
                - button "Previous" [disabled]
              - generic [ref=f3e123]:
                - button "Continue " [disabled]:
                  - generic:
                    - text: Continue
                    - generic: 
          - navigation "Progress" [ref=f3e125]:
            - list [ref=f3e126]:
              - listitem [ref=f3e127] [cursor=pointer]:
                - button "Details (done)" [ref=f3e128]:
                  - generic [aria-hidden] [ref=f3e129]: 
                  - generic [ref=f3e130]:
                    - paragraph [ref=f3e131]: Details
                    - generic [ref=f3e132]: (done)
                - generic [ref=f3e134]: 
              - listitem [ref=f3e135] [cursor=pointer]:
                - button "Participants (done)" [ref=f3e136]:
                  - generic [aria-hidden] [ref=f3e137]: 
                  - generic [ref=f3e138]:
                    - paragraph [ref=f3e139]: Participants
                    - generic [ref=f3e140]: (done)
                - generic [ref=f3e142]: 
              - listitem [ref=f3e143] [cursor=pointer]:
                - button "Steps of the procedure (done)" [ref=f3e144]:
                  - generic [aria-hidden] [ref=f3e145]: 
                  - generic [ref=f3e146]:
                    - paragraph [ref=f3e147]: Steps of the procedure
                    - generic [ref=f3e148]: (done)
                - generic [ref=f3e150]: 
              - listitem [ref=f3e151] [cursor=pointer]:
                - button "Documentation (actual)" [ref=f3e152]:
                  - generic [aria-hidden] [ref=f3e153]: 
                  - generic [ref=f3e154]:
                    - paragraph [ref=f3e155]: Documentation
                    - generic [ref=f3e156]: (actual)
                - generic [ref=f3e158]: 
              - listitem [ref=f3e159] [cursor=pointer]:
                - button [ref=f3e160]:
                  - generic [aria-hidden] [ref=f3e161]: 
                  - paragraph [ref=f3e163]: Configuration
                - generic [ref=f3e165]: 
              - listitem [ref=f3e166] [cursor=pointer]:
                - button [ref=f3e167]:
                  - generic [aria-hidden] [ref=f3e168]: 
                  - paragraph [ref=f3e170]: Review
        - generic [ref=f3e171]:
          - generic [ref=f3e176]:
            - generic [ref=f3e177]:
              - button "Actions" [ref=f3e179] [cursor=pointer]:
                - generic [ref=f3e180]: 
              - generic [ref=f3e185]:
                - generic [ref=f3e193]:
                  - generic [ref=f3e194]:
                    - generic [ref=f3e195]: Documentación del participante
                    - button "button" [ref=f3e199] [cursor=pointer]:
                      - generic [ref=f3e200]: 
                  - generic [ref=f3e203]:
                    - generic [ref=f3e204]:
                      - generic [ref=f3e205]:
                        - generic [ref=f3e206]: 
                        - generic [ref=f3e207]: "1"
                      - generic [ref=f3e208]:
                        - generic [ref=f3e209]: 
                        - generic [ref=f3e210]: "0"
                    - generic [ref=f3e211]: Optional
                - generic [ref=f3e214]:
                  - generic [ref=f3e215]: 
                  - generic [ref=f3e222]:
                    - generic [ref=f3e223]:
                      - generic [ref=f3e224]: Interna
                      - button "button" [ref=f3e228] [cursor=pointer]:
                        - generic [ref=f3e229]: 
                    - generic [ref=f3e232]:
                      - generic [ref=f3e234]:
                        - generic [ref=f3e235]: 
                        - generic [ref=f3e236]: "0"
                      - generic [ref=f3e237]: Internal use
                - generic [ref=f3e240]:
                  - generic [ref=f3e241]: 
                  - generic [ref=f3e248]:
                    - generic [ref=f3e249]:
                      - generic [ref=f3e250]: Consentimiento informativo
                      - button [ref=f3e257] [cursor=pointer]:
                        - button "Botón" [ref=f3e258]:
                          - generic [ref=f3e259]: 
                    - generic [ref=f3e262]:
                      - generic [ref=f3e263]:
                        - generic [ref=f3e264]: 
                        - generic [ref=f3e265]: "1"
                      - generic [ref=f3e266]:
                        - generic [ref=f3e267]: 
                        - generic [ref=f3e268]: "0"
                - generic [ref=f3e270]:
                  - generic [ref=f3e271]: 
                  - generic [ref=f3e278]:
                    - generic [ref=f3e279]:
                      - generic [ref=f3e280]: Consentimiento
                      - button [ref=f3e287] [cursor=pointer]:
                        - button "Botón" [ref=f3e288]:
                          - generic [ref=f3e289]: 
                    - generic [ref=f3e292]:
                      - generic [ref=f3e293]:
                        - generic [ref=f3e294]: 
                        - generic [ref=f3e295]: "0"
                      - generic [ref=f3e296]:
                        - generic [ref=f3e297]: 
                        - generic [ref=f3e298]: "0"
                - generic [ref=f3e300]:
                  - generic [ref=f3e301]: 
                  - generic [ref=f3e308]:
                    - generic [ref=f3e309]:
                      - generic [ref=f3e310]: PDF INTERACTIVO
                      - button [ref=f3e317] [cursor=pointer]:
                        - button "Botón" [ref=f3e318]:
                          - generic [ref=f3e319]: 
                    - generic [ref=f3e322]:
                      - generic [ref=f3e323]:
                        - generic [ref=f3e324]: 
                        - generic [ref=f3e325]: "1"
                      - generic [ref=f3e326]:
                        - generic [ref=f3e327]: 
                        - generic [ref=f3e328]: "0"
                - generic [ref=f3e330]:
                  - generic [ref=f3e331]: 
                  - generic [ref=f3e338]:
                    - generic [ref=f3e339]:
                      - generic [ref=f3e340]: Identificación biométrica
                      - button [ref=f3e347] [cursor=pointer]:
                        - button "Botón" [ref=f3e348]:
                          - generic [ref=f3e349]: 
                    - generic [ref=f3e352]:
                      - generic [ref=f3e353]:
                        - generic [ref=f3e354]: 
                        - generic [ref=f3e355]: "0"
                      - generic [ref=f3e356]:
                        - generic [ref=f3e357]: 
                        - generic [ref=f3e358]: "0"
                - generic [ref=f3e360]:
                  - generic [ref=f3e361]: 
                  - generic [ref=f3e368]:
                    - generic [ref=f3e369]:
                      - generic [ref=f3e370]: Captura de documentación
                      - button [ref=f3e377] [cursor=pointer]:
                        - button "Botón" [ref=f3e378]:
                          - generic [ref=f3e379]: 
                    - generic [ref=f3e382]:
                      - generic [ref=f3e383]:
                        - generic [ref=f3e384]: 
                        - generic [ref=f3e385]: "0"
                      - generic [ref=f3e386]:
                        - generic [ref=f3e387]: 
                        - generic [ref=f3e388]: "0"
                - generic [ref=f3e390]:
                  - generic [ref=f3e391]: 
                  - generic [ref=f3e398]:
                    - generic [ref=f3e399]:
                      - generic [ref=f3e400]: Respuestas múltiples
                      - button [ref=f3e407] [cursor=pointer]:
                        - button "Botón" [ref=f3e408]:
                          - generic [ref=f3e409]: 
                    - generic [ref=f3e412]:
                      - generic [ref=f3e413]:
                        - generic [ref=f3e414]: 
                        - generic [ref=f3e415]: "0"
                      - generic [ref=f3e416]:
                        - generic [ref=f3e417]: 
                        - generic [ref=f3e418]: "0"
                - generic [ref=f3e420]:
                  - generic [ref=f3e421]: 
                  - generic [ref=f3e428]:
                    - generic [ref=f3e429]:
                      - generic [ref=f3e430]: Formulario
                      - button [ref=f3e437] [cursor=pointer]:
                        - button "Botón" [ref=f3e438]:
                          - generic [ref=f3e439]: 
                    - generic [ref=f3e442]:
                      - generic [ref=f3e443]:
                        - generic [ref=f3e444]: 
                        - generic [ref=f3e445]: "0"
                      - generic [ref=f3e446]:
                        - generic [ref=f3e447]: 
                        - generic [ref=f3e448]: "0"
                - generic [ref=f3e450]:
                  - generic [ref=f3e451]: 
                  - generic [ref=f3e458]:
                    - generic [ref=f3e459]:
                      - generic [ref=f3e460]: Firma
                      - button [ref=f3e467] [cursor=pointer]:
                        - button "Botón" [ref=f3e468]:
                          - generic [ref=f3e469]: 
                    - generic [ref=f3e472]:
                      - generic [ref=f3e473]:
                        - generic [ref=f3e474]: 
                        - generic [ref=f3e475]: "1"
                      - generic [ref=f3e476]:
                        - generic [ref=f3e477]: 
                        - generic [ref=f3e478]: "0"
            - generic [ref=f3e479]:
              - generic [ref=f3e480]:
                - generic [ref=f3e481] [cursor=pointer]: 
                - generic [ref=f3e483]: 0 selected
              - generic [ref=f3e486] [cursor=pointer]:
                - generic [ref=f3e488]: 
                - generic [ref=f3e489]: SELECT ALL
          - generic [ref=f3e491]:
            - generic [ref=f3e492] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=f3e493] [cursor=pointer]: Privacy policy
  - generic [ref=f3e495]:
    - generic [ref=f3e499]:
      - generic [ref=f3e500]: New version OVAC 8.8
      - generic [ref=f3e501]:
        - generic [ref=f3e502]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=f3e503]: Review upgrades
    - button [ref=f3e509] [cursor=pointer]
```

# Test source

```ts
  1551 |     appointmentId: number | string,
  1552 |     participant: { name: string; surname: string; email: string; dni?: string; phone?: string; zipcode?: string },
  1553 |     companyId: number = envConfig.defaults.companyId
  1554 |   ) {
  1555 |     await test.step(`Add participant "${participant.name} ${participant.surname}" on Prepare Participants tab`, async () => {
  1556 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'networkidle' });
  1557 |       await this.dismissToastOrModal();
  1558 | 
  1559 |       const addBtn = this.page.locator('#council-add-participant-button').or(
  1560 |         this.page.getByRole('button', { name: /Add participant|Añadir participante/i })
  1561 |       ).first();
  1562 |       await addBtn.waitFor({ state: 'visible', timeout: 10000 });
  1563 |       await addBtn.click();
  1564 | 
  1565 |       const modal = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
  1566 |       await expect(modal).toBeVisible({ timeout: 10000 });
  1567 | 
  1568 |       const dniInput = modal.getByRole('combobox', { name: /Identification No\.|Número de identificación/i })
  1569 |         .or(modal.getByRole('textbox', { name: /Identification No\.|Número de identificación/i }))
  1570 |         .first();
  1571 |       if (participant.dni) {
  1572 |         await dniInput.waitFor({ state: 'visible', timeout: 5000 });
  1573 |         await dniInput.click();
  1574 |         await dniInput.fill(participant.dni);
  1575 |       }
  1576 | 
  1577 |       await modal.locator('#participant-name').fill(participant.name);
  1578 |       await modal.locator('#participant-surname').fill(participant.surname);
  1579 | 
  1580 |       if (participant.zipcode && await modal.locator('#participant-zipcode').isVisible({ timeout: 2000 }).catch(() => false)) {
  1581 |         await modal.locator('#participant-zipcode').fill(participant.zipcode);
  1582 |       }
  1583 |       if (participant.phone && await modal.locator('#participant-phone').isVisible({ timeout: 2000 }).catch(() => false)) {
  1584 |         await modal.locator('#participant-phone').fill(participant.phone);
  1585 |       }
  1586 | 
  1587 |       await modal.locator('#participant-email').fill(participant.email);
  1588 | 
  1589 |       const saveBtn = modal.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  1590 |       await saveBtn.click();
  1591 | 
  1592 |       await expect(modal).toBeHidden({ timeout: 10000 });
  1593 |       await expect(this.page.getByRole('heading', { name: new RegExp(participant.name, 'i') }).first()).toBeVisible({ timeout: 10000 });
  1594 |       await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });
  1595 |     });
  1596 |   }
  1597 | 
  1598 |   /**
  1599 |    * Opens Consents (Steps of the procedure) Prepare tab, adds a consent step, and clicks Continue to save changes (OVAC-5148).
  1600 |    */
  1601 |   async addConsentAndContinueInPrepareTab(appointmentId: number | string, consentTitle: string, companyId: number = envConfig.defaults.companyId) {
  1602 |     await test.step(`Add consent "${consentTitle}" on Prepare Consents tab and Continue`, async () => {
  1603 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'networkidle' });
  1604 |       await this.dismissToastOrModal();
  1605 | 
  1606 |       const addFab = this.page.locator('button[aria-label="Floating action button"], button[aria-label*="Add" i], button:has(.ri-add-line)').last();
  1607 |       await addFab.waitFor({ state: 'visible', timeout: 10000 });
  1608 |       await addFab.click();
  1609 |       await this.page.waitForTimeout(500);
  1610 | 
  1611 |       // Select Informative / Consents step type card inside Add procedure step dialog
  1612 |       const typePicker = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
  1613 |       const informativeCard = typePicker.locator('p, span, div, button')
  1614 |         .filter({ hasText: /^Informative$|^Informativo$|^Consents$|^Consentimientos$/i })
  1615 |         .first();
  1616 |       if (await informativeCard.isVisible({ timeout: 3000 }).catch(() => false)) {
  1617 |         await informativeCard.click();
  1618 |         await this.page.waitForTimeout(500);
  1619 |       }
  1620 | 
  1621 |       const editorDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
  1622 |       const titleInput = editorDrawer.locator('#agenda-editor-title-input')
  1623 |         .or(editorDrawer.getByRole('textbox', { name: /Title|Título/i }))
  1624 |         .first();
  1625 |       await titleInput.waitFor({ state: 'visible', timeout: 10000 });
  1626 |       await titleInput.fill(consentTitle);
  1627 | 
  1628 |       const saveBtn = editorDrawer.getByRole('button', { name: /^Save$|^Ok$|^Guardar$|^Aceptar$/i }).first();
  1629 |       await saveBtn.click();
  1630 |       await expect(titleInput).toBeHidden({ timeout: 10000 });
  1631 | 
  1632 |       await expect(this.page.getByText(consentTitle).first()).toBeVisible({ timeout: 10000 });
  1633 | 
  1634 |       const continueBtn = this.page.locator('#ordenDelDiaNext').or(this.page.getByRole('button', { name: /^Continue$|^Continuar$/i })).first();
  1635 |       await continueBtn.click();
  1636 |       await this.page.waitForURL(/\/prepare\/documentation/i, { timeout: 15000 });
  1637 |     });
  1638 |   }
  1639 | 
  1640 |   /**
  1641 |    * Opens Documentation Prepare tab, creates a new documentation section with attachment, and verifies it is listed (OVAC-5154).
  1642 |    */
  1643 |   async addDocumentInPrepareDocumentationTab(
  1644 |     appointmentId: number | string,
  1645 |     docTitle: string,
  1646 |     filePath?: string,
  1647 |     expectedFileToken?: string,
  1648 |     companyId: number = envConfig.defaults.companyId
  1649 |   ) {
  1650 |     await test.step(`Add new document "${docTitle}" on Prepare Documentation tab`, async () => {
> 1651 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/documentation`), { waitUntil: 'networkidle' });
       |                       ^ Error: page.goto: Test timeout of 60000ms exceeded.
  1652 |       await this.dismissToastOrModal();
  1653 | 
  1654 |       const addDocBtn = this.page.locator('button[aria-label="Actions"], button:has(.ri-add-line)').last();
  1655 |       await addDocBtn.waitFor({ state: 'visible', timeout: 10000 });
  1656 |       await addDocBtn.click();
  1657 | 
  1658 |       const drawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
  1659 |       await expect(drawer).toBeVisible({ timeout: 10000 });
  1660 | 
  1661 |       const titleInput = drawer.getByRole('textbox', { name: /Title|Título/i }).first();
  1662 |       await titleInput.waitFor({ state: 'visible', timeout: 5000 });
  1663 |       await titleInput.fill(docTitle);
  1664 | 
  1665 |       const optionalBtn = drawer.getByRole('button', { name: /^Optional$|^Opcional$/i }).first();
  1666 |       if (await optionalBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  1667 |         await optionalBtn.click();
  1668 |       }
  1669 | 
  1670 |       if (filePath) {
  1671 |         const attachmentsTab = drawer.locator('[role="tab"], button').filter({ hasText: /^ATTACHMENTS$|^ADJUNTOS$/i }).first();
  1672 |         await attachmentsTab.click();
  1673 |         await this.page.waitForTimeout(400);
  1674 | 
  1675 |         const fileInput = drawer.locator('input[type="file"]').or(this.page.locator('input[type="file"]')).first();
  1676 |         await fileInput.setInputFiles(filePath);
  1677 |         if (expectedFileToken) {
  1678 |           await expect(drawer.getByText(new RegExp(expectedFileToken, 'i')).first()).toBeVisible({ timeout: 15000 });
  1679 |         }
  1680 |       }
  1681 | 
  1682 |       const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  1683 |       await saveBtn.click();
  1684 |       await expect(drawer).toBeHidden({ timeout: 15000 });
  1685 | 
  1686 |       await expect(this.page.getByText(docTitle).first()).toBeVisible({ timeout: 10000 });
  1687 |     });
  1688 |   }
  1689 | 
  1690 |   /**
  1691 |    * Opens the live appointment room and verifies the Observations modal opens automatically showing the appointment's observations text (OVAC-5833).
  1692 |    */
  1693 |   async verifyObservationsModalOnEnteringRoom(
  1694 |     appointmentId: number | string,
  1695 |     expectedObservations: string,
  1696 |     companyId: number = envConfig.defaults.companyId
  1697 |   ) {
  1698 |     await test.step(`Verify Observations modal pops open automatically in live room for appointment #${appointmentId}`, async () => {
  1699 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'networkidle' });
  1700 |       const obsDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-root:visible')
  1701 |         .filter({ hasText: /Observations|Observaciones/i })
  1702 |         .first();
  1703 |       await expect(obsDialog).toBeVisible({ timeout: 15000 });
  1704 |       await expect(obsDialog).toContainText(expectedObservations, { timeout: 10000 });
  1705 |     });
  1706 |   }
  1707 | 
  1708 |   private async selectTemplateInUploadModal(templateName: string) {
  1709 |     const templateDialog = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').last();
  1710 |     await expect(templateDialog).toBeVisible({ timeout: 10000 });
  1711 | 
  1712 |     const searchInput = templateDialog.getByRole('textbox', { name: /Search|Buscar/i })
  1713 |       .or(templateDialog.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i], input[type="text"]'))
  1714 |       .first();
  1715 |     if (await searchInput.isVisible({ timeout: 3000 }).catch(() => false)) {
  1716 |       await searchInput.fill(templateName);
  1717 |       await this.page.waitForTimeout(700);
  1718 |     }
  1719 | 
  1720 |     const tplItem = templateDialog.getByText(templateName, { exact: false }).last();
  1721 |     await tplItem.waitFor({ state: 'visible', timeout: 10000 });
  1722 |     await tplItem.click();
  1723 |     await this.page.waitForTimeout(500);
  1724 | 
  1725 |     // If modal stays open expecting a confirm/accept button, click it
  1726 |     if (await templateDialog.isVisible().catch(() => false)) {
  1727 |       const title = await templateDialog.innerText().catch(() => '');
  1728 |       if (/Upload template|Subir plantilla/i.test(title)) {
  1729 |         const confirmBtn = templateDialog.getByRole('button', { name: /^Accept$|^Select$|^Insert$|^Save$|^Aceptar$|^Seleccionar$/i }).first();
  1730 |         if (await confirmBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
  1731 |           await confirmBtn.click();
  1732 |         }
  1733 |       }
  1734 |     }
  1735 |     await this.page.waitForTimeout(600);
  1736 |   }
  1737 | 
  1738 |   /**
  1739 |    * Edits an existing document section title on Prepare Documentation tab and verifies the new name persists (OVAC-5152).
  1740 |    */
  1741 |   async editDocumentNameInPrepareDocumentationTab(
  1742 |     appointmentId: number | string,
  1743 |     initialTitle: string,
  1744 |     updatedTitle: string,
  1745 |     companyId: number = envConfig.defaults.companyId
  1746 |   ) {
  1747 |     await test.step(`Edit document section "${initialTitle}" to "${updatedTitle}" on Prepare Documentation tab`, async () => {
  1748 |       await this.addDocumentInPrepareDocumentationTab(appointmentId, initialTitle, undefined, undefined, companyId);
  1749 |       await this.page.waitForTimeout(800);
  1750 | 
  1751 |       const sectionHeader = this.page.locator('div')
```