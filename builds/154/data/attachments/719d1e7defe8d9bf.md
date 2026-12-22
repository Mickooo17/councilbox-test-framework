# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> The user can review procedure in Procedures section @XR-2471 @OVAC-5793 @regression
- Location: tests/procedures/procedureTests.spec.ts:318:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('table, [role="table"]').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('table, [role="table"]').first() with timeout 15000ms
  - waiting for locator('table, [role="table"]').first()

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
- button "List view"
- button "Select procedures"
- button "Help"
- heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=2]
- paragraph: Video-appointment
- text: 15 Jan 26
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: 19 juni rigid
- button "More actions"
- text:  03/09/2026(Expired) Published
- paragraph: Video-appointment
- text: 1 app dayyaa 1 app dayyaa 21 05
- button "More actions"
- text:  03/10/2026(Expired) Published
- paragraph: Video-appointment
- text: 1REAL PROC
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: 1time 1h 2h
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: "2444"
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: 24 decembar 25 godine
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: 24proc
- button "More actions"
- text:  31/07/2026(Expired) Published
- paragraph: Process
- text: 26.9 PROCESS
- button "More actions"
- text:  30/08/2026(Expired) Published
- paragraph: Process
- text: 26.9 PROCESS
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: 30.10 VAN1
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: 4th OCT 2024 VIDEO
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: aadsdasd
- button "More actions"
- text:  Indefinite Draft
- paragraph: In-person appointment
- text: ALL Foot DVA INPERSON
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: All in One Biometric
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: ALL in ONE - BIOMETRIC RIGID
- button "More actions"
- text:  30/07/2027 Published
- paragraph: Video-appointment
- text: ALL in ONE - SMS
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Ammar - Required non required
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: AMMAR TEST
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: Armija Rame Isaka - In person appointment
- button "More actions"
- text:  31/01/2028 Published
- paragraph: Video-appointment
- text: Armija Rame Isaka - VIDEO
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Asesoría Jurídica y Notarial por Videollamada
- button "More actions"
- text:  31/12/2026 Published
- paragraph: Video-appointment
- text: Autofirma Procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Autoliquidación del impuesto sobre vehículos de tracción mecánica
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Automation Procedure 408392
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: Automation Procedure 674953
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Automation Procedure 703421
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Automation Procedure 971695
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: bajramska procedura
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: bio aut
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Biometric Test 1795448166017
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Bratooooo mostarski 1234
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Calendar
- button "More actions"
- text:  27/03/2025(Expired) Published
- paragraph: In-person appointment
- text: Cita presencial
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: con
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Conrtatación de hipoteca con Patribank
- button "More actions"
- text:  03/01/2027 Published
- paragraph: Video-appointment
- text: Conrtatación de hipoteca con Patribank sin firma
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Consent Capture [ UMI DEMO ]
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Contratación de hipoteca con Patribank con cancelación
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: dada
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: dasda
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Debug Procedure
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Desc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: dfsdfdsf
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Dino Merlin - Appointment
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Dino Merlin - Process Lazni hadzija Moja mala zidovko
- button "More actions"
- text:  26/11/2027 Published
- paragraph: Video-appointment
- text: Documento obligatorio
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: dsadsa
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: dsfdsfdf
- button "More actions"
- text:  31/12/2026 Draft
- paragraph: Video-appointment
- text: DVA ENTITETA
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: DVA ENTITETA PROCES
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: dzenanFACEdzakmic
- button "More actions"
- text:  03/05/2025(Expired) Published
- paragraph: Video-appointment
- text: Dzenan Procedure Regression Testing
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: elon musk video
- button "More actions"
- text:  31/12/2026 Published
- paragraph: Video-appointment
- text: Email notice
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: email notification option
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: f2f procedure Ammar 25.01.2024
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: face to face
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: Face to face 09.02.24
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: face to face procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: Face to face sa Senadom
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Firma participante y profesional
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Firma - visible documento
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Firma - visible en un pagina doc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: "[ FORD FIESTA ] ---- Conclusiones ----"
- button "More actions"
- text:  31/03/2027 Published
- paragraph: Video-appointment
- text: FORD FIESTA --- FIRMA
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: FORD FIESTA - MULTIPLE NOTIFICATIONS
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Formulario con IA
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: FREE
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: free qa
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Gestión 8.0 de Jubilación Anticipada
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: Gestión con documentos
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Gestión IA Iñaki
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Gestión Iñaki
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Gestión Iñaki lineal
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Gestión Iñaki un paso
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: gestion jaime
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Hide signature doc info
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Identificación biométrica
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: IN P
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: IN-PERSON 7 MART
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: In-person appointment 1
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: in person appointment dzenan
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: in person dzenan 13 03 2025
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: in person june 12 regression
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: In person PROC 12.4
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: In-person procedure 23.05.2024
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: In Person Procedure Regression Testing Dzenan
- button "More actions"
- text:  30/11/2026(Expired) Published
- paragraph: Process
- text: Jubilación de Patricia
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Jubilación de Patricia - Parte II
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: LINEAR
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Linear 26 02 222
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: linear abdulah skaka
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: LINEARNA PROCEDURA
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Linear Navigation Test
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: linear qa qa
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Lorem Ipsum
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Manual UI Procedure Test
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: MAX ADVANCE
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Mo QA proc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: multiple not option
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Name
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new app proc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new app proc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: New Consent Procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: NEW FREE PROC
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new participant procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: New peoc 2.2
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new proc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: New proc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: NEW PROC
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: New proc 20.3
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: new proc 29.9
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: New procedure 06.07.2023
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new procedure 08 02 20223
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new procedure 17 03
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new procedure 2025 23 dec
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: new procedure 22 02 2023
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new procedure dzenan july 16
- button "More actions"
- text:  31/07/2025(Expired) Draft
- paragraph: Process
- text: new procedure process type dzenan
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: new process 23 decembar 2025
- button "More actions"
- text:  02/01/2026(Expired) Published
- paragraph: Process
- text: New Process procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: new process procedure Dzenan REG
- button "More actions"
- text:  31/05/2027 Published
- paragraph: Video-appointment
- text: New templ
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: new video 29.9
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: newvideoprocedure 14 feb
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: no signature
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: NOVA PROC
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: NOVA PROC 1
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Patribank captura
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: prcoedure 14 02
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: prcppcpc
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796672630497
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796672793106
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796672884300
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796672948141
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796673028463
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796673100833
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796673175014
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLin_1796673238684
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeLive_1796673344961
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeStart_1796673607293
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: ProbeTemp 1796236263271
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: "PROCEDURE ACCESS REQUEST: ADMIN AND SUPERADMIN"
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: "PROCEDURE ACCESS REQUEST: RESTRICTED ACCESS"
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: procedurefacedzenan
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: procedure new 12 SEPT
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: procedure regression testing 18 februar
- button "More actions"
- text:  19/02/2026(Expired) Draft
- paragraph: Video-appointment
- text: procedures
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: procedure -video appointment with expiration nov 2026
- button "More actions"
- text:  31/07/2026(Expired) Published
- paragraph: Video-appointment
- text: Procedure with doc footer
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: process
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: Process 1
- button "More actions"
- text:  31/05/2025(Expired) Published
- paragraph: Process
- text: PROCESS 7 MART
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Process Faruk DIA
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: process new septemebr 17
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Process PROC 12.4
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Process procedure
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: process procedure 12 mar 2025
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: prococococ
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: procproc
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Prof
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Prueba iñaki
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Prueba trámite iñaki
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qa
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qaaaa
- button "More actions"
- text:  Indefinite Draft
- paragraph: In-person appointment
- text: qaada
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA DEV
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA DEV 1
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: qaface
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qa may 12 2026
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: qa procedure test
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qaqwewqe
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QASdsadaskdjasjdkasdlaklakdlakdlaksdkaslakQASdsadaskdjasjdk
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qate
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: qa test
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qa test
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA TEST
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: qa test 123123
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST 883 Proc Docs
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST 883 Proc Exp
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST 883 Proc ReqDoc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qa test asd
- button "More actions"
- text:  Indefinite Draft
- paragraph: In-person appointment
- text: QA-TEST inperson procedure 261203-202458
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST-OVAC-5970-006082
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST-OVAC-5970-044846
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST-OVAC-5970-082346
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST-OVAC-5970-911749
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST-OVAC-5970-942385
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST-OVAC-5970-974032
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST OVAC-6007 A
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST OVAC-6007 B (transcription OFF)
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST OVAC-6130 documents 1796460651536
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST OVAC-6130 optional document 1796462226318
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-233931
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-234026
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-234118
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-234236
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-234540
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-234812
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-235104
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261203-235341
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261204-000617
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261204-002058
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261204-003603
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261204-055931
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261205-192538
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 261210-055639
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST participant process steps 57660
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST participant steps 15624
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST participant steps 95582
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST participant steps 99801
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST participant video steps 261204-000133
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST participant video steps 261210-060314
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST participant video steps 261215-064808
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-200028
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-200118
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-200150
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-212741
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-225647
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-225731
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-225815
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-225831
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-225852
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-230303
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-230718
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261203-230900
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST procedure 261205-153955
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST procedure 261205-153956
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST procedure type 5 261205-153958
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: QA-TEST procedure type 7 261205-163035
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST procedure with documents 261205-154012
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: QA-TEST process procedure 261203-202432
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qa test qa
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: QA-TEST REG 8.8.4 adminProfessional M03-019 261215-074419
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST REG 8.8.4 adminProfessional M07-002 r4
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST REG 8.8.4 entityAdmin M07-002
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST REG 8.8.4 globalAdmin M07-002
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: QA-TEST REG 8.8.4 globalAdmin M07-002 r2
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: qqq
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: qqqqqqqqqqqq
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: rara
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: recording no automatic procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: reg
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: REGR 07.03
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: regresija 30.6
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Rigid consent procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Rígido
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: s
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: sadsadsad asfasdfdg fgjghkhj
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: "*Scheduled In-Person Appointment – Document Review & Verification May 2026*"
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: Scheduled In-Person Appointment – Document Review & Verification May 2026
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: sdf
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: sdfsdf
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: sdfsdsdf
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: sdfsfs
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: SEGURIDAD - PROHIBIDA
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Show signature doc info
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: SMS NOTIFI TICKET
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: SMS procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: sms sms
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test 05.01.2024
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test 1111111111111111111111111111111111111222222222222
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test 12.6 regr qa
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: TEST 12.9
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: TEST 30 09 QA
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: test444
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: TestAmmar13.09.2023
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test case
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test case 2727
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Test con doc
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: testdadada
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Test Expand Doc
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Testing procedure 26.10
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Testing procedure 26.10
- button "More actions"
- text:  Indefinite Draft
- paragraph: In-person appointment
- text: Testing procedure 26.10 IP
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: Testing procedure 26.10 IP
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: Testing procedure 26.10 P
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: Testing procedure 26.10 P
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test l
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Test name something
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: test new consent
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Test new flow appointment
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: testnewProc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test proc
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Test Proc Accordion
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: TEST proc bio1
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: TEST proc bioTEST proc bio
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Test Procedure XR-2291
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: test publish
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: TEST QA
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: TEST QA FREEa
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: TEST QA LINEARa
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: TEST QA MO 23.5 TEST QA MO 23.5
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: TestSomeProcedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Test Something
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: test test
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Test Three Dots
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Test video appointment
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Test XR 2298 Configuration
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: time sch
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: time slot procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: tipo seguridad id bio
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Tomo Spahovic - Appointment
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Tramitación Telemática y Constitución de Sociedades (S.L.)
- button "More actions"
- text:  17/04/2027 Published
- paragraph: Process
- text: Trámite completo (Patricia)
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Trámite de biometría Mobbeel
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Trámite prueba agenda
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Trámite Prueba X
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Uanataca For all
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: USE INTERNAL GESTION
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: USE INTERNAL ONE AND ONE
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: USE INTERNAL PRESENCIAL
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Video Appointment
- button "More actions"
- text:  31/07/2026(Expired) Published
- paragraph: Video-appointment
- text: Video-appointment 1
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: VIDEO APPOINTMENT 7 MART
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: video appointment may 14
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: video appointment november 6 2025
- button "More actions"
- text:  30/04/2026(Expired) Published
- paragraph: Video-appointment
- text: video appointment procedure
- button "More actions"
- text:  31/01/2023(Expired) Published
- paragraph: Video-appointment
- text: Video Appointment Procedure Dzenan Regression Testing
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: video procedure july 9
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: werewfads
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: whatsApp
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: without consent 27.12
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Without notice
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: Without notice
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: xxx
- button "More actions"
- text:  Indefinite Draft
- heading "Catalan Entity" [level=2]
- paragraph: Video-appointment
- text: "Procedure for DEV #01 f f f f fff f f ffffffffff"
- button "More actions"
- text:  Indefinite Draft
- heading "Edin Dzeko" [level=2]
- paragraph: Video-appointment
- text: 1 app dayyaa 1 app dayyaa
- button "More actions"
- text:  16/04/2026(Expired) Draft
- paragraph: Video-appointment
- text: 21 05 FREE
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: 21 05 LINEAR
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: Ammar face-to-face 2222222
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: Ammar face-to-face procedure
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: MALL
- button "More actions"
- text:  18/07/2026(Expired) Published
- paragraph: In-person appointment
- text: new in person appointment
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: NEW PROC 21.09 2026
- button "More actions"
- text:  Indefinite Published
- paragraph: Process
- text: Procedure Process
- button "More actions"
- text:  Indefinite Published
- heading "FNMT" [level=2]
- paragraph: Video-appointment
- text: 02_test_OVAC-3469
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: 12w
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: adsadasd
- button "More actions"
- text:  Indefinite Published
- paragraph: In-person appointment
- text: cita presencial preuba
- button "More actions"
- text:  Indefinite Draft
- paragraph: Process
- text: gESTIÓN IÑAKI 2
- button "More actions"
- text:  Indefinite Published
- paragraph: Video-appointment
- text: sdfsdf
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Tramitación Ford Fiesta ---- ALL
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Tramitación Ford Fiesta ---- ALL
- button "More actions"
- text:  Indefinite Draft
- heading "Kratos" [level=2]
- paragraph: Video-appointment
- text: Patricia 2025
- button "More actions"
- text:  Indefinite Draft
- paragraph: In-person appointment
- text: "Procedure for DEV #01 FACE TO FACE"
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: Required document
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: sdfsdf
- button "More actions"
- text:  Indefinite Draft
- paragraph: Video-appointment
- text: With edit pdf procedure
- button "More actions"
- text:  Indefinite Published
- button "Add procedure"
- text: Legal notice and Terms and conditions of use Privacy policy  0 selected SELECT ALL
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
```

# Test source

```ts
  223 |         // 2. Open procedure from list in UI
  224 |         await proceduresPage.openProcedureFromList(procedureData.name);
  225 | 
  226 |         // 3. Navigate to Configuration tab in edit view
  227 |         await proceduresPage.clickConfigurationTabInWizardOrEdit();
  228 | 
  229 |         // 4. Verify all elements in Configuration tab (General, Appointments, Security)
  230 |         await proceduresPage.verifyAllConfigurationElements();
  231 |     });
  232 | 
  233 |     test('Without the consents, new procedures can be created - Procedures @XR-2561 @regression', async ({ proceduresPage }) => {
  234 |         test.slow();
  235 | 
  236 |         // 1. Open create procedure drawer and select Video-appointment procedure
  237 |         await proceduresPage.openCreateProcedureDrawer();
  238 |         await proceduresPage.selectVideoAppointmentProcedure();
  239 | 
  240 |         // 2. Fill procedure details (Name & Description) and continue
  241 |         await proceduresPage.fillProcedureDetails(procedureData);
  242 |         await proceduresPage.clickContinue(); // Advance from Details to Entities
  243 | 
  244 |         // 3. Advance from Entities to Consents tab
  245 |         await proceduresPage.clickContinue(); // Advance to Consents
  246 | 
  247 |         // 4. Verify that Consents step displays message that no consents are required
  248 |         await proceduresPage.verifyNoConsentsAssociatedMessage();
  249 | 
  250 |         // 5. Advance through the rest of the wizard to Review tab without adding any consents
  251 |         await proceduresPage.advanceToReviewTab();
  252 | 
  253 |         // 6. Publish the procedure and confirm in the warning dialog
  254 |         await proceduresPage.publishProcedure();
  255 | 
  256 |         // 7. Verify the procedure is successfully created and displayed in the table
  257 |         await proceduresPage.searchProcedure(procedureData.name);
  258 |         await proceduresPage.verifyProcedureInTable(procedureData.name);
  259 | 
  260 |         // 8. Open the created procedure and verify Consents tab remains empty
  261 |         await proceduresPage.openProcedureFromList(procedureData.name);
  262 |         await proceduresPage.clickConsentsTabInWizardOrEdit();
  263 |         await proceduresPage.verifyNoConsentsAssociatedMessage();
  264 |     });
  265 | 
  266 |     test('Ovac - Browsing beetwen tabs in new Procedure creation @XR-2331 @regression', async ({ proceduresPage }) => {
  267 |         test.slow();
  268 | 
  269 |         // 1. Open create procedure drawer and select Video-appointment procedure
  270 |         await proceduresPage.openCreateProcedureDrawer();
  271 |         await proceduresPage.selectVideoAppointmentProcedure();
  272 | 
  273 |         // 2. Verify that from step 1 navigation is restricted when required fields are not covered
  274 |         await expect(proceduresPage.continueButton).toBeDisabled();
  275 |         expect(proceduresPage.page.url()).toContain('/procedures/new');
  276 | 
  277 |         // 3. Cover required fields (Name & Description)
  278 |         await proceduresPage.fillProcedureDetails(procedureData);
  279 |         await expect(proceduresPage.continueButton).toBeEnabled();
  280 | 
  281 |         // 4. Click Continue to save draft and enable free tab browsing
  282 |         await proceduresPage.clickContinue();
  283 |         await expect(proceduresPage.page).toHaveURL(/.*\/companies/i);
  284 | 
  285 |         // 5. Navigate freely between steps by clicking on desired tabs
  286 |         // Click Consents tab
  287 |         await proceduresPage.clickStepperTab('Consents');
  288 |         await expect(proceduresPage.page).toHaveURL(/.*\/consents/i);
  289 | 
  290 |         // Click Documentation tab
  291 |         await proceduresPage.clickStepperTab('Documentation');
  292 |         await expect(proceduresPage.page).toHaveURL(/.*\/documentation/i);
  293 | 
  294 |         // Click Configuration tab
  295 |         await proceduresPage.clickStepperTab('Configuration');
  296 |         await expect(proceduresPage.page).toHaveURL(/.*\/configuration/i);
  297 | 
  298 |         // Click Review tab
  299 |         await proceduresPage.clickStepperTab('Review');
  300 |         await expect(proceduresPage.page).toHaveURL(/.*\/review/i);
  301 | 
  302 |         // Click Details tab (Step 1)
  303 |         await proceduresPage.clickStepperTab('Details');
  304 |         await expect(proceduresPage.page).toHaveURL(/.*\/details|.*\/procedures\/\d+$/i);
  305 | 
  306 |         // Click Entities tab (Step 2)
  307 |         await proceduresPage.clickStepperTab('Entities');
  308 |         await expect(proceduresPage.page).toHaveURL(/.*\/companies/i);
  309 | 
  310 |         // 6. Verify navigation via Continue and Previous buttons
  311 |         await proceduresPage.clickContinue();
  312 |         await expect(proceduresPage.page).toHaveURL(/.*\/consents/i);
  313 | 
  314 |         await proceduresPage.clickPrevious();
  315 |         await expect(proceduresPage.page).toHaveURL(/.*\/companies/i);
  316 |     });
  317 | 
  318 |     test('The user can review procedure in Procedures section @XR-2471 @OVAC-5793 @regression', async ({ proceduresPage, page }) => {
  319 |         // 1-3. Navigate to Procedures page
  320 |         await proceduresPage.navigateToProcedures();
  321 |         await expect(page).toHaveURL(/.*\/procedures/i, { timeout: 15000 });
  322 |         const procTable = page.locator('table, [role="table"]').first();
> 323 |         await expect(procTable).toBeVisible({ timeout: 15000 });
      |                                 ^ Error: expect(locator).toBeVisible() failed
  324 |     });
  325 | 
  326 |     test('The user has the ability to create a new procedure type "Process" @XR-2469 @OVAC-5781 @regression', async ({ proceduresPage, page, request }) => {
  327 |         test.slow();
  328 |         const procData = DataGenerator.randomProcedureData();
  329 | 
  330 |         // 1-3. Navigate to Procedures page
  331 |         await proceduresPage.navigateToProcedures();
  332 | 
  333 |         // 4. Click "+" button
  334 |         await proceduresPage.openCreateProcedureDrawer();
  335 | 
  336 |         // 5. Click "Process"
  337 |         const processOption = page.locator('[role="dialog"], .cbx-drawerPanel-container').getByText(/^Process$|^Proceso$/i).first();
  338 |         await expect(processOption).toBeVisible({ timeout: 5000 });
  339 |         await processOption.click();
  340 | 
  341 |         // 6. Fill details and continue
  342 |         await proceduresPage.fillProcedureDetails(procData);
  343 |         await proceduresPage.clickContinue();
  344 | 
  345 |         // 7-13. Advance through wizard and publish
  346 |         await proceduresPage.advanceToReviewTab();
  347 |         await proceduresPage.publishProcedure();
  348 | 
  349 |         // 14. Verify procedure is created and displayed in the table
  350 |         await proceduresPage.searchProcedure(procData.name);
  351 |         await proceduresPage.verifyProcedureInTable(procData.name);
  352 | 
  353 |         // Cleanup
  354 |         await proceduresPage.deleteProcedureByNameViaApi(request, procData.name).catch(() => {});
  355 |     });
  356 | 
  357 |     test('The user can edit the procedure type "Process" @XR-2470 @OVAC-5797 @regression', async ({ proceduresPage, page, request }) => {
  358 |         test.slow();
  359 |         // 1-3. Create procedure via API
  360 |         const procData = DataGenerator.randomProcedureData();
  361 |         const created = await proceduresPage.createProcedureViaApi(request, {
  362 |             title: procData.name,
  363 |             description: procData.description,
  364 |             companyId: envConfig.defaults.companyId,
  365 |         });
  366 | 
  367 |         // 4. Navigate to procedures and locate row
  368 |         await proceduresPage.navigateToProcedures();
  369 |         await proceduresPage.searchProcedure(procData.name);
  370 |         const row = proceduresPage.tableBody.locator('tr', { hasText: procData.name }).first();
  371 |         await expect(row).toBeVisible({ timeout: 10000 });
  372 | 
  373 |         // 5. Click 3-dots and select Edit
  374 |         const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').first();
  375 |         await actionButton.click();
  376 |         const editItem = page.getByRole('button', { name: /Edit|Editar/i }).or(page.getByRole('menuitem', { name: /Edit|Editar/i })).first();
  377 |         await expect(editItem).toBeVisible({ timeout: 5000 });
  378 |         await editItem.click();
  379 | 
  380 |         // 6. Verify Edit procedure form is opened
  381 |         await expect(page).toHaveURL(new RegExp(`.*/procedures/${created.id}.*`, 'i'), { timeout: 10000 });
  382 | 
  383 |         // Cleanup
  384 |         await proceduresPage.deleteProcedureByNameViaApi(request, procData.name).catch(() => {});
  385 |     });
  386 | 
  387 |     test('The user can duplicate the procedure type "Process" @XR-2472 @OVAC-5796 @regression', async ({ proceduresPage, page, request }) => {
  388 |         test.slow();
  389 |         // 1-3. Create procedure via API
  390 |         const procData = DataGenerator.randomProcedureData();
  391 |         await proceduresPage.createProcedureViaApi(request, {
  392 |             title: procData.name,
  393 |             description: procData.description,
  394 |             companyId: envConfig.defaults.companyId,
  395 |         });
  396 | 
  397 |         // 4. Navigate to procedures and search
  398 |         await proceduresPage.navigateToProcedures();
  399 |         await proceduresPage.searchProcedure(procData.name);
  400 |         const row = proceduresPage.tableBody.locator('tr', { hasText: procData.name }).first();
  401 |         await expect(row).toBeVisible({ timeout: 10000 });
  402 | 
  403 |         // 5. Click 3-dots and verify Duplicate option is present
  404 |         const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').first();
  405 |         await actionButton.click();
  406 |         const dupItem = page.getByRole('button', { name: /Duplicate|Duplicar/i }).or(page.getByRole('menuitem', { name: /Duplicate|Duplicar/i })).first();
  407 |         await expect(dupItem).toBeVisible({ timeout: 5000 });
  408 | 
  409 |         // Cleanup
  410 |         await page.keyboard.press('Escape');
  411 |         await proceduresPage.deleteProcedureByNameViaApi(request, procData.name).catch(() => {});
  412 |     });
  413 | 
  414 |     test('The user has the capability to delete the procedure type "Process" @XR-2473 @OVAC-5795 @regression', async ({ proceduresPage, request }) => {
  415 |         test.slow();
  416 |         // 1-3. Create procedure via API
  417 |         const procData = DataGenerator.randomProcedureData();
  418 |         await proceduresPage.createProcedureViaApi(request, {
  419 |             title: procData.name,
  420 |             description: procData.description,
  421 |             companyId: envConfig.defaults.companyId,
  422 |         });
  423 | 
```