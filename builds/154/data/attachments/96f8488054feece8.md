# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> For the procedure type "Process," the "Configuration" tab should include a language menu and a checkbox labeled "It allows to request process" @OVAC-5038 @regression
- Location: tests/procedures/procedureTests.spec.ts:867:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tbody').locator('tr').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - button "" [ref=e5] [cursor=pointer]
      - generic [ref=e10]:
        - link [ref=e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=e13]:
            - generic [ref=e14]: 
            - generic [ref=e16]: Activity
        - link [ref=e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=e19]:
            - generic [ref=e20]: 
            - generic [ref=e22]: Appointments
        - link [ref=e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=e25]:
            - generic [ref=e26]: 
            - generic [ref=e28]: Processes
        - link [ref=e30] [cursor=pointer]:
          - /url: ""
          - button " Procedures" [ref=e31]:
            - generic [ref=e32]: 
            - generic [ref=e34]: Procedures
        - link [ref=e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=e37]:
            - generic [ref=e38]: 
            - generic [ref=e40]: Templates
        - link [ref=e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=e43]:
            - generic [ref=e44]: 
            - generic [ref=e46]: Documents
        - link [ref=e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=e49]:
            - generic [ref=e50]: 
            - generic [ref=e52]: Entities
        - link [ref=e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=e55]:
            - generic [ref=e56]: 
            - generic [ref=e58]: Users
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
                - img "Logo Virtual Citizen Service Office" [ref=e89]
                - generic [ref=e90]: 
      - generic [ref=e92]:
        - generic [ref=e95]:
          - generic [ref=e96]:
            - generic [ref=e98]:
              - generic [ref=e102]:
                - generic [ref=e103] [cursor=pointer]:
                  - generic [ref=e104]: All
                  - combobox "Entity": All
                  - generic [ref=e105]: Entity
                - group [aria-hidden]
              - generic [ref=e111]:
                - generic [ref=e112] [cursor=pointer]:
                  - generic [ref=e113]: All status
                  - combobox "Status": All status
                  - generic [ref=e114]: Status
                - group [aria-hidden]
              - generic [ref=e120]:
                - generic [ref=e121] [cursor=pointer]:
                  - generic [ref=e122]: Process
                  - combobox "Types" [active]: Process
                  - generic [ref=e123]: Types
                - group [aria-hidden]
              - generic [ref=e129]:
                - generic [ref=e130] [cursor=pointer]:
                  - generic [ref=e131]: All
                  - combobox "Expiration date": All
                  - generic [ref=e132]: Expiration date
                - group [aria-hidden]
            - generic [ref=e135]:
              - generic [ref=e139]:
                - button "Search" [ref=e141] [cursor=pointer]:
                  - generic [ref=e142]: 
                - textbox "Search by participant or record" [ref=e143]:
                  - /placeholder: Search for procedures
              - button "List view" [ref=e144] [cursor=pointer]:
                - generic [aria-hidden] [ref=e145]: 
              - button "Select procedures" [ref=e147] [cursor=pointer]:
                - generic [aria-hidden] [ref=e148]: 
              - button "Help" [ref=e149] [cursor=pointer]:
                - generic [aria-hidden] [ref=e150]: 
          - generic [ref=e153]:
            - generic [ref=e154]:
              - generic [ref=e155]:
                - generic [ref=e156]:
                  - heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=2] [ref=e157]
                  - generic [ref=e158]:
                    - generic [ref=e159] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e162]: 
                      - generic [ref=e163]:
                        - generic [ref=e164]:
                          - generic [ref=e165]:
                            - paragraph [ref=e166]: Process
                            - generic [ref=e167]: 24proc
                          - button "More actions" [ref=e170]:
                            - generic [aria-hidden] [ref=e172]: 
                        - generic [ref=e173]:
                          - generic [ref=e174]:
                            - generic [ref=e175]: 
                            - generic [ref=e176]:
                              - text: 31/07/2026
                              - generic [ref=e177]: (Expired)
                          - generic [ref=e180]:
                            - generic [aria-hidden] [ref=e181]: 
                            - text: Published
                    - generic [ref=e184] [cursor=pointer]:
                      - generic [ref=e185]:
                        - generic [ref=e186]:
                          - paragraph [ref=e187]: Process
                          - generic [ref=e188]: 26.9 PROCESS
                        - button "More actions" [ref=e191]:
                          - generic [aria-hidden] [ref=e193]: 
                      - generic [ref=e194]:
                        - generic [ref=e195]:
                          - generic [ref=e196]: 
                          - generic [ref=e197]: Indefinite
                        - generic [ref=e201]:
                          - generic [aria-hidden] [ref=e202]: 
                          - text: Published
                    - generic [ref=e205] [cursor=pointer]:
                      - generic [ref=e206]:
                        - generic [ref=e207]:
                          - paragraph [ref=e208]: Process
                          - generic [ref=e209]: 26.9 PROCESS
                        - button "More actions" [ref=e212]:
                          - generic [aria-hidden] [ref=e214]: 
                      - generic [ref=e215]:
                        - generic [ref=e216]:
                          - generic [ref=e217]: 
                          - generic [ref=e218]:
                            - text: 30/08/2026
                            - generic [ref=e219]: (Expired)
                        - generic [ref=e222]:
                          - generic [aria-hidden] [ref=e223]: 
                          - text: Published
                    - generic [ref=e224] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e227]: 
                      - generic [ref=e228]:
                        - generic [ref=e229]:
                          - generic [ref=e230]:
                            - paragraph [ref=e231]: Process
                            - generic [ref=e232]: aadsdasd
                          - button "More actions" [ref=e235]:
                            - generic [aria-hidden] [ref=e237]: 
                        - generic [ref=e238]:
                          - generic [ref=e239]:
                            - generic [ref=e240]: 
                            - generic [ref=e241]: Indefinite
                          - generic [ref=e245]:
                            - generic [aria-hidden] [ref=e246]: 
                            - text: Draft
                    - generic [ref=e249] [cursor=pointer]:
                      - generic [ref=e250]:
                        - generic [ref=e251]:
                          - paragraph [ref=e252]: Process
                          - generic [ref=e253]: Ammar - Required non required
                        - button "More actions" [ref=e256]:
                          - generic [aria-hidden] [ref=e258]: 
                      - generic [ref=e259]:
                        - generic [ref=e260]:
                          - generic [ref=e261]: 
                          - generic [ref=e262]: Indefinite
                        - generic [ref=e266]:
                          - generic [aria-hidden] [ref=e267]: 
                          - text: Draft
                    - generic [ref=e268] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e271]: 
                      - generic [ref=e272]:
                        - generic [ref=e273]:
                          - generic [ref=e274]:
                            - paragraph [ref=e275]: Process
                            - generic [ref=e276]: AMMAR TEST
                          - button "More actions" [ref=e279]:
                            - generic [aria-hidden] [ref=e281]: 
                        - generic [ref=e282]:
                          - generic [ref=e283]:
                            - generic [ref=e284]: 
                            - generic [ref=e285]: Indefinite
                          - generic [ref=e289]:
                            - generic [aria-hidden] [ref=e290]: 
                            - text: Published
                    - generic [ref=e291] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e294]: 
                      - generic [ref=e295]:
                        - generic [ref=e296]:
                          - generic [ref=e297]:
                            - paragraph [ref=e298]: Process
                            - generic [ref=e299]: Automation Procedure 277553
                          - button "More actions" [ref=e302]:
                            - generic [aria-hidden] [ref=e304]: 
                        - generic [ref=e305]:
                          - generic [ref=e306]:
                            - generic [ref=e307]: 
                            - generic [ref=e308]: Indefinite
                          - generic [ref=e312]:
                            - generic [aria-hidden] [ref=e313]: 
                            - text: Draft
                    - generic [ref=e314] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e317]: 
                      - generic [ref=e318]:
                        - generic [ref=e319]:
                          - generic [ref=e320]:
                            - paragraph [ref=e321]: Process
                            - generic [ref=e322]: Automation Procedure 377667
                          - button "More actions" [ref=e325]:
                            - generic [aria-hidden] [ref=e327]: 
                        - generic [ref=e328]:
                          - generic [ref=e329]:
                            - generic [ref=e330]: 
                            - generic [ref=e331]: Indefinite
                          - generic [ref=e335]:
                            - generic [aria-hidden] [ref=e336]: 
                            - text: Published
                    - generic [ref=e337] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e340]: 
                      - generic [ref=e341]:
                        - generic [ref=e342]:
                          - generic [ref=e343]:
                            - paragraph [ref=e344]: Process
                            - generic [ref=e345]: Automation Procedure 408392
                          - button "More actions" [ref=e348]:
                            - generic [aria-hidden] [ref=e350]: 
                        - generic [ref=e351]:
                          - generic [ref=e352]:
                            - generic [ref=e353]: 
                            - generic [ref=e354]: Indefinite
                          - generic [ref=e358]:
                            - generic [aria-hidden] [ref=e359]: 
                            - text: Draft
                    - generic [ref=e360] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e363]: 
                      - generic [ref=e364]:
                        - generic [ref=e365]:
                          - generic [ref=e366]:
                            - paragraph [ref=e367]: Process
                            - generic [ref=e368]: Automation Procedure 674953
                          - button "More actions" [ref=e371]:
                            - generic [aria-hidden] [ref=e373]: 
                        - generic [ref=e374]:
                          - generic [ref=e375]:
                            - generic [ref=e376]: 
                            - generic [ref=e377]: Indefinite
                          - generic [ref=e381]:
                            - generic [aria-hidden] [ref=e382]: 
                            - text: Published
                    - generic [ref=e383] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e386]: 
                      - generic [ref=e387]:
                        - generic [ref=e388]:
                          - generic [ref=e389]:
                            - paragraph [ref=e390]: Process
                            - generic [ref=e391]: Automation Procedure 703421
                          - button "More actions" [ref=e394]:
                            - generic [aria-hidden] [ref=e396]: 
                        - generic [ref=e397]:
                          - generic [ref=e398]:
                            - generic [ref=e399]: 
                            - generic [ref=e400]: Indefinite
                          - generic [ref=e404]:
                            - generic [aria-hidden] [ref=e405]: 
                            - text: Published
                    - generic [ref=e406] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e409]: 
                      - generic [ref=e410]:
                        - generic [ref=e411]:
                          - generic [ref=e412]:
                            - paragraph [ref=e413]: Process
                            - generic [ref=e414]: Automation Procedure 971695
                          - button "More actions" [ref=e417]:
                            - generic [aria-hidden] [ref=e419]: 
                        - generic [ref=e420]:
                          - generic [ref=e421]:
                            - generic [ref=e422]: 
                            - generic [ref=e423]: Indefinite
                          - generic [ref=e427]:
                            - generic [aria-hidden] [ref=e428]: 
                            - text: Published
                    - generic [ref=e429] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e432]: 
                      - generic [ref=e433]:
                        - generic [ref=e434]:
                          - generic [ref=e435]:
                            - paragraph [ref=e436]: Process
                            - generic [ref=e437]: dada
                          - button "More actions" [ref=e440]:
                            - generic [aria-hidden] [ref=e442]: 
                        - generic [ref=e443]:
                          - generic [ref=e444]:
                            - generic [ref=e445]: 
                            - generic [ref=e446]: Indefinite
                          - generic [ref=e450]:
                            - generic [aria-hidden] [ref=e451]: 
                            - text: Draft
                    - generic [ref=e452] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e455]: 
                      - generic [ref=e456]:
                        - generic [ref=e457]:
                          - generic [ref=e458]:
                            - paragraph [ref=e459]: Process
                            - generic [ref=e460]: Dino Merlin - Process Lazni hadzija Moja mala zidovko
                          - button "More actions" [ref=e463]:
                            - generic [aria-hidden] [ref=e465]: 
                        - generic [ref=e466]:
                          - generic [ref=e467]:
                            - generic [ref=e468]: 
                            - generic [ref=e469]: 26/11/2027
                          - generic [ref=e472]:
                            - generic [aria-hidden] [ref=e473]: 
                            - text: Published
                    - generic [ref=e474] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e477]: 
                      - generic [ref=e478]:
                        - generic [ref=e479]:
                          - generic [ref=e480]:
                            - paragraph [ref=e481]: Process
                            - generic [ref=e482]: DVA ENTITETA PROCES
                          - button "More actions" [ref=e485]:
                            - generic [aria-hidden] [ref=e487]: 
                        - generic [ref=e488]:
                          - generic [ref=e489]:
                            - generic [ref=e490]: 
                            - generic [ref=e491]: Indefinite
                          - generic [ref=e495]:
                            - generic [aria-hidden] [ref=e496]: 
                            - text: Published
                    - generic [ref=e497] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e500]: 
                      - generic [ref=e501]:
                        - generic [ref=e502]:
                          - generic [ref=e503]:
                            - paragraph [ref=e504]: Process
                            - generic [ref=e505]: Formulario con IA
                          - button "More actions" [ref=e508]:
                            - generic [aria-hidden] [ref=e510]: 
                        - generic [ref=e511]:
                          - generic [ref=e512]:
                            - generic [ref=e513]: 
                            - generic [ref=e514]: Indefinite
                          - generic [ref=e518]:
                            - generic [aria-hidden] [ref=e519]: 
                            - text: Published
                    - generic [ref=e520] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e523]: 
                      - generic [ref=e524]:
                        - generic [ref=e525]:
                          - generic [ref=e526]:
                            - paragraph [ref=e527]: Process
                            - generic [ref=e528]: Gestión 8.0 de Jubilación Anticipada
                          - button "More actions" [ref=e531]:
                            - generic [aria-hidden] [ref=e533]: 
                        - generic [ref=e534]:
                          - generic [ref=e535]:
                            - generic [ref=e536]: 
                            - generic [ref=e537]: Indefinite
                          - generic [ref=e541]:
                            - generic [aria-hidden] [ref=e542]: 
                            - text: Draft
                    - generic [ref=e543] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e546]: 
                      - generic [ref=e547]:
                        - generic [ref=e548]:
                          - generic [ref=e549]:
                            - paragraph [ref=e550]: Process
                            - generic [ref=e551]: Gestión con documentos
                          - button "More actions" [ref=e554]:
                            - generic [aria-hidden] [ref=e556]: 
                        - generic [ref=e557]:
                          - generic [ref=e558]:
                            - generic [ref=e559]: 
                            - generic [ref=e560]: Indefinite
                          - generic [ref=e564]:
                            - generic [aria-hidden] [ref=e565]: 
                            - text: Published
                    - generic [ref=e566] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e569]: 
                      - generic [ref=e570]:
                        - generic [ref=e571]:
                          - generic [ref=e572]:
                            - paragraph [ref=e573]: Process
                            - generic [ref=e574]: Gestión IA Iñaki
                          - button "More actions" [ref=e577]:
                            - generic [aria-hidden] [ref=e579]: 
                        - generic [ref=e580]:
                          - generic [ref=e581]:
                            - generic [ref=e582]: 
                            - generic [ref=e583]: Indefinite
                          - generic [ref=e587]:
                            - generic [aria-hidden] [ref=e588]: 
                            - text: Published
                    - generic [ref=e589] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e592]: 
                      - generic [ref=e593]:
                        - generic [ref=e594]:
                          - generic [ref=e595]:
                            - paragraph [ref=e596]: Process
                            - generic [ref=e597]: Gestión Iñaki
                          - button "More actions" [ref=e600]:
                            - generic [aria-hidden] [ref=e602]: 
                        - generic [ref=e603]:
                          - generic [ref=e604]:
                            - generic [ref=e605]: 
                            - generic [ref=e606]: Indefinite
                          - generic [ref=e610]:
                            - generic [aria-hidden] [ref=e611]: 
                            - text: Published
                    - generic [ref=e612] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e615]: 
                      - generic [ref=e616]:
                        - generic [ref=e617]:
                          - generic [ref=e618]:
                            - paragraph [ref=e619]: Process
                            - generic [ref=e620]: Gestión Iñaki lineal
                          - button "More actions" [ref=e623]:
                            - generic [aria-hidden] [ref=e625]: 
                        - generic [ref=e626]:
                          - generic [ref=e627]:
                            - generic [ref=e628]: 
                            - generic [ref=e629]: Indefinite
                          - generic [ref=e633]:
                            - generic [aria-hidden] [ref=e634]: 
                            - text: Published
                    - generic [ref=e635] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e638]: 
                      - generic [ref=e639]:
                        - generic [ref=e640]:
                          - generic [ref=e641]:
                            - paragraph [ref=e642]: Process
                            - generic [ref=e643]: Gestión Iñaki un paso
                          - button "More actions" [ref=e646]:
                            - generic [aria-hidden] [ref=e648]: 
                        - generic [ref=e649]:
                          - generic [ref=e650]:
                            - generic [ref=e651]: 
                            - generic [ref=e652]: Indefinite
                          - generic [ref=e656]:
                            - generic [aria-hidden] [ref=e657]: 
                            - text: Published
                    - generic [ref=e658] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e661]: 
                      - generic [ref=e662]:
                        - generic [ref=e663]:
                          - generic [ref=e664]:
                            - paragraph [ref=e665]: Process
                            - generic [ref=e666]: gestion jaime
                          - button "More actions" [ref=e669]:
                            - generic [aria-hidden] [ref=e671]: 
                        - generic [ref=e672]:
                          - generic [ref=e673]:
                            - generic [ref=e674]: 
                            - generic [ref=e675]: Indefinite
                          - generic [ref=e679]:
                            - generic [aria-hidden] [ref=e680]: 
                            - text: Published
                    - generic [ref=e681] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e684]: 
                      - generic [ref=e685]:
                        - generic [ref=e686]:
                          - generic [ref=e687]:
                            - paragraph [ref=e688]: Process
                            - generic [ref=e689]: Jubilación de Patricia
                          - button "More actions" [ref=e692]:
                            - generic [aria-hidden] [ref=e694]: 
                        - generic [ref=e695]:
                          - generic [ref=e696]:
                            - generic [ref=e697]: 
                            - generic [ref=e698]: Indefinite
                          - generic [ref=e702]:
                            - generic [aria-hidden] [ref=e703]: 
                            - text: Published
                    - generic [ref=e704] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e707]: 
                      - generic [ref=e708]:
                        - generic [ref=e709]:
                          - generic [ref=e710]:
                            - paragraph [ref=e711]: Process
                            - generic [ref=e712]: Jubilación de Patricia - Parte II
                          - button "More actions" [ref=e715]:
                            - generic [aria-hidden] [ref=e717]: 
                        - generic [ref=e718]:
                          - generic [ref=e719]:
                            - generic [ref=e720]: 
                            - generic [ref=e721]: Indefinite
                          - generic [ref=e725]:
                            - generic [aria-hidden] [ref=e726]: 
                            - text: Published
                    - generic [ref=e727] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e730]: 
                      - generic [ref=e731]:
                        - generic [ref=e732]:
                          - generic [ref=e733]:
                            - paragraph [ref=e734]: Process
                            - generic [ref=e735]: new proc 29.9
                          - button "More actions" [ref=e738]:
                            - generic [aria-hidden] [ref=e740]: 
                        - generic [ref=e741]:
                          - generic [ref=e742]:
                            - generic [ref=e743]: 
                            - generic [ref=e744]: Indefinite
                          - generic [ref=e748]:
                            - generic [aria-hidden] [ref=e749]: 
                            - text: Published
                    - generic [ref=e750] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e753]: 
                      - generic [ref=e754]:
                        - generic [ref=e755]:
                          - generic [ref=e756]:
                            - paragraph [ref=e757]: Process
                            - generic [ref=e758]: new procedure process type dzenan
                          - button "More actions" [ref=e761]:
                            - generic [aria-hidden] [ref=e763]: 
                        - generic [ref=e764]:
                          - generic [ref=e765]:
                            - generic [ref=e766]: 
                            - generic [ref=e767]: Indefinite
                          - generic [ref=e771]:
                            - generic [aria-hidden] [ref=e772]: 
                            - text: Published
                    - generic [ref=e773] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e776]: 
                      - generic [ref=e777]:
                        - generic [ref=e778]:
                          - generic [ref=e779]:
                            - paragraph [ref=e780]: Process
                            - generic [ref=e781]: new process 23 decembar 2025
                          - button "More actions" [ref=e784]:
                            - generic [aria-hidden] [ref=e786]: 
                        - generic [ref=e787]:
                          - generic [ref=e788]:
                            - generic [ref=e789]: 
                            - generic [ref=e790]:
                              - text: 02/01/2026
                              - generic [ref=e791]: (Expired)
                          - generic [ref=e794]:
                            - generic [aria-hidden] [ref=e795]: 
                            - text: Published
                    - generic [ref=e796] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e799]: 
                      - generic [ref=e800]:
                        - generic [ref=e801]:
                          - generic [ref=e802]:
                            - paragraph [ref=e803]: Process
                            - generic [ref=e804]: New Process procedure
                          - button "More actions" [ref=e807]:
                            - generic [aria-hidden] [ref=e809]: 
                        - generic [ref=e810]:
                          - generic [ref=e811]:
                            - generic [ref=e812]: 
                            - generic [ref=e813]: Indefinite
                          - generic [ref=e817]:
                            - generic [aria-hidden] [ref=e818]: 
                            - text: Published
                    - generic [ref=e819] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e822]: 
                      - generic [ref=e823]:
                        - generic [ref=e824]:
                          - generic [ref=e825]:
                            - paragraph [ref=e826]: Process
                            - generic [ref=e827]: new process procedure Dzenan REG
                          - button "More actions" [ref=e830]:
                            - generic [aria-hidden] [ref=e832]: 
                        - generic [ref=e833]:
                          - generic [ref=e834]:
                            - generic [ref=e835]: 
                            - generic [ref=e836]: 31/05/2027
                          - generic [ref=e839]:
                            - generic [aria-hidden] [ref=e840]: 
                            - text: Published
                    - generic [ref=e841] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e844]: 
                      - generic [ref=e845]:
                        - generic [ref=e846]:
                          - generic [ref=e847]:
                            - paragraph [ref=e848]: Process
                            - generic [ref=e849]: process
                          - button "More actions" [ref=e852]:
                            - generic [aria-hidden] [ref=e854]: 
                        - generic [ref=e855]:
                          - generic [ref=e856]:
                            - generic [ref=e857]: 
                            - generic [ref=e858]: Indefinite
                          - generic [ref=e862]:
                            - generic [aria-hidden] [ref=e863]: 
                            - text: Draft
                    - generic [ref=e864] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e867]: 
                      - generic [ref=e868]:
                        - generic [ref=e869]:
                          - generic [ref=e870]:
                            - paragraph [ref=e871]: Process
                            - generic [ref=e872]: Process 1
                          - button "More actions" [ref=e875]:
                            - generic [aria-hidden] [ref=e877]: 
                        - generic [ref=e878]:
                          - generic [ref=e879]:
                            - generic [ref=e880]: 
                            - generic [ref=e881]:
                              - text: 31/05/2025
                              - generic [ref=e882]: (Expired)
                          - generic [ref=e885]:
                            - generic [aria-hidden] [ref=e886]: 
                            - text: Published
                    - generic [ref=e887] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e890]: 
                      - generic [ref=e891]:
                        - generic [ref=e892]:
                          - generic [ref=e893]:
                            - paragraph [ref=e894]: Process
                            - generic [ref=e895]: PROCESS 7 MART
                          - button "More actions" [ref=e898]:
                            - generic [aria-hidden] [ref=e900]: 
                        - generic [ref=e901]:
                          - generic [ref=e902]:
                            - generic [ref=e903]: 
                            - generic [ref=e904]: Indefinite
                          - generic [ref=e908]:
                            - generic [aria-hidden] [ref=e909]: 
                            - text: Published
                    - generic [ref=e910] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e913]: 
                      - generic [ref=e914]:
                        - generic [ref=e915]:
                          - generic [ref=e916]:
                            - paragraph [ref=e917]: Process
                            - generic [ref=e918]: Process Faruk DIA
                          - button "More actions" [ref=e921]:
                            - generic [aria-hidden] [ref=e923]: 
                        - generic [ref=e924]:
                          - generic [ref=e925]:
                            - generic [ref=e926]: 
                            - generic [ref=e927]: Indefinite
                          - generic [ref=e931]:
                            - generic [aria-hidden] [ref=e932]: 
                            - text: Published
                    - generic [ref=e933] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e936]: 
                      - generic [ref=e937]:
                        - generic [ref=e938]:
                          - generic [ref=e939]:
                            - paragraph [ref=e940]: Process
                            - generic [ref=e941]: process new septemebr 17
                          - button "More actions" [ref=e944]:
                            - generic [aria-hidden] [ref=e946]: 
                        - generic [ref=e947]:
                          - generic [ref=e948]:
                            - generic [ref=e949]: 
                            - generic [ref=e950]: Indefinite
                          - generic [ref=e954]:
                            - generic [aria-hidden] [ref=e955]: 
                            - text: Published
                    - generic [ref=e956] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e959]: 
                      - generic [ref=e960]:
                        - generic [ref=e961]:
                          - generic [ref=e962]:
                            - paragraph [ref=e963]: Process
                            - generic [ref=e964]: Process PROC 12.4
                          - button "More actions" [ref=e967]:
                            - generic [aria-hidden] [ref=e969]: 
                        - generic [ref=e970]:
                          - generic [ref=e971]:
                            - generic [ref=e972]: 
                            - generic [ref=e973]: Indefinite
                          - generic [ref=e977]:
                            - generic [aria-hidden] [ref=e978]: 
                            - text: Published
                    - generic [ref=e979] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e982]: 
                      - generic [ref=e983]:
                        - generic [ref=e984]:
                          - generic [ref=e985]:
                            - paragraph [ref=e986]: Process
                            - generic [ref=e987]: Process procedure
                          - button "More actions" [ref=e990]:
                            - generic [aria-hidden] [ref=e992]: 
                        - generic [ref=e993]:
                          - generic [ref=e994]:
                            - generic [ref=e995]: 
                            - generic [ref=e996]: Indefinite
                          - generic [ref=e1000]:
                            - generic [aria-hidden] [ref=e1001]: 
                            - text: Draft
                    - generic [ref=e1002] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1005]: 
                      - generic [ref=e1006]:
                        - generic [ref=e1007]:
                          - generic [ref=e1008]:
                            - paragraph [ref=e1009]: Process
                            - generic [ref=e1010]: process procedure 12 mar 2025
                          - button "More actions" [ref=e1013]:
                            - generic [aria-hidden] [ref=e1015]: 
                        - generic [ref=e1016]:
                          - generic [ref=e1017]:
                            - generic [ref=e1018]: 
                            - generic [ref=e1019]: Indefinite
                          - generic [ref=e1023]:
                            - generic [aria-hidden] [ref=e1024]: 
                            - text: Published
                    - generic [ref=e1025] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1028]: 
                      - generic [ref=e1029]:
                        - generic [ref=e1030]:
                          - generic [ref=e1031]:
                            - paragraph [ref=e1032]: Process
                            - generic [ref=e1033]: prococococ
                          - button "More actions" [ref=e1036]:
                            - generic [aria-hidden] [ref=e1038]: 
                        - generic [ref=e1039]:
                          - generic [ref=e1040]:
                            - generic [ref=e1041]: 
                            - generic [ref=e1042]: Indefinite
                          - generic [ref=e1046]:
                            - generic [aria-hidden] [ref=e1047]: 
                            - text: Published
                    - generic [ref=e1048] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1051]: 
                      - generic [ref=e1052]:
                        - generic [ref=e1053]:
                          - generic [ref=e1054]:
                            - paragraph [ref=e1055]: Process
                            - generic [ref=e1056]: procproc
                          - button "More actions" [ref=e1059]:
                            - generic [aria-hidden] [ref=e1061]: 
                        - generic [ref=e1062]:
                          - generic [ref=e1063]:
                            - generic [ref=e1064]: 
                            - generic [ref=e1065]: Indefinite
                          - generic [ref=e1069]:
                            - generic [aria-hidden] [ref=e1070]: 
                            - text: Draft
                    - generic [ref=e1071] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1074]: 
                      - generic [ref=e1075]:
                        - generic [ref=e1076]:
                          - generic [ref=e1077]:
                            - paragraph [ref=e1078]: Process
                            - generic [ref=e1079]: QA-TEST participant process steps 261203-233931
                          - button "More actions" [ref=e1082]:
                            - generic [aria-hidden] [ref=e1084]: 
                        - generic [ref=e1085]:
                          - generic [ref=e1086]:
                            - generic [ref=e1087]: 
                            - generic [ref=e1088]: Indefinite
                          - generic [ref=e1092]:
                            - generic [aria-hidden] [ref=e1093]: 
                            - text: Published
                    - generic [ref=e1094] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1097]: 
                      - generic [ref=e1098]:
                        - generic [ref=e1099]:
                          - generic [ref=e1100]:
                            - paragraph [ref=e1101]: Process
                            - generic [ref=e1102]: QA-TEST participant process steps 261203-234026
                          - button "More actions" [ref=e1105]:
                            - generic [aria-hidden] [ref=e1107]: 
                        - generic [ref=e1108]:
                          - generic [ref=e1109]:
                            - generic [ref=e1110]: 
                            - generic [ref=e1111]: Indefinite
                          - generic [ref=e1115]:
                            - generic [aria-hidden] [ref=e1116]: 
                            - text: Published
                    - generic [ref=e1117] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1120]: 
                      - generic [ref=e1121]:
                        - generic [ref=e1122]:
                          - generic [ref=e1123]:
                            - paragraph [ref=e1124]: Process
                            - generic [ref=e1125]: QA-TEST participant process steps 261203-234118
                          - button "More actions" [ref=e1128]:
                            - generic [aria-hidden] [ref=e1130]: 
                        - generic [ref=e1131]:
                          - generic [ref=e1132]:
                            - generic [ref=e1133]: 
                            - generic [ref=e1134]: Indefinite
                          - generic [ref=e1138]:
                            - generic [aria-hidden] [ref=e1139]: 
                            - text: Published
                    - generic [ref=e1140] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1143]: 
                      - generic [ref=e1144]:
                        - generic [ref=e1145]:
                          - generic [ref=e1146]:
                            - paragraph [ref=e1147]: Process
                            - generic [ref=e1148]: QA-TEST participant process steps 261203-234236
                          - button "More actions" [ref=e1151]:
                            - generic [aria-hidden] [ref=e1153]: 
                        - generic [ref=e1154]:
                          - generic [ref=e1155]:
                            - generic [ref=e1156]: 
                            - generic [ref=e1157]: Indefinite
                          - generic [ref=e1161]:
                            - generic [aria-hidden] [ref=e1162]: 
                            - text: Published
                    - generic [ref=e1163] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1166]: 
                      - generic [ref=e1167]:
                        - generic [ref=e1168]:
                          - generic [ref=e1169]:
                            - paragraph [ref=e1170]: Process
                            - generic [ref=e1171]: QA-TEST participant process steps 261203-234540
                          - button "More actions" [ref=e1174]:
                            - generic [aria-hidden] [ref=e1176]: 
                        - generic [ref=e1177]:
                          - generic [ref=e1178]:
                            - generic [ref=e1179]: 
                            - generic [ref=e1180]: Indefinite
                          - generic [ref=e1184]:
                            - generic [aria-hidden] [ref=e1185]: 
                            - text: Published
                    - generic [ref=e1186] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1189]: 
                      - generic [ref=e1190]:
                        - generic [ref=e1191]:
                          - generic [ref=e1192]:
                            - paragraph [ref=e1193]: Process
                            - generic [ref=e1194]: QA-TEST participant process steps 261203-234812
                          - button "More actions" [ref=e1197]:
                            - generic [aria-hidden] [ref=e1199]: 
                        - generic [ref=e1200]:
                          - generic [ref=e1201]:
                            - generic [ref=e1202]: 
                            - generic [ref=e1203]: Indefinite
                          - generic [ref=e1207]:
                            - generic [aria-hidden] [ref=e1208]: 
                            - text: Published
                    - generic [ref=e1209] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1212]: 
                      - generic [ref=e1213]:
                        - generic [ref=e1214]:
                          - generic [ref=e1215]:
                            - paragraph [ref=e1216]: Process
                            - generic [ref=e1217]: QA-TEST participant process steps 261203-235104
                          - button "More actions" [ref=e1220]:
                            - generic [aria-hidden] [ref=e1222]: 
                        - generic [ref=e1223]:
                          - generic [ref=e1224]:
                            - generic [ref=e1225]: 
                            - generic [ref=e1226]: Indefinite
                          - generic [ref=e1230]:
                            - generic [aria-hidden] [ref=e1231]: 
                            - text: Published
                    - generic [ref=e1232] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1235]: 
                      - generic [ref=e1236]:
                        - generic [ref=e1237]:
                          - generic [ref=e1238]:
                            - paragraph [ref=e1239]: Process
                            - generic [ref=e1240]: QA-TEST participant process steps 261203-235341
                          - button "More actions" [ref=e1243]:
                            - generic [aria-hidden] [ref=e1245]: 
                        - generic [ref=e1246]:
                          - generic [ref=e1247]:
                            - generic [ref=e1248]: 
                            - generic [ref=e1249]: Indefinite
                          - generic [ref=e1253]:
                            - generic [aria-hidden] [ref=e1254]: 
                            - text: Published
                    - generic [ref=e1255] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1258]: 
                      - generic [ref=e1259]:
                        - generic [ref=e1260]:
                          - generic [ref=e1261]:
                            - paragraph [ref=e1262]: Process
                            - generic [ref=e1263]: QA-TEST participant process steps 261204-000617
                          - button "More actions" [ref=e1266]:
                            - generic [aria-hidden] [ref=e1268]: 
                        - generic [ref=e1269]:
                          - generic [ref=e1270]:
                            - generic [ref=e1271]: 
                            - generic [ref=e1272]: Indefinite
                          - generic [ref=e1276]:
                            - generic [aria-hidden] [ref=e1277]: 
                            - text: Published
                    - generic [ref=e1278] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1281]: 
                      - generic [ref=e1282]:
                        - generic [ref=e1283]:
                          - generic [ref=e1284]:
                            - paragraph [ref=e1285]: Process
                            - generic [ref=e1286]: QA-TEST participant process steps 261204-002058
                          - button "More actions" [ref=e1289]:
                            - generic [aria-hidden] [ref=e1291]: 
                        - generic [ref=e1292]:
                          - generic [ref=e1293]:
                            - generic [ref=e1294]: 
                            - generic [ref=e1295]: Indefinite
                          - generic [ref=e1299]:
                            - generic [aria-hidden] [ref=e1300]: 
                            - text: Published
                    - generic [ref=e1301] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1304]: 
                      - generic [ref=e1305]:
                        - generic [ref=e1306]:
                          - generic [ref=e1307]:
                            - paragraph [ref=e1308]: Process
                            - generic [ref=e1309]: QA-TEST participant process steps 261204-003603
                          - button "More actions" [ref=e1312]:
                            - generic [aria-hidden] [ref=e1314]: 
                        - generic [ref=e1315]:
                          - generic [ref=e1316]:
                            - generic [ref=e1317]: 
                            - generic [ref=e1318]: Indefinite
                          - generic [ref=e1322]:
                            - generic [aria-hidden] [ref=e1323]: 
                            - text: Published
                    - generic [ref=e1324] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1327]: 
                      - generic [ref=e1328]:
                        - generic [ref=e1329]:
                          - generic [ref=e1330]:
                            - paragraph [ref=e1331]: Process
                            - generic [ref=e1332]: QA-TEST participant process steps 261204-055931
                          - button "More actions" [ref=e1335]:
                            - generic [aria-hidden] [ref=e1337]: 
                        - generic [ref=e1338]:
                          - generic [ref=e1339]:
                            - generic [ref=e1340]: 
                            - generic [ref=e1341]: Indefinite
                          - generic [ref=e1345]:
                            - generic [aria-hidden] [ref=e1346]: 
                            - text: Published
                    - generic [ref=e1347] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1350]: 
                      - generic [ref=e1351]:
                        - generic [ref=e1352]:
                          - generic [ref=e1353]:
                            - paragraph [ref=e1354]: Process
                            - generic [ref=e1355]: QA-TEST participant process steps 261205-192538
                          - button "More actions" [ref=e1358]:
                            - generic [aria-hidden] [ref=e1360]: 
                        - generic [ref=e1361]:
                          - generic [ref=e1362]:
                            - generic [ref=e1363]: 
                            - generic [ref=e1364]: Indefinite
                          - generic [ref=e1368]:
                            - generic [aria-hidden] [ref=e1369]: 
                            - text: Published
                    - generic [ref=e1370] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1373]: 
                      - generic [ref=e1374]:
                        - generic [ref=e1375]:
                          - generic [ref=e1376]:
                            - paragraph [ref=e1377]: Process
                            - generic [ref=e1378]: QA-TEST participant process steps 261210-055639
                          - button "More actions" [ref=e1381]:
                            - generic [aria-hidden] [ref=e1383]: 
                        - generic [ref=e1384]:
                          - generic [ref=e1385]:
                            - generic [ref=e1386]: 
                            - generic [ref=e1387]: Indefinite
                          - generic [ref=e1391]:
                            - generic [aria-hidden] [ref=e1392]: 
                            - text: Published
                    - generic [ref=e1393] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1396]: 
                      - generic [ref=e1397]:
                        - generic [ref=e1398]:
                          - generic [ref=e1399]:
                            - paragraph [ref=e1400]: Process
                            - generic [ref=e1401]: QA-TEST participant process steps 57660
                          - button "More actions" [ref=e1404]:
                            - generic [aria-hidden] [ref=e1406]: 
                        - generic [ref=e1407]:
                          - generic [ref=e1408]:
                            - generic [ref=e1409]: 
                            - generic [ref=e1410]: Indefinite
                          - generic [ref=e1414]:
                            - generic [aria-hidden] [ref=e1415]: 
                            - text: Published
                    - generic [ref=e1416] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1419]: 
                      - generic [ref=e1420]:
                        - generic [ref=e1421]:
                          - generic [ref=e1422]:
                            - paragraph [ref=e1423]: Process
                            - generic [ref=e1424]: QA-TEST process procedure 261203-202432
                          - button "More actions" [ref=e1427]:
                            - generic [aria-hidden] [ref=e1429]: 
                        - generic [ref=e1430]:
                          - generic [ref=e1431]:
                            - generic [ref=e1432]: 
                            - generic [ref=e1433]: Indefinite
                          - generic [ref=e1437]:
                            - generic [aria-hidden] [ref=e1438]: 
                            - text: Published
                    - generic [ref=e1439] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1442]: 
                      - generic [ref=e1443]:
                        - generic [ref=e1444]:
                          - generic [ref=e1445]:
                            - paragraph [ref=e1446]: Process
                            - generic [ref=e1447]: s
                          - button "More actions" [ref=e1450]:
                            - generic [aria-hidden] [ref=e1452]: 
                        - generic [ref=e1453]:
                          - generic [ref=e1454]:
                            - generic [ref=e1455]: 
                            - generic [ref=e1456]: Indefinite
                          - generic [ref=e1460]:
                            - generic [aria-hidden] [ref=e1461]: 
                            - text: Published
                    - generic [ref=e1462] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1465]: 
                      - generic [ref=e1466]:
                        - generic [ref=e1467]:
                          - generic [ref=e1468]:
                            - paragraph [ref=e1469]: Process
                            - generic [ref=e1470]: sdfsdf
                          - button "More actions" [ref=e1473]:
                            - generic [aria-hidden] [ref=e1475]: 
                        - generic [ref=e1476]:
                          - generic [ref=e1477]:
                            - generic [ref=e1478]: 
                            - generic [ref=e1479]: Indefinite
                          - generic [ref=e1483]:
                            - generic [aria-hidden] [ref=e1484]: 
                            - text: Draft
                    - generic [ref=e1485] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1488]: 
                      - generic [ref=e1489]:
                        - generic [ref=e1490]:
                          - generic [ref=e1491]:
                            - paragraph [ref=e1492]: Process
                            - generic [ref=e1493]: Test con doc
                          - button "More actions" [ref=e1496]:
                            - generic [aria-hidden] [ref=e1498]: 
                        - generic [ref=e1499]:
                          - generic [ref=e1500]:
                            - generic [ref=e1501]: 
                            - generic [ref=e1502]: Indefinite
                          - generic [ref=e1506]:
                            - generic [aria-hidden] [ref=e1507]: 
                            - text: Published
                    - generic [ref=e1510] [cursor=pointer]:
                      - generic [ref=e1511]:
                        - generic [ref=e1512]:
                          - paragraph [ref=e1513]: Process
                          - generic [ref=e1514]: Testing procedure 26.10 P
                        - button "More actions" [ref=e1517]:
                          - generic [aria-hidden] [ref=e1519]: 
                      - generic [ref=e1520]:
                        - generic [ref=e1521]:
                          - generic [ref=e1522]: 
                          - generic [ref=e1523]: Indefinite
                        - generic [ref=e1527]:
                          - generic [aria-hidden] [ref=e1528]: 
                          - text: Published
                    - generic [ref=e1531] [cursor=pointer]:
                      - generic [ref=e1532]:
                        - generic [ref=e1533]:
                          - paragraph [ref=e1534]: Process
                          - generic [ref=e1535]: Testing procedure 26.10 P
                        - button "More actions" [ref=e1538]:
                          - generic [aria-hidden] [ref=e1540]: 
                      - generic [ref=e1541]:
                        - generic [ref=e1542]:
                          - generic [ref=e1543]: 
                          - generic [ref=e1544]: Indefinite
                        - generic [ref=e1548]:
                          - generic [aria-hidden] [ref=e1549]: 
                          - text: Draft
                    - generic [ref=e1550] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1553]: 
                      - generic [ref=e1554]:
                        - generic [ref=e1555]:
                          - generic [ref=e1556]:
                            - paragraph [ref=e1557]: Process
                            - generic [ref=e1558]: TEST QA
                          - button "More actions" [ref=e1561]:
                            - generic [aria-hidden] [ref=e1563]: 
                        - generic [ref=e1564]:
                          - generic [ref=e1565]:
                            - generic [ref=e1566]: 
                            - generic [ref=e1567]: Indefinite
                          - generic [ref=e1571]:
                            - generic [aria-hidden] [ref=e1572]: 
                            - text: Published
                    - generic [ref=e1573] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1576]: 
                      - generic [ref=e1577]:
                        - generic [ref=e1578]:
                          - generic [ref=e1579]:
                            - paragraph [ref=e1580]: Process
                            - generic [ref=e1581]: TEST QA MO 23.5 TEST QA MO 23.5
                          - button "More actions" [ref=e1584]:
                            - generic [aria-hidden] [ref=e1586]: 
                        - generic [ref=e1587]:
                          - generic [ref=e1588]:
                            - generic [ref=e1589]: 
                            - generic [ref=e1590]: Indefinite
                          - generic [ref=e1594]:
                            - generic [aria-hidden] [ref=e1595]: 
                            - text: Published
                    - generic [ref=e1598] [cursor=pointer]:
                      - generic [ref=e1599]:
                        - generic [ref=e1600]:
                          - paragraph [ref=e1601]: Process
                          - generic [ref=e1602]: Tramitación Telemática y Constitución de Sociedades (S.L.)
                        - button "More actions" [ref=e1605]:
                          - generic [aria-hidden] [ref=e1607]: 
                      - generic [ref=e1608]:
                        - generic [ref=e1609]:
                          - generic [ref=e1610]: 
                          - generic [ref=e1611]: 17/04/2027
                        - generic [ref=e1614]:
                          - generic [aria-hidden] [ref=e1615]: 
                          - text: Published
                    - generic [ref=e1616] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1619]: 
                      - generic [ref=e1620]:
                        - generic [ref=e1621]:
                          - generic [ref=e1622]:
                            - paragraph [ref=e1623]: Process
                            - generic [ref=e1624]: Trámite completo (Patricia)
                          - button "More actions" [ref=e1627]:
                            - generic [aria-hidden] [ref=e1629]: 
                        - generic [ref=e1630]:
                          - generic [ref=e1631]:
                            - generic [ref=e1632]: 
                            - generic [ref=e1633]: Indefinite
                          - generic [ref=e1637]:
                            - generic [aria-hidden] [ref=e1638]: 
                            - text: Published
                    - generic [ref=e1639] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1642]: 
                      - generic [ref=e1643]:
                        - generic [ref=e1644]:
                          - generic [ref=e1645]:
                            - paragraph [ref=e1646]: Process
                            - generic [ref=e1647]: USE INTERNAL GESTION
                          - button "More actions" [ref=e1650]:
                            - generic [aria-hidden] [ref=e1652]: 
                        - generic [ref=e1653]:
                          - generic [ref=e1654]:
                            - generic [ref=e1655]: 
                            - generic [ref=e1656]: Indefinite
                          - generic [ref=e1660]:
                            - generic [aria-hidden] [ref=e1661]: 
                            - text: Published
                - generic [ref=e1662]:
                  - heading "Edin Dzeko" [level=2] [ref=e1663]
                  - generic [ref=e1665] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e1668]: 
                    - generic [ref=e1669]:
                      - generic [ref=e1670]:
                        - generic [ref=e1671]:
                          - paragraph [ref=e1672]: Process
                          - generic [ref=e1673]: Procedure Process
                        - button "More actions" [ref=e1676]:
                          - generic [aria-hidden] [ref=e1678]: 
                      - generic [ref=e1679]:
                        - generic [ref=e1680]:
                          - generic [ref=e1681]: 
                          - generic [ref=e1682]: Indefinite
                        - generic [ref=e1686]:
                          - generic [aria-hidden] [ref=e1687]: 
                          - text: Published
                - generic [ref=e1688]:
                  - heading "FNMT" [level=2] [ref=e1689]
                  - generic [ref=e1691] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e1694]: 
                    - generic [ref=e1695]:
                      - generic [ref=e1696]:
                        - generic [ref=e1697]:
                          - paragraph [ref=e1698]: Process
                          - generic [ref=e1699]: gESTIÓN IÑAKI 2
                        - button "More actions" [ref=e1702]:
                          - generic [aria-hidden] [ref=e1704]: 
                      - generic [ref=e1705]:
                        - generic [ref=e1706]:
                          - generic [ref=e1707]: 
                          - generic [ref=e1708]: Indefinite
                        - generic [ref=e1712]:
                          - generic [aria-hidden] [ref=e1713]: 
                          - text: Published
              - generic "Add procedure" [ref=e1714]:
                - button "Add procedure" [ref=e1715] [cursor=pointer]:
                  - generic [aria-hidden] [ref=e1717]: 
            - generic [ref=e1719]:
              - generic [ref=e1720] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=e1721] [cursor=pointer]: Privacy policy
        - generic [ref=e1722]:
          - generic [ref=e1723]:
            - generic [ref=e1724] [cursor=pointer]: 
            - generic [ref=e1726]: 0 selected
          - generic [ref=e1729] [cursor=pointer]:
            - generic [ref=e1731]: 
            - generic [ref=e1732]: SELECT ALL
  - generic [ref=e1733]:
    - generic [ref=e1737]:
      - generic [ref=e1738]: New version OVAC 8.8
      - generic [ref=e1739]:
        - generic [ref=e1740]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e1741]: Review upgrades
    - button [ref=e1747] [cursor=pointer]
```

# Test source

```ts
  1081 |             await this.navigateToProcedures();
  1082 |             await this.searchProceduresInput.fill(procedureName);
  1083 |             await this.page.waitForTimeout(1000);
  1084 | 
  1085 |             const row = this.tableBody.locator('tr').filter({ hasText: procedureName }).first();
  1086 |             await row.waitFor({ state: 'visible', timeout: 15000 });
  1087 |             await row.click();
  1088 |             await this.page.waitForTimeout(1500);
  1089 | 
  1090 |             // Locate Schedule / Time restriction section or button
  1091 |             const addScheduleBtn = this.page.getByRole('button', { name: /Add schedule|Añadir horario|Añadir restricción|Añadir tramo/i })
  1092 |                 .or(this.page.locator('button').filter({ hasText: /Schedule|Horario|Restricción/i }))
  1093 |                 .first();
  1094 | 
  1095 |             if (await addScheduleBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  1096 |                 await addScheduleBtn.click();
  1097 |                 await this.page.waitForTimeout(1000);
  1098 | 
  1099 |                 const scheduleModal = this.page.locator('[role="dialog"], .cbx-Modal-container, .MuiDialog-root').first();
  1100 |                 await expect(scheduleModal).toBeVisible({ timeout: 10000 });
  1101 | 
  1102 |                 // Select day if checkboxes exist
  1103 |                 const dayOption = scheduleModal.locator('input[type="checkbox"], button, [role="button"]')
  1104 |                     .filter({ hasText: /Monday|Lunes|M/i }).first();
  1105 |                 if (await dayOption.isVisible({ timeout: 2000 }).catch(() => false)) {
  1106 |                     await dayOption.click({ force: true });
  1107 |                 }
  1108 | 
  1109 |                 // Save or close
  1110 |                 const saveBtn = scheduleModal.getByRole('button', { name: /Save|Guardar|Accept|Aceptar/i }).first();
  1111 |                 if (await saveBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  1112 |                     await saveBtn.click();
  1113 |                 } else {
  1114 |                     await this.page.keyboard.press('Escape');
  1115 |                 }
  1116 |                 await this.page.waitForTimeout(1000);
  1117 |             } else {
  1118 |                 // Assert schedule / restrictions section is visible in procedure details
  1119 |                 const section = this.page.locator('div, section').filter({ hasText: /Schedule|Horario|Restricci/i }).first();
  1120 |                 await expect(section).toBeVisible({ timeout: 10000 });
  1121 |             }
  1122 |         });
  1123 |     }
  1124 | 
  1125 |     /**
  1126 |      * Verifies that hovering over procedure name displays full name / tooltip (OVAC-5750).
  1127 |      */
  1128 |     async verifyHoverProcedureNameTooltip() {
  1129 |         await test.step('Hover over procedure with long name and verify full name display', async () => {
  1130 |             await this.dismissToastOrModal();
  1131 |             await this.navigateToProcedures();
  1132 | 
  1133 |             const row = this.page.locator('table tbody tr, [role="rowgroup"] [role="row"]').first();
  1134 |             await row.waitFor({ state: 'visible', timeout: 20000 });
  1135 | 
  1136 |             const nameCell = row.locator('td, [role="cell"]').first();
  1137 |             await nameCell.waitFor({ state: 'visible', timeout: 5000 });
  1138 |             const fullName = (await nameCell.innerText()).trim();
  1139 | 
  1140 |             await nameCell.hover();
  1141 |             await this.page.waitForTimeout(1000);
  1142 | 
  1143 |             // Verify tooltip appears or text is present
  1144 |             const tooltip = this.page.locator('[role="tooltip"], .MuiTooltip-popper, .cbx-tooltip');
  1145 |             if (await tooltip.isVisible({ timeout: 5000 }).catch(() => false)) {
  1146 |                 await expect(tooltip).toBeVisible();
  1147 |                 const tooltipText = await tooltip.innerText();
  1148 |                 expect(tooltipText.length).toBeGreaterThan(0);
  1149 |             } else {
  1150 |                 expect(fullName.length).toBeGreaterThan(0);
  1151 |             }
  1152 |         });
  1153 |     }
  1154 | 
  1155 |     /**
  1156 |      * Filters procedures by "Process" type, opens a Process procedure's Configuration tab,
  1157 |      * and verifies General section has language menu and "It allows to request process" checkbox (OVAC-5038).
  1158 |      */
  1159 |     async verifyProcessConfigurationLanguageAndRequestCheckbox() {
  1160 |         await test.step('Filter by Process type and verify Configuration tab Language menu & request process checkbox', async () => {
  1161 |             await this.dismissToastOrModal();
  1162 |             await this.navigateToProcedures();
  1163 | 
  1164 |             // Open Types dropdown filter
  1165 |             const typeFilter = this.page.getByRole('combobox', { name: /^Types$|^Type$|^Tipos$|^Tipo$/i })
  1166 |                 .or(this.page.locator('.cbx-selectInput-container, [role="combobox"]').filter({ hasText: /All types|Todos los tipos|Types|Tipos/i }))
  1167 |                 .first();
  1168 |             await typeFilter.waitFor({ state: 'visible', timeout: 10000 });
  1169 |             await typeFilter.click();
  1170 |             await this.page.waitForTimeout(400);
  1171 | 
  1172 |             const processOption = this.page.locator('[role="option"], li.MuiMenuItem-root, [role="menuitem"]')
  1173 |                 .filter({ hasText: /^Process$|^Proceso$|^Management$|^Gestión$/i })
  1174 |                 .first();
  1175 |             await processOption.waitFor({ state: 'visible', timeout: 5000 });
  1176 |             await processOption.click();
  1177 |             await this.page.waitForTimeout(1000);
  1178 | 
  1179 |             // Open first matching Process procedure row
  1180 |             const firstRow = this.tableBody.locator('tr').first();
> 1181 |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
       |                            ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  1182 |             await firstRow.click();
  1183 |             await this.page.waitForLoadState('networkidle');
  1184 |             await this.page.waitForTimeout(1000);
  1185 | 
  1186 |             // Navigate to Configuration tab
  1187 |             await this.clickConfigurationTabInWizardOrEdit();
  1188 |             await expect(this.generalHeading).toBeVisible({ timeout: 10000 });
  1189 | 
  1190 |             // Verify Language menu / selector in General section
  1191 |             await expect(this.languagesHeading).toBeVisible({ timeout: 10000 });
  1192 | 
  1193 |             // Verify checkbox/toggle "It allows to request process" (or "Allows to request process")
  1194 |             const requestProcessControl = this.page.locator('label, span, div, p')
  1195 |                 .filter({ hasText: /allows?\s+to\s+request\s+(a\s+)?process|permite\s+solicitar\s+(un\s+)?(proceso|gestión)|it\s+allows\s+to\s+request\s+process/i })
  1196 |                 .first();
  1197 |             await expect(requestProcessControl).toBeVisible({ timeout: 10000 });
  1198 |         });
  1199 |     }
  1200 | 
  1201 |     /**
  1202 |      * Opens the Add Procedure Step / Consent card selection and opens the requested consent type drawer.
  1203 |      */
  1204 |     async openConsentTypeDrawer(cardDescriptionPattern: RegExp) {
  1205 |         return await test.step(`Open consent type drawer matching ${cardDescriptionPattern}`, async () => {
  1206 |             await this.dismissToastOrModal();
  1207 |             await this.page.waitForTimeout(500);
  1208 | 
  1209 |             const addBtn = this.page.getByRole('button', { name: /^Add$|^Añadir$/i })
  1210 |                 .or(this.page.locator('.MuiFab-root, button.MuiFab-primary'))
  1211 |                 .first();
  1212 |             await addBtn.waitFor({ state: 'visible', timeout: 15000 });
  1213 |             await addBtn.click({ force: true });
  1214 |             await this.page.waitForTimeout(800);
  1215 | 
  1216 |             if (await this.page.locator('.MuiCard-root').count() === 0) {
  1217 |                 await addBtn.click({ force: true });
  1218 |                 await this.page.waitForTimeout(800);
  1219 |             }
  1220 | 
  1221 |             const card = this.page.locator('.MuiCard-root').filter({ hasText: cardDescriptionPattern }).first();
  1222 |             await card.waitFor({ state: 'visible', timeout: 15000 });
  1223 |             await card.click({ force: true });
  1224 |             await this.page.waitForTimeout(800);
  1225 | 
  1226 |             const drawer = this.page.locator('[role="dialog"]').last();
  1227 |             const titleInput = drawer.locator('#agenda-editor-title-input').or(drawer.getByLabel(/Title/i)).first();
  1228 |             await titleInput.waitFor({ state: 'visible', timeout: 15000 });
  1229 |             return drawer;
  1230 |         });
  1231 |     }
  1232 | 
  1233 |     /**
  1234 |      * Creates a Form consent with multiple options, optional/required toggles, and optional removal of extra options (OVAC-4861, OVAC-4865, OVAC-4878).
  1235 |      */
  1236 |     async createFormConsent(options: {
  1237 |         title: string;
  1238 |         fields: Array<{ label: string; required?: boolean }>;
  1239 |         extraOptionsToAddAndRemove?: number;
  1240 |     }) {
  1241 |         await test.step(`Create Form consent "${options.title}" with ${options.fields.length} option(s)`, async () => {
  1242 |             const drawer = await this.openConsentTypeDrawer(/Create a form with fields|Crear un formulario/i);
  1243 |             const titleInput = drawer.locator('#agenda-editor-title-input').first();
  1244 |             await titleInput.fill(options.title);
  1245 | 
  1246 |             const addOptionBtn = drawer.getByRole('button', { name: /ADD OPTION|Añadir opción/i }).first();
  1247 |             await addOptionBtn.waitFor({ state: 'visible', timeout: 10000 });
  1248 | 
  1249 |             const extraCount = options.extraOptionsToAddAndRemove ?? 0;
  1250 |             const totalToAdd = Math.max(0, options.fields.length + extraCount - 1);
  1251 |             for (let i = 0; i < totalToAdd; i++) {
  1252 |                 await addOptionBtn.click();
  1253 |                 await this.page.waitForTimeout(200);
  1254 |             }
  1255 | 
  1256 |             if (extraCount > 0) {
  1257 |                 const countBeforeRemove = await drawer.locator('i.ri-close-fill:visible').count();
  1258 |                 expect(countBeforeRemove).toBeGreaterThanOrEqual(options.fields.length + extraCount);
  1259 |                 for (let r = 0; r < extraCount; r++) {
  1260 |                     await drawer.locator('i.ri-close-fill:visible').last().click({ force: true });
  1261 |                     await this.page.waitForTimeout(200);
  1262 |                 }
  1263 |                 const countAfterRemove = await drawer.locator('i.ri-close-fill:visible').count();
  1264 |                 expect(countAfterRemove).toBe(countBeforeRemove - extraCount);
  1265 |             }
  1266 | 
  1267 |             const fieldTextareas = drawer.locator('textarea');
  1268 |             expect(await fieldTextareas.count()).toBe(options.fields.length);
  1269 | 
  1270 |             for (let i = 0; i < options.fields.length; i++) {
  1271 |                 const field = options.fields[i]!;
  1272 |                 await fieldTextareas.nth(i).fill(field.label);
  1273 | 
  1274 |                 if (field.required !== undefined) {
  1275 |                     // Checkbox 0 is consent-level "Optional"; Field i's "Required" checkbox follows sequentially after index 0
  1276 |                     const fieldCheckbox = drawer.locator('input[type="checkbox"]').nth(i + 1);
  1277 |                     const isChecked = await fieldCheckbox.isChecked();
  1278 |                     if (isChecked !== field.required) {
  1279 |                         await fieldCheckbox.evaluate(el => (el as HTMLElement).click());
  1280 |                         await this.page.waitForTimeout(200);
  1281 |                     }
```