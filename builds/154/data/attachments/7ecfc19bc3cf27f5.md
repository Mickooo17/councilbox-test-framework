# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Test all columns on the Appointments page: Date, Ref, External ID, Attendees, Procedures, Documents, Professional, Entity, Attendance, Type, Status, Resolution Status, and Actions @OVAC-4949 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1762:3

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('columnheader', { name: /^Entity\b/i })
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" getByRole('columnheader', { name: /^Entity\b/i }) with timeout 5000ms
  - waiting for getByRole('columnheader', { name: /^Entity\b/i })
    14 × locator resolved to 1 element
       - unexpected value "1"

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - generic [ref=f1e4]:
      - button "" [ref=f1e5] [cursor=pointer]
      - generic [ref=f1e10]:
        - link [ref=f1e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=f1e13]:
            - generic [ref=f1e14]: 
            - generic [ref=f1e16]: Activity
        - link [ref=f1e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=f1e19]:
            - generic [ref=f1e20]: 
            - generic [ref=f1e22]: Appointments
        - link [ref=f1e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=f1e25]:
            - generic [ref=f1e26]: 
            - generic [ref=f1e28]: Processes
        - link [ref=f1e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=f1e31]:
            - generic [ref=f1e32]: 
            - generic [ref=f1e34]: Procedures
        - link [ref=f1e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=f1e37]:
            - generic [ref=f1e38]: 
            - generic [ref=f1e40]: Templates
        - link [ref=f1e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=f1e43]:
            - generic [ref=f1e44]: 
            - generic [ref=f1e46]: Documents
        - link [ref=f1e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=f1e49]:
            - generic [ref=f1e50]: 
            - generic [ref=f1e52]: Entities
        - link [ref=f1e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=f1e55]:
            - generic [ref=f1e56]: 
            - generic [ref=f1e58]: Users
      - generic [ref=f1e60]:
        - img "CBX white Logo" [ref=f1e61]
        - generic [ref=f1e62]: © 2026 v8.8.5
    - generic [ref=f1e64]:
      - banner [ref=f1e65]:
        - button [ref=f1e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e68]
        - generic [ref=f1e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=f1e75]:
          - button [ref=f1e78] [cursor=pointer]:
            - button "Notifications" [ref=f1e79]:
              - generic [ref=f1e80]: 
          - button [ref=f1e82] [cursor=pointer]:
            - button "Button user" [ref=f1e84]:
              - generic [ref=f1e87]:
                - img "Logo Virtual Citizen Service Office" [ref=f1e89]
                - generic [ref=f1e90]: 
      - generic [ref=f1e92]:
        - button "Actions" [ref=f1e95] [cursor=pointer]:
          - generic [ref=f1e96]: 
        - generic [ref=f1e98]:
          - tablist "Pestañas" [ref=f1e102]:
            - tab "Video-appointments" [selected] [ref=f1e103] [cursor=pointer]:
              - paragraph [ref=f1e105]: Video-appointments
            - tab "In-person appointments" [ref=f1e106] [cursor=pointer]:
              - paragraph [ref=f1e108]: In-person appointments
          - generic [ref=f1e110]:
            - generic [ref=f1e112]:
              - generic [ref=f1e113]:
                - generic [ref=f1e115]:
                  - generic [ref=f1e118]:
                    - generic [ref=f1e119] [cursor=pointer]:
                      - generic [ref=f1e121]:
                        - generic [ref=f1e122]: 
                        - generic [ref=f1e123]: List view
                      - combobox "Campo de texto": "[object Object]"
                    - group [aria-hidden]
                  - generic [ref=f1e129]:
                    - generic [ref=f1e130] [cursor=pointer]:
                      - generic [ref=f1e131]: Confirmed, In progress, Pending report, Completed, In pause
                      - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                      - generic [ref=f1e132]: Status
                    - group [aria-hidden]
                  - generic [ref=f1e138]:
                    - generic [ref=f1e139] [cursor=pointer]:
                      - generic [ref=f1e140]: This week
                      - combobox "Period": This week
                      - generic [ref=f1e141]: Period
                    - group [aria-hidden]
                  - button "Botón" [ref=f1e145] [cursor=pointer]:
                    - generic [ref=f1e146]: 
                - generic [ref=f1e147]:
                  - generic [ref=f1e148]:
                    - paragraph [ref=f1e149]: Search by participant or record
                    - generic [ref=f1e152]:
                      - button "Search" [ref=f1e154] [cursor=pointer]:
                        - generic [ref=f1e155]: 
                      - textbox "Search by participant or record" [ref=f1e156]:
                        - /placeholder: Search
                  - button "Help" [ref=f1e157] [cursor=pointer]:
                    - generic [ref=f1e158]: 
              - generic [ref=f1e166]:
                - table [ref=f1e167]:
                  - rowgroup [ref=f1e168]:
                    - row [ref=f1e169]:
                      - columnheader "Selection" [ref=f1e170]
                      - columnheader "Date Date " [ref=f1e172]:
                        - generic [ref=f1e173]: Date
                        - button "Date " [ref=f1e174] [cursor=pointer]:
                          - generic [ref=f1e175]: Date
                          - generic [ref=f1e176]: 
                      - columnheader "Ref. Ref. " [ref=f1e178]:
                        - generic [ref=f1e179]: Ref.
                        - button "Ref. " [ref=f1e180] [cursor=pointer]:
                          - generic [ref=f1e181]: Ref.
                          - generic [ref=f1e182]: 
                      - columnheader "External ID External ID " [ref=f1e184]:
                        - generic [ref=f1e185]: External ID
                        - button "External ID " [ref=f1e186] [cursor=pointer]:
                          - generic [ref=f1e187]: External ID
                          - generic [ref=f1e188]: 
                      - columnheader "Record Record " [ref=f1e190]:
                        - generic [ref=f1e191]: Record
                        - button "Record " [ref=f1e192] [cursor=pointer]:
                          - generic [ref=f1e193]: Record
                          - generic [ref=f1e194]: 
                      - columnheader "Documents" [ref=f1e196]
                      - columnheader "Type Type " [ref=f1e197]:
                        - generic [ref=f1e198]: Type
                        - button "Type " [ref=f1e199] [cursor=pointer]:
                          - generic [ref=f1e200]: Type
                          - generic [ref=f1e201]: 
                      - columnheader "Status Status " [ref=f1e203]:
                        - generic [ref=f1e204]: Status
                        - button "Status " [ref=f1e205] [cursor=pointer]:
                          - generic [ref=f1e206]: Status
                          - generic [ref=f1e207]: 
                      - columnheader "Actions" [ref=f1e209]
                      - columnheader "Actions [object Object]" [ref=f1e210]:
                        - generic [ref=f1e211]: Actions
                        - generic [ref=f1e214]:
                          - generic [ref=f1e215] [cursor=pointer]:
                            - generic [aria-hidden] [ref=f1e217]: 
                            - combobox "Settings": "[object Object]"
                          - group [aria-hidden]
                  - rowgroup [ref=f1e219]:
                    - row [ref=f1e220] [cursor=pointer]:
                      - cell [ref=f1e221]:
                        - checkbox "Select" [ref=f1e226]
                      - cell " 26/12/2026 15:30" [ref=f1e229]:
                        - generic [ref=f1e230]:
                          - generic [ref=f1e231]: 
                          - generic [ref=f1e234]:
                            - generic [ref=f1e235]: 26/12/2026
                            - generic [ref=f1e236]: 15:30
                      - cell "68888" [ref=f1e237]
                      - cell [ref=f1e238]
                      - cell "111211126888820267c7ae" [ref=f1e239]
                      - cell [ref=f1e240]:
                        - button "0" [ref=f1e242]
                      - cell "Appointment" [ref=f1e243]
                      - cell "Confirmed" [ref=f1e244]
                      - cell [ref=f1e252]:
                        - generic [ref=f1e254]:
                          - generic "Send notification" [ref=f1e256]:
                            - button "Send notification" [ref=f1e257]:
                              - generic [aria-hidden] [ref=f1e259]: 
                          - button "Open" [ref=f1e261]
                      - cell [ref=f1e264]:
                        - button "More" [ref=f1e267]:
                          - generic [ref=f1e268]: 
                    - row [ref=f1e270] [cursor=pointer]:
                      - cell [ref=f1e271]:
                        - checkbox "Select" [ref=f1e276]
                      - cell " 26/12/2026 13:30" [ref=f1e279]:
                        - generic [ref=f1e280]:
                          - generic [ref=f1e281]: 
                          - generic [ref=f1e284]:
                            - generic [ref=f1e285]: 26/12/2026
                            - generic [ref=f1e286]: 13:30
                      - cell "68885" [ref=f1e287]
                      - cell [ref=f1e288]
                      - cell "1112111268885202602f08" [ref=f1e289]
                      - cell [ref=f1e290]:
                        - button "0" [ref=f1e292]
                      - cell "Appointment" [ref=f1e293]
                      - cell "Confirmed" [ref=f1e294]
                      - cell [ref=f1e302]:
                        - generic [ref=f1e304]:
                          - generic "Send notification" [ref=f1e306]:
                            - button "Send notification" [ref=f1e307]:
                              - generic [aria-hidden] [ref=f1e309]: 
                          - button "Open" [ref=f1e311]
                      - cell [ref=f1e314]:
                        - button "More" [ref=f1e317]:
                          - generic [ref=f1e318]: 
                    - row [ref=f1e320] [cursor=pointer]:
                      - cell [ref=f1e321]:
                        - checkbox "Select" [ref=f1e326]
                      - cell " 26/12/2026 10:45" [ref=f1e329]:
                        - generic [ref=f1e330]:
                          - generic [ref=f1e331]: 
                          - generic [ref=f1e334]:
                            - generic [ref=f1e335]: 26/12/2026
                            - generic [ref=f1e336]: 10:45
                      - cell "68882" [ref=f1e337]
                      - cell [ref=f1e338]
                      - cell "111211126888220269f42b" [ref=f1e339]
                      - cell [ref=f1e340]:
                        - button "0" [ref=f1e342]
                      - cell "Appointment" [ref=f1e343]
                      - cell "Confirmed" [ref=f1e344]
                      - cell [ref=f1e352]:
                        - generic [ref=f1e354]:
                          - generic "Send notification" [ref=f1e356]:
                            - button "Send notification" [ref=f1e357]:
                              - generic [aria-hidden] [ref=f1e359]: 
                          - button "Open" [ref=f1e361]
                      - cell [ref=f1e364]:
                        - button "More" [ref=f1e367]:
                          - generic [ref=f1e368]: 
                    - row [ref=f1e370] [cursor=pointer]:
                      - cell [ref=f1e371]:
                        - checkbox "Select" [ref=f1e376]
                      - cell " 25/12/2026 08:00 " [ref=f1e379]:
                        - generic [ref=f1e380]:
                          - generic [ref=f1e381]: 
                          - generic [ref=f1e384]:
                            - generic [ref=f1e385]: 25/12/2026
                            - generic [ref=f1e386]: 08:00
                          - generic [ref=f1e387]: 
                      - cell "68682" [ref=f1e390]
                      - cell [ref=f1e391]
                      - cell "11121112686822026e0c5a" [ref=f1e392]
                      - cell [ref=f1e393]:
                        - button "0" [ref=f1e395]
                      - cell "Appointment" [ref=f1e396]
                      - cell "In progress" [ref=f1e397]
                      - cell [ref=f1e405]:
                        - generic [ref=f1e407]:
                          - generic "Send notification" [ref=f1e409]:
                            - button "Send notification" [ref=f1e410]:
                              - generic [aria-hidden] [ref=f1e412]: 
                          - button "Join" [ref=f1e414]
                      - cell [ref=f1e417]:
                        - button "More" [ref=f1e420]:
                          - generic [ref=f1e421]: 
                    - row [ref=f1e423] [cursor=pointer]:
                      - cell [ref=f1e424]:
                        - checkbox "Select" [ref=f1e429]
                      - cell " 24/12/2026 16:30" [ref=f1e432]:
                        - generic [ref=f1e433]:
                          - generic [ref=f1e434]: 
                          - generic [ref=f1e437]:
                            - generic [ref=f1e438]: 24/12/2026
                            - generic [ref=f1e439]: 16:30
                      - cell "68867" [ref=f1e440]
                      - cell [ref=f1e441]
                      - cell "1112111268867202685b35" [ref=f1e442]
                      - cell [ref=f1e443]:
                        - button "0" [ref=f1e445]
                      - cell "Appointment" [ref=f1e446]
                      - cell "Confirmed" [ref=f1e447]
                      - cell [ref=f1e455]:
                        - generic [ref=f1e457]:
                          - generic "Send notification" [ref=f1e459]:
                            - button "Send notification" [ref=f1e460]:
                              - generic [aria-hidden] [ref=f1e462]: 
                          - button "Open" [ref=f1e464]
                      - cell [ref=f1e467]:
                        - button "More" [ref=f1e470]:
                          - generic [ref=f1e471]: 
                    - row [ref=f1e473] [cursor=pointer]:
                      - cell [ref=f1e474]:
                        - checkbox "Select" [ref=f1e479]
                      - cell " 24/12/2026 15:45" [ref=f1e482]:
                        - generic [ref=f1e483]:
                          - generic [ref=f1e484]: 
                          - generic [ref=f1e487]:
                            - generic [ref=f1e488]: 24/12/2026
                            - generic [ref=f1e489]: 15:45
                      - cell "68873" [ref=f1e490]
                      - cell [ref=f1e491]
                      - cell "1112111268873202620788" [ref=f1e492]
                      - cell [ref=f1e493]:
                        - button "0" [ref=f1e495]
                      - cell "Appointment" [ref=f1e496]
                      - cell "Confirmed" [ref=f1e497]
                      - cell [ref=f1e505]:
                        - generic [ref=f1e507]:
                          - generic "Send notification" [ref=f1e509]:
                            - button "Send notification" [ref=f1e510]:
                              - generic [aria-hidden] [ref=f1e512]: 
                          - button "Open" [ref=f1e514]
                      - cell [ref=f1e517]:
                        - button "More" [ref=f1e520]:
                          - generic [ref=f1e521]: 
                    - row [ref=f1e523] [cursor=pointer]:
                      - cell [ref=f1e524]:
                        - checkbox "Select" [ref=f1e529]
                      - cell " 24/12/2026 13:30" [ref=f1e532]:
                        - generic [ref=f1e533]:
                          - generic [ref=f1e534]: 
                          - generic [ref=f1e537]:
                            - generic [ref=f1e538]: 24/12/2026
                            - generic [ref=f1e539]: 13:30
                      - cell "68870" [ref=f1e540]
                      - cell [ref=f1e541]
                      - cell "11121112688702026eb3b9" [ref=f1e542]
                      - cell [ref=f1e543]:
                        - button "0" [ref=f1e545]
                      - cell "Appointment" [ref=f1e546]
                      - cell "Confirmed" [ref=f1e547]
                      - cell [ref=f1e555]:
                        - generic [ref=f1e557]:
                          - generic "Send notification" [ref=f1e559]:
                            - button "Send notification" [ref=f1e560]:
                              - generic [aria-hidden] [ref=f1e562]: 
                          - button "Open" [ref=f1e564]
                      - cell [ref=f1e567]:
                        - button "More" [ref=f1e570]:
                          - generic [ref=f1e571]: 
                    - row [ref=f1e573] [cursor=pointer]:
                      - cell [ref=f1e574]:
                        - checkbox "Select" [ref=f1e579]
                      - cell " 24/12/2026 13:15" [ref=f1e582]:
                        - generic [ref=f1e583]:
                          - generic [ref=f1e584]: 
                          - generic [ref=f1e587]:
                            - generic [ref=f1e588]: 24/12/2026
                            - generic [ref=f1e589]: 13:15
                      - cell "68864" [ref=f1e590]
                      - cell [ref=f1e591]
                      - cell "11121112688642026767bd" [ref=f1e592]
                      - cell [ref=f1e593]:
                        - button "0" [ref=f1e595]
                      - cell "Appointment" [ref=f1e596]
                      - cell "Confirmed" [ref=f1e597]
                      - cell [ref=f1e605]:
                        - generic [ref=f1e607]:
                          - generic "Send notification" [ref=f1e609]:
                            - button "Send notification" [ref=f1e610]:
                              - generic [aria-hidden] [ref=f1e612]: 
                          - button "Open" [ref=f1e614]
                      - cell [ref=f1e617]:
                        - button "More" [ref=f1e620]:
                          - generic [ref=f1e621]: 
                    - row [ref=f1e623] [cursor=pointer]:
                      - cell [ref=f1e624]:
                        - checkbox "Select" [ref=f1e629]
                      - cell " 23/12/2026 10:45" [ref=f1e632]:
                        - generic [ref=f1e633]:
                          - generic [ref=f1e634]: 
                          - generic [ref=f1e637]:
                            - generic [ref=f1e638]: 23/12/2026
                            - generic [ref=f1e639]: 10:45
                      - cell "68912" [ref=f1e640]
                      - cell [ref=f1e641]
                      - cell "1112111268912202634d1f" [ref=f1e642]
                      - cell [ref=f1e643]:
                        - button "0" [ref=f1e645]
                      - cell "Appointment" [ref=f1e646]
                      - cell "Confirmed" [ref=f1e647]
                      - cell [ref=f1e655]:
                        - generic [ref=f1e657]:
                          - generic "Send notification" [ref=f1e659]:
                            - button "Send notification" [ref=f1e660]:
                              - generic [aria-hidden] [ref=f1e662]: 
                          - button "Open" [ref=f1e664]
                      - cell [ref=f1e667]:
                        - button "More" [ref=f1e670]:
                          - generic [ref=f1e671]: 
                    - row [ref=f1e673] [cursor=pointer]:
                      - cell [ref=f1e674]:
                        - checkbox "Select" [ref=f1e679]
                      - cell " 23/12/2026 10:00 " [ref=f1e682]:
                        - generic [ref=f1e683]:
                          - generic [ref=f1e684]: 
                          - generic [ref=f1e687]:
                            - generic [ref=f1e688]: 23/12/2026
                            - generic [ref=f1e689]: 10:00
                          - generic [ref=f1e690]: 
                      - cell "69545" [ref=f1e693]
                      - cell [ref=f1e694]
                      - cell "111211126954520263bf19" [ref=f1e695]
                      - cell [ref=f1e696]:
                        - button "1" [ref=f1e698]
                      - cell "Appointment" [ref=f1e699]
                      - cell "Confirmed" [ref=f1e700]
                      - cell [ref=f1e708]:
                        - generic [ref=f1e710]:
                          - generic "Send notification" [ref=f1e712]:
                            - button "Send notification" [ref=f1e713]:
                              - generic [aria-hidden] [ref=f1e715]: 
                          - button "Open" [ref=f1e717]
                      - cell [ref=f1e720]:
                        - button "More" [ref=f1e723]:
                          - generic [ref=f1e724]: 
                    - row [ref=f1e726] [cursor=pointer]:
                      - cell [ref=f1e727]:
                        - checkbox "Select" [ref=f1e732]
                      - cell " 23/12/2026 10:00 " [ref=f1e735]:
                        - generic [ref=f1e736]:
                          - generic [ref=f1e737]: 
                          - generic [ref=f1e740]:
                            - generic [ref=f1e741]: 23/12/2026
                            - generic [ref=f1e742]: 10:00
                          - generic [ref=f1e743]: 
                      - cell "69546" [ref=f1e746]
                      - cell [ref=f1e747]
                      - cell "11121112695462026c16ea" [ref=f1e748]
                      - cell [ref=f1e749]:
                        - button "1" [ref=f1e751]
                      - cell "Appointment" [ref=f1e752]
                      - cell "Confirmed" [ref=f1e753]
                      - cell [ref=f1e761]:
                        - generic [ref=f1e763]:
                          - generic "Send notification" [ref=f1e765]:
                            - button "Send notification" [ref=f1e766]:
                              - generic [aria-hidden] [ref=f1e768]: 
                          - button "Open" [ref=f1e770]
                      - cell [ref=f1e773]:
                        - button "More" [ref=f1e776]:
                          - generic [ref=f1e777]: 
                    - row [ref=f1e779] [cursor=pointer]:
                      - cell [ref=f1e780]:
                        - checkbox "Select" [ref=f1e785]
                      - cell " 23/12/2026 10:00 " [ref=f1e788]:
                        - generic [ref=f1e789]:
                          - generic [ref=f1e790]: 
                          - generic [ref=f1e793]:
                            - generic [ref=f1e794]: 23/12/2026
                            - generic [ref=f1e795]: 10:00
                          - generic [ref=f1e796]: 
                      - cell "69549" [ref=f1e799]
                      - cell [ref=f1e800]
                      - cell "11121112695492026b3ad5" [ref=f1e801]
                      - cell [ref=f1e802]:
                        - button "1" [ref=f1e804]
                      - cell "Appointment" [ref=f1e805]
                      - cell "Confirmed" [ref=f1e806]
                      - cell [ref=f1e814]:
                        - generic [ref=f1e816]:
                          - generic "Send notification" [ref=f1e818]:
                            - button "Send notification" [ref=f1e819]:
                              - generic [aria-hidden] [ref=f1e821]: 
                          - button "Open" [ref=f1e823]
                      - cell [ref=f1e826]:
                        - button "More" [ref=f1e829]:
                          - generic [ref=f1e830]: 
                    - row [ref=f1e832] [cursor=pointer]:
                      - cell [ref=f1e833]:
                        - checkbox "Select" [ref=f1e838]
                      - cell " 23/12/2026 10:00 " [ref=f1e841]:
                        - generic [ref=f1e842]:
                          - generic [ref=f1e843]: 
                          - generic [ref=f1e846]:
                            - generic [ref=f1e847]: 23/12/2026
                            - generic [ref=f1e848]: 10:00
                          - generic [ref=f1e849]: 
                      - cell "69542" [ref=f1e852]
                      - cell [ref=f1e853]
                      - cell "11121112695422026256f5" [ref=f1e854]
                      - cell [ref=f1e855]:
                        - button "1" [ref=f1e857]
                      - cell "Appointment" [ref=f1e858]
                      - cell "Confirmed" [ref=f1e859]
                      - cell [ref=f1e867]:
                        - generic [ref=f1e869]:
                          - generic "Send notification" [ref=f1e871]:
                            - button "Send notification" [ref=f1e872]:
                              - generic [aria-hidden] [ref=f1e874]: 
                          - button "Open" [ref=f1e876]
                      - cell [ref=f1e879]:
                        - button "More" [ref=f1e882]:
                          - generic [ref=f1e883]: 
                    - row [ref=f1e885] [cursor=pointer]:
                      - cell [ref=f1e886]:
                        - checkbox "Select" [ref=f1e891]
                      - cell " 23/12/2026 10:00 " [ref=f1e894]:
                        - generic [ref=f1e895]:
                          - generic [ref=f1e896]: 
                          - generic [ref=f1e899]:
                            - generic [ref=f1e900]: 23/12/2026
                            - generic [ref=f1e901]: 10:00
                          - generic [ref=f1e902]: 
                      - cell "69544" [ref=f1e905]
                      - cell [ref=f1e906]
                      - cell "11121112695442026880bc" [ref=f1e907]
                      - cell [ref=f1e908]:
                        - button "1" [ref=f1e910]
                      - cell "Appointment" [ref=f1e911]
                      - cell "Confirmed" [ref=f1e912]
                      - cell [ref=f1e920]:
                        - generic [ref=f1e922]:
                          - generic "Send notification" [ref=f1e924]:
                            - button "Send notification" [ref=f1e925]:
                              - generic [aria-hidden] [ref=f1e927]: 
                          - button "Open" [ref=f1e929]
                      - cell [ref=f1e932]:
                        - button "More" [ref=f1e935]:
                          - generic [ref=f1e936]: 
                    - row [ref=f1e938] [cursor=pointer]:
                      - cell [ref=f1e939]:
                        - checkbox "Select" [ref=f1e944]
                      - cell " 23/12/2026 10:00 " [ref=f1e947]:
                        - generic [ref=f1e948]:
                          - generic [ref=f1e949]: 
                          - generic [ref=f1e952]:
                            - generic [ref=f1e953]: 23/12/2026
                            - generic [ref=f1e954]: 10:00
                          - generic [ref=f1e955]: 
                      - cell "69541" [ref=f1e958]
                      - cell [ref=f1e959]
                      - cell "11121112695412026cc3a9" [ref=f1e960]
                      - cell [ref=f1e961]:
                        - button "1" [ref=f1e963]
                      - cell "Appointment" [ref=f1e964]
                      - cell "Confirmed" [ref=f1e965]
                      - cell [ref=f1e973]:
                        - generic [ref=f1e975]:
                          - generic "Send notification" [ref=f1e977]:
                            - button "Send notification" [ref=f1e978]:
                              - generic [aria-hidden] [ref=f1e980]: 
                          - button "Open" [ref=f1e982]
                      - cell [ref=f1e985]:
                        - button "More" [ref=f1e988]:
                          - generic [ref=f1e989]: 
                    - row [ref=f1e991] [cursor=pointer]:
                      - cell [ref=f1e992]:
                        - checkbox "Select" [ref=f1e997]
                      - cell " 23/12/2026 10:00 " [ref=f1e1000]:
                        - generic [ref=f1e1001]:
                          - generic [ref=f1e1002]: 
                          - generic [ref=f1e1005]:
                            - generic [ref=f1e1006]: 23/12/2026
                            - generic [ref=f1e1007]: 10:00
                          - generic [ref=f1e1008]: 
                      - cell "69535" [ref=f1e1011]
                      - cell [ref=f1e1012]
                      - cell "111211126953520265674b" [ref=f1e1013]
                      - cell [ref=f1e1014]:
                        - button "1" [ref=f1e1016]
                      - cell "Appointment" [ref=f1e1017]
                      - cell "Confirmed" [ref=f1e1018]
                      - cell [ref=f1e1026]:
                        - generic [ref=f1e1028]:
                          - generic "Send notification" [ref=f1e1030]:
                            - button "Send notification" [ref=f1e1031]:
                              - generic [aria-hidden] [ref=f1e1033]: 
                          - button "Open" [ref=f1e1035]
                      - cell [ref=f1e1038]:
                        - button "More" [ref=f1e1041]:
                          - generic [ref=f1e1042]: 
                    - row [ref=f1e1044] [cursor=pointer]:
                      - cell [ref=f1e1045]:
                        - checkbox "Select" [ref=f1e1050]
                      - cell " 23/12/2026 10:00 " [ref=f1e1053]:
                        - generic [ref=f1e1054]:
                          - generic [ref=f1e1055]: 
                          - generic [ref=f1e1058]:
                            - generic [ref=f1e1059]: 23/12/2026
                            - generic [ref=f1e1060]: 10:00
                          - generic [ref=f1e1061]: 
                      - cell "69543" [ref=f1e1064]
                      - cell [ref=f1e1065]
                      - cell "1112111269543202669f34" [ref=f1e1066]
                      - cell [ref=f1e1067]:
                        - button "1" [ref=f1e1069]
                      - cell "Appointment" [ref=f1e1070]
                      - cell "Confirmed" [ref=f1e1071]
                      - cell [ref=f1e1079]:
                        - generic [ref=f1e1081]:
                          - generic "Send notification" [ref=f1e1083]:
                            - button "Send notification" [ref=f1e1084]:
                              - generic [aria-hidden] [ref=f1e1086]: 
                          - button "Open" [ref=f1e1088]
                      - cell [ref=f1e1091]:
                        - button "More" [ref=f1e1094]:
                          - generic [ref=f1e1095]: 
                    - row [ref=f1e1097] [cursor=pointer]:
                      - cell [ref=f1e1098]:
                        - checkbox "Select" [ref=f1e1103]
                      - cell " 23/12/2026 10:00 " [ref=f1e1106]:
                        - generic [ref=f1e1107]:
                          - generic [ref=f1e1108]: 
                          - generic [ref=f1e1111]:
                            - generic [ref=f1e1112]: 23/12/2026
                            - generic [ref=f1e1113]: 10:00
                          - generic [ref=f1e1114]: 
                      - cell "69536" [ref=f1e1117]
                      - cell [ref=f1e1118]
                      - cell "111211126953620260fe05" [ref=f1e1119]
                      - cell [ref=f1e1120]:
                        - button "1" [ref=f1e1122]
                      - cell "Appointment" [ref=f1e1123]
                      - cell "Confirmed" [ref=f1e1124]
                      - cell [ref=f1e1132]:
                        - generic [ref=f1e1134]:
                          - generic "Send notification" [ref=f1e1136]:
                            - button "Send notification" [ref=f1e1137]:
                              - generic [aria-hidden] [ref=f1e1139]: 
                          - button "Open" [ref=f1e1141]
                      - cell [ref=f1e1144]:
                        - button "More" [ref=f1e1147]:
                          - generic [ref=f1e1148]: 
                    - row [ref=f1e1150] [cursor=pointer]:
                      - cell [ref=f1e1151]:
                        - checkbox "Select" [ref=f1e1156]
                      - cell " 23/12/2026 10:00 " [ref=f1e1159]:
                        - generic [ref=f1e1160]:
                          - generic [ref=f1e1161]: 
                          - generic [ref=f1e1164]:
                            - generic [ref=f1e1165]: 23/12/2026
                            - generic [ref=f1e1166]: 10:00
                          - generic [ref=f1e1167]: 
                      - cell "69547" [ref=f1e1170]
                      - cell [ref=f1e1171]
                      - cell "111211126954720266f87d" [ref=f1e1172]
                      - cell [ref=f1e1173]:
                        - button "1" [ref=f1e1175]
                      - cell "Appointment" [ref=f1e1176]
                      - cell "Confirmed" [ref=f1e1177]
                      - cell [ref=f1e1185]:
                        - generic [ref=f1e1187]:
                          - generic "Send notification" [ref=f1e1189]:
                            - button "Send notification" [ref=f1e1190]:
                              - generic [aria-hidden] [ref=f1e1192]: 
                          - button "Open" [ref=f1e1194]
                      - cell [ref=f1e1197]:
                        - button "More" [ref=f1e1200]:
                          - generic [ref=f1e1201]: 
                    - row [ref=f1e1203] [cursor=pointer]:
                      - cell [ref=f1e1204]:
                        - checkbox "Select" [ref=f1e1209]
                      - cell " 23/12/2026 10:00 " [ref=f1e1212]:
                        - generic [ref=f1e1213]:
                          - generic [ref=f1e1214]: 
                          - generic [ref=f1e1217]:
                            - generic [ref=f1e1218]: 23/12/2026
                            - generic [ref=f1e1219]: 10:00
                          - generic [ref=f1e1220]: 
                      - cell "69550" [ref=f1e1223]
                      - cell [ref=f1e1224]
                      - cell "11121112695502026e6637" [ref=f1e1225]
                      - cell [ref=f1e1226]:
                        - button "1" [ref=f1e1228]
                      - cell "Appointment" [ref=f1e1229]
                      - cell "Confirmed" [ref=f1e1230]
                      - cell [ref=f1e1238]:
                        - generic [ref=f1e1240]:
                          - generic "Send notification" [ref=f1e1242]:
                            - button "Send notification" [ref=f1e1243]:
                              - generic [aria-hidden] [ref=f1e1245]: 
                          - button "Open" [ref=f1e1247]
                      - cell [ref=f1e1250]:
                        - button "More" [ref=f1e1253]:
                          - generic [ref=f1e1254]: 
                - generic [ref=f1e1256]:
                  - generic [ref=f1e1257]: 1 - 20 of 191
                  - navigation "Paginación de resultados" [ref=f1e1260]:
                    - generic [ref=f1e1261]:
                      - button "Página 1" [ref=f1e1262] [cursor=pointer]: "1"
                      - button "Página 2" [ref=f1e1263] [cursor=pointer]: "2"
                      - button "Página 3" [ref=f1e1264] [cursor=pointer]: "3"
                      - generic [ref=f1e1268]:
                        - generic [ref=f1e1269] [cursor=pointer]:
                          - generic [ref=f1e1270]: ...
                          - combobox "Ir a otra página": ...
                        - group [aria-hidden]
                      - button "Página 8" [ref=f1e1272] [cursor=pointer]: "8"
                      - button "Página 9" [ref=f1e1273] [cursor=pointer]: "9"
                      - button "Página 10" [ref=f1e1274] [cursor=pointer]: "10"
                    - button "Página siguiente" [ref=f1e1276] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f1e1277]: 
            - generic [ref=f1e1279]:
              - generic [ref=f1e1280] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=f1e1281] [cursor=pointer]: Privacy policy
            - generic [ref=f1e1282]:
              - generic [ref=f1e1283]:
                - generic [ref=f1e1284] [cursor=pointer]: 
                - generic [ref=f1e1286]: 0 selected
              - generic [ref=f1e1289] [cursor=pointer]:
                - generic [ref=f1e1291]: 
                - generic [ref=f1e1292]: SELECT ALL
  - generic [ref=f1e1293]:
    - generic [ref=f1e1297]:
      - generic [ref=f1e1298]: New version OVAC 8.8
      - generic [ref=f1e1299]:
        - generic [ref=f1e1300]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=f1e1301]: Review upgrades
    - button [ref=f1e1307] [cursor=pointer]
```

# Test source

```ts
  2776 |     await test.step(`Add new documentation "${newDocTitle}" inside live room #${appointmentId}`, async () => {
  2777 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'networkidle' });
  2778 |       await this.dismissToastOrModal();
  2779 | 
  2780 |       const docTab = this.page.locator('button[aria-label="Documentation"], [role="tab"]').filter({ hasText: /Documentation|Documentación/i }).first()
  2781 |         .or(this.page.locator('button[aria-label="Documentation"]').first());
  2782 |       await docTab.waitFor({ state: 'visible', timeout: 15000 });
  2783 |       await docTab.click({ force: true });
  2784 | 
  2785 |       const addBtn = this.page.locator('#default-page-button:visible, .MuiFab-root:visible, button:has(.ri-add-line):visible').last();
  2786 |       await addBtn.waitFor({ state: 'visible', timeout: 10000 });
  2787 |       await addBtn.click({ force: true });
  2788 | 
  2789 |       const titleInput = this.page.locator('#document-editor-title-input:visible').first();
  2790 |       await titleInput.waitFor({ state: 'visible', timeout: 10000 });
  2791 |       await titleInput.fill(newDocTitle);
  2792 | 
  2793 |       const saveBtn = this.page.locator('#-button-accept:visible, button:visible').filter({ hasText: /^Save$|^Guardar$/i }).last();
  2794 |       await saveBtn.evaluate(el => (el as HTMLElement).click());
  2795 |       await expect(titleInput).toBeHidden({ timeout: 10000 });
  2796 | 
  2797 |       await expect(this.page.getByText(newDocTitle).first()).toBeVisible({ timeout: 10000 });
  2798 |     });
  2799 |   }
  2800 | 
  2801 |   /**
  2802 |    * Toggles a configuration switch on Prepare Configuration tab and clicks Continue to save to Review (OVAC-5171).
  2803 |    */
  2804 |   async saveConfigurationChangesAndContinueToReview(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  2805 |     await test.step(`Toggle option and save Configuration changes via Continue for #${appointmentId}`, async () => {
  2806 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'networkidle' });
  2807 |       await this.dismissToastOrModal();
  2808 | 
  2809 |       const trialLabel = this.page.getByText(/Trial meeting|Cita de prueba/i).first();
  2810 |       await trialLabel.waitFor({ state: 'visible', timeout: 10000 });
  2811 |       const toggle = trialLabel.locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]').locator('input').first();
  2812 |       const wasChecked = await toggle.isChecked();
  2813 |       await toggle.click({ force: true });
  2814 |       await expect(toggle).toBeChecked({ checked: !wasChecked, timeout: 5000 });
  2815 | 
  2816 |       const continueBtn = this.page.locator('#ordenDelDiaNext').or(this.page.getByRole('button', { name: /^Continue|^Continuar/i })).first();
  2817 |       await continueBtn.click();
  2818 |       await this.page.waitForURL(/\/prepare\/review/i, { timeout: 15000 });
  2819 | 
  2820 |       // Reload configuration page to verify change persisted via Continue
  2821 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'networkidle' });
  2822 |       const persistedToggle = this.page.getByText(/Trial meeting|Cita de prueba/i).first()
  2823 |         .locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]')
  2824 |         .locator('input')
  2825 |         .first();
  2826 |       await expect(persistedToggle).toBeChecked({ checked: !wasChecked, timeout: 10000 });
  2827 |     });
  2828 |   }
  2829 | 
  2830 |   /**
  2831 |    * Verifies all Appointments grid column options exist in Column Settings and toggling a column hides/restores its header (OVAC-4949).
  2832 |    */
  2833 |   async verifyAllColumnsAndToggleVisibility(companyId: number = envConfig.defaults.companyId) {
  2834 |     await test.step('Verify all column options in Appointments grid and toggle column visibility', async () => {
  2835 |       await this.navigateToAppointmentsPage(companyId);
  2836 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 15000 });
  2837 | 
  2838 |       const gearIcon = this.page.locator('th .ri-settings-4-line').first();
  2839 |       await gearIcon.waitFor({ state: 'visible', timeout: 10000 });
  2840 |       await gearIcon.click();
  2841 |       await this.page.waitForTimeout(400);
  2842 | 
  2843 |       const optionLocators = this.page.locator('[role="option"]:visible');
  2844 |       await optionLocators.first().waitFor({ state: 'visible', timeout: 5000 });
  2845 |       const optionTexts = (await optionLocators.allInnerTexts()).map(t => t.trim()).filter(Boolean);
  2846 | 
  2847 |       const expectedColumns = [
  2848 |         'Date',
  2849 |         'Ref.',
  2850 |         'External ID',
  2851 |         'Record',
  2852 |         'Attendees',
  2853 |         'Procedure',
  2854 |         'Documents',
  2855 |         'Assigned agent',
  2856 |         'Attendance',
  2857 |         'Type',
  2858 |         'Entity',
  2859 |         'Status',
  2860 |         'Resolution status',
  2861 |         'Actions',
  2862 |       ];
  2863 |       for (const col of expectedColumns) {
  2864 |         expect(optionTexts, `Expected column option "${col}" in [${optionTexts.join(', ')}]`).toContain(col);
  2865 |       }
  2866 | 
  2867 |       // Toggle 'Entity' column off and verify table header hides it, then restore cleanly in finally
  2868 |       const entityOption = this.page.locator('#inputHeader-option-10').first();
  2869 |       await entityOption.waitFor({ state: 'visible', timeout: 5000 });
  2870 |       let toggledOff = false;
  2871 |       try {
  2872 |         await entityOption.click();
  2873 |         toggledOff = true;
  2874 |         await this.page.waitForTimeout(500);
  2875 | 
> 2876 |         await expect(this.page.getByRole('columnheader', { name: /^Entity\b/i })).toHaveCount(0, { timeout: 5000 });
       |                                                                                   ^ Error: expect(locator).toHaveCount(expected) failed
  2877 |       } finally {
  2878 |         if (toggledOff) {
  2879 |           await this.page.locator('th .ri-settings-4-line').first().click();
  2880 |           await entityOption.waitFor({ state: 'visible', timeout: 5000 });
  2881 |           await entityOption.click();
  2882 |           await this.page.waitForTimeout(600);
  2883 |         }
  2884 |       }
  2885 | 
  2886 |       await expect(this.page.getByRole('columnheader', { name: /^Entity\b/i }).first()).toBeVisible({ timeout: 10000 });
  2887 |     });
  2888 |   }
  2889 | 
  2890 |   /**
  2891 |    * Verifies searching video-call appointments and in-person appointments by ID/reference/participant (OVAC-4946).
  2892 |    */
  2893 |   async verifySearchVideoAndInPersonAppointments(videoAppointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  2894 |     await test.step(`Search video appointment #${videoAppointmentId} and verify in-person appointment search`, async () => {
  2895 |       await this.navigateToAppointmentsPage(companyId);
  2896 | 
  2897 |       // 1. Video-appointments tab search
  2898 |       await this.searchAppointment(videoAppointmentId);
  2899 |       const videoRow = await this.getAppointmentRow(videoAppointmentId);
  2900 |       await expect(videoRow).toContainText(String(videoAppointmentId));
  2901 | 
  2902 |       await this.searchAppointment(`NO_MATCH_${Date.now()}`);
  2903 |       await expect(this.page.locator('table tbody tr').filter({ hasText: String(videoAppointmentId) })).toHaveCount(0, { timeout: 5000 });
  2904 | 
  2905 |       // 2. Switch to In-person appointments tab and verify search
  2906 |       const inPersonTab = this.page.getByRole('tab', { name: /In-person appointments|Citas presenciales/i }).first();
  2907 |       await inPersonTab.click();
  2908 |       await this.page.waitForTimeout(1000);
  2909 | 
  2910 |       await this.searchInput.fill('');
  2911 |       await this.searchInput.press('Enter');
  2912 |       await this.page.waitForTimeout(1000);
  2913 | 
  2914 |       // Expand period/status if default filter has no in-person rows
  2915 |       if ((await this.tableRows.count()) === 0) {
  2916 |         await this.periodFilterButton.locator('..').click({ force: true });
  2917 |         await this.page.waitForTimeout(400);
  2918 |         const allPeriodOpt = this.page.locator('[role="option"], li').filter({ hasText: /All|Todos|Year|Año/i }).last();
  2919 |         if (await allPeriodOpt.isVisible({ timeout: 3000 }).catch(() => false)) {
  2920 |           await allPeriodOpt.click();
  2921 |         }
  2922 |         await this.page.keyboard.press('Escape');
  2923 |         await this.page.waitForTimeout(1000);
  2924 |       }
  2925 | 
  2926 |       if ((await this.tableRows.count()) === 0) {
  2927 |         await this.filterByStatus('Completed');
  2928 |       }
  2929 | 
  2930 |       const rowCount = await this.tableRows.count();
  2931 |       expect(rowCount, 'Expected at least one In-person appointment row to verify search').toBeGreaterThan(0);
  2932 | 
  2933 |       const firstRowCells = (await this.tableRows.first().locator('td').allInnerTexts()).map(t => t.trim()).filter(Boolean);
  2934 |       const searchToken =
  2935 |         firstRowCells.find(c => /^\d{4,}$/.test(c)) ??
  2936 |         firstRowCells.find(c => c.length >= 3 && !/^\d{2}\/\d{2}\/\d{4}/.test(c)) ??
  2937 |         firstRowCells[1] ??
  2938 |         firstRowCells[0] ??
  2939 |         '';
  2940 |       expect(searchToken.length).toBeGreaterThan(0);
  2941 | 
  2942 |       await this.searchAppointment(searchToken);
  2943 |       await expect(this.tableRows.filter({ hasText: searchToken }).first()).toBeVisible({ timeout: 10000 });
  2944 | 
  2945 |       await this.searchAppointment(`NO_MATCH_${Date.now()}`);
  2946 |       await expect(this.tableRows.filter({ hasText: searchToken })).toHaveCount(0, { timeout: 5000 });
  2947 |     });
  2948 |   }
  2949 | 
  2950 |   /**
  2951 |    * Verifies Calendar view displays the create appointment drawer and event 3-dots action menu (OVAC-4945).
  2952 |    */
  2953 |   async verifyCalendarViewCreateAndThreeDotMenu(participantFullName: string, companyId: number = envConfig.defaults.companyId) {
  2954 |     await test.step('Verify Calendar view create appointment drawer and 3-dot menu', async () => {
  2955 |       await this.navigateToAppointmentsPage(companyId);
  2956 |       await this.switchToCalendarView();
  2957 | 
  2958 |       const calendarContainer = this.page.locator('.rbc-calendar, [class*="calendar"], [class*="rbc-"]').first();
  2959 |       await expect(calendarContainer).toBeVisible({ timeout: 10000 });
  2960 | 
  2961 |       // Open Create Appointment drawer from Calendar view '+' FAB and close cleanly
  2962 |       const addFab = this.page.locator('button[aria-label="Floating action button"], .MuiFab-root, button:has(.ri-add-line)').first();
  2963 |       await addFab.waitFor({ state: 'visible', timeout: 10000 });
  2964 |       await addFab.click();
  2965 | 
  2966 |       const createDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
  2967 |       await expect(createDrawer).toBeVisible({ timeout: 10000 });
  2968 |       await expect(createDrawer).toContainText(/procedure|trámite|Add procedure|Select/i, { timeout: 5000 });
  2969 |       await this.page.waitForTimeout(500);
  2970 | 
  2971 |       const closeBtn = createDrawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
  2972 |       if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  2973 |         await closeBtn.click();
  2974 |       } else {
  2975 |         await this.page.keyboard.press('Escape');
  2976 |       }
```