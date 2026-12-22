# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Organization & Company Settings Tests >> The fields for the "Documents rejected" email notification should have default texts if the notification is not modified @OVAC-5679 @regression
- Location: tests/institutions/institutionsTests.spec.ts:309:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('#user-settings-edit-company') to be visible

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - /url: /company/1112/procedures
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
            - button [expanded] [ref=e82] [cursor=pointer]:
              - button "Button user" [ref=e84]:
                - generic [ref=e87]:
                  - img "Logo Virtual Citizen Service Office" [ref=e89]
                  - generic [ref=e90]: 
        - generic [ref=e92]:
          - button "Actions" [ref=e95] [cursor=pointer]:
            - generic [ref=e96]: 
          - generic [ref=e98]:
            - tablist "Pestañas" [ref=e102]:
              - tab "Video-appointments" [selected] [ref=e103] [cursor=pointer]:
                - paragraph [ref=e105]: Video-appointments
              - tab "In-person appointments" [ref=e106] [cursor=pointer]:
                - paragraph [ref=e108]: In-person appointments
            - generic [ref=e110]:
              - generic [ref=e112]:
                - generic [ref=e113]:
                  - generic [ref=e115]:
                    - generic [ref=e118]:
                      - generic [ref=e119] [cursor=pointer]:
                        - generic [ref=e121]:
                          - generic [ref=e122]: 
                          - generic [ref=e123]: List view
                        - combobox "Campo de texto": "[object Object]"
                      - group [aria-hidden]
                    - generic [ref=e129]:
                      - generic [ref=e130] [cursor=pointer]:
                        - generic [ref=e131]: Confirmed, In progress, Pending report, Completed, In pause
                        - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                        - generic [ref=e132]: Status
                      - group [aria-hidden]
                    - generic [ref=e138]:
                      - generic [ref=e139] [cursor=pointer]:
                        - generic [ref=e140]: This week
                        - combobox "Period": This week
                        - generic [ref=e141]: Period
                      - group [aria-hidden]
                    - button "Botón" [ref=e145] [cursor=pointer]:
                      - generic [ref=e146]: 
                  - generic [ref=e147]:
                    - generic [ref=e148]:
                      - paragraph [ref=e149]: Search by participant or record
                      - generic [ref=e152]:
                        - button "Search" [ref=e154] [cursor=pointer]:
                          - generic [ref=e155]: 
                        - textbox "Search by participant or record" [ref=e156]:
                          - /placeholder: Search
                    - button "Help" [ref=e157] [cursor=pointer]:
                      - generic [ref=e158]: 
                - generic [ref=e166]:
                  - table [ref=e167]:
                    - rowgroup [ref=e168]:
                      - row [ref=e169]:
                        - columnheader "Selection" [ref=e170]
                        - columnheader "Date Date " [ref=e172]:
                          - generic [ref=e173]: Date
                          - button "Date " [ref=e174] [cursor=pointer]:
                            - generic [ref=e175]: Date
                            - generic [ref=e176]: 
                        - columnheader "Ref. Ref. " [ref=e178]:
                          - generic [ref=e179]: Ref.
                          - button "Ref. " [ref=e180] [cursor=pointer]:
                            - generic [ref=e181]: Ref.
                            - generic [ref=e182]: 
                        - columnheader "External ID External ID " [ref=e184]:
                          - generic [ref=e185]: External ID
                          - button "External ID " [ref=e186] [cursor=pointer]:
                            - generic [ref=e187]: External ID
                            - generic [ref=e188]: 
                        - columnheader "Record Record " [ref=e190]:
                          - generic [ref=e191]: Record
                          - button "Record " [ref=e192] [cursor=pointer]:
                            - generic [ref=e193]: Record
                            - generic [ref=e194]: 
                        - columnheader "Documents" [ref=e196]
                        - columnheader "Type Type " [ref=e197]:
                          - generic [ref=e198]: Type
                          - button "Type " [ref=e199] [cursor=pointer]:
                            - generic [ref=e200]: Type
                            - generic [ref=e201]: 
                        - columnheader "Status Status " [ref=e203]:
                          - generic [ref=e204]: Status
                          - button "Status " [ref=e205] [cursor=pointer]:
                            - generic [ref=e206]: Status
                            - generic [ref=e207]: 
                        - columnheader "Actions" [ref=e209]
                        - columnheader "Actions [object Object]" [ref=e210]:
                          - generic [ref=e211]: Actions
                          - generic [ref=e214]:
                            - generic [ref=e215] [cursor=pointer]:
                              - generic [aria-hidden] [ref=e217]: 
                              - combobox "Settings": "[object Object]"
                            - group [aria-hidden]
                    - rowgroup [ref=e219]:
                      - row [ref=e220] [cursor=pointer]:
                        - cell [ref=e221]:
                          - checkbox "Select" [ref=e226]
                        - cell " 26/12/2026 15:30" [ref=e229]:
                          - generic [ref=e230]:
                            - generic [ref=e231]: 
                            - generic [ref=e234]:
                              - generic [ref=e235]: 26/12/2026
                              - generic [ref=e236]: 15:30
                        - cell "68888" [ref=e237]
                        - cell [ref=e238]
                        - cell "111211126888820267c7ae" [ref=e239]
                        - cell [ref=e240]:
                          - button "0" [ref=e242]
                        - cell "Appointment" [ref=e243]
                        - cell "Confirmed" [ref=e244]
                        - cell [ref=e252]:
                          - generic [ref=e254]:
                            - generic "Send notification" [ref=e256]:
                              - button "Send notification" [ref=e257]:
                                - generic [aria-hidden] [ref=e259]: 
                            - button "Open" [ref=e261]
                        - cell [ref=e264]:
                          - button "More" [ref=e267]:
                            - generic [ref=e268]: 
                      - row [ref=e270] [cursor=pointer]:
                        - cell [ref=e271]:
                          - checkbox "Select" [ref=e276]
                        - cell " 26/12/2026 13:30" [ref=e279]:
                          - generic [ref=e280]:
                            - generic [ref=e281]: 
                            - generic [ref=e284]:
                              - generic [ref=e285]: 26/12/2026
                              - generic [ref=e286]: 13:30
                        - cell "68885" [ref=e287]
                        - cell [ref=e288]
                        - cell "1112111268885202602f08" [ref=e289]
                        - cell [ref=e290]:
                          - button "0" [ref=e292]
                        - cell "Appointment" [ref=e293]
                        - cell "Confirmed" [ref=e294]
                        - cell [ref=e302]:
                          - generic [ref=e304]:
                            - generic "Send notification" [ref=e306]:
                              - button "Send notification" [ref=e307]:
                                - generic [aria-hidden] [ref=e309]: 
                            - button "Open" [ref=e311]
                        - cell [ref=e314]:
                          - button "More" [ref=e317]:
                            - generic [ref=e318]: 
                      - row [ref=e320] [cursor=pointer]:
                        - cell [ref=e321]:
                          - checkbox "Select" [ref=e326]
                        - cell " 26/12/2026 10:45" [ref=e329]:
                          - generic [ref=e330]:
                            - generic [ref=e331]: 
                            - generic [ref=e334]:
                              - generic [ref=e335]: 26/12/2026
                              - generic [ref=e336]: 10:45
                        - cell "68882" [ref=e337]
                        - cell [ref=e338]
                        - cell "111211126888220269f42b" [ref=e339]
                        - cell [ref=e340]:
                          - button "0" [ref=e342]
                        - cell "Appointment" [ref=e343]
                        - cell "Confirmed" [ref=e344]
                        - cell [ref=e352]:
                          - generic [ref=e354]:
                            - generic "Send notification" [ref=e356]:
                              - button "Send notification" [ref=e357]:
                                - generic [aria-hidden] [ref=e359]: 
                            - button "Open" [ref=e361]
                        - cell [ref=e364]:
                          - button "More" [ref=e367]:
                            - generic [ref=e368]: 
                      - row [ref=e370] [cursor=pointer]:
                        - cell [ref=e371]:
                          - checkbox "Select" [ref=e376]
                        - cell " 25/12/2026 08:00 " [ref=e379]:
                          - generic [ref=e380]:
                            - generic [ref=e381]: 
                            - generic [ref=e384]:
                              - generic [ref=e385]: 25/12/2026
                              - generic [ref=e386]: 08:00
                            - generic [ref=e387]: 
                        - cell "68682" [ref=e390]
                        - cell [ref=e391]
                        - cell "11121112686822026e0c5a" [ref=e392]
                        - cell [ref=e393]:
                          - button "0" [ref=e395]
                        - cell "Appointment" [ref=e396]
                        - cell "In progress" [ref=e397]
                        - cell [ref=e405]:
                          - generic [ref=e407]:
                            - generic "Send notification" [ref=e409]:
                              - button "Send notification" [ref=e410]:
                                - generic [aria-hidden] [ref=e412]: 
                            - button "Join" [ref=e414]
                        - cell [ref=e417]:
                          - button "More" [ref=e420]:
                            - generic [ref=e421]: 
                      - row [ref=e423] [cursor=pointer]:
                        - cell [ref=e424]:
                          - checkbox "Select" [ref=e429]
                        - cell " 24/12/2026 16:30" [ref=e432]:
                          - generic [ref=e433]:
                            - generic [ref=e434]: 
                            - generic [ref=e437]:
                              - generic [ref=e438]: 24/12/2026
                              - generic [ref=e439]: 16:30
                        - cell "68867" [ref=e440]
                        - cell [ref=e441]
                        - cell "1112111268867202685b35" [ref=e442]
                        - cell [ref=e443]:
                          - button "0" [ref=e445]
                        - cell "Appointment" [ref=e446]
                        - cell "Confirmed" [ref=e447]
                        - cell [ref=e455]:
                          - generic [ref=e457]:
                            - generic "Send notification" [ref=e459]:
                              - button "Send notification" [ref=e460]:
                                - generic [aria-hidden] [ref=e462]: 
                            - button "Open" [ref=e464]
                        - cell [ref=e467]:
                          - button "More" [ref=e470]:
                            - generic [ref=e471]: 
                      - row [ref=e473] [cursor=pointer]:
                        - cell [ref=e474]:
                          - checkbox "Select" [ref=e479]
                        - cell " 24/12/2026 15:45" [ref=e482]:
                          - generic [ref=e483]:
                            - generic [ref=e484]: 
                            - generic [ref=e487]:
                              - generic [ref=e488]: 24/12/2026
                              - generic [ref=e489]: 15:45
                        - cell "68873" [ref=e490]
                        - cell [ref=e491]
                        - cell "1112111268873202620788" [ref=e492]
                        - cell [ref=e493]:
                          - button "0" [ref=e495]
                        - cell "Appointment" [ref=e496]
                        - cell "Confirmed" [ref=e497]
                        - cell [ref=e505]:
                          - generic [ref=e507]:
                            - generic "Send notification" [ref=e509]:
                              - button "Send notification" [ref=e510]:
                                - generic [aria-hidden] [ref=e512]: 
                            - button "Open" [ref=e514]
                        - cell [ref=e517]:
                          - button "More" [ref=e520]:
                            - generic [ref=e521]: 
                      - row [ref=e523] [cursor=pointer]:
                        - cell [ref=e524]:
                          - checkbox "Select" [ref=e529]
                        - cell " 24/12/2026 13:30" [ref=e532]:
                          - generic [ref=e533]:
                            - generic [ref=e534]: 
                            - generic [ref=e537]:
                              - generic [ref=e538]: 24/12/2026
                              - generic [ref=e539]: 13:30
                        - cell "68870" [ref=e540]
                        - cell [ref=e541]
                        - cell "11121112688702026eb3b9" [ref=e542]
                        - cell [ref=e543]:
                          - button "0" [ref=e545]
                        - cell "Appointment" [ref=e546]
                        - cell "Confirmed" [ref=e547]
                        - cell [ref=e555]:
                          - generic [ref=e557]:
                            - generic "Send notification" [ref=e559]:
                              - button "Send notification" [ref=e560]:
                                - generic [aria-hidden] [ref=e562]: 
                            - button "Open" [ref=e564]
                        - cell [ref=e567]:
                          - button "More" [ref=e570]:
                            - generic [ref=e571]: 
                      - row [ref=e573] [cursor=pointer]:
                        - cell [ref=e574]:
                          - checkbox "Select" [ref=e579]
                        - cell " 24/12/2026 13:15" [ref=e582]:
                          - generic [ref=e583]:
                            - generic [ref=e584]: 
                            - generic [ref=e587]:
                              - generic [ref=e588]: 24/12/2026
                              - generic [ref=e589]: 13:15
                        - cell "68864" [ref=e590]
                        - cell [ref=e591]
                        - cell "11121112688642026767bd" [ref=e592]
                        - cell [ref=e593]:
                          - button "0" [ref=e595]
                        - cell "Appointment" [ref=e596]
                        - cell "Confirmed" [ref=e597]
                        - cell [ref=e605]:
                          - generic [ref=e607]:
                            - generic "Send notification" [ref=e609]:
                              - button "Send notification" [ref=e610]:
                                - generic [aria-hidden] [ref=e612]: 
                            - button "Open" [ref=e614]
                        - cell [ref=e617]:
                          - button "More" [ref=e620]:
                            - generic [ref=e621]: 
                      - row [ref=e623] [cursor=pointer]:
                        - cell [ref=e624]:
                          - checkbox "Select" [ref=e629]
                        - cell " 23/12/2026 10:45" [ref=e632]:
                          - generic [ref=e633]:
                            - generic [ref=e634]: 
                            - generic [ref=e637]:
                              - generic [ref=e638]: 23/12/2026
                              - generic [ref=e639]: 10:45
                        - cell "68912" [ref=e640]
                        - cell [ref=e641]
                        - cell "1112111268912202634d1f" [ref=e642]
                        - cell [ref=e643]:
                          - button "0" [ref=e645]
                        - cell "Appointment" [ref=e646]
                        - cell "Confirmed" [ref=e647]
                        - cell [ref=e655]:
                          - generic [ref=e657]:
                            - generic "Send notification" [ref=e659]:
                              - button "Send notification" [ref=e660]:
                                - generic [aria-hidden] [ref=e662]: 
                            - button "Open" [ref=e664]
                        - cell [ref=e667]:
                          - button "More" [ref=e670]:
                            - generic [ref=e671]: 
                      - row [ref=e673] [cursor=pointer]:
                        - cell [ref=e674]:
                          - checkbox "Select" [ref=e679]
                        - cell " 23/12/2026 10:00 " [ref=e682]:
                          - generic [ref=e683]:
                            - generic [ref=e684]: 
                            - generic [ref=e687]:
                              - generic [ref=e688]: 23/12/2026
                              - generic [ref=e689]: 10:00
                            - generic [ref=e690]: 
                        - cell "69545" [ref=e693]
                        - cell [ref=e694]
                        - cell "111211126954520263bf19" [ref=e695]
                        - cell [ref=e696]:
                          - button "1" [ref=e698]
                        - cell "Appointment" [ref=e699]
                        - cell "Confirmed" [ref=e700]
                        - cell [ref=e708]:
                          - generic [ref=e710]:
                            - generic "Send notification" [ref=e712]:
                              - button "Send notification" [ref=e713]:
                                - generic [aria-hidden] [ref=e715]: 
                            - button "Open" [ref=e717]
                        - cell [ref=e720]:
                          - button "More" [ref=e723]:
                            - generic [ref=e724]: 
                      - row [ref=e726] [cursor=pointer]:
                        - cell [ref=e727]:
                          - checkbox "Select" [ref=e732]
                        - cell " 23/12/2026 10:00 " [ref=e735]:
                          - generic [ref=e736]:
                            - generic [ref=e737]: 
                            - generic [ref=e740]:
                              - generic [ref=e741]: 23/12/2026
                              - generic [ref=e742]: 10:00
                            - generic [ref=e743]: 
                        - cell "69546" [ref=e746]
                        - cell [ref=e747]
                        - cell "11121112695462026c16ea" [ref=e748]
                        - cell [ref=e749]:
                          - button "1" [ref=e751]
                        - cell "Appointment" [ref=e752]
                        - cell "Confirmed" [ref=e753]
                        - cell [ref=e761]:
                          - generic [ref=e763]:
                            - generic "Send notification" [ref=e765]:
                              - button "Send notification" [ref=e766]:
                                - generic [aria-hidden] [ref=e768]: 
                            - button "Open" [ref=e770]
                        - cell [ref=e773]:
                          - button "More" [ref=e776]:
                            - generic [ref=e777]: 
                      - row [ref=e779] [cursor=pointer]:
                        - cell [ref=e780]:
                          - checkbox "Select" [ref=e785]
                        - cell " 23/12/2026 10:00 " [ref=e788]:
                          - generic [ref=e789]:
                            - generic [ref=e790]: 
                            - generic [ref=e793]:
                              - generic [ref=e794]: 23/12/2026
                              - generic [ref=e795]: 10:00
                            - generic [ref=e796]: 
                        - cell "69549" [ref=e799]
                        - cell [ref=e800]
                        - cell "11121112695492026b3ad5" [ref=e801]
                        - cell [ref=e802]:
                          - button "1" [ref=e804]
                        - cell "Appointment" [ref=e805]
                        - cell "Confirmed" [ref=e806]
                        - cell [ref=e814]:
                          - generic [ref=e816]:
                            - generic "Send notification" [ref=e818]:
                              - button "Send notification" [ref=e819]:
                                - generic [aria-hidden] [ref=e821]: 
                            - button "Open" [ref=e823]
                        - cell [ref=e826]:
                          - button "More" [ref=e829]:
                            - generic [ref=e830]: 
                      - row [ref=e832] [cursor=pointer]:
                        - cell [ref=e833]:
                          - checkbox "Select" [ref=e838]
                        - cell " 23/12/2026 10:00 " [ref=e841]:
                          - generic [ref=e842]:
                            - generic [ref=e843]: 
                            - generic [ref=e846]:
                              - generic [ref=e847]: 23/12/2026
                              - generic [ref=e848]: 10:00
                            - generic [ref=e849]: 
                        - cell "69542" [ref=e852]
                        - cell [ref=e853]
                        - cell "11121112695422026256f5" [ref=e854]
                        - cell [ref=e855]:
                          - button "1" [ref=e857]
                        - cell "Appointment" [ref=e858]
                        - cell "Confirmed" [ref=e859]
                        - cell [ref=e867]:
                          - generic [ref=e869]:
                            - generic "Send notification" [ref=e871]:
                              - button "Send notification" [ref=e872]:
                                - generic [aria-hidden] [ref=e874]: 
                            - button "Open" [ref=e876]
                        - cell [ref=e879]:
                          - button "More" [ref=e882]:
                            - generic [ref=e883]: 
                      - row [ref=e885] [cursor=pointer]:
                        - cell [ref=e886]:
                          - checkbox "Select" [ref=e891]
                        - cell " 23/12/2026 10:00 " [ref=e894]:
                          - generic [ref=e895]:
                            - generic [ref=e896]: 
                            - generic [ref=e899]:
                              - generic [ref=e900]: 23/12/2026
                              - generic [ref=e901]: 10:00
                            - generic [ref=e902]: 
                        - cell "69544" [ref=e905]
                        - cell [ref=e906]
                        - cell "11121112695442026880bc" [ref=e907]
                        - cell [ref=e908]:
                          - button "1" [ref=e910]
                        - cell "Appointment" [ref=e911]
                        - cell "Confirmed" [ref=e912]
                        - cell [ref=e920]:
                          - generic [ref=e922]:
                            - generic "Send notification" [ref=e924]:
                              - button "Send notification" [ref=e925]:
                                - generic [aria-hidden] [ref=e927]: 
                            - button "Open" [ref=e929]
                        - cell [ref=e932]:
                          - button "More" [ref=e935]:
                            - generic [ref=e936]: 
                      - row [ref=e938] [cursor=pointer]:
                        - cell [ref=e939]:
                          - checkbox "Select" [ref=e944]
                        - cell " 23/12/2026 10:00 " [ref=e947]:
                          - generic [ref=e948]:
                            - generic [ref=e949]: 
                            - generic [ref=e952]:
                              - generic [ref=e953]: 23/12/2026
                              - generic [ref=e954]: 10:00
                            - generic [ref=e955]: 
                        - cell "69541" [ref=e958]
                        - cell [ref=e959]
                        - cell "11121112695412026cc3a9" [ref=e960]
                        - cell [ref=e961]:
                          - button "1" [ref=e963]
                        - cell "Appointment" [ref=e964]
                        - cell "Confirmed" [ref=e965]
                        - cell [ref=e973]:
                          - generic [ref=e975]:
                            - generic "Send notification" [ref=e977]:
                              - button "Send notification" [ref=e978]:
                                - generic [aria-hidden] [ref=e980]: 
                            - button "Open" [ref=e982]
                        - cell [ref=e985]:
                          - button "More" [ref=e988]:
                            - generic [ref=e989]: 
                      - row [ref=e991] [cursor=pointer]:
                        - cell [ref=e992]:
                          - checkbox "Select" [ref=e997]
                        - cell " 23/12/2026 10:00 " [ref=e1000]:
                          - generic [ref=e1001]:
                            - generic [ref=e1002]: 
                            - generic [ref=e1005]:
                              - generic [ref=e1006]: 23/12/2026
                              - generic [ref=e1007]: 10:00
                            - generic [ref=e1008]: 
                        - cell "69535" [ref=e1011]
                        - cell [ref=e1012]
                        - cell "111211126953520265674b" [ref=e1013]
                        - cell [ref=e1014]:
                          - button "1" [ref=e1016]
                        - cell "Appointment" [ref=e1017]
                        - cell "Confirmed" [ref=e1018]
                        - cell [ref=e1026]:
                          - generic [ref=e1028]:
                            - generic "Send notification" [ref=e1030]:
                              - button "Send notification" [ref=e1031]:
                                - generic [aria-hidden] [ref=e1033]: 
                            - button "Open" [ref=e1035]
                        - cell [ref=e1038]:
                          - button "More" [ref=e1041]:
                            - generic [ref=e1042]: 
                      - row [ref=e1044] [cursor=pointer]:
                        - cell [ref=e1045]:
                          - checkbox "Select" [ref=e1050]
                        - cell " 23/12/2026 10:00 " [ref=e1053]:
                          - generic [ref=e1054]:
                            - generic [ref=e1055]: 
                            - generic [ref=e1058]:
                              - generic [ref=e1059]: 23/12/2026
                              - generic [ref=e1060]: 10:00
                            - generic [ref=e1061]: 
                        - cell "69543" [ref=e1064]
                        - cell [ref=e1065]
                        - cell "1112111269543202669f34" [ref=e1066]
                        - cell [ref=e1067]:
                          - button "1" [ref=e1069]
                        - cell "Appointment" [ref=e1070]
                        - cell "Confirmed" [ref=e1071]
                        - cell [ref=e1079]:
                          - generic [ref=e1081]:
                            - generic "Send notification" [ref=e1083]:
                              - button "Send notification" [ref=e1084]:
                                - generic [aria-hidden] [ref=e1086]: 
                            - button "Open" [ref=e1088]
                        - cell [ref=e1091]:
                          - button "More" [ref=e1094]:
                            - generic [ref=e1095]: 
                      - row [ref=e1097] [cursor=pointer]:
                        - cell [ref=e1098]:
                          - checkbox "Select" [ref=e1103]
                        - cell " 23/12/2026 10:00 " [ref=e1106]:
                          - generic [ref=e1107]:
                            - generic [ref=e1108]: 
                            - generic [ref=e1111]:
                              - generic [ref=e1112]: 23/12/2026
                              - generic [ref=e1113]: 10:00
                            - generic [ref=e1114]: 
                        - cell "69536" [ref=e1117]
                        - cell [ref=e1118]
                        - cell "111211126953620260fe05" [ref=e1119]
                        - cell [ref=e1120]:
                          - button "1" [ref=e1122]
                        - cell "Appointment" [ref=e1123]
                        - cell "Confirmed" [ref=e1124]
                        - cell [ref=e1132]:
                          - generic [ref=e1134]:
                            - generic "Send notification" [ref=e1136]:
                              - button "Send notification" [ref=e1137]:
                                - generic [aria-hidden] [ref=e1139]: 
                            - button "Open" [ref=e1141]
                        - cell [ref=e1144]:
                          - button "More" [ref=e1147]:
                            - generic [ref=e1148]: 
                      - row [ref=e1150] [cursor=pointer]:
                        - cell [ref=e1151]:
                          - checkbox "Select" [ref=e1156]
                        - cell " 23/12/2026 10:00 " [ref=e1159]:
                          - generic [ref=e1160]:
                            - generic [ref=e1161]: 
                            - generic [ref=e1164]:
                              - generic [ref=e1165]: 23/12/2026
                              - generic [ref=e1166]: 10:00
                            - generic [ref=e1167]: 
                        - cell "69547" [ref=e1170]
                        - cell [ref=e1171]
                        - cell "111211126954720266f87d" [ref=e1172]
                        - cell [ref=e1173]:
                          - button "1" [ref=e1175]
                        - cell "Appointment" [ref=e1176]
                        - cell "Confirmed" [ref=e1177]
                        - cell [ref=e1185]:
                          - generic [ref=e1187]:
                            - generic "Send notification" [ref=e1189]:
                              - button "Send notification" [ref=e1190]:
                                - generic [aria-hidden] [ref=e1192]: 
                            - button "Open" [ref=e1194]
                        - cell [ref=e1197]:
                          - button "More" [ref=e1200]:
                            - generic [ref=e1201]: 
                      - row [ref=e1203] [cursor=pointer]:
                        - cell [ref=e1204]:
                          - checkbox "Select" [ref=e1209]
                        - cell " 23/12/2026 10:00 " [ref=e1212]:
                          - generic [ref=e1213]:
                            - generic [ref=e1214]: 
                            - generic [ref=e1217]:
                              - generic [ref=e1218]: 23/12/2026
                              - generic [ref=e1219]: 10:00
                            - generic [ref=e1220]: 
                        - cell "69550" [ref=e1223]
                        - cell [ref=e1224]
                        - cell "11121112695502026e6637" [ref=e1225]
                        - cell [ref=e1226]:
                          - button "1" [ref=e1228]
                        - cell "Appointment" [ref=e1229]
                        - cell "Confirmed" [ref=e1230]
                        - cell [ref=e1238]:
                          - generic [ref=e1240]:
                            - generic "Send notification" [ref=e1242]:
                              - button "Send notification" [ref=e1243]:
                                - generic [aria-hidden] [ref=e1245]: 
                            - button "Open" [ref=e1247]
                        - cell [ref=e1250]:
                          - button "More" [ref=e1253]:
                            - generic [ref=e1254]: 
                  - generic [ref=e1256]:
                    - generic [ref=e1257]: 1 - 20 of 191
                    - navigation "Paginación de resultados" [ref=e1260]:
                      - generic [ref=e1261]:
                        - button "Página 1" [ref=e1262] [cursor=pointer]: "1"
                        - button "Página 2" [ref=e1263] [cursor=pointer]: "2"
                        - button "Página 3" [ref=e1264] [cursor=pointer]: "3"
                        - generic [ref=e1268]:
                          - generic [ref=e1269] [cursor=pointer]:
                            - generic [ref=e1270]: ...
                            - combobox "Ir a otra página": ...
                          - group [aria-hidden]
                        - button "Página 8" [ref=e1272] [cursor=pointer]: "8"
                        - button "Página 9" [ref=e1273] [cursor=pointer]: "9"
                        - button "Página 10" [ref=e1274] [cursor=pointer]: "10"
                      - button "Página siguiente" [ref=e1276] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e1277]: 
              - generic [ref=e1279]:
                - generic [ref=e1280] [cursor=pointer]: Legal notice and Terms and conditions of use
                - generic [ref=e1281] [cursor=pointer]: Privacy policy
              - generic [ref=e1282]:
                - generic [ref=e1283]:
                  - generic [ref=e1284] [cursor=pointer]: 
                  - generic [ref=e1286]: 0 selected
                - generic [ref=e1289] [cursor=pointer]:
                  - generic [ref=e1291]: 
                  - generic [ref=e1292]: SELECT ALL
    - generic [ref=e1293]:
      - generic [ref=e1297]:
        - generic [ref=e1298]: New version OVAC 8.8
        - generic [ref=e1299]:
          - generic [ref=e1300]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
          - generic [ref=e1301]: Review upgrades
      - button [ref=e1307] [cursor=pointer]
  - menu [ref=e1312]:
    - generic [ref=e1313]:
      - menuitem " Ammar Micijevic +387-61072094 ammar.micijevic@councilbox.com" [active] [ref=e1314] [cursor=pointer]:
        - generic [ref=e1315]:
          - paragraph [ref=e1317]:
            - generic [ref=e1318]:
              - generic [ref=e1319]: 
              - generic [ref=e1322]:
                - generic [ref=e1323]: Ammar Micijevic
                - generic [ref=e1325]: +387-61072094
                - generic [ref=e1327]: ammar.micijevic@councilbox.com
          - generic [aria-hidden] [ref=e1330]: 
      - separator [ref=e1331]
      - menuitem "Support" [ref=e1332] [cursor=pointer]:
        - generic [ref=e1333]:
          - paragraph [ref=e1335]:
            - generic [ref=e1336]: Support
          - generic [aria-hidden] [ref=e1340]: 
      - separator [ref=e1341]
      - menuitem "Help" [ref=e1342] [cursor=pointer]:
        - generic [ref=e1343]:
          - paragraph [ref=e1345]:
            - generic [ref=e1346]: Help
          - generic [aria-hidden] [ref=e1350]: 
      - separator [ref=e1351]
      - menuitem "End session" [ref=e1352] [cursor=pointer]:
        - generic [ref=e1353]:
          - paragraph [ref=e1355]:
            - generic [ref=e1356]: End session
          - generic [aria-hidden] [ref=e1360]: 
      - separator [ref=e1361]
      - menuitem [ref=e1362]:
        - generic [ref=e1363]:
          - img "Logo councilbox" [ref=e1365]
          - paragraph [ref=e1367]:
            - paragraph [ref=e1368]: © 2026 OVAC v8.8.5
```

# Test source

```ts
  322 |             await threeDotsBtn.waitFor({ state: 'visible', timeout: 5000 });
  323 |             await threeDotsBtn.click();
  324 | 
  325 |             // Click Edit button in row dropdown menu
  326 |             const editBtn = this.page.getByRole('button', { name: /Edit|Editar/i })
  327 |                 .or(this.page.locator('[role="menuitem"]:has-text("Edit"), button:has-text("Edit")'))
  328 |                 .first();
  329 |             await editBtn.waitFor({ state: 'visible', timeout: 5000 });
  330 |             await editBtn.click();
  331 | 
  332 |             await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 10000 });
  333 |         });
  334 |     }
  335 | 
  336 |     /**
  337 |      * Navigates to Administration -> Agenda tab (XR-2697).
  338 |      */
  339 |     async navigateToAdministrationAgenda() {
  340 |         await test.step('Navigate to Administration -> Agenda tab', async () => {
  341 |             const adminTab = this.page.getByRole('button', { name: /Administration|Administración/i }).first();
  342 |             await adminTab.waitFor({ state: 'visible', timeout: 10000 });
  343 |             await adminTab.click();
  344 |             // Administration opens one of its sub-tabs (usually /administration/configuration)
  345 |             await this.page.waitForURL(/\/administration(\/|$)/i, { timeout: 10000 });
  346 | 
  347 |             if (!this.page.url().includes('/administration/schedule')) {
  348 |                 const agendaTab = this.page.locator('button[role="tab"]:has-text("Agenda"), [role="tab"]:has-text("Agenda"), button:has-text("Agenda")').first();
  349 |                 await agendaTab.waitFor({ state: 'visible', timeout: 10000 });
  350 |                 await agendaTab.click();
  351 |             }
  352 |             await this.page.waitForURL(/\/administration\/schedule/i, { timeout: 10000 });
  353 |             await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 });
  354 |         });
  355 |     }
  356 | 
  357 |     /**
  358 |      * Opens the edit drawer for the first available schedule period (XR-2697).
  359 |      */
  360 |     async openEditSchedulePeriod() {
  361 |         await test.step('Open edit schedule period drawer', async () => {
  362 |             const firstRow = this.page.locator('table tbody tr').first();
  363 |             await firstRow.waitFor({ state: 'visible', timeout: 10000 });
  364 |             const threeDotsBtn = firstRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first();
  365 |             await threeDotsBtn.click();
  366 | 
  367 |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  368 |                 .or(this.page.locator('#schedule_edit_button, button:has-text("Edit"), [role="menuitem"]:has-text("Edit"), [role="button"]:has-text("Edit")'))
  369 |                 .first();
  370 |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  371 |             await editOption.click();
  372 |             await expect(this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last()).toBeVisible({ timeout: 10000 });
  373 |         });
  374 |     }
  375 | 
  376 |     /**
  377 |      * Sets the Minimum notice (advance time) in the schedule period edit drawer (XR-2697).
  378 |      */
  379 |     async setMinimumAdvanceNotice(value: string | number) {
  380 |         await test.step(`Set minimum advance notice to ${value}`, async () => {
  381 |             const noticeInput = this.page.getByRole('spinbutton', { name: /Minimum notice|Antelación mínima/i })
  382 |                 .or(this.page.locator('input[name*="notice" i]'))
  383 |                 .or(this.page.locator('.MuiFormControl-root').filter({ hasText: /Minimum notice|Antelación mínima/i }).locator('input'))
  384 |                 .first();
  385 |             await noticeInput.waitFor({ state: 'visible', timeout: 10000 });
  386 |             await noticeInput.clear();
  387 |             await noticeInput.fill(value.toString());
  388 |         });
  389 |     }
  390 | 
  391 |     /**
  392 |      * Saves the schedule period adjustments (XR-2697).
  393 |      */
  394 |     async saveSchedulePeriod() {
  395 |         await test.step('Save schedule period adjustments', async () => {
  396 |             const saveBtn = this.page.getByRole('button', { name: /Save|Guardar/i })
  397 |                 .or(this.page.locator('#panel-confirm-button-accept, button:has-text("SAVE"), button:has-text("GUARDAR")'))
  398 |                 .first();
  399 |             await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
  400 |             await this.runAndWaitForGraphQL(() => saveBtn.click());
  401 |             await this.dismissToastOrModal();
  402 |         });
  403 |     }
  404 | 
  405 |     private inputInFieldContainer(labelPattern: RegExp): Locator {
  406 |         return this.page
  407 |             .locator('.cbx-inputText-allContainer, .cbx-inputText-container, .MuiFormControl-root')
  408 |             .filter({ hasText: labelPattern })
  409 |             .locator('input')
  410 |             .first();
  411 |     }
  412 | 
  413 |     private async openCompanySettingsSection(topTabPattern?: RegExp, subTabPattern?: RegExp) {
  414 |         await this.dismissToastOrModal();
  415 |         if (!/\/entities\/edit\/\d+/i.test(this.page.url())) {
  416 |             const accountBtn = this.page.locator('#cbx-header-third-dropdown-user')
  417 |                 .or(this.page.getByRole('button', { name: 'Actions Button' }).first())
  418 |                 .first();
  419 |             await accountBtn.waitFor({ state: 'visible', timeout: 10000 });
  420 |             await accountBtn.click();
  421 |             const companyMenuItem = this.page.locator('#user-settings-edit-company');
> 422 |             await companyMenuItem.waitFor({ state: 'visible', timeout: 5000 });
      |                                   ^ TimeoutError: locator.waitFor: Timeout 5000ms exceeded.
  423 |             await companyMenuItem.click();
  424 |             await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 15000 });
  425 |             await this.page.waitForLoadState('networkidle');
  426 |             await this.dismissToastOrModal();
  427 |         }
  428 |         if (topTabPattern) {
  429 |             const topTab = this.page.locator('button, [role="tab"]')
  430 |                 .filter({ hasText: topTabPattern })
  431 |                 .first();
  432 |             await topTab.waitFor({ state: 'visible', timeout: 10000 });
  433 |             await topTab.click();
  434 |         }
  435 |         if (subTabPattern) {
  436 |             const subTab = this.page.locator('button, [role="tab"]')
  437 |                 .filter({ hasText: subTabPattern })
  438 |                 .first();
  439 |             await subTab.waitFor({ state: 'visible', timeout: 10000 });
  440 |             await subTab.click();
  441 |             await expect(subTab).toHaveAttribute('aria-selected', 'true', { timeout: 10000 });
  442 |             await this.page.waitForLoadState('networkidle');
  443 |             await this.dismissToastOrModal();
  444 |         }
  445 |     }
  446 | 
  447 |     /**
  448 |      * Navigates to the company settings page (XR-2605 / XR-1626).
  449 |      */
  450 |     async navigateToCompanySettings(_companyId: number = envConfig.defaults.companyId) {
  451 |         await test.step(`Navigate to company #${_companyId} settings page`, async () => {
  452 |             await this.openCompanySettingsSection(/^General$/i, /^Details$|^Detalles$/i);
  453 |         });
  454 |     }
  455 | 
  456 |     /**
  457 |      * Gets the Support Email from company settings (XR-2605).
  458 |      */
  459 |     async getSupportEmail(): Promise<string> {
  460 |         return await test.step('Get current support email', async () => {
  461 |             const supportEmailInput = this.inputInFieldContainer(/Support email|Email de soporte/i);
  462 |             await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
  463 |             return await supportEmailInput.inputValue();
  464 |         });
  465 |     }
  466 | 
  467 |     /**
  468 |      * Updates the Support Email in company settings (XR-2605).
  469 |      */
  470 |     async updateSupportEmail(email: string) {
  471 |         await test.step(`Update support email to: ${email}`, async () => {
  472 |             const supportEmailInput = this.inputInFieldContainer(/Support email|Email de soporte/i);
  473 |             await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
  474 |             await supportEmailInput.fill(email);
  475 |             await supportEmailInput.blur();
  476 |         });
  477 |     }
  478 | 
  479 |     /**
  480 |      * Saves the company settings form (XR-1626 / XR-2605).
  481 |      */
  482 |     async saveCompanySettings() {
  483 |         await test.step('Save company settings', async () => {
  484 |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i })
  485 |                 .or(this.page.locator('button').filter({ hasText: /^Save$|^Guardar$/i }))
  486 |                 .first();
  487 |             await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
  488 |             // No wait here: Save without changes shows the toast without sending a mutation, and every
  489 |             // caller goes on with verifyCompanySettingsSavedAlert(), which waits for that toast.
  490 |             await saveBtn.click();
  491 |         });
  492 |     }
  493 | 
  494 |     /**
  495 |      * Verifies the success alert after saving company settings (XR-1626 / XR-2605).
  496 |      */
  497 |     async verifyCompanySettingsSavedAlert() {
  498 |         await test.step('Verify company settings saved alert', async () => {
  499 |             const alert = this.page.locator('[role="status"], [role="alert"], [class*="snackbar"], [class*="toast"]')
  500 |                 .filter({ hasText: /saved successfully|guardado con éxito|correctamente/i })
  501 |                 .first();
  502 |             await expect(alert).toBeVisible({ timeout: 10000 });
  503 |             await expect(alert).toContainText(/saved successfully|guardado con éxito|correctamente/i);
  504 |         });
  505 |     }
  506 | 
  507 |     /**
  508 |      * Gets the company Name input value (OVAC-5741 / XR-1630).
  509 |      */
  510 |     async getCompanyName(): Promise<string> {
  511 |         return await test.step('Get company Name', async () => {
  512 |             const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
  513 |                 this.inputInFieldContainer(/^Name|^Nombre/i)
  514 |             ).first();
  515 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  516 |             return await input.inputValue();
  517 |         });
  518 |     }
  519 | 
  520 |     /**
  521 |      * Updates the company Name input (OVAC-5741 / XR-1630).
  522 |      */
```