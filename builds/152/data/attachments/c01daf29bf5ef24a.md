# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Consents & Validation Tests >> The super administrator/administrator has the ability to duplicate existing procedures - Procedures @OVAC-5517 @regression
- Location: tests/procedures/procedureTests.spec.ts:1022:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('tbody').locator('tr').filter({ hasText: 'Automation Procedure 192458' }).first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('tbody').locator('tr').filter({ hasText: 'Automation Procedure 192458' }).first() with timeout 15000ms
  - waiting for locator('tbody').locator('tr').filter({ hasText: 'Automation Procedure 192458' }).first()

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
- text: All
- combobox "Entity": All
- text: Entity All status
- combobox "Status": All status
- text: Status All
- combobox "Types": All
- text: Types All
- combobox "Expiration date": All
- text: Expiration date
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search for procedures
  - text: Automation Procedure 192458
- button "List view"
- button "Help"
- heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=2]
- paragraph: Video-appointment
- text: Automation Procedure 192458
- button "More actions"
- text:  Indefinite Draft
- button "Add procedure"
- text: Legal notice and Terms and conditions of use Privacy policy  0 selected SELECT ALL
```

# Test source

```ts
  1565 |             const reorderBtn = this.page.getByRole('button', { name: /Reorder|Reordenar/i })
  1566 |                 .or(this.consentsReorderLabel)
  1567 |                 .first();
  1568 |             await reorderBtn.waitFor({ state: 'visible', timeout: 10000 });
  1569 |             await reorderBtn.click({ force: true });
  1570 |             await this.page.waitForTimeout(600);
  1571 | 
  1572 |             const dialog = this.page.locator('[role="dialog"], .MuiDialog-root').last();
  1573 |             if (await dialog.isVisible({ timeout: 3000 }).catch(() => false)) {
  1574 |                 const firstItem = dialog.getByText(firstTitle).first();
  1575 |                 const secondItem = dialog.getByText(secondTitle).first();
  1576 |                 const box1 = await firstItem.boundingBox();
  1577 |                 const box2 = await secondItem.boundingBox();
  1578 |                 if (box1 && box2) {
  1579 |                     await this.page.mouse.move(box2.x + box2.width / 2, box2.y + box2.height / 2);
  1580 |                     await this.page.mouse.down();
  1581 |                     await this.page.mouse.move(box1.x + box1.width / 2, box1.y + 4, { steps: 12 });
  1582 |                     await this.page.waitForTimeout(200);
  1583 |                     await this.page.mouse.up();
  1584 |                     await this.page.waitForTimeout(300);
  1585 |                 } else {
  1586 |                     await secondItem.dragTo(firstItem);
  1587 |                 }
  1588 |                 await dialog.getByRole('button', { name: /^Save$|^Guardar$/i }).first().click({ force: true });
  1589 |             } else {
  1590 |                 const moveUpBtn = cardButtons.nth(1).locator('button:has(.ri-arrow-up-line), button:has(.ri-arrow-up-s-line)').first();
  1591 |                 await moveUpBtn.click({ force: true });
  1592 |             }
  1593 |             await this.page.waitForTimeout(1000);
  1594 | 
  1595 |             await expect(cardButtons.nth(0)).toContainText(secondTitle, { timeout: 10000 });
  1596 |             await expect(cardButtons.nth(1)).toContainText(firstTitle, { timeout: 10000 });
  1597 |         });
  1598 |     }
  1599 | 
  1600 |     /**
  1601 |      * Uploads a file inside Add consent -> Attachments, attempts uploading the exact same file again, and verifies duplicate protection (OVAC-5115).
  1602 |      */
  1603 |     async verifyDuplicateAttachmentBlockedInConsent(title: string, filePath: string, expectedFileToken: string) {
  1604 |         await test.step(`Verify duplicate attachment "${expectedFileToken}" cannot be added twice in consent`, async () => {
  1605 |             const drawer = await this.openConsentTypeDrawer(/Request acceptance\/rejection|Solicitar aceptación/i);
  1606 |             const titleInput = drawer.locator('#agenda-editor-title-input').first();
  1607 |             await titleInput.fill(title);
  1608 | 
  1609 |             const attTab = drawer.locator('[role="tab"], .MuiTab-root').filter({ hasText: /Attachment|Adjunt/i }).first();
  1610 |             await attTab.click();
  1611 |             await this.page.waitForTimeout(500);
  1612 | 
  1613 |             const fileInput = this.page.locator('input[type="file"]').first();
  1614 |             await fileInput.setInputFiles(filePath);
  1615 |             await expect(drawer.getByText(new RegExp(expectedFileToken, 'i')).first()).toBeVisible({ timeout: 15000 });
  1616 |             const initialCount = await drawer.getByText(new RegExp(expectedFileToken, 'i')).count();
  1617 | 
  1618 |             // Attempt second upload of identical file
  1619 |             await fileInput.setInputFiles(filePath);
  1620 |             await this.page.waitForTimeout(1500);
  1621 | 
  1622 |             const errorToast = this.page.locator('[role="alert"], .Toastify__toast--error, [role="status"]')
  1623 |                 .filter({ hasText: /already|duplicate|existe|duplicado|error|mismo|same/i })
  1624 |                 .first();
  1625 |             const hasError = await errorToast.isVisible({ timeout: 3000 }).catch(() => false);
  1626 |             const finalCount = await drawer.getByText(new RegExp(expectedFileToken, 'i')).count();
  1627 | 
  1628 |             expect(hasError || finalCount === initialCount).toBe(true);
  1629 |             await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
  1630 |         });
  1631 |     }
  1632 | 
  1633 |     /**
  1634 |      * Creates a "Document screenshot" consent step and verifies both its title and step type label in procedure view (OVAC-6093).
  1635 |      */
  1636 |     async verifyDocumentScreenshotStepLabel(title: string) {
  1637 |         await test.step(`Create Document screenshot step "${title}" and verify label`, async () => {
  1638 |             const drawer = await this.openConsentTypeDrawer(/Document screenshot|Capture.*document|Captura de documento/i);
  1639 |             const titleInput = drawer.locator('#agenda-editor-title-input').first();
  1640 |             await titleInput.fill(title);
  1641 |             await titleInput.press('Tab');
  1642 |             await this.page.waitForTimeout(300);
  1643 | 
  1644 |             const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  1645 |             await expect(saveBtn).toBeEnabled({ timeout: 5000 });
  1646 |             await saveBtn.click();
  1647 |             await titleInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  1648 |             await this.page.waitForTimeout(1000);
  1649 | 
  1650 |             const card = this.page.locator('.MuiAccordion-root').filter({ hasText: title }).first();
  1651 |             await expect(card).toBeVisible({ timeout: 15000 });
  1652 |             await expect(card).toContainText(/Document screenshot|Captura de documento/i, { timeout: 10000 });
  1653 |         });
  1654 |     }
  1655 | 
  1656 |     /**
  1657 |      * Duplicates an existing procedure via Table View 3-dots menu and verifies duplicate creation (OVAC-5517).
  1658 |      */
  1659 |     async duplicateProcedureAndVerify(sourceName: string): Promise<string[]> {
  1660 |         return await test.step(`Duplicate procedure "${sourceName}" and verify copy is created`, async () => {
  1661 |             await this.navigateToProcedures();
  1662 |             await this.searchProcedure(sourceName);
  1663 | 
  1664 |             const sourceRow = this.tableBody.locator('tr', { hasText: sourceName }).first();
> 1665 |             await expect(sourceRow).toBeVisible({ timeout: 15000 });
       |                                     ^ Error: expect(locator).toBeVisible() failed
  1666 | 
  1667 |             const actionBtn = sourceRow.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-2-line), td:last-child button').first();
  1668 |             await actionBtn.click();
  1669 |             await this.page.waitForTimeout(400);
  1670 | 
  1671 |             const duplicateOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  1672 |                 .getByText(/^Duplicate$|^Duplicar$/i)
  1673 |                 .first();
  1674 |             await expect(duplicateOpt).toBeVisible({ timeout: 5000 });
  1675 |             await duplicateOpt.click();
  1676 | 
  1677 |             // Verify success feedback OR redirect to duplicated draft
  1678 |             const toast = this.page.locator('[role="alert"], [role="status"], .Toastify__toast')
  1679 |                 .filter({ hasText: /duplicated|duplicad/i })
  1680 |                 .first();
  1681 |             await expect(toast).toBeVisible({ timeout: 15000 });
  1682 |             await this.dismissToastOrModal();
  1683 | 
  1684 |             // Verify both original and duplicated copy exist when searching for sourceName
  1685 |             if (!/\/procedures(\?|$)/i.test(this.page.url())) {
  1686 |                 await this.navigateToProcedures();
  1687 |             } else {
  1688 |                 await this.ensureTableView();
  1689 |             }
  1690 |             await this.searchProcedure(sourceName);
  1691 |             await this.page.waitForTimeout(1000);
  1692 | 
  1693 |             const matchingRows = this.tableBody.locator('tr', { hasText: sourceName });
  1694 |             await expect.poll(async () => await matchingRows.count(), { timeout: 10000 }).toBeGreaterThanOrEqual(2);
  1695 | 
  1696 |             const titles = await matchingRows.locator('td:first-child').allInnerTexts();
  1697 |             return titles.map(t => t.trim()).filter(Boolean);
  1698 |         });
  1699 |     }
  1700 | 
  1701 |     /**
  1702 |      * Verifies documentation folder type buttons and their tooltips in Procedure Documentation '+' drawer (OVAC-5103).
  1703 |      */
  1704 |     async verifyDocumentationFolderTypesAndTooltips(procedureId: number = 3955, companyId: number = envConfig.defaults.companyId) {
  1705 |         await test.step(`Verify folder type selection buttons and tooltips on procedure #${procedureId}`, async () => {
  1706 |             await this.page.goto(resolveCompanyUrl(companyId, `procedures/${procedureId}/documentation`), { waitUntil: 'networkidle' });
  1707 |             await this.dismissToastOrModal();
  1708 | 
  1709 |             const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').first();
  1710 |             await addFab.waitFor({ state: 'visible', timeout: 10000 });
  1711 |             await addFab.click();
  1712 | 
  1713 |             const drawer = this.page.locator('.MuiDrawer-paper, [role="dialog"]').last();
  1714 |             await expect(drawer).toBeVisible({ timeout: 10000 });
  1715 | 
  1716 |             const expectedTypes: Array<{ label: string; tooltip: RegExp }> = [
  1717 |                 {
  1718 |                     label: 'Optional',
  1719 |                     tooltip: /Providing documentation is optional for the participant|submission of documentation is optional/i,
  1720 |                 },
  1721 |                 {
  1722 |                     label: 'Required',
  1723 |                     tooltip: /participant is required to provide documentation in this folder|required to submit documentation/i,
  1724 |                 },
  1725 |                 {
  1726 |                     label: 'Informative',
  1727 |                     tooltip: /Folder with documentation available for the participant|informative documentation/i,
  1728 |                 },
  1729 |                 {
  1730 |                     label: 'Other',
  1731 |                     tooltip: /Other documentation available for the participant/i,
  1732 |                 },
  1733 |                 {
  1734 |                     label: 'Internal use',
  1735 |                     tooltip: /Private documentation for the entity with exclusive access for internal users|restricted to internal users/i,
  1736 |                 },
  1737 |             ];
  1738 | 
  1739 |             for (const item of expectedTypes) {
  1740 |                 const typeBtn = drawer.getByText(item.label, { exact: true }).first();
  1741 |                 await expect(typeBtn).toBeVisible({ timeout: 5000 });
  1742 |                 await typeBtn.hover();
  1743 |                 await this.page.waitForTimeout(300);
  1744 | 
  1745 |                 const parentTitle = await typeBtn.evaluate(
  1746 |                     el => el.getAttribute('title') || el.parentElement?.getAttribute('title') || ''
  1747 |                 );
  1748 |                 const visibleTooltip = await this.page
  1749 |                     .locator('[role="tooltip"]:visible, .MuiTooltip-tooltip:visible')
  1750 |                     .last()
  1751 |                     .innerText()
  1752 |                     .catch(() => '');
  1753 | 
  1754 |                 expect(`${parentTitle} | ${visibleTooltip}`).toMatch(item.tooltip);
  1755 |             }
  1756 | 
  1757 |             const closeBtn = drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
  1758 |             if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  1759 |                 await closeBtn.click({ force: true });
  1760 |             } else {
  1761 |                 await this.page.keyboard.press('Escape').catch(() => {});
  1762 |             }
  1763 |         });
  1764 |     }
  1765 | }
```