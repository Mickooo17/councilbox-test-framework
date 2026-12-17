# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify Spain is excluded from the country list when "European Document (CUE)" is selected during appointment creation and management - Participant @OVAC-5616 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1620:3

# Error details

```
Error: Expected at least one open public booking time slot

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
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
        - generic [ref=e62]: © 2026 v8.8.4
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
                      - columnheader "Entity Entity " [ref=e197]:
                        - generic [ref=e198]: Entity
                        - button "Entity " [ref=e199] [cursor=pointer]:
                          - generic [ref=e200]: Entity
                          - generic [ref=e201]: 
                      - columnheader "Status Status " [ref=e203]:
                        - generic [ref=e204]: Status
                        - button "Status " [ref=e205] [cursor=pointer]:
                          - generic [ref=e206]: Status
                          - generic [ref=e207]: 
                      - columnheader "Actions [object Object]" [ref=e209]:
                        - generic [ref=e210]: Actions
                        - generic [ref=e213]:
                          - generic [ref=e214] [cursor=pointer]:
                            - generic [aria-hidden] [ref=e216]: 
                            - combobox "Settings": "[object Object]"
                          - group [aria-hidden]
                  - rowgroup [ref=e218]:
                    - row [ref=e219] [cursor=pointer]:
                      - cell [ref=e220]:
                        - checkbox "Select" [ref=e225]
                      - cell " 19/12/2026 08:00 " [ref=e228]:
                        - generic [ref=e229]:
                          - generic [ref=e230]: 
                          - generic [ref=e233]:
                            - generic [ref=e234]: 19/12/2026
                            - generic [ref=e235]: 08:00
                          - generic [ref=e236]: 
                      - cell "68839" [ref=e239]
                      - cell [ref=e240]
                      - cell "111211126883920263cc45" [ref=e241]
                      - cell [ref=e242]:
                        - button "4" [ref=e244]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e246]
                      - cell "In progress" [ref=e249]
                      - cell [ref=e257]:
                        - button "More" [ref=e260]:
                          - generic [ref=e261]: 
                    - row [ref=e263] [cursor=pointer]:
                      - cell [ref=e264]:
                        - checkbox "Select" [ref=e269]
                      - cell " 18/12/2026 18:15" [ref=e272]:
                        - generic [ref=e273]:
                          - generic [ref=e274]: 
                          - generic [ref=e277]:
                            - generic [ref=e278]: 18/12/2026
                            - generic [ref=e279]: 18:15
                      - cell "69066" [ref=e280]
                      - cell [ref=e281]
                      - cell "11121112690662026abce8" [ref=e282]
                      - cell [ref=e283]:
                        - button "0" [ref=e285]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e286]
                      - cell "Confirmed" [ref=e289]
                      - cell [ref=e297]:
                        - button "More" [ref=e300]:
                          - generic [ref=e301]: 
                    - row [ref=e303] [cursor=pointer]:
                      - cell [ref=e304]:
                        - checkbox "Select" [ref=e309]
                      - cell " 18/12/2026 15:45" [ref=e312]:
                        - generic [ref=e313]:
                          - generic [ref=e314]: 
                          - generic [ref=e317]:
                            - generic [ref=e318]: 18/12/2026
                            - generic [ref=e319]: 15:45
                      - cell "68891" [ref=e320]
                      - cell [ref=e321]
                      - cell "11121112688912026b43c6" [ref=e322]
                      - cell [ref=e323]:
                        - button "0" [ref=e325]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e326]
                      - cell "Confirmed" [ref=e329]
                      - cell [ref=e337]:
                        - button "More" [ref=e340]:
                          - generic [ref=e341]: 
                    - row [ref=e343] [cursor=pointer]:
                      - cell [ref=e344]:
                        - checkbox "Select" [ref=e349]
                      - cell " 18/12/2026 13:45" [ref=e352]:
                        - generic [ref=e353]:
                          - generic [ref=e354]: 
                          - generic [ref=e357]:
                            - generic [ref=e358]: 18/12/2026
                            - generic [ref=e359]: 13:45
                      - cell "68879" [ref=e360]
                      - cell [ref=e361]
                      - cell "111211126887920266b53f" [ref=e362]
                      - cell [ref=e363]:
                        - button "0" [ref=e365]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e366]
                      - cell "Confirmed" [ref=e369]
                      - cell [ref=e377]:
                        - button "More" [ref=e380]:
                          - generic [ref=e381]: 
                    - row [ref=e383] [cursor=pointer]:
                      - cell [ref=e384]:
                        - checkbox "Select" [ref=e389]
                      - cell " 18/12/2026 10:00 " [ref=e392]:
                        - generic [ref=e393]:
                          - generic [ref=e394]: 
                          - generic [ref=e397]:
                            - generic [ref=e398]: 18/12/2026
                            - generic [ref=e399]: 10:00
                          - generic [ref=e400]: 
                      - cell "69085" [ref=e403]
                      - cell [ref=e404]
                      - cell "11121112690852026e3a3f" [ref=e405]
                      - cell [ref=e406]:
                        - button "1" [ref=e408]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e409]
                      - cell "Confirmed" [ref=e412]
                      - cell [ref=e420]:
                        - button "More" [ref=e423]:
                          - generic [ref=e424]: 
                    - row [ref=e426] [cursor=pointer]:
                      - cell [ref=e427]:
                        - checkbox "Select" [ref=e432]
                      - cell " 18/12/2026 10:00 " [ref=e435]:
                        - generic [ref=e436]:
                          - generic [ref=e437]: 
                          - generic [ref=e440]:
                            - generic [ref=e441]: 18/12/2026
                            - generic [ref=e442]: 10:00
                          - generic [ref=e443]: 
                      - cell "69088" [ref=e446]
                      - cell [ref=e447]
                      - cell "11121112690882026cbf24" [ref=e448]
                      - cell [ref=e449]:
                        - button "1" [ref=e451]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e452]
                      - cell "Confirmed" [ref=e455]
                      - cell [ref=e463]:
                        - button "More" [ref=e466]:
                          - generic [ref=e467]: 
                    - row [ref=e469] [cursor=pointer]:
                      - cell [ref=e470]:
                        - checkbox "Select" [ref=e475]
                      - cell " 18/12/2026 10:00 " [ref=e478]:
                        - generic [ref=e479]:
                          - generic [ref=e480]: 
                          - generic [ref=e483]:
                            - generic [ref=e484]: 18/12/2026
                            - generic [ref=e485]: 10:00
                          - generic [ref=e486]: 
                      - cell "69089" [ref=e489]
                      - cell [ref=e490]
                      - cell "11121112690892026e76fa" [ref=e491]
                      - cell [ref=e492]:
                        - button "2" [ref=e494]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e495]
                      - cell "Confirmed" [ref=e498]
                      - cell [ref=e506]:
                        - button "More" [ref=e509]:
                          - generic [ref=e510]: 
                    - row [ref=e512] [cursor=pointer]:
                      - cell [ref=e513]:
                        - checkbox "Select" [ref=e518]
                      - cell " 18/12/2026 10:00 " [ref=e521]:
                        - generic [ref=e522]:
                          - generic [ref=e523]: 
                          - generic [ref=e526]:
                            - generic [ref=e527]: 18/12/2026
                            - generic [ref=e528]: 10:00
                          - generic [ref=e529]: 
                      - cell "69077" [ref=e532]
                      - cell [ref=e533]
                      - cell "111211126907720262fb3a" [ref=e534]
                      - cell [ref=e535]:
                        - button "1" [ref=e537]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e538]
                      - cell "Confirmed" [ref=e541]
                      - cell [ref=e549]:
                        - button "More" [ref=e552]:
                          - generic [ref=e553]: 
                    - row [ref=e555] [cursor=pointer]:
                      - cell [ref=e556]:
                        - checkbox "Select" [ref=e561]
                      - cell " 18/12/2026 10:00 " [ref=e564]:
                        - generic [ref=e565]:
                          - generic [ref=e566]: 
                          - generic [ref=e569]:
                            - generic [ref=e570]: 18/12/2026
                            - generic [ref=e571]: 10:00
                          - generic [ref=e572]: 
                      - cell "69093" [ref=e575]
                      - cell [ref=e576]
                      - cell "1112111269093202680ff2" [ref=e577]
                      - cell [ref=e578]:
                        - button "1" [ref=e580]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e581]
                      - cell "Confirmed" [ref=e584]
                      - cell [ref=e592]:
                        - button "More" [ref=e595]:
                          - generic [ref=e596]: 
                    - row [ref=e598] [cursor=pointer]:
                      - cell [ref=e599]:
                        - checkbox "Select" [ref=e604]
                      - cell " 18/12/2026 10:00 " [ref=e607]:
                        - generic [ref=e608]:
                          - generic [ref=e609]: 
                          - generic [ref=e612]:
                            - generic [ref=e613]: 18/12/2026
                            - generic [ref=e614]: 10:00
                          - generic [ref=e615]: 
                      - cell "69081" [ref=e618]
                      - cell [ref=e619]
                      - cell "11121112690812026c4bc0" [ref=e620]
                      - cell [ref=e621]:
                        - button "1" [ref=e623]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e624]
                      - cell "Confirmed" [ref=e627]
                      - cell [ref=e635]:
                        - button "More" [ref=e638]:
                          - generic [ref=e639]: 
                    - row [ref=e641] [cursor=pointer]:
                      - cell [ref=e642]:
                        - checkbox "Select" [ref=e647]
                      - cell " 18/12/2026 10:00 " [ref=e650]:
                        - generic [ref=e651]:
                          - generic [ref=e652]: 
                          - generic [ref=e655]:
                            - generic [ref=e656]: 18/12/2026
                            - generic [ref=e657]: 10:00
                          - generic [ref=e658]: 
                      - cell "69083" [ref=e661]
                      - cell [ref=e662]
                      - cell "1112111269083202627e6e" [ref=e663]
                      - cell [ref=e664]:
                        - button "1" [ref=e666]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e667]
                      - cell "Confirmed" [ref=e670]
                      - cell [ref=e678]:
                        - button "More" [ref=e681]:
                          - generic [ref=e682]: 
                    - row [ref=e684] [cursor=pointer]:
                      - cell [ref=e685]:
                        - checkbox "Select" [ref=e690]
                      - cell " 18/12/2026 10:00 " [ref=e693]:
                        - generic [ref=e694]:
                          - generic [ref=e695]: 
                          - generic [ref=e698]:
                            - generic [ref=e699]: 18/12/2026
                            - generic [ref=e700]: 10:00
                          - generic [ref=e701]: 
                      - cell "69084" [ref=e704]
                      - cell [ref=e705]
                      - cell "11121112690842026997ee" [ref=e706]
                      - cell [ref=e707]:
                        - button "1" [ref=e709]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e710]
                      - cell "Confirmed" [ref=e713]
                      - cell [ref=e721]:
                        - button "More" [ref=e724]:
                          - generic [ref=e725]: 
                    - row [ref=e727] [cursor=pointer]:
                      - cell [ref=e728]:
                        - checkbox "Select" [ref=e733]
                      - cell " 18/12/2026 10:00 " [ref=e736]:
                        - generic [ref=e737]:
                          - generic [ref=e738]: 
                          - generic [ref=e741]:
                            - generic [ref=e742]: 18/12/2026
                            - generic [ref=e743]: 10:00
                          - generic [ref=e744]: 
                      - cell "69086" [ref=e747]
                      - cell [ref=e748]
                      - cell "11121112690862026d496c" [ref=e749]
                      - cell [ref=e750]:
                        - button "1" [ref=e752]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e753]
                      - cell "Confirmed" [ref=e756]
                      - cell [ref=e764]:
                        - button "More" [ref=e767]:
                          - generic [ref=e768]: 
                    - row [ref=e770] [cursor=pointer]:
                      - cell [ref=e771]:
                        - checkbox "Select" [ref=e776]
                      - cell " 18/12/2026 10:00 " [ref=e779]:
                        - generic [ref=e780]:
                          - generic [ref=e781]: 
                          - generic [ref=e784]:
                            - generic [ref=e785]: 18/12/2026
                            - generic [ref=e786]: 10:00
                          - generic [ref=e787]: 
                      - cell "69087" [ref=e790]
                      - cell [ref=e791]
                      - cell "11121112690872026667d8" [ref=e792]
                      - cell [ref=e793]:
                        - button "1" [ref=e795]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e796]
                      - cell "Confirmed" [ref=e799]
                      - cell [ref=e807]:
                        - button "More" [ref=e810]:
                          - generic [ref=e811]: 
                    - row [ref=e813] [cursor=pointer]:
                      - cell [ref=e814]:
                        - checkbox "Select" [ref=e819]
                      - cell " 18/12/2026 10:00 " [ref=e822]:
                        - generic [ref=e823]:
                          - generic [ref=e824]: 
                          - generic [ref=e827]:
                            - generic [ref=e828]: 18/12/2026
                            - generic [ref=e829]: 10:00
                          - generic [ref=e830]: 
                      - cell "69090" [ref=e833]
                      - cell [ref=e834]
                      - cell "11121112690902026c9240" [ref=e835]
                      - cell [ref=e836]:
                        - button "1" [ref=e838]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e839]
                      - cell "Confirmed" [ref=e842]
                      - cell [ref=e850]:
                        - button "More" [ref=e853]:
                          - generic [ref=e854]: 
                    - row [ref=e856] [cursor=pointer]:
                      - cell [ref=e857]:
                        - checkbox "Select" [ref=e862]
                      - cell " 18/12/2026 10:00 " [ref=e865]:
                        - generic [ref=e866]:
                          - generic [ref=e867]: 
                          - generic [ref=e870]:
                            - generic [ref=e871]: 18/12/2026
                            - generic [ref=e872]: 10:00
                          - generic [ref=e873]: 
                      - cell "69082" [ref=e876]
                      - cell [ref=e877]
                      - cell "11121112690822026c01ff" [ref=e878]
                      - cell [ref=e879]:
                        - button "1" [ref=e881]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e882]
                      - cell "Confirmed" [ref=e885]
                      - cell [ref=e893]:
                        - button "More" [ref=e896]:
                          - generic [ref=e897]: 
                    - row [ref=e899] [cursor=pointer]:
                      - cell [ref=e900]:
                        - checkbox "Select" [ref=e905]
                      - cell " 18/12/2026 10:00 " [ref=e908]:
                        - generic [ref=e909]:
                          - generic [ref=e910]: 
                          - generic [ref=e913]:
                            - generic [ref=e914]: 18/12/2026
                            - generic [ref=e915]: 10:00
                          - generic [ref=e916]: 
                      - cell "69091" [ref=e919]
                      - cell [ref=e920]
                      - cell "11121112690912026a8437" [ref=e921]
                      - cell [ref=e922]:
                        - button "1" [ref=e924]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e925]
                      - cell "Confirmed" [ref=e928]
                      - cell [ref=e936]:
                        - button "More" [ref=e939]:
                          - generic [ref=e940]: 
                    - row [ref=e942] [cursor=pointer]:
                      - cell [ref=e943]:
                        - checkbox "Select" [ref=e948]
                      - cell " 18/12/2026 10:00 " [ref=e951]:
                        - generic [ref=e952]:
                          - generic [ref=e953]: 
                          - generic [ref=e956]:
                            - generic [ref=e957]: 18/12/2026
                            - generic [ref=e958]: 10:00
                          - generic [ref=e959]: 
                      - cell "69094" [ref=e962]
                      - cell [ref=e963]
                      - cell "111211126909420261007d" [ref=e964]
                      - cell [ref=e965]:
                        - button "1" [ref=e967]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e968]
                      - cell "Confirmed" [ref=e971]
                      - cell [ref=e979]:
                        - button "More" [ref=e982]:
                          - generic [ref=e983]: 
                    - row [ref=e985] [cursor=pointer]:
                      - cell [ref=e986]:
                        - checkbox "Select" [ref=e991]
                      - cell " 18/12/2026 10:00 " [ref=e994]:
                        - generic [ref=e995]:
                          - generic [ref=e996]: 
                          - generic [ref=e999]:
                            - generic [ref=e1000]: 18/12/2026
                            - generic [ref=e1001]: 10:00
                          - generic [ref=e1002]: 
                      - cell "69095" [ref=e1005]
                      - cell [ref=e1006]
                      - cell "111211126909520262b392" [ref=e1007]
                      - cell [ref=e1008]:
                        - button "1" [ref=e1010]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e1011]
                      - cell "Confirmed" [ref=e1014]
                      - cell [ref=e1022]:
                        - button "More" [ref=e1025]:
                          - generic [ref=e1026]: 
                    - row [ref=e1028] [cursor=pointer]:
                      - cell [ref=e1029]:
                        - checkbox "Select" [ref=e1034]
                      - cell " 18/12/2026 10:00 " [ref=e1037]:
                        - generic [ref=e1038]:
                          - generic [ref=e1039]: 
                          - generic [ref=e1042]:
                            - generic [ref=e1043]: 18/12/2026
                            - generic [ref=e1044]: 10:00
                          - generic [ref=e1045]: 
                      - cell "69096" [ref=e1048]
                      - cell [ref=e1049]
                      - cell "11121112690962026c675e" [ref=e1050]
                      - cell [ref=e1051]:
                        - button "1" [ref=e1053]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e1054]
                      - cell "Confirmed" [ref=e1057]
                      - cell [ref=e1065]:
                        - button "More" [ref=e1068]:
                          - generic [ref=e1069]: 
                - generic [ref=e1071]:
                  - generic [ref=e1072]: 1 - 20 of 121
                  - navigation "Paginación de resultados" [ref=e1075]:
                    - generic [ref=e1076]:
                      - button "Página 1" [ref=e1077] [cursor=pointer]: "1"
                      - button "Página 2" [ref=e1078] [cursor=pointer]: "2"
                      - button "Página 3" [ref=e1079] [cursor=pointer]: "3"
                      - generic [ref=e1083]:
                        - generic [ref=e1084] [cursor=pointer]:
                          - generic [ref=e1085]: ...
                          - combobox "Ir a otra página": ...
                        - group [aria-hidden]
                      - button "Página 5" [ref=e1087] [cursor=pointer]: "5"
                      - button "Página 6" [ref=e1088] [cursor=pointer]: "6"
                      - button "Página 7" [ref=e1089] [cursor=pointer]: "7"
                    - button "Página siguiente" [ref=e1091] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1092]: 
            - generic [ref=e1094]:
              - generic [ref=e1095] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=e1096] [cursor=pointer]: Privacy policy
            - generic [ref=e1097]:
              - generic [ref=e1098]:
                - generic [ref=e1099] [cursor=pointer]: 
                - generic [ref=e1101]: 0 selected
              - generic [ref=e1104] [cursor=pointer]:
                - generic [ref=e1106]: 
                - generic [ref=e1107]: SELECT ALL
  - generic [ref=e1108]:
    - generic [ref=e1112]:
      - generic [ref=e1113]: New version OVAC 8.8
      - generic [ref=e1114]:
        - generic [ref=e1115]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e1116]: Review upgrades
    - button [ref=e1122] [cursor=pointer]
```

# Test source

```ts
  2573 |       await nameInput.clear();
  2574 |       await nameInput.fill(updatedFirstName);
  2575 | 
  2576 |       const saveBtn = editDialog.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  2577 |       await saveBtn.click();
  2578 |       await this.page.waitForTimeout(1000);
  2579 | 
  2580 |       await expect(drawer).toContainText(new RegExp(updatedFirstName, 'i'), { timeout: 10000 });
  2581 |       await this.page.keyboard.press('Escape').catch(() => {});
  2582 |     });
  2583 |   }
  2584 | 
  2585 |   /**
  2586 |    * Opens the History/Record drawer from an appointment's 3-dots menu and verifies assignment/audit details (OVAC-5227).
  2587 |    */
  2588 |   async verifyAppointmentHistoryDrawer(appointmentId: number | string) {
  2589 |     await test.step(`Verify Record/History drawer for appointment ${appointmentId}`, async () => {
  2590 |       await this.dismissToastOrModal();
  2591 |       const row = await this.getAppointmentRow(appointmentId);
  2592 |       const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2593 |       await menuBtn.click();
  2594 |       await this.page.waitForTimeout(400);
  2595 | 
  2596 |       const historyOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2597 |         .getByText(/^History$|^Record$|^Historial$/i)
  2598 |         .first();
  2599 |       await expect(historyOpt).toBeVisible({ timeout: 5000 });
  2600 |       await historyOpt.click();
  2601 |       await this.page.waitForTimeout(800);
  2602 | 
  2603 |       const historyDrawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last();
  2604 |       await expect(historyDrawer).toBeVisible({ timeout: 10000 });
  2605 |       await expect(historyDrawer).toContainText(/Created|Creada|History|Historial|Assigned|Asignad/i, { timeout: 10000 });
  2606 |       await this.page.keyboard.press('Escape').catch(() => {});
  2607 |     });
  2608 |   }
  2609 | 
  2610 |   /**
  2611 |    * Verifies "Prepare room" and "Mark as test appointment" are removed from Appointments grid headers and row 3-dots menu (OVAC-5643).
  2612 |    */
  2613 |   async verifyPrepareRoomAndMarkTestRemovedFromGrid() {
  2614 |     await test.step('Verify "Prepare room" and "Mark as test appointment" are absent from Appointments grid and action menu', async () => {
  2615 |       await this.dismissToastOrModal();
  2616 |       const firstRow = this.tableRows.first();
  2617 |       await firstRow.waitFor({ state: 'visible', timeout: 15000 });
  2618 | 
  2619 |       // Ensure grid table headers and cells do not show removed actions
  2620 |       await expect(this.appointmentsTable).not.toContainText(/Prepare room|Mark as test appointment|Preparar sala|Marcar como cita de prueba/i);
  2621 | 
  2622 |       // Open row 3-dots action menu, verify real menu loaded, and assert removed options are absent
  2623 |       const menuBtn = firstRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2624 |       await menuBtn.click();
  2625 |       await this.page.waitForTimeout(400);
  2626 | 
  2627 |       const menuPopover = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
  2628 |       await expect(menuPopover).toBeVisible({ timeout: 5000 });
  2629 |       await expect(menuPopover).toContainText(/Participants|Participantes/i);
  2630 |       await expect(menuPopover).not.toContainText(/Prepare room|Mark as test appointment|Preparar sala|Marcar como cita de prueba/i);
  2631 |       await this.page.keyboard.press('Escape').catch(() => {});
  2632 |     });
  2633 |   }
  2634 | 
  2635 |   /**
  2636 |    * Opens public appointment booking Step 4 (Personal details) on a fresh unauthenticated page.
  2637 |    */
  2638 |   private async openPublicBookingPersonalDetailsStep(
  2639 |     publicPage: Page,
  2640 |     companyId: number = 1112,
  2641 |     procedureId: number = 3955
  2642 |   ) {
  2643 |     await publicPage.goto(`${resolveOriginUrl()}/appointmentform/new/company/${companyId}/procedure/${procedureId}/date`, {
  2644 |       waitUntil: 'networkidle',
  2645 |     });
  2646 | 
  2647 |     // Pick first available future date with slots
  2648 |     const todayDay = new Date().getDate();
  2649 |     const candidateDays = publicPage.locator('button:visible').filter({ hasText: /^\d{1,2}$/ });
  2650 |     const count = await candidateDays.count();
  2651 |     let slotPicked = false;
  2652 | 
  2653 |     for (let i = 0; i < count; i++) {
  2654 |       const btn = candidateDays.nth(i);
  2655 |       const dayText = (await btn.innerText()).trim();
  2656 |       const dayNum = Number(dayText);
  2657 |       if (!dayNum || dayNum <= todayDay) continue;
  2658 |       if (await btn.isDisabled().catch(() => true)) continue;
  2659 | 
  2660 |       await btn.click({ force: true });
  2661 |       await publicPage.waitForTimeout(800);
  2662 |       const timeSlot = publicPage
  2663 |         .locator('button:visible:not([disabled]), div[role="button"]:visible:not([aria-disabled="true"])')
  2664 |         .filter({ hasText: /\b\d{2}:\d{2}\b/ })
  2665 |         .first();
  2666 |       if (await timeSlot.isVisible({ timeout: 1500 }).catch(() => false)) {
  2667 |         await timeSlot.click({ force: true });
  2668 |         await publicPage.waitForTimeout(300);
  2669 |         slotPicked = true;
  2670 |         break;
  2671 |       }
  2672 |     }
> 2673 |     expect(slotPicked, 'Expected at least one open public booking time slot').toBe(true);
       |                                                                               ^ Error: Expected at least one open public booking time slot
  2674 | 
  2675 |     await publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
  2676 |     await expect(publicPage.locator('input:visible').first()).toBeVisible({ timeout: 10000 });
  2677 |   }
  2678 | 
  2679 |   /**
  2680 |    * Verifies Spain is excluded when "European document + CUE" is selected on public participant booking (OVAC-5616).
  2681 |    */
  2682 |   async verifyPublicBookingSpainExcludedForCUE(publicPage: Page, companyId: number = 1112, procedureId: number = 3955) {
  2683 |     await test.step('Verify Spain is excluded from Country list when CUE is selected on public booking', async () => {
  2684 |       await this.openPublicBookingPersonalDetailsStep(publicPage, companyId, procedureId);
  2685 | 
  2686 |       const idContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2687 |         .filter({ hasText: /Identification|Identificación/i })
  2688 |         .first();
  2689 |       await idContainer.locator('[role="combobox"], [role="button"], .cbx-inputText-renderValue-container').first().click({ force: true });
  2690 | 
  2691 |       const cueOption = publicPage.locator('[role="option"], li').filter({ hasText: /CUE|European/i }).first();
  2692 |       await cueOption.waitFor({ state: 'visible', timeout: 5000 });
  2693 |       await cueOption.click();
  2694 |       await expect(cueOption).toBeHidden({ timeout: 5000 });
  2695 | 
  2696 |       const countryContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2697 |         .filter({ hasText: /Country|País/i })
  2698 |         .first();
  2699 |       await countryContainer.locator('[role="combobox"], [role="button"], .cbx-inputText-renderValue-container').first().click({ force: true });
  2700 | 
  2701 |       const options = publicPage.locator('[role="option"]:visible, li:visible');
  2702 |       await expect(options.filter({ hasText: /Austria|Germany|France|Alemania/i }).first()).toBeVisible({ timeout: 5000 });
  2703 |       const countryNames = await options.allInnerTexts();
  2704 |       expect(countryNames.length, 'Expected EU country options for CUE').toBeGreaterThan(10);
  2705 |       expect(countryNames.some(c => /^Spain$|^España$/i.test(c.trim())), 'Spain must be excluded for CUE').toBe(false);
  2706 |     });
  2707 |   }
  2708 | 
  2709 |   /**
  2710 |    * Verifies public booking cannot continue without populating the required TIN / Identification No. field (OVAC-5525).
  2711 |    */
  2712 |   async verifyPublicBookingRequiresTinField(publicPage: Page, companyId: number = 1112, procedureId: number = 3955) {
  2713 |     await test.step('Verify TIN field is mandatory on public booking Step 4', async () => {
  2714 |       await this.openPublicBookingPersonalDetailsStep(publicPage, companyId, procedureId);
  2715 | 
  2716 |       const fillByLabel = async (labelPattern: RegExp, value: string) => {
  2717 |         const input = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2718 |           .filter({ hasText: labelPattern })
  2719 |           .first()
  2720 |           .locator('input')
  2721 |           .first();
  2722 |         await input.fill(value);
  2723 |       };
  2724 | 
  2725 |       await fillByLabel(/^Name|^Nombre/i, 'TestUser');
  2726 |       await fillByLabel(/^Surname|^Apellidos?/i, 'Validation');
  2727 |       await fillByLabel(/^Zip Code|^Código Postal/i, '28001');
  2728 |       await fillByLabel(/Mobile phone|Tel[eé]fono/i, '600112233');
  2729 |       await fillByLabel(/E-?mail|Correo/i, `tinvalidation${Date.now()}@test.es`);
  2730 | 
  2731 |       await publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
  2732 | 
  2733 |       const tinContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2734 |         .filter({ hasText: /Identification No\.|NIF|Número de identificación/i })
  2735 |         .first();
  2736 |       await expect(tinContainer).toContainText(/Required|Obligatorio/i, { timeout: 5000 });
  2737 |     });
  2738 |   }
  2739 | 
  2740 |   /**
  2741 |    * Navigates to live room Documentation tab for a Linear procedure appointment and verifies
  2742 |    * inherited procedure documentation only exposes "History" (no Edit/Delete) (OVAC-5695).
  2743 |    */
  2744 |   async verifyProcedureDocCannotBeEditedInLiveRoom(appointmentId: number | string, procDocTitle: string, companyId: number = 1112) {
  2745 |     await test.step(`Verify procedure doc "${procDocTitle}" cannot be edited/deleted in live room #${appointmentId}`, async () => {
  2746 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'networkidle' });
  2747 |       await this.dismissToastOrModal();
  2748 | 
  2749 |       const docTab = this.page.locator('button[aria-label="Documentation"], [role="tab"]').filter({ hasText: /Documentation|Documentación/i }).first()
  2750 |         .or(this.page.locator('button[aria-label="Documentation"]').first());
  2751 |       await docTab.waitFor({ state: 'visible', timeout: 15000 });
  2752 |       await docTab.click({ force: true });
  2753 | 
  2754 |       const docHeader = this.page.locator('div, p, span, h6').filter({ hasText: new RegExp(`^${procDocTitle}$`) }).first();
  2755 |       await expect(docHeader).toBeVisible({ timeout: 10000 });
  2756 | 
  2757 |       const cardDots = docHeader
  2758 |         .locator('xpath=ancestor::div[.//button][1]')
  2759 |         .locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), button')
  2760 |         .last();
  2761 |       await cardDots.click({ force: true });
  2762 | 
  2763 |       const menu = this.page.locator('.MuiPopover-paper:visible, [role="menu"]:visible').last();
  2764 |       await expect(menu).toBeVisible({ timeout: 5000 });
  2765 |       await expect(menu).toContainText(/History|Historial/i);
  2766 |       await expect(menu).not.toContainText(/Edit|Rename|Delete|Editar|Renombrar|Eliminar/i);
  2767 |       await this.page.keyboard.press('Escape').catch(() => {});
  2768 |     });
  2769 |   }
  2770 | 
  2771 |   /**
  2772 |    * Navigates to live room Documentation tab for a Linear procedure appointment and adds a new documentation section (OVAC-5693).
  2773 |    */
```