# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Organization & Company Settings Tests >> The user is able to change the Name of the company - Company settings section @XR-1630 @OVAC-5741 @regression
- Location: tests/institutions/institutionsTests.spec.ts:192:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('input[name*="name" i], [id*="name" i]').or(locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /^Name|^Nombre/i }).locator('input')).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f5e3]:
  - generic [ref=f5e4]:
    - button "" [ref=f5e5] [cursor=pointer]
    - generic [ref=f5e10]:
      - link [ref=f5e12] [cursor=pointer]:
        - /url: /company/1112/activity/dashboardCouncils
        - button " Activity" [ref=f5e13]:
          - generic [ref=f5e14]: 
          - generic [ref=f5e16]: Activity
      - link [ref=f5e18] [cursor=pointer]:
        - /url: /company/1112
        - button " Appointments" [ref=f5e19]:
          - generic [ref=f5e20]: 
          - generic [ref=f5e22]: Appointments
      - link [ref=f5e24] [cursor=pointer]:
        - /url: /company/1112/managements
        - button " Processes" [ref=f5e25]:
          - generic [ref=f5e26]: 
          - generic [ref=f5e28]: Processes
      - link [ref=f5e30] [cursor=pointer]:
        - /url: /company/1112/procedures
        - button " Procedures" [ref=f5e31]:
          - generic [ref=f5e32]: 
          - generic [ref=f5e34]: Procedures
      - link [ref=f5e36] [cursor=pointer]:
        - /url: /company/1112/drafts
        - button " Templates" [ref=f5e37]:
          - generic [ref=f5e38]: 
          - generic [ref=f5e40]: Templates
      - link [ref=f5e42] [cursor=pointer]:
        - /url: /company/1112/documentation
        - button " Documents" [ref=f5e43]:
          - generic [ref=f5e44]: 
          - generic [ref=f5e46]: Documents
      - link [ref=f5e48] [cursor=pointer]:
        - /url: /company/1112/entities
        - button " Entities" [ref=f5e49]:
          - generic [ref=f5e50]: 
          - generic [ref=f5e52]: Entities
      - link [ref=f5e54] [cursor=pointer]:
        - /url: /company/1112/users
        - button " Users" [ref=f5e55]:
          - generic [ref=f5e56]: 
          - generic [ref=f5e58]: Users
    - generic [ref=f5e60]:
      - img "CBX white Logo" [ref=f5e61]
      - generic [ref=f5e62]: © 2026 v8.8.2
  - generic [ref=f5e64]:
    - banner [ref=f5e65]:
      - button [ref=f5e67] [cursor=pointer]:
        - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e68]
      - generic [ref=f5e69]: Grupo Castelar Servicios Legales y Financieros S.A
      - generic [ref=f5e75]:
        - button [ref=f5e78] [cursor=pointer]:
          - button "Notifications" [ref=f5e79]:
            - generic [ref=f5e80]: 
        - button [ref=f5e82] [cursor=pointer]:
          - button "Button user" [ref=f5e84]:
            - generic [ref=f5e87]:
              - img "Logo Virtual Citizen Service Office" [ref=f5e89]
              - generic [ref=f5e90]: 
    - generic [ref=f5e92]:
      - button "Actions" [ref=f5e95] [cursor=pointer]:
        - generic [ref=f5e96]: 
      - generic [ref=f5e98]:
        - tablist "Pestañas" [ref=f5e102]:
          - tab "Video-appointments" [selected] [ref=f5e103] [cursor=pointer]:
            - paragraph [ref=f5e105]: Video-appointments
          - tab "In-person appointments" [ref=f5e106] [cursor=pointer]:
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
                    - combobox "Campo de texto": "[object Object]"
                  - group [aria-hidden]
                - generic [ref=f5e129]:
                  - generic [ref=f5e130] [cursor=pointer]:
                    - generic [ref=f5e131]: Confirmed, In progress, Pending report, Completed, In pause
                    - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                    - generic [ref=f5e132]: Status
                  - group [aria-hidden]
                - generic [ref=f5e138]:
                  - generic [ref=f5e139] [cursor=pointer]:
                    - generic [ref=f5e140]: This week
                    - combobox "Period": This week
                    - generic [ref=f5e141]: Period
                  - group [aria-hidden]
                - button "Botón" [ref=f5e145] [cursor=pointer]:
                  - generic [ref=f5e146]: 
              - generic [ref=f5e147]:
                - generic [ref=f5e148]:
                  - paragraph [ref=f5e149]: Search by participant or record
                  - generic [ref=f5e152]:
                    - button "Search" [ref=f5e154] [cursor=pointer]:
                      - generic [ref=f5e155]: 
                    - textbox "Search by participant or record" [ref=f5e156]:
                      - /placeholder: Search
                - button "Help" [ref=f5e157] [cursor=pointer]:
                  - generic [ref=f5e158]: 
            - generic [ref=f5e166]:
              - table [ref=f5e167]:
                - rowgroup [ref=f5e168]:
                  - row [ref=f5e169]:
                    - columnheader "Selection" [ref=f5e170]
                    - columnheader "Date Date " [ref=f5e172]:
                      - generic [ref=f5e173]: Date
                      - button "Date " [ref=f5e174] [cursor=pointer]:
                        - generic [ref=f5e175]: Date
                        - generic [ref=f5e176]: 
                    - columnheader "Ref. Ref. " [ref=f5e178]:
                      - generic [ref=f5e179]: Ref.
                      - button "Ref. " [ref=f5e180] [cursor=pointer]:
                        - generic [ref=f5e181]: Ref.
                        - generic [ref=f5e182]: 
                    - columnheader "External ID External ID " [ref=f5e184]:
                      - generic [ref=f5e185]: External ID
                      - button "External ID " [ref=f5e186] [cursor=pointer]:
                        - generic [ref=f5e187]: External ID
                        - generic [ref=f5e188]: 
                    - columnheader "Record Record " [ref=f5e190]:
                      - generic [ref=f5e191]: Record
                      - button "Record " [ref=f5e192] [cursor=pointer]:
                        - generic [ref=f5e193]: Record
                        - generic [ref=f5e194]: 
                    - columnheader "Documents" [ref=f5e196]
                    - columnheader "Entity Entity " [ref=f5e197]:
                      - generic [ref=f5e198]: Entity
                      - button "Entity " [ref=f5e199] [cursor=pointer]:
                        - generic [ref=f5e200]: Entity
                        - generic [ref=f5e201]: 
                    - columnheader "Status Status " [ref=f5e203]:
                      - generic [ref=f5e204]: Status
                      - button "Status " [ref=f5e205] [cursor=pointer]:
                        - generic [ref=f5e206]: Status
                        - generic [ref=f5e207]: 
                    - columnheader "Actions [object Object]" [ref=f5e209]:
                      - generic [ref=f5e210]: Actions
                      - generic [ref=f5e213]:
                        - generic [ref=f5e214] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e216]: 
                          - combobox "Settings": "[object Object]"
                        - group [aria-hidden]
                - rowgroup [ref=f5e218]:
                  - row [ref=f5e219] [cursor=pointer]:
                    - cell [ref=f5e220]:
                      - checkbox "Select" [ref=f5e225]
                    - cell " 05/12/2026 08:00 " [ref=f5e228]:
                      - generic [ref=f5e229]:
                        - generic [ref=f5e230]: 
                        - generic [ref=f5e233]:
                          - generic [ref=f5e234]: 05/12/2026
                          - generic [ref=f5e235]: 08:00
                        - generic [ref=f5e236]: 
                    - cell "68148" [ref=f5e239]
                    - cell [ref=f5e240]
                    - cell "11121112681482026fda66" [ref=f5e241]
                    - cell [ref=f5e242]:
                      - button "4" [ref=f5e244]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e246]
                    - cell "In progress" [ref=f5e249]
                    - cell [ref=f5e257]:
                      - button "More" [ref=f5e260]:
                        - generic [ref=f5e261]: 
                  - row [ref=f5e263] [cursor=pointer]:
                    - cell [ref=f5e264]:
                      - checkbox "Select" [ref=f5e269]
                    - cell " 04/12/2026 08:00 " [ref=f5e272]:
                      - generic [ref=f5e273]:
                        - generic [ref=f5e274]: 
                        - generic [ref=f5e277]:
                          - generic [ref=f5e278]: 04/12/2026
                          - generic [ref=f5e279]: 08:00
                        - generic [ref=f5e280]: 
                    - cell "67023" [ref=f5e283]
                    - cell [ref=f5e284]
                    - cell "11121112670232026d7942" [ref=f5e285]
                    - cell [ref=f5e286]:
                      - button "5" [ref=f5e288]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e289]
                    - cell "Confirmed" [ref=f5e292]
                    - cell [ref=f5e300]:
                      - button "More" [ref=f5e303]:
                        - generic [ref=f5e304]: 
                  - row [ref=f5e306] [cursor=pointer]:
                    - cell [ref=f5e307]:
                      - checkbox "Select" [ref=f5e312]
                    - cell " 03/12/2026 10:00 " [ref=f5e315]:
                      - generic [ref=f5e316]:
                        - generic [ref=f5e317]: 
                        - generic [ref=f5e320]:
                          - generic [ref=f5e321]: 03/12/2026
                          - generic [ref=f5e322]: 10:00
                        - generic [ref=f5e323]: 
                    - cell "68204" [ref=f5e326]
                    - cell [ref=f5e327]
                    - cell "111211126820420267784e" [ref=f5e328]
                    - cell [ref=f5e329]:
                      - button "1" [ref=f5e331]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e332]
                    - cell "Confirmed" [ref=f5e335]
                    - cell [ref=f5e343]:
                      - button "More" [ref=f5e346]:
                        - generic [ref=f5e347]: 
                  - row [ref=f5e349] [cursor=pointer]:
                    - cell [ref=f5e350]:
                      - checkbox "Select" [ref=f5e355]
                    - cell " 03/12/2026 10:00 " [ref=f5e358]:
                      - generic [ref=f5e359]:
                        - generic [ref=f5e360]: 
                        - generic [ref=f5e363]:
                          - generic [ref=f5e364]: 03/12/2026
                          - generic [ref=f5e365]: 10:00
                        - generic [ref=f5e366]: 
                    - cell "68209" [ref=f5e369]
                    - cell [ref=f5e370]
                    - cell "11121112682092026926dd" [ref=f5e371]
                    - cell [ref=f5e372]:
                      - button "1" [ref=f5e374]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e375]
                    - cell "Confirmed" [ref=f5e378]
                    - cell [ref=f5e386]:
                      - button "More" [ref=f5e389]:
                        - generic [ref=f5e390]: 
                  - row [ref=f5e392] [cursor=pointer]:
                    - cell [ref=f5e393]:
                      - checkbox "Select" [ref=f5e398]
                    - cell " 03/12/2026 10:00 " [ref=f5e401]:
                      - generic [ref=f5e402]:
                        - generic [ref=f5e403]: 
                        - generic [ref=f5e406]:
                          - generic [ref=f5e407]: 03/12/2026
                          - generic [ref=f5e408]: 10:00
                        - generic [ref=f5e409]: 
                    - cell "68210" [ref=f5e412]
                    - cell [ref=f5e413]
                    - cell "111211126821020269856f" [ref=f5e414]
                    - cell [ref=f5e415]:
                      - button "1" [ref=f5e417]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e418]
                    - cell "Confirmed" [ref=f5e421]
                    - cell [ref=f5e429]:
                      - button "More" [ref=f5e432]:
                        - generic [ref=f5e433]: 
                  - row [ref=f5e435] [cursor=pointer]:
                    - cell [ref=f5e436]:
                      - checkbox "Select" [ref=f5e441]
                    - cell " 03/12/2026 10:00 " [ref=f5e444]:
                      - generic [ref=f5e445]:
                        - generic [ref=f5e446]: 
                        - generic [ref=f5e449]:
                          - generic [ref=f5e450]: 03/12/2026
                          - generic [ref=f5e451]: 10:00
                        - generic [ref=f5e452]: 
                    - cell "68208" [ref=f5e455]
                    - cell [ref=f5e456]
                    - cell "111211126820820260d732" [ref=f5e457]
                    - cell [ref=f5e458]:
                      - button "1" [ref=f5e460]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e461]
                    - cell "Confirmed" [ref=f5e464]
                    - cell [ref=f5e472]:
                      - button "More" [ref=f5e475]:
                        - generic [ref=f5e476]: 
                  - row [ref=f5e478] [cursor=pointer]:
                    - cell [ref=f5e479]:
                      - checkbox "Select" [ref=f5e484]
                    - cell " 02/12/2026 09:00 " [ref=f5e487]:
                      - generic [ref=f5e488]:
                        - generic [ref=f5e489]: 
                        - generic [ref=f5e492]:
                          - generic [ref=f5e493]: 02/12/2026
                          - generic [ref=f5e494]: 09:00
                        - generic [ref=f5e495]: 
                    - cell "68179" [ref=f5e498]
                    - cell [ref=f5e499]
                    - cell "11121112681792026fd384" [ref=f5e500]
                    - cell [ref=f5e501]:
                      - button "1" [ref=f5e503]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e504]
                    - cell "Confirmed" [ref=f5e507]
                    - cell [ref=f5e515]:
                      - button "More" [ref=f5e518]:
                        - generic [ref=f5e519]: 
                  - row [ref=f5e521] [cursor=pointer]:
                    - cell [ref=f5e522]:
                      - checkbox "Select" [ref=f5e527]
                    - cell " 02/12/2026 09:00 " [ref=f5e530]:
                      - generic [ref=f5e531]:
                        - generic [ref=f5e532]: 
                        - generic [ref=f5e535]:
                          - generic [ref=f5e536]: 02/12/2026
                          - generic [ref=f5e537]: 09:00
                        - generic [ref=f5e538]: 
                    - cell "68176" [ref=f5e541]
                    - cell [ref=f5e542]
                    - cell "111211126817620269abaa" [ref=f5e543]
                    - cell [ref=f5e544]:
                      - button "1" [ref=f5e546]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e547]
                    - cell "Confirmed" [ref=f5e550]
                    - cell [ref=f5e558]:
                      - button "More" [ref=f5e561]:
                        - generic [ref=f5e562]: 
                  - row [ref=f5e564] [cursor=pointer]:
                    - cell [ref=f5e565]:
                      - checkbox "Select" [ref=f5e570]
                    - cell " 02/12/2026 09:00 " [ref=f5e573]:
                      - generic [ref=f5e574]:
                        - generic [ref=f5e575]: 
                        - generic [ref=f5e578]:
                          - generic [ref=f5e579]: 02/12/2026
                          - generic [ref=f5e580]: 09:00
                        - generic [ref=f5e581]: 
                    - cell "68178" [ref=f5e584]
                    - cell [ref=f5e585]
                    - cell "11121112681782026d6e55" [ref=f5e586]
                    - cell [ref=f5e587]:
                      - button "1" [ref=f5e589]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e590]
                    - cell "Confirmed" [ref=f5e593]
                    - cell [ref=f5e601]:
                      - button "More" [ref=f5e604]:
                        - generic [ref=f5e605]: 
                  - row [ref=f5e607] [cursor=pointer]:
                    - cell [ref=f5e608]:
                      - checkbox "Select" [ref=f5e613]
                    - cell " 02/12/2026 09:00 " [ref=f5e616]:
                      - generic [ref=f5e617]:
                        - generic [ref=f5e618]: 
                        - generic [ref=f5e621]:
                          - generic [ref=f5e622]: 02/12/2026
                          - generic [ref=f5e623]: 09:00
                        - generic [ref=f5e624]: 
                    - cell "68180" [ref=f5e627]
                    - cell [ref=f5e628]
                    - cell "11121112681802026b9760" [ref=f5e629]
                    - cell [ref=f5e630]:
                      - button "1" [ref=f5e632]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e633]
                    - cell "Confirmed" [ref=f5e636]
                    - cell [ref=f5e644]:
                      - button "More" [ref=f5e647]:
                        - generic [ref=f5e648]: 
                  - row [ref=f5e650] [cursor=pointer]:
                    - cell [ref=f5e651]:
                      - checkbox "Select" [ref=f5e656]
                    - cell " 02/12/2026 09:00 " [ref=f5e659]:
                      - generic [ref=f5e660]:
                        - generic [ref=f5e661]: 
                        - generic [ref=f5e664]:
                          - generic [ref=f5e665]: 02/12/2026
                          - generic [ref=f5e666]: 09:00
                        - generic [ref=f5e667]: 
                    - cell "68177" [ref=f5e670]
                    - cell [ref=f5e671]
                    - cell "11121112681772026fdaa5" [ref=f5e672]
                    - cell [ref=f5e673]:
                      - button "1" [ref=f5e675]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e676]
                    - cell "Confirmed" [ref=f5e679]
                    - cell [ref=f5e687]:
                      - button "More" [ref=f5e690]:
                        - generic [ref=f5e691]: 
                  - row [ref=f5e693] [cursor=pointer]:
                    - cell [ref=f5e694]:
                      - checkbox "Select" [ref=f5e699]
                    - cell " 02/12/2026 09:00 " [ref=f5e702]:
                      - generic [ref=f5e703]:
                        - generic [ref=f5e704]: 
                        - generic [ref=f5e707]:
                          - generic [ref=f5e708]: 02/12/2026
                          - generic [ref=f5e709]: 09:00
                        - generic [ref=f5e710]: 
                    - cell "68181" [ref=f5e713]
                    - cell [ref=f5e714]
                    - cell "111211126818120268bd21" [ref=f5e715]
                    - cell [ref=f5e716]:
                      - button "1" [ref=f5e718]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e719]
                    - cell "Confirmed" [ref=f5e722]
                    - cell [ref=f5e730]:
                      - button "More" [ref=f5e733]:
                        - generic [ref=f5e734]: 
                  - row [ref=f5e736] [cursor=pointer]:
                    - cell [ref=f5e737]:
                      - checkbox "Select" [ref=f5e742]
                    - cell " 02/12/2026 03:00  " [ref=f5e745]:
                      - generic [ref=f5e746]:
                        - generic [ref=f5e747]: 
                        - generic [ref=f5e750]:
                          - generic [ref=f5e751]: 02/12/2026
                          - generic [ref=f5e752]: 03:00
                        - generic [ref=f5e753]:
                          - generic [ref=f5e754]: 
                          - generic [ref=f5e756]: 
                    - cell "68206" [ref=f5e758]
                    - cell [ref=f5e759]
                    - cell "111211126820620264a757" [ref=f5e760]
                    - cell [ref=f5e761]:
                      - button "1" [ref=f5e763]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e764]
                    - cell "Confirmed" [ref=f5e767]
                    - cell [ref=f5e775]:
                      - button "More" [ref=f5e778]:
                        - generic [ref=f5e779]: 
                  - row [ref=f5e781] [cursor=pointer]:
                    - cell [ref=f5e782]:
                      - checkbox "Select" [ref=f5e787]
                    - cell " 01/12/2026 21:30 " [ref=f5e790]:
                      - generic [ref=f5e791]:
                        - generic [ref=f5e792]: 
                        - generic [ref=f5e795]:
                          - generic [ref=f5e796]: 01/12/2026
                          - generic [ref=f5e797]: 21:30
                        - generic [ref=f5e798]: 
                    - cell "68190" [ref=f5e801]
                    - cell [ref=f5e802]
                    - cell "11121112681902026d5cdd" [ref=f5e803]
                    - cell [ref=f5e804]:
                      - button "0" [ref=f5e806]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e807]
                    - cell "Confirmed" [ref=f5e810]
                    - cell [ref=f5e818]:
                      - button "More" [ref=f5e821]:
                        - generic [ref=f5e822]: 
                  - row [ref=f5e824] [cursor=pointer]:
                    - cell [ref=f5e825]:
                      - checkbox "Select" [ref=f5e830]
                    - cell " 01/12/2026 10:00  " [ref=f5e833]:
                      - generic [ref=f5e834]:
                        - generic [ref=f5e835]: 
                        - generic [ref=f5e838]:
                          - generic [ref=f5e839]: 01/12/2026
                          - generic [ref=f5e840]: 10:00
                        - generic [ref=f5e841]:
                          - generic [ref=f5e842]: 
                          - generic [ref=f5e844]: 
                    - cell "68157" [ref=f5e846]
                    - cell [ref=f5e847]
                    - cell "11121112681572026e99de" [ref=f5e848]
                    - cell [ref=f5e849]:
                      - button "1" [ref=f5e851]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e852]
                    - cell "Confirmed" [ref=f5e855]
                    - cell [ref=f5e863]:
                      - button "More" [ref=f5e866]:
                        - generic [ref=f5e867]: 
                  - row [ref=f5e869] [cursor=pointer]:
                    - cell [ref=f5e870]:
                      - checkbox "Select" [ref=f5e875]
                    - cell " 01/12/2026 10:00  " [ref=f5e878]:
                      - generic [ref=f5e879]:
                        - generic [ref=f5e880]: 
                        - generic [ref=f5e883]:
                          - generic [ref=f5e884]: 01/12/2026
                          - generic [ref=f5e885]: 10:00
                        - generic [ref=f5e886]:
                          - generic [ref=f5e887]: 
                          - generic [ref=f5e889]: 
                    - cell "68158" [ref=f5e891]
                    - cell [ref=f5e892]
                    - cell "11121112681582026490bd" [ref=f5e893]
                    - cell [ref=f5e894]:
                      - button "1" [ref=f5e896]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e897]
                    - cell "Confirmed" [ref=f5e900]
                    - cell [ref=f5e908]:
                      - button "More" [ref=f5e911]:
                        - generic [ref=f5e912]: 
                  - row [ref=f5e914] [cursor=pointer]:
                    - cell [ref=f5e915]:
                      - checkbox "Select" [ref=f5e920]
                    - cell " 01/12/2026 10:00  " [ref=f5e923]:
                      - generic [ref=f5e924]:
                        - generic [ref=f5e925]: 
                        - generic [ref=f5e928]:
                          - generic [ref=f5e929]: 01/12/2026
                          - generic [ref=f5e930]: 10:00
                        - generic [ref=f5e931]:
                          - generic [ref=f5e932]: 
                          - generic [ref=f5e934]: 
                    - cell "68159" [ref=f5e936]
                    - cell [ref=f5e937]
                    - cell "1112111268159202688ab7" [ref=f5e938]
                    - cell [ref=f5e939]:
                      - button "1" [ref=f5e941]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e942]
                    - cell "Confirmed" [ref=f5e945]
                    - cell [ref=f5e953]:
                      - button "More" [ref=f5e956]:
                        - generic [ref=f5e957]: 
                  - row [ref=f5e959] [cursor=pointer]:
                    - cell [ref=f5e960]:
                      - checkbox "Select" [ref=f5e965]
                    - cell " 01/12/2026 10:00  " [ref=f5e968]:
                      - generic [ref=f5e969]:
                        - generic [ref=f5e970]: 
                        - generic [ref=f5e973]:
                          - generic [ref=f5e974]: 01/12/2026
                          - generic [ref=f5e975]: 10:00
                        - generic [ref=f5e976]:
                          - generic [ref=f5e977]: 
                          - generic [ref=f5e979]: 
                    - cell "68155" [ref=f5e981]
                    - cell [ref=f5e982]
                    - cell "11121112681552026024f8" [ref=f5e983]
                    - cell [ref=f5e984]:
                      - button "1" [ref=f5e986]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e987]
                    - cell "Confirmed" [ref=f5e990]
                    - cell [ref=f5e998]:
                      - button "More" [ref=f5e1001]:
                        - generic [ref=f5e1002]: 
                  - row [ref=f5e1004] [cursor=pointer]:
                    - cell [ref=f5e1005]:
                      - checkbox "Select" [ref=f5e1010]
                    - cell " 01/12/2026 10:00  " [ref=f5e1013]:
                      - generic [ref=f5e1014]:
                        - generic [ref=f5e1015]: 
                        - generic [ref=f5e1018]:
                          - generic [ref=f5e1019]: 01/12/2026
                          - generic [ref=f5e1020]: 10:00
                        - generic [ref=f5e1021]:
                          - generic [ref=f5e1022]: 
                          - generic [ref=f5e1024]: 
                    - cell "68166" [ref=f5e1026]
                    - cell [ref=f5e1027]
                    - cell "1112111268166202637d87" [ref=f5e1028]
                    - cell [ref=f5e1029]:
                      - button "1" [ref=f5e1031]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e1032]
                    - cell "Confirmed" [ref=f5e1035]
                    - cell [ref=f5e1043]:
                      - button "More" [ref=f5e1046]:
                        - generic [ref=f5e1047]: 
                  - row [ref=f5e1049] [cursor=pointer]:
                    - cell [ref=f5e1050]:
                      - checkbox "Select" [ref=f5e1055]
                    - cell " 01/12/2026 10:00  " [ref=f5e1058]:
                      - generic [ref=f5e1059]:
                        - generic [ref=f5e1060]: 
                        - generic [ref=f5e1063]:
                          - generic [ref=f5e1064]: 01/12/2026
                          - generic [ref=f5e1065]: 10:00
                        - generic [ref=f5e1066]:
                          - generic [ref=f5e1067]: 
                          - generic [ref=f5e1069]: 
                    - cell "68168" [ref=f5e1071]
                    - cell [ref=f5e1072]
                    - cell "111211126816820263fba5" [ref=f5e1073]
                    - cell [ref=f5e1074]:
                      - button "1" [ref=f5e1076]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e1077]
                    - cell "Confirmed" [ref=f5e1080]
                    - cell [ref=f5e1088]:
                      - button "More" [ref=f5e1091]:
                        - generic [ref=f5e1092]: 
              - generic [ref=f5e1094]:
                - generic [ref=f5e1095]: 1 - 20 of 136
                - navigation "Paginación de resultados" [ref=f5e1098]:
                  - generic [ref=f5e1099]:
                    - button "Página 1" [ref=f5e1100] [cursor=pointer]: "1"
                    - button "Página 2" [ref=f5e1101] [cursor=pointer]: "2"
                    - button "Página 3" [ref=f5e1102] [cursor=pointer]: "3"
                    - generic [ref=f5e1106]:
                      - generic [ref=f5e1107] [cursor=pointer]:
                        - generic [ref=f5e1108]: ...
                        - combobox "Ir a otra página": ...
                      - group [aria-hidden]
                    - button "Página 5" [ref=f5e1110] [cursor=pointer]: "5"
                    - button "Página 6" [ref=f5e1111] [cursor=pointer]: "6"
                    - button "Página 7" [ref=f5e1112] [cursor=pointer]: "7"
                  - button "Página siguiente" [ref=f5e1114] [cursor=pointer]:
                    - generic [aria-hidden] [ref=f5e1115]: 
          - generic [ref=f5e1117]:
            - generic [ref=f5e1118] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=f5e1119] [cursor=pointer]: Privacy policy
          - generic [ref=f5e1120]:
            - generic [ref=f5e1121]:
              - generic [ref=f5e1122] [cursor=pointer]: 
              - generic [ref=f5e1124]: 0 selected
            - generic [ref=f5e1127] [cursor=pointer]:
              - generic [ref=f5e1129]: 
              - generic [ref=f5e1130]: SELECT ALL
```

# Test source

```ts
  373 |     async setMinimumAdvanceNotice(value: string | number) {
  374 |         await test.step(`Set minimum advance notice to ${value}`, async () => {
  375 |             const noticeInput = this.page.getByRole('spinbutton', { name: /Minimum notice|Antelación mínima/i })
  376 |                 .or(this.page.locator('input[name*="notice" i]'))
  377 |                 .or(this.page.locator('.MuiFormControl-root').filter({ hasText: /Minimum notice|Antelación mínima/i }).locator('input'))
  378 |                 .first();
  379 |             await noticeInput.waitFor({ state: 'visible', timeout: 10000 });
  380 |             await noticeInput.clear();
  381 |             await noticeInput.fill(value.toString());
  382 |         });
  383 |     }
  384 | 
  385 |     /**
  386 |      * Saves the schedule period adjustments (XR-2697).
  387 |      */
  388 |     async saveSchedulePeriod() {
  389 |         await test.step('Save schedule period adjustments', async () => {
  390 |             const saveBtn = this.page.getByRole('button', { name: /Save|Guardar/i })
  391 |                 .or(this.page.locator('#panel-confirm-button-accept, button:has-text("SAVE"), button:has-text("GUARDAR")'))
  392 |                 .first();
  393 |             await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
  394 |             await saveBtn.click();
  395 |             await this.page.waitForTimeout(1000);
  396 |             await this.dismissToastOrModal();
  397 |         });
  398 |     }
  399 | 
  400 |     /**
  401 |      * Navigates to the company settings page (XR-2605 / XR-1626).
  402 |      */
  403 |     async navigateToCompanySettings(companyId: number = 1112) {
  404 |         await test.step(`Navigate to company #${companyId} settings page`, async () => {
  405 |             await this.page.goto(`https://qa.ovac.pre.councilbox.com/company/${companyId}/companies/edit/${companyId}/general/settings`);
  406 |             await this.page.waitForLoadState('networkidle');
  407 |             await this.dismissToastOrModal();
  408 |         });
  409 |     }
  410 | 
  411 |     /**
  412 |      * Gets the Support Email from company settings (XR-2605).
  413 |      */
  414 |     async getSupportEmail(): Promise<string> {
  415 |         return await test.step('Get current support email', async () => {
  416 |             const supportEmailInput = this.page.locator('.cbx-inputText-container')
  417 |                 .filter({ hasText: /Support email|Email de soporte/i })
  418 |                 .locator('input')
  419 |                 .first();
  420 |             await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
  421 |             return await supportEmailInput.inputValue();
  422 |         });
  423 |     }
  424 | 
  425 |     /**
  426 |      * Updates the Support Email in company settings (XR-2605).
  427 |      */
  428 |     async updateSupportEmail(email: string) {
  429 |         await test.step(`Update support email to: ${email}`, async () => {
  430 |             const supportEmailInput = this.page.locator('.cbx-inputText-container')
  431 |                 .filter({ hasText: /Support email|Email de soporte/i })
  432 |                 .locator('input')
  433 |                 .first();
  434 |             await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
  435 |             await supportEmailInput.fill(email);
  436 |             await supportEmailInput.blur();
  437 |         });
  438 |     }
  439 | 
  440 |     /**
  441 |      * Saves the company settings form (XR-1626 / XR-2605).
  442 |      */
  443 |     async saveCompanySettings() {
  444 |         await test.step('Save company settings', async () => {
  445 |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i })
  446 |                 .or(this.page.locator('button').filter({ hasText: /^Save$|^Guardar$/i }))
  447 |                 .first();
  448 |             await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
  449 |             await saveBtn.click();
  450 |             await this.page.waitForTimeout(1000);
  451 |         });
  452 |     }
  453 | 
  454 |     /**
  455 |      * Verifies the success alert after saving company settings (XR-1626 / XR-2605).
  456 |      */
  457 |     async verifyCompanySettingsSavedAlert() {
  458 |         await test.step('Verify company settings saved alert', async () => {
  459 |             const alert = this.page.locator('[role="alert"], [class*="snackbar"], [class*="toast"]').first();
  460 |             await expect(alert).toBeVisible({ timeout: 10000 });
  461 |             await expect(alert).toContainText(/saved successfully|guardado con éxito|correctamente/i);
  462 |         });
  463 |     }
  464 | 
  465 |     /**
  466 |      * Gets the company Name input value (OVAC-5741 / XR-1630).
  467 |      */
  468 |     async getCompanyName(): Promise<string> {
  469 |         return await test.step('Get company Name', async () => {
  470 |             const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
  471 |                 this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /^Name|^Nombre/i }).locator('input')
  472 |             ).first();
> 473 |             await input.waitFor({ state: 'visible', timeout: 10000 });
      |                         ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  474 |             return await input.inputValue();
  475 |         });
  476 |     }
  477 | 
  478 |     /**
  479 |      * Updates the company Name input (OVAC-5741 / XR-1630).
  480 |      */
  481 |     async updateCompanyName(name: string) {
  482 |         await test.step(`Update company name to: ${name}`, async () => {
  483 |             const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
  484 |                 this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /^Name|^Nombre/i }).locator('input')
  485 |             ).first();
  486 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  487 |             await input.fill(name);
  488 |             await input.blur();
  489 |         });
  490 |     }
  491 | 
  492 |     /**
  493 |      * Gets the company VAT NO/CIF input value (OVAC-5746 / XR-1629).
  494 |      */
  495 |     async getCompanyCif(): Promise<string> {
  496 |         return await test.step('Get company VAT NO/CIF', async () => {
  497 |             const input = this.page.locator('input[name*="cif" i], input[name*="vat" i], input[name*="tax" i], [id*="cif" i], [id*="vat" i]').or(
  498 |                 this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /CIF|VAT|TAX/i }).locator('input')
  499 |             ).first();
  500 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  501 |             return await input.inputValue();
  502 |         });
  503 |     }
  504 | 
  505 |     /**
  506 |      * Updates the company VAT NO/CIF input (OVAC-5746 / XR-1629).
  507 |      */
  508 |     async updateCompanyCif(cif: string) {
  509 |         await test.step(`Update company CIF to: ${cif}`, async () => {
  510 |             const input = this.page.locator('input[name*="cif" i], input[name*="vat" i], input[name*="tax" i], [id*="cif" i], [id*="vat" i]').or(
  511 |                 this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /CIF|VAT|TAX/i }).locator('input')
  512 |             ).first();
  513 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  514 |             await input.fill(cif);
  515 |             await input.blur();
  516 |         });
  517 |     }
  518 | 
  519 |     /**
  520 |      * Gets the contact e-mail input value (OVAC-5745 / XR-1628).
  521 |      */
  522 |     async getCompanyContactEmail(): Promise<string> {
  523 |         return await test.step('Get company contact email', async () => {
  524 |             const input = this.page.locator('input[name*="email" i], [id*="email" i], input[type="email"]').or(
  525 |                 this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /email|correo/i }).locator('input')
  526 |             ).first();
  527 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  528 |             return await input.inputValue();
  529 |         });
  530 |     }
  531 | 
  532 |     /**
  533 |      * Updates the contact e-mail input (OVAC-5745 / XR-1628).
  534 |      */
  535 |     async updateCompanyContactEmail(email: string) {
  536 |         await test.step(`Update company contact email to: ${email}`, async () => {
  537 |             const input = this.page.locator('input[name*="email" i], [id*="email" i], input[type="email"]').or(
  538 |                 this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /email|correo/i }).locator('input')
  539 |             ).first();
  540 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  541 |             await input.fill(email);
  542 |             await input.blur();
  543 |         });
  544 |     }
  545 | 
  546 |     /**
  547 |      * Navigates to Customization -> Notifications tab (OVAC-5224).
  548 |      */
  549 |     async navigateToCustomizationNotifications(companyId: number = 1112) {
  550 |         await test.step(`Navigate to Customization -> Notifications for company #${companyId}`, async () => {
  551 |             await this.page.goto(resolveCompanyUrl(companyId, `companies/edit/${companyId}/personalization/notifications`));
  552 |             await this.page.waitForLoadState('networkidle');
  553 |             await this.dismissToastOrModal();
  554 |         });
  555 |     }
  556 | 
  557 |     /**
  558 |      * Verifies default notification template text for a given notification type (OVAC-5714, OVAC-5726, OVAC-5678, OVAC-5674, OVAC-5672).
  559 |      */
  560 |     async verifyNotificationDefaultTemplateText(notificationName: RegExp | string, expectedKeywords: (RegExp | string)[]) {
  561 |         await test.step(`Verify default template text for notification: ${notificationName}`, async () => {
  562 |             await this.navigateToCustomizationNotifications(1112);
  563 | 
  564 |             const pattern = typeof notificationName === 'string' ? new RegExp(notificationName, 'i') : notificationName;
  565 |             const notifRow = this.page.locator('tr, li, [role="row"]')
  566 |                 .filter({ has: this.page.locator('td:first-child div, td:first-child p, td:first-child span').filter({ hasText: pattern }) })
  567 |                 .first();
  568 |             await notifRow.waitFor({ state: 'visible', timeout: 15000 });
  569 | 
  570 |             // Click the title cell link to open the notification edit page
  571 |             const titleLink = notifRow.locator('td').first().locator('div').filter({ hasText: pattern }).first();
  572 |             await titleLink.waitFor({ state: 'visible', timeout: 10000 });
  573 |             await titleLink.click();
```