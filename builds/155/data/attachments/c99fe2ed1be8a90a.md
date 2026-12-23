# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Organization & Company Settings Tests >> The fields for the "Meeting rescheduled" email notification should have default texts if the notification is not modified @OVAC-5672 @regression
- Location: tests/institutions/institutionsTests.spec.ts:298:7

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
                        - cell " 26/12/2026 08:45" [ref=e379]:
                          - generic [ref=e380]:
                            - generic [ref=e381]: 
                            - generic [ref=e384]:
                              - generic [ref=e385]: 26/12/2026
                              - generic [ref=e386]: 08:45
                        - cell "69605" [ref=e387]
                        - cell [ref=e388]
                        - cell "111211126960520261dc92" [ref=e389]
                        - cell [ref=e390]:
                          - button "4" [ref=e392]
                        - cell "Appointment" [ref=e394]
                        - cell "Confirmed" [ref=e395]
                        - cell [ref=e403]:
                          - generic [ref=e405]:
                            - generic "Send notification" [ref=e407]:
                              - button "Send notification" [ref=e408]:
                                - generic [aria-hidden] [ref=e410]: 
                            - button "Open" [ref=e412]
                        - cell [ref=e415]:
                          - button "More" [ref=e418]:
                            - generic [ref=e419]: 
                      - row [ref=e421] [cursor=pointer]:
                        - cell [ref=e422]:
                          - checkbox "Select" [ref=e427]
                        - cell " 26/12/2026 08:00" [ref=e430]:
                          - generic [ref=e431]:
                            - generic [ref=e432]: 
                            - generic [ref=e435]:
                              - generic [ref=e436]: 26/12/2026
                              - generic [ref=e437]: 08:00
                        - cell "69604" [ref=e438]
                        - cell [ref=e439]
                        - cell "1112111269604202634f57" [ref=e440]
                        - cell [ref=e441]:
                          - button "4" [ref=e443]
                        - cell "Appointment" [ref=e445]
                        - cell "Pending report" [ref=e446]
                        - cell [ref=e454]:
                          - generic "Send notification" [ref=e458]:
                            - button "Send notification" [ref=e459]:
                              - generic [aria-hidden] [ref=e461]: 
                        - cell [ref=e462]:
                          - button "More" [ref=e465]:
                            - generic [ref=e466]: 
                      - row [ref=e468] [cursor=pointer]:
                        - cell [ref=e469]:
                          - checkbox "Select" [ref=e474]
                        - cell " 25/12/2026 08:00 " [ref=e477]:
                          - generic [ref=e478]:
                            - generic [ref=e479]: 
                            - generic [ref=e482]:
                              - generic [ref=e483]: 25/12/2026
                              - generic [ref=e484]: 08:00
                            - generic [ref=e485]: 
                        - cell "68682" [ref=e488]
                        - cell [ref=e489]
                        - cell "11121112686822026e0c5a" [ref=e490]
                        - cell [ref=e491]:
                          - button "0" [ref=e493]
                        - cell "Appointment" [ref=e494]
                        - cell "In progress" [ref=e495]
                        - cell [ref=e503]:
                          - generic [ref=e505]:
                            - generic "Send notification" [ref=e507]:
                              - button "Send notification" [ref=e508]:
                                - generic [aria-hidden] [ref=e510]: 
                            - button "Join" [ref=e512]
                        - cell [ref=e515]:
                          - button "More" [ref=e518]:
                            - generic [ref=e519]: 
                      - row [ref=e521] [cursor=pointer]:
                        - cell [ref=e522]:
                          - checkbox "Select" [ref=e527]
                        - cell " 24/12/2026 16:30" [ref=e530]:
                          - generic [ref=e531]:
                            - generic [ref=e532]: 
                            - generic [ref=e535]:
                              - generic [ref=e536]: 24/12/2026
                              - generic [ref=e537]: 16:30
                        - cell "68867" [ref=e538]
                        - cell [ref=e539]
                        - cell "1112111268867202685b35" [ref=e540]
                        - cell [ref=e541]:
                          - button "0" [ref=e543]
                        - cell "Appointment" [ref=e544]
                        - cell "Confirmed" [ref=e545]
                        - cell [ref=e553]:
                          - generic [ref=e555]:
                            - generic "Send notification" [ref=e557]:
                              - button "Send notification" [ref=e558]:
                                - generic [aria-hidden] [ref=e560]: 
                            - button "Open" [ref=e562]
                        - cell [ref=e565]:
                          - button "More" [ref=e568]:
                            - generic [ref=e569]: 
                      - row [ref=e571] [cursor=pointer]:
                        - cell [ref=e572]:
                          - checkbox "Select" [ref=e577]
                        - cell " 24/12/2026 15:45" [ref=e580]:
                          - generic [ref=e581]:
                            - generic [ref=e582]: 
                            - generic [ref=e585]:
                              - generic [ref=e586]: 24/12/2026
                              - generic [ref=e587]: 15:45
                        - cell "68873" [ref=e588]
                        - cell [ref=e589]
                        - cell "1112111268873202620788" [ref=e590]
                        - cell [ref=e591]:
                          - button "0" [ref=e593]
                        - cell "Appointment" [ref=e594]
                        - cell "Confirmed" [ref=e595]
                        - cell [ref=e603]:
                          - generic [ref=e605]:
                            - generic "Send notification" [ref=e607]:
                              - button "Send notification" [ref=e608]:
                                - generic [aria-hidden] [ref=e610]: 
                            - button "Open" [ref=e612]
                        - cell [ref=e615]:
                          - button "More" [ref=e618]:
                            - generic [ref=e619]: 
                      - row [ref=e621] [cursor=pointer]:
                        - cell [ref=e622]:
                          - checkbox "Select" [ref=e627]
                        - cell " 24/12/2026 13:30" [ref=e630]:
                          - generic [ref=e631]:
                            - generic [ref=e632]: 
                            - generic [ref=e635]:
                              - generic [ref=e636]: 24/12/2026
                              - generic [ref=e637]: 13:30
                        - cell "68870" [ref=e638]
                        - cell [ref=e639]
                        - cell "11121112688702026eb3b9" [ref=e640]
                        - cell [ref=e641]:
                          - button "0" [ref=e643]
                        - cell "Appointment" [ref=e644]
                        - cell "Confirmed" [ref=e645]
                        - cell [ref=e653]:
                          - generic [ref=e655]:
                            - generic "Send notification" [ref=e657]:
                              - button "Send notification" [ref=e658]:
                                - generic [aria-hidden] [ref=e660]: 
                            - button "Open" [ref=e662]
                        - cell [ref=e665]:
                          - button "More" [ref=e668]:
                            - generic [ref=e669]: 
                      - row [ref=e671] [cursor=pointer]:
                        - cell [ref=e672]:
                          - checkbox "Select" [ref=e677]
                        - cell " 24/12/2026 13:15" [ref=e680]:
                          - generic [ref=e681]:
                            - generic [ref=e682]: 
                            - generic [ref=e685]:
                              - generic [ref=e686]: 24/12/2026
                              - generic [ref=e687]: 13:15
                        - cell "68864" [ref=e688]
                        - cell [ref=e689]
                        - cell "11121112688642026767bd" [ref=e690]
                        - cell [ref=e691]:
                          - button "0" [ref=e693]
                        - cell "Appointment" [ref=e694]
                        - cell "Confirmed" [ref=e695]
                        - cell [ref=e703]:
                          - generic [ref=e705]:
                            - generic "Send notification" [ref=e707]:
                              - button "Send notification" [ref=e708]:
                                - generic [aria-hidden] [ref=e710]: 
                            - button "Open" [ref=e712]
                        - cell [ref=e715]:
                          - button "More" [ref=e718]:
                            - generic [ref=e719]: 
                      - row [ref=e721] [cursor=pointer]:
                        - cell [ref=e722]:
                          - checkbox "Select" [ref=e727]
                        - cell " 24/12/2026 10:00 " [ref=e730]:
                          - generic [ref=e731]:
                            - generic [ref=e732]: 
                            - generic [ref=e735]:
                              - generic [ref=e736]: 24/12/2026
                              - generic [ref=e737]: 10:00
                            - generic [ref=e738]: 
                        - cell "69630" [ref=e741]
                        - cell [ref=e742]
                        - cell "1112111269630202638bd7" [ref=e743]
                        - cell [ref=e744]:
                          - button "1" [ref=e746]
                        - cell "Appointment" [ref=e747]
                        - cell "Confirmed" [ref=e748]
                        - cell [ref=e756]:
                          - generic [ref=e758]:
                            - generic "Send notification" [ref=e760]:
                              - button "Send notification" [ref=e761]:
                                - generic [aria-hidden] [ref=e763]: 
                            - button "Open" [ref=e765]
                        - cell [ref=e768]:
                          - button "More" [ref=e771]:
                            - generic [ref=e772]: 
                      - row [ref=e774] [cursor=pointer]:
                        - cell [ref=e775]:
                          - checkbox "Select" [ref=e780]
                        - cell " 24/12/2026 10:00 " [ref=e783]:
                          - generic [ref=e784]:
                            - generic [ref=e785]: 
                            - generic [ref=e788]:
                              - generic [ref=e789]: 24/12/2026
                              - generic [ref=e790]: 10:00
                            - generic [ref=e791]: 
                        - cell "69628" [ref=e794]
                        - cell [ref=e795]
                        - cell "1112111269628202613ae0" [ref=e796]
                        - cell [ref=e797]:
                          - button "1" [ref=e799]
                        - cell "Appointment" [ref=e800]
                        - cell "Confirmed" [ref=e801]
                        - cell [ref=e809]:
                          - generic [ref=e811]:
                            - generic "Send notification" [ref=e813]:
                              - button "Send notification" [ref=e814]:
                                - generic [aria-hidden] [ref=e816]: 
                            - button "Open" [ref=e818]
                        - cell [ref=e821]:
                          - button "More" [ref=e824]:
                            - generic [ref=e825]: 
                      - row [ref=e827] [cursor=pointer]:
                        - cell [ref=e828]:
                          - checkbox "Select" [ref=e833]
                        - cell " 24/12/2026 10:00 " [ref=e836]:
                          - generic [ref=e837]:
                            - generic [ref=e838]: 
                            - generic [ref=e841]:
                              - generic [ref=e842]: 24/12/2026
                              - generic [ref=e843]: 10:00
                            - generic [ref=e844]: 
                        - cell "69631" [ref=e847]
                        - cell [ref=e848]
                        - cell "11121112696312026aa494" [ref=e849]
                        - cell [ref=e850]:
                          - button "1" [ref=e852]
                        - cell "Appointment" [ref=e853]
                        - cell "Confirmed" [ref=e854]
                        - cell [ref=e862]:
                          - generic [ref=e864]:
                            - generic "Send notification" [ref=e866]:
                              - button "Send notification" [ref=e867]:
                                - generic [aria-hidden] [ref=e869]: 
                            - button "Open" [ref=e871]
                        - cell [ref=e874]:
                          - button "More" [ref=e877]:
                            - generic [ref=e878]: 
                      - row [ref=e880] [cursor=pointer]:
                        - cell [ref=e881]:
                          - checkbox "Select" [ref=e886]
                        - cell " 24/12/2026 10:00 " [ref=e889]:
                          - generic [ref=e890]:
                            - generic [ref=e891]: 
                            - generic [ref=e894]:
                              - generic [ref=e895]: 24/12/2026
                              - generic [ref=e896]: 10:00
                            - generic [ref=e897]: 
                        - cell "69629" [ref=e900]
                        - cell [ref=e901]
                        - cell "111211126962920262f09d" [ref=e902]
                        - cell [ref=e903]:
                          - button "1" [ref=e905]
                        - cell "Appointment" [ref=e906]
                        - cell "Confirmed" [ref=e907]
                        - cell [ref=e915]:
                          - generic [ref=e917]:
                            - generic "Send notification" [ref=e919]:
                              - button "Send notification" [ref=e920]:
                                - generic [aria-hidden] [ref=e922]: 
                            - button "Open" [ref=e924]
                        - cell [ref=e927]:
                          - button "More" [ref=e930]:
                            - generic [ref=e931]: 
                      - row [ref=e933] [cursor=pointer]:
                        - cell [ref=e934]:
                          - checkbox "Select" [ref=e939]
                        - cell " 24/12/2026 10:00 " [ref=e942]:
                          - generic [ref=e943]:
                            - generic [ref=e944]: 
                            - generic [ref=e947]:
                              - generic [ref=e948]: 24/12/2026
                              - generic [ref=e949]: 10:00
                            - generic [ref=e950]: 
                        - cell "69633" [ref=e953]
                        - cell [ref=e954]
                        - cell "11121112696332026483d6" [ref=e955]
                        - cell [ref=e956]:
                          - button "1" [ref=e958]
                        - cell "Appointment" [ref=e959]
                        - cell "Confirmed" [ref=e960]
                        - cell [ref=e968]:
                          - generic [ref=e970]:
                            - generic "Send notification" [ref=e972]:
                              - button "Send notification" [ref=e973]:
                                - generic [aria-hidden] [ref=e975]: 
                            - button "Open" [ref=e977]
                        - cell [ref=e980]:
                          - button "More" [ref=e983]:
                            - generic [ref=e984]: 
                      - row [ref=e986] [cursor=pointer]:
                        - cell [ref=e987]:
                          - checkbox "Select" [ref=e992]
                        - cell " 24/12/2026 10:00 " [ref=e995]:
                          - generic [ref=e996]:
                            - generic [ref=e997]: 
                            - generic [ref=e1000]:
                              - generic [ref=e1001]: 24/12/2026
                              - generic [ref=e1002]: 10:00
                            - generic [ref=e1003]: 
                        - cell "69627" [ref=e1006]
                        - cell [ref=e1007]
                        - cell "11121112696272026d69cc" [ref=e1008]
                        - cell [ref=e1009]:
                          - button "1" [ref=e1011]
                        - cell "Appointment" [ref=e1012]
                        - cell "Confirmed" [ref=e1013]
                        - cell [ref=e1021]:
                          - generic [ref=e1023]:
                            - generic "Send notification" [ref=e1025]:
                              - button "Send notification" [ref=e1026]:
                                - generic [aria-hidden] [ref=e1028]: 
                            - button "Open" [ref=e1030]
                        - cell [ref=e1033]:
                          - button "More" [ref=e1036]:
                            - generic [ref=e1037]: 
                      - row [ref=e1039] [cursor=pointer]:
                        - cell [ref=e1040]:
                          - checkbox "Select" [ref=e1045]
                        - cell " 24/12/2026 10:00 " [ref=e1048]:
                          - generic [ref=e1049]:
                            - generic [ref=e1050]: 
                            - generic [ref=e1053]:
                              - generic [ref=e1054]: 24/12/2026
                              - generic [ref=e1055]: 10:00
                            - generic [ref=e1056]: 
                        - cell "69621" [ref=e1059]
                        - cell [ref=e1060]
                        - cell "11121112696212026a2136" [ref=e1061]
                        - cell [ref=e1062]:
                          - button "1" [ref=e1064]
                        - cell "Appointment" [ref=e1065]
                        - cell "Confirmed" [ref=e1066]
                        - cell [ref=e1074]:
                          - generic [ref=e1076]:
                            - generic "Send notification" [ref=e1078]:
                              - button "Send notification" [ref=e1079]:
                                - generic [aria-hidden] [ref=e1081]: 
                            - button "Open" [ref=e1083]
                        - cell [ref=e1086]:
                          - button "More" [ref=e1089]:
                            - generic [ref=e1090]: 
                      - row [ref=e1092] [cursor=pointer]:
                        - cell [ref=e1093]:
                          - checkbox "Select" [ref=e1098]
                        - cell " 24/12/2026 10:00 " [ref=e1101]:
                          - generic [ref=e1102]:
                            - generic [ref=e1103]: 
                            - generic [ref=e1106]:
                              - generic [ref=e1107]: 24/12/2026
                              - generic [ref=e1108]: 10:00
                            - generic [ref=e1109]: 
                        - cell "69622" [ref=e1112]
                        - cell [ref=e1113]
                        - cell "111211126962220267db55" [ref=e1114]
                        - cell [ref=e1115]:
                          - button "1" [ref=e1117]
                        - cell "Appointment" [ref=e1118]
                        - cell "Confirmed" [ref=e1119]
                        - cell [ref=e1127]:
                          - generic [ref=e1129]:
                            - generic "Send notification" [ref=e1131]:
                              - button "Send notification" [ref=e1132]:
                                - generic [aria-hidden] [ref=e1134]: 
                            - button "Open" [ref=e1136]
                        - cell [ref=e1139]:
                          - button "More" [ref=e1142]:
                            - generic [ref=e1143]: 
                      - row [ref=e1145] [cursor=pointer]:
                        - cell [ref=e1146]:
                          - checkbox "Select" [ref=e1151]
                        - cell " 24/12/2026 10:00 " [ref=e1154]:
                          - generic [ref=e1155]:
                            - generic [ref=e1156]: 
                            - generic [ref=e1159]:
                              - generic [ref=e1160]: 24/12/2026
                              - generic [ref=e1161]: 10:00
                            - generic [ref=e1162]: 
                        - cell "69634" [ref=e1165]
                        - cell [ref=e1166]
                        - cell "111211126963420267bd2c" [ref=e1167]
                        - cell [ref=e1168]:
                          - button "1" [ref=e1170]
                        - cell "Appointment" [ref=e1171]
                        - cell "Confirmed" [ref=e1172]
                        - cell [ref=e1180]:
                          - generic [ref=e1182]:
                            - generic "Send notification" [ref=e1184]:
                              - button "Send notification" [ref=e1185]:
                                - generic [aria-hidden] [ref=e1187]: 
                            - button "Open" [ref=e1189]
                        - cell [ref=e1192]:
                          - button "More" [ref=e1195]:
                            - generic [ref=e1196]: 
                      - row [ref=e1198] [cursor=pointer]:
                        - cell [ref=e1199]:
                          - checkbox "Select" [ref=e1204]
                        - cell " 24/12/2026 10:00 " [ref=e1207]:
                          - generic [ref=e1208]:
                            - generic [ref=e1209]: 
                            - generic [ref=e1212]:
                              - generic [ref=e1213]: 24/12/2026
                              - generic [ref=e1214]: 10:00
                            - generic [ref=e1215]: 
                        - cell "69635" [ref=e1218]
                        - cell [ref=e1219]
                        - cell "11121112696352026979fa" [ref=e1220]
                        - cell [ref=e1221]:
                          - button "1" [ref=e1223]
                        - cell "Appointment" [ref=e1224]
                        - cell "Confirmed" [ref=e1225]
                        - cell [ref=e1233]:
                          - generic [ref=e1235]:
                            - generic "Send notification" [ref=e1237]:
                              - button "Send notification" [ref=e1238]:
                                - generic [aria-hidden] [ref=e1240]: 
                            - button "Open" [ref=e1242]
                        - cell [ref=e1245]:
                          - button "More" [ref=e1248]:
                            - generic [ref=e1249]: 
                  - generic [ref=e1251]:
                    - generic [ref=e1252]: 1 - 20 of 221
                    - navigation "Paginación de resultados" [ref=e1255]:
                      - generic [ref=e1256]:
                        - button "Página 1" [ref=e1257] [cursor=pointer]: "1"
                        - button "Página 2" [ref=e1258] [cursor=pointer]: "2"
                        - button "Página 3" [ref=e1259] [cursor=pointer]: "3"
                        - generic [ref=e1263]:
                          - generic [ref=e1264] [cursor=pointer]:
                            - generic [ref=e1265]: ...
                            - combobox "Ir a otra página": ...
                          - group [aria-hidden]
                        - button "Página 10" [ref=e1267] [cursor=pointer]: "10"
                        - button "Página 11" [ref=e1268] [cursor=pointer]: "11"
                        - button "Página 12" [ref=e1269] [cursor=pointer]: "12"
                      - button "Página siguiente" [ref=e1271] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e1272]: 
              - generic [ref=e1274]:
                - generic [ref=e1275] [cursor=pointer]: Legal notice and Terms and conditions of use
                - generic [ref=e1276] [cursor=pointer]: Privacy policy
              - generic [ref=e1277]:
                - generic [ref=e1278]:
                  - generic [ref=e1279] [cursor=pointer]: 
                  - generic [ref=e1281]: 0 selected
                - generic [ref=e1284] [cursor=pointer]:
                  - generic [ref=e1286]: 
                  - generic [ref=e1287]: SELECT ALL
    - generic [ref=e1288]:
      - generic [ref=e1292]:
        - generic [ref=e1293]: New version OVAC 8.8
        - generic [ref=e1294]:
          - generic [ref=e1295]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
          - generic [ref=e1296]: Review upgrades
      - button [ref=e1302] [cursor=pointer]
  - menu [ref=e1307]:
    - generic [ref=e1308]:
      - menuitem " Ammar Micijevic +387-61072094 ammar.micijevic@councilbox.com" [active] [ref=e1309] [cursor=pointer]:
        - generic [ref=e1310]:
          - paragraph [ref=e1312]:
            - generic [ref=e1313]:
              - generic [ref=e1314]: 
              - generic [ref=e1317]:
                - generic [ref=e1318]: Ammar Micijevic
                - generic [ref=e1320]: +387-61072094
                - generic [ref=e1322]: ammar.micijevic@councilbox.com
          - generic [aria-hidden] [ref=e1325]: 
      - separator [ref=e1326]
      - menuitem "Support" [ref=e1327] [cursor=pointer]:
        - generic [ref=e1328]:
          - paragraph [ref=e1330]:
            - generic [ref=e1331]: Support
          - generic [aria-hidden] [ref=e1335]: 
      - separator [ref=e1336]
      - menuitem "Help" [ref=e1337] [cursor=pointer]:
        - generic [ref=e1338]:
          - paragraph [ref=e1340]:
            - generic [ref=e1341]: Help
          - generic [aria-hidden] [ref=e1345]: 
      - separator [ref=e1346]
      - menuitem "End session" [ref=e1347] [cursor=pointer]:
        - generic [ref=e1348]:
          - paragraph [ref=e1350]:
            - generic [ref=e1351]: End session
          - generic [aria-hidden] [ref=e1355]: 
      - separator [ref=e1356]
      - menuitem [ref=e1357]:
        - generic [ref=e1358]:
          - img "Logo councilbox" [ref=e1360]
          - paragraph [ref=e1362]:
            - paragraph [ref=e1363]: © 2026 OVAC v8.8.5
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