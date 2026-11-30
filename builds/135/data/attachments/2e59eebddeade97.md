# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Organization & Company Settings Tests >> The fields for the "Meeting rescheduled" email notification should have default texts if the notification is not modified @OVAC-5672 @regression
- Location: tests/institutions/institutionsTests.spec.ts:296:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tr, li, [role="row"]').filter({ has: locator('td:first-child div, td:first-child p, td:first-child span').filter({ hasText: /Meeting rescheduled|Reunión reprogramada|Cita reagendada/i }) }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f11e3]:
  - generic [ref=f11e4]:
    - button "" [ref=f11e5] [cursor=pointer]
    - generic [ref=f11e10]:
      - link [ref=f11e12] [cursor=pointer]:
        - /url: /company/1112/activity/dashboardCouncils
        - button " Activity" [ref=f11e13]:
          - generic [ref=f11e14]: 
          - generic [ref=f11e16]: Activity
      - link [ref=f11e18] [cursor=pointer]:
        - /url: /company/1112
        - button " Appointments" [ref=f11e19]:
          - generic [ref=f11e20]: 
          - generic [ref=f11e22]: Appointments
      - link [ref=f11e24] [cursor=pointer]:
        - /url: /company/1112/managements
        - button " Processes" [ref=f11e25]:
          - generic [ref=f11e26]: 
          - generic [ref=f11e28]: Processes
      - link [ref=f11e30] [cursor=pointer]:
        - /url: /company/1112/procedures
        - button " Procedures" [ref=f11e31]:
          - generic [ref=f11e32]: 
          - generic [ref=f11e34]: Procedures
      - link [ref=f11e36] [cursor=pointer]:
        - /url: /company/1112/drafts
        - button " Templates" [ref=f11e37]:
          - generic [ref=f11e38]: 
          - generic [ref=f11e40]: Templates
      - link [ref=f11e42] [cursor=pointer]:
        - /url: /company/1112/documentation
        - button " Documents" [ref=f11e43]:
          - generic [ref=f11e44]: 
          - generic [ref=f11e46]: Documents
      - link [ref=f11e48] [cursor=pointer]:
        - /url: /company/1112/entities
        - button " Entities" [ref=f11e49]:
          - generic [ref=f11e50]: 
          - generic [ref=f11e52]: Entities
      - link [ref=f11e54] [cursor=pointer]:
        - /url: /company/1112/users
        - button " Users" [ref=f11e55]:
          - generic [ref=f11e56]: 
          - generic [ref=f11e58]: Users
    - generic [ref=f11e60]:
      - img "CBX white Logo" [ref=f11e61]
      - generic [ref=f11e62]: © 2026 v8.8.1
  - generic [ref=f11e64]:
    - banner [ref=f11e65]:
      - button [ref=f11e67] [cursor=pointer]:
        - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e68]
      - generic [ref=f11e69]: Grupo Castelar Servicios Legales y Financieros S.A
      - generic [ref=f11e75]:
        - button [ref=f11e78] [cursor=pointer]:
          - button "Notifications" [ref=f11e79]:
            - generic [ref=f11e80]: 
        - button [ref=f11e82] [cursor=pointer]:
          - button "Button user" [ref=f11e84]:
            - generic [ref=f11e87]:
              - img "Logo Virtual Citizen Service Office" [ref=f11e89]
              - generic [ref=f11e90]: 
    - generic [ref=f11e92]:
      - button "Actions" [ref=f11e95] [cursor=pointer]:
        - generic [ref=f11e96]: 
      - generic [ref=f11e98]:
        - tablist "Pestañas" [ref=f11e102]:
          - tab "Video-appointments" [selected] [ref=f11e103] [cursor=pointer]:
            - paragraph [ref=f11e105]: Video-appointments
          - tab "In-person appointments" [ref=f11e106] [cursor=pointer]:
            - paragraph [ref=f11e108]: In-person appointments
        - generic [ref=f11e110]:
          - generic [ref=f11e112]:
            - generic [ref=f11e113]:
              - generic [ref=f11e115]:
                - generic [ref=f11e118]:
                  - generic [ref=f11e119] [cursor=pointer]:
                    - generic [ref=f11e121]:
                      - generic [ref=f11e122]: 
                      - generic [ref=f11e123]: List view
                    - combobox "Campo de texto": "[object Object]"
                  - group [aria-hidden]
                - generic [ref=f11e129]:
                  - generic [ref=f11e130] [cursor=pointer]:
                    - generic [ref=f11e131]: Confirmed, In progress, Pending report, Completed, In pause
                    - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                    - generic [ref=f11e132]: Status
                  - group [aria-hidden]
                - generic [ref=f11e138]:
                  - generic [ref=f11e139] [cursor=pointer]:
                    - generic [ref=f11e140]: This week
                    - combobox "Period": This week
                    - generic [ref=f11e141]: Period
                  - group [aria-hidden]
                - button "Botón" [ref=f11e145] [cursor=pointer]:
                  - generic [ref=f11e146]: 
              - generic [ref=f11e147]:
                - generic [ref=f11e148]:
                  - paragraph [ref=f11e149]: Search by participant or record
                  - generic [ref=f11e152]:
                    - button "Search" [ref=f11e154] [cursor=pointer]:
                      - generic [ref=f11e155]: 
                    - textbox "Search by participant or record" [ref=f11e156]:
                      - /placeholder: Search
                - button "Help" [ref=f11e157] [cursor=pointer]:
                  - generic [ref=f11e158]: 
            - generic [ref=f11e166]:
              - table [ref=f11e167]:
                - rowgroup [ref=f11e168]:
                  - row [ref=f11e169]:
                    - columnheader "Selection" [ref=f11e170]
                    - columnheader "Date Date " [ref=f11e172]:
                      - generic [ref=f11e173]: Date
                      - button "Date " [ref=f11e174] [cursor=pointer]:
                        - generic [ref=f11e175]: Date
                        - generic [ref=f11e176]: 
                    - columnheader "Ref. Ref. " [ref=f11e178]:
                      - generic [ref=f11e179]: Ref.
                      - button "Ref. " [ref=f11e180] [cursor=pointer]:
                        - generic [ref=f11e181]: Ref.
                        - generic [ref=f11e182]: 
                    - columnheader "External ID External ID " [ref=f11e184]:
                      - generic [ref=f11e185]: External ID
                      - button "External ID " [ref=f11e186] [cursor=pointer]:
                        - generic [ref=f11e187]: External ID
                        - generic [ref=f11e188]: 
                    - columnheader "Record Record " [ref=f11e190]:
                      - generic [ref=f11e191]: Record
                      - button "Record " [ref=f11e192] [cursor=pointer]:
                        - generic [ref=f11e193]: Record
                        - generic [ref=f11e194]: 
                    - columnheader "Documents" [ref=f11e196]
                    - columnheader "Entity Entity " [ref=f11e197]:
                      - generic [ref=f11e198]: Entity
                      - button "Entity " [ref=f11e199] [cursor=pointer]:
                        - generic [ref=f11e200]: Entity
                        - generic [ref=f11e201]: 
                    - columnheader "Status Status " [ref=f11e203]:
                      - generic [ref=f11e204]: Status
                      - button "Status " [ref=f11e205] [cursor=pointer]:
                        - generic [ref=f11e206]: Status
                        - generic [ref=f11e207]: 
                    - columnheader "Actions [object Object]" [ref=f11e209]:
                      - generic [ref=f11e210]: Actions
                      - generic [ref=f11e213]:
                        - generic [ref=f11e214] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f11e216]: 
                          - combobox "Settings": "[object Object]"
                        - group [aria-hidden]
                - rowgroup [ref=f11e218]:
                  - row [ref=f11e219] [cursor=pointer]:
                    - cell [ref=f11e220]:
                      - checkbox "Select" [ref=f11e225]
                    - cell " 05/12/2026 08:00" [ref=f11e228]:
                      - generic [ref=f11e229]:
                        - generic [ref=f11e230]: 
                        - generic [ref=f11e233]:
                          - generic [ref=f11e234]: 05/12/2026
                          - generic [ref=f11e235]: 08:00
                    - cell "68148" [ref=f11e236]
                    - cell [ref=f11e237]
                    - cell "11121112681482026fda66" [ref=f11e238]
                    - cell [ref=f11e239]:
                      - button "4" [ref=f11e241]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e243]
                    - cell "In progress" [ref=f11e246]
                    - cell [ref=f11e254]:
                      - button "More" [ref=f11e257]:
                        - generic [ref=f11e258]: 
                  - row [ref=f11e260] [cursor=pointer]:
                    - cell [ref=f11e261]:
                      - checkbox "Select" [ref=f11e266]
                    - cell " 04/12/2026 08:00 " [ref=f11e269]:
                      - generic [ref=f11e270]:
                        - generic [ref=f11e271]: 
                        - generic [ref=f11e274]:
                          - generic [ref=f11e275]: 04/12/2026
                          - generic [ref=f11e276]: 08:00
                        - generic [ref=f11e277]: 
                    - cell "67023" [ref=f11e280]
                    - cell [ref=f11e281]
                    - cell "11121112670232026d7942" [ref=f11e282]
                    - cell [ref=f11e283]:
                      - button "5" [ref=f11e285]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e286]
                    - cell "Confirmed" [ref=f11e289]
                    - cell [ref=f11e297]:
                      - button "More" [ref=f11e300]:
                        - generic [ref=f11e301]: 
                  - row [ref=f11e303] [cursor=pointer]:
                    - cell [ref=f11e304]:
                      - checkbox "Select" [ref=f11e309]
                    - cell " 01/12/2026 10:00 " [ref=f11e312]:
                      - generic [ref=f11e313]:
                        - generic [ref=f11e314]: 
                        - generic [ref=f11e317]:
                          - generic [ref=f11e318]: 01/12/2026
                          - generic [ref=f11e319]: 10:00
                        - generic [ref=f11e320]: 
                    - cell "68168" [ref=f11e323]
                    - cell [ref=f11e324]
                    - cell "111211126816820263fba5" [ref=f11e325]
                    - cell [ref=f11e326]:
                      - button "1" [ref=f11e328]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e329]
                    - cell "Confirmed" [ref=f11e332]
                    - cell [ref=f11e340]:
                      - button "More" [ref=f11e343]:
                        - generic [ref=f11e344]: 
                  - row [ref=f11e346] [cursor=pointer]:
                    - cell [ref=f11e347]:
                      - checkbox "Select" [ref=f11e352]
                    - cell " 01/12/2026 10:00 " [ref=f11e355]:
                      - generic [ref=f11e356]:
                        - generic [ref=f11e357]: 
                        - generic [ref=f11e360]:
                          - generic [ref=f11e361]: 01/12/2026
                          - generic [ref=f11e362]: 10:00
                        - generic [ref=f11e363]: 
                    - cell "68169" [ref=f11e366]
                    - cell [ref=f11e367]
                    - cell "11121112681692026318cd" [ref=f11e368]
                    - cell [ref=f11e369]:
                      - button "1" [ref=f11e371]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e372]
                    - cell "Confirmed" [ref=f11e375]
                    - cell [ref=f11e383]:
                      - button "More" [ref=f11e386]:
                        - generic [ref=f11e387]: 
                  - row [ref=f11e389] [cursor=pointer]:
                    - cell [ref=f11e390]:
                      - checkbox "Select" [ref=f11e395]
                    - cell " 01/12/2026 10:00 " [ref=f11e398]:
                      - generic [ref=f11e399]:
                        - generic [ref=f11e400]: 
                        - generic [ref=f11e403]:
                          - generic [ref=f11e404]: 01/12/2026
                          - generic [ref=f11e405]: 10:00
                        - generic [ref=f11e406]: 
                    - cell "68166" [ref=f11e409]
                    - cell [ref=f11e410]
                    - cell "1112111268166202637d87" [ref=f11e411]
                    - cell [ref=f11e412]:
                      - button "1" [ref=f11e414]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e415]
                    - cell "Confirmed" [ref=f11e418]
                    - cell [ref=f11e426]:
                      - button "More" [ref=f11e429]:
                        - generic [ref=f11e430]: 
                  - row [ref=f11e432] [cursor=pointer]:
                    - cell [ref=f11e433]:
                      - checkbox "Select" [ref=f11e438]
                    - cell " 01/12/2026 10:00 " [ref=f11e441]:
                      - generic [ref=f11e442]:
                        - generic [ref=f11e443]: 
                        - generic [ref=f11e446]:
                          - generic [ref=f11e447]: 01/12/2026
                          - generic [ref=f11e448]: 10:00
                        - generic [ref=f11e449]: 
                    - cell "68159" [ref=f11e452]
                    - cell [ref=f11e453]
                    - cell "1112111268159202688ab7" [ref=f11e454]
                    - cell [ref=f11e455]:
                      - button "1" [ref=f11e457]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e458]
                    - cell "Confirmed" [ref=f11e461]
                    - cell [ref=f11e469]:
                      - button "More" [ref=f11e472]:
                        - generic [ref=f11e473]: 
                  - row [ref=f11e475] [cursor=pointer]:
                    - cell [ref=f11e476]:
                      - checkbox "Select" [ref=f11e481]
                    - cell " 01/12/2026 10:00 " [ref=f11e484]:
                      - generic [ref=f11e485]:
                        - generic [ref=f11e486]: 
                        - generic [ref=f11e489]:
                          - generic [ref=f11e490]: 01/12/2026
                          - generic [ref=f11e491]: 10:00
                        - generic [ref=f11e492]: 
                    - cell "68163" [ref=f11e495]
                    - cell [ref=f11e496]
                    - cell "111211126816320260e465" [ref=f11e497]
                    - cell [ref=f11e498]:
                      - button "1" [ref=f11e500]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e501]
                    - cell "Confirmed" [ref=f11e504]
                    - cell [ref=f11e512]:
                      - button "More" [ref=f11e515]:
                        - generic [ref=f11e516]: 
                  - row [ref=f11e518] [cursor=pointer]:
                    - cell [ref=f11e519]:
                      - checkbox "Select" [ref=f11e524]
                    - cell " 01/12/2026 10:00 " [ref=f11e527]:
                      - generic [ref=f11e528]:
                        - generic [ref=f11e529]: 
                        - generic [ref=f11e532]:
                          - generic [ref=f11e533]: 01/12/2026
                          - generic [ref=f11e534]: 10:00
                        - generic [ref=f11e535]: 
                    - cell "68160" [ref=f11e538]
                    - cell [ref=f11e539]
                    - cell "111211126816020269118d" [ref=f11e540]
                    - cell [ref=f11e541]:
                      - button "1" [ref=f11e543]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e544]
                    - cell "Confirmed" [ref=f11e547]
                    - cell [ref=f11e555]:
                      - button "More" [ref=f11e558]:
                        - generic [ref=f11e559]: 
                  - row [ref=f11e561] [cursor=pointer]:
                    - cell [ref=f11e562]:
                      - checkbox "Select" [ref=f11e567]
                    - cell " 01/12/2026 10:00 " [ref=f11e570]:
                      - generic [ref=f11e571]:
                        - generic [ref=f11e572]: 
                        - generic [ref=f11e575]:
                          - generic [ref=f11e576]: 01/12/2026
                          - generic [ref=f11e577]: 10:00
                        - generic [ref=f11e578]: 
                    - cell "68165" [ref=f11e581]
                    - cell [ref=f11e582]
                    - cell "11121112681652026a689d" [ref=f11e583]
                    - cell [ref=f11e584]:
                      - button "1" [ref=f11e586]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e587]
                    - cell "Confirmed" [ref=f11e590]
                    - cell [ref=f11e598]:
                      - button "More" [ref=f11e601]:
                        - generic [ref=f11e602]: 
                  - row [ref=f11e604] [cursor=pointer]:
                    - cell [ref=f11e605]:
                      - checkbox "Select" [ref=f11e610]
                    - cell " 01/12/2026 10:00 " [ref=f11e613]:
                      - generic [ref=f11e614]:
                        - generic [ref=f11e615]: 
                        - generic [ref=f11e618]:
                          - generic [ref=f11e619]: 01/12/2026
                          - generic [ref=f11e620]: 10:00
                        - generic [ref=f11e621]: 
                    - cell "68161" [ref=f11e624]
                    - cell [ref=f11e625]
                    - cell "11121112681612026066dd" [ref=f11e626]
                    - cell [ref=f11e627]:
                      - button "1" [ref=f11e629]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e630]
                    - cell "Confirmed" [ref=f11e633]
                    - cell [ref=f11e641]:
                      - button "More" [ref=f11e644]:
                        - generic [ref=f11e645]: 
                  - row [ref=f11e647] [cursor=pointer]:
                    - cell [ref=f11e648]:
                      - checkbox "Select" [ref=f11e653]
                    - cell " 01/12/2026 10:00 " [ref=f11e656]:
                      - generic [ref=f11e657]:
                        - generic [ref=f11e658]: 
                        - generic [ref=f11e661]:
                          - generic [ref=f11e662]: 01/12/2026
                          - generic [ref=f11e663]: 10:00
                        - generic [ref=f11e664]: 
                    - cell "68155" [ref=f11e667]
                    - cell [ref=f11e668]
                    - cell "11121112681552026024f8" [ref=f11e669]
                    - cell [ref=f11e670]:
                      - button "1" [ref=f11e672]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e673]
                    - cell "Confirmed" [ref=f11e676]
                    - cell [ref=f11e684]:
                      - button "More" [ref=f11e687]:
                        - generic [ref=f11e688]: 
                  - row [ref=f11e690] [cursor=pointer]:
                    - cell [ref=f11e691]:
                      - checkbox "Select" [ref=f11e696]
                    - cell " 01/12/2026 10:00 " [ref=f11e699]:
                      - generic [ref=f11e700]:
                        - generic [ref=f11e701]: 
                        - generic [ref=f11e704]:
                          - generic [ref=f11e705]: 01/12/2026
                          - generic [ref=f11e706]: 10:00
                        - generic [ref=f11e707]: 
                    - cell "68164" [ref=f11e710]
                    - cell [ref=f11e711]
                    - cell "11121112681642026e5620" [ref=f11e712]
                    - cell [ref=f11e713]:
                      - button "2" [ref=f11e715]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e716]
                    - cell "Confirmed" [ref=f11e719]
                    - cell [ref=f11e727]:
                      - button "More" [ref=f11e730]:
                        - generic [ref=f11e731]: 
                  - row [ref=f11e733] [cursor=pointer]:
                    - cell [ref=f11e734]:
                      - checkbox "Select" [ref=f11e739]
                    - cell " 01/12/2026 10:00 " [ref=f11e742]:
                      - generic [ref=f11e743]:
                        - generic [ref=f11e744]: 
                        - generic [ref=f11e747]:
                          - generic [ref=f11e748]: 01/12/2026
                          - generic [ref=f11e749]: 10:00
                        - generic [ref=f11e750]: 
                    - cell "68158" [ref=f11e753]
                    - cell [ref=f11e754]
                    - cell "11121112681582026490bd" [ref=f11e755]
                    - cell [ref=f11e756]:
                      - button "1" [ref=f11e758]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e759]
                    - cell "Confirmed" [ref=f11e762]
                    - cell [ref=f11e770]:
                      - button "More" [ref=f11e773]:
                        - generic [ref=f11e774]: 
                  - row [ref=f11e776] [cursor=pointer]:
                    - cell [ref=f11e777]:
                      - checkbox "Select" [ref=f11e782]
                    - cell " 01/12/2026 10:00 " [ref=f11e785]:
                      - generic [ref=f11e786]:
                        - generic [ref=f11e787]: 
                        - generic [ref=f11e790]:
                          - generic [ref=f11e791]: 01/12/2026
                          - generic [ref=f11e792]: 10:00
                        - generic [ref=f11e793]: 
                    - cell "68157" [ref=f11e796]
                    - cell [ref=f11e797]
                    - cell "11121112681572026e99de" [ref=f11e798]
                    - cell [ref=f11e799]:
                      - button "1" [ref=f11e801]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e802]
                    - cell "Confirmed" [ref=f11e805]
                    - cell [ref=f11e813]:
                      - button "More" [ref=f11e816]:
                        - generic [ref=f11e817]: 
                  - row [ref=f11e819] [cursor=pointer]:
                    - cell [ref=f11e820]:
                      - checkbox "Select" [ref=f11e825]
                    - cell " 01/12/2026 10:00 " [ref=f11e828]:
                      - generic [ref=f11e829]:
                        - generic [ref=f11e830]: 
                        - generic [ref=f11e833]:
                          - generic [ref=f11e834]: 01/12/2026
                          - generic [ref=f11e835]: 10:00
                        - generic [ref=f11e836]: 
                    - cell "68162" [ref=f11e839]
                    - cell [ref=f11e840]
                    - cell "11121112681622026001f5" [ref=f11e841]
                    - cell [ref=f11e842]:
                      - button "1" [ref=f11e844]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e845]
                    - cell "Confirmed" [ref=f11e848]
                    - cell [ref=f11e856]:
                      - button "More" [ref=f11e859]:
                        - generic [ref=f11e860]: 
                  - row [ref=f11e862] [cursor=pointer]:
                    - cell [ref=f11e863]:
                      - checkbox "Select" [ref=f11e868]
                    - cell " 01/12/2026 10:00 " [ref=f11e871]:
                      - generic [ref=f11e872]:
                        - generic [ref=f11e873]: 
                        - generic [ref=f11e876]:
                          - generic [ref=f11e877]: 01/12/2026
                          - generic [ref=f11e878]: 10:00
                        - generic [ref=f11e879]: 
                    - cell "68150" [ref=f11e882]
                    - cell [ref=f11e883]
                    - cell "111211126815020268f16d" [ref=f11e884]
                    - cell [ref=f11e885]:
                      - button "1" [ref=f11e887]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e888]
                    - cell "Confirmed" [ref=f11e891]
                    - cell [ref=f11e899]:
                      - button "More" [ref=f11e902]:
                        - generic [ref=f11e903]: 
                  - row [ref=f11e905] [cursor=pointer]:
                    - cell [ref=f11e906]:
                      - checkbox "Select" [ref=f11e911]
                    - cell " 01/12/2026 10:00 " [ref=f11e914]:
                      - generic [ref=f11e915]:
                        - generic [ref=f11e916]: 
                        - generic [ref=f11e919]:
                          - generic [ref=f11e920]: 01/12/2026
                          - generic [ref=f11e921]: 10:00
                        - generic [ref=f11e922]: 
                    - cell "68156" [ref=f11e925]
                    - cell [ref=f11e926]
                    - cell "111211126815620267d9f1" [ref=f11e927]
                    - cell [ref=f11e928]:
                      - button "1" [ref=f11e930]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e931]
                    - cell "Confirmed" [ref=f11e934]
                    - cell [ref=f11e942]:
                      - button "More" [ref=f11e945]:
                        - generic [ref=f11e946]: 
                  - row [ref=f11e948] [cursor=pointer]:
                    - cell [ref=f11e949]:
                      - checkbox "Select" [ref=f11e954]
                    - cell " 01/12/2026 10:00 " [ref=f11e957]:
                      - generic [ref=f11e958]:
                        - generic [ref=f11e959]: 
                        - generic [ref=f11e962]:
                          - generic [ref=f11e963]: 01/12/2026
                          - generic [ref=f11e964]: 10:00
                        - generic [ref=f11e965]: 
                    - cell "68154" [ref=f11e968]
                    - cell [ref=f11e969]
                    - cell "111211126815420261ca85" [ref=f11e970]
                    - cell [ref=f11e971]:
                      - button "1" [ref=f11e973]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e974]
                    - cell "Confirmed" [ref=f11e977]
                    - cell [ref=f11e985]:
                      - button "More" [ref=f11e988]:
                        - generic [ref=f11e989]: 
                  - row [ref=f11e991] [cursor=pointer]:
                    - cell [ref=f11e992]:
                      - checkbox "Select" [ref=f11e997]
                    - cell " 30/11/2026 20:00  " [ref=f11e1000]:
                      - generic [ref=f11e1001]:
                        - generic [ref=f11e1002]: 
                        - generic [ref=f11e1005]:
                          - generic [ref=f11e1006]: 30/11/2026
                          - generic [ref=f11e1007]: 20:00
                        - generic [ref=f11e1008]:
                          - generic [ref=f11e1009]: 
                          - generic [ref=f11e1011]: 
                    - cell "68152" [ref=f11e1013]
                    - cell [ref=f11e1014]
                    - cell "11121112681522026e1809" [ref=f11e1015]
                    - cell [ref=f11e1016]:
                      - button "1" [ref=f11e1018]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e1019]
                    - cell "Confirmed" [ref=f11e1022]
                    - cell [ref=f11e1030]:
                      - button "More" [ref=f11e1033]:
                        - generic [ref=f11e1034]: 
                  - row [ref=f11e1036] [cursor=pointer]:
                    - cell [ref=f11e1037]:
                      - checkbox "Select" [ref=f11e1042]
                    - cell " 30/11/2026 18:00" [ref=f11e1045]:
                      - generic [ref=f11e1046]:
                        - generic [ref=f11e1047]: 
                        - generic [ref=f11e1050]:
                          - generic [ref=f11e1051]: 30/11/2026
                          - generic [ref=f11e1052]: 18:00
                    - cell "68014" [ref=f11e1053]
                    - cell [ref=f11e1054]
                    - cell "11121112680142026b8384" [ref=f11e1055]
                    - cell [ref=f11e1056]:
                      - button "4" [ref=f11e1058]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f11e1060]
                    - cell "Pending report" [ref=f11e1063]
                    - cell [ref=f11e1071]:
                      - button "More" [ref=f11e1074]:
                        - generic [ref=f11e1075]: 
              - generic [ref=f11e1077]:
                - generic [ref=f11e1078]: 1 - 20 of 121
                - navigation "Paginación de resultados" [ref=f11e1081]:
                  - generic [ref=f11e1082]:
                    - button "Página 1" [ref=f11e1083] [cursor=pointer]: "1"
                    - button "Página 2" [ref=f11e1084] [cursor=pointer]: "2"
                    - button "Página 3" [ref=f11e1085] [cursor=pointer]: "3"
                    - generic [ref=f11e1089]:
                      - generic [ref=f11e1090] [cursor=pointer]:
                        - generic [ref=f11e1091]: ...
                        - combobox "Ir a otra página": ...
                      - group [aria-hidden]
                    - button "Página 5" [ref=f11e1093] [cursor=pointer]: "5"
                    - button "Página 6" [ref=f11e1094] [cursor=pointer]: "6"
                    - button "Página 7" [ref=f11e1095] [cursor=pointer]: "7"
                  - button "Página siguiente" [ref=f11e1097] [cursor=pointer]:
                    - generic [aria-hidden] [ref=f11e1098]: 
          - generic [ref=f11e1100]:
            - generic [ref=f11e1101] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=f11e1102] [cursor=pointer]: Privacy policy
          - generic [ref=f11e1103]:
            - generic [ref=f11e1104]:
              - generic [ref=f11e1105] [cursor=pointer]: 
              - generic [ref=f11e1107]: 0 selected
            - generic [ref=f11e1110] [cursor=pointer]:
              - generic [ref=f11e1112]: 
              - generic [ref=f11e1113]: SELECT ALL
```

# Test source

```ts
  468 |     async getCompanyName(): Promise<string> {
  469 |         return await test.step('Get company Name', async () => {
  470 |             const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
  471 |                 this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /^Name|^Nombre/i }).locator('input')
  472 |             ).first();
  473 |             await input.waitFor({ state: 'visible', timeout: 10000 });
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
> 568 |             await notifRow.waitFor({ state: 'visible', timeout: 15000 });
      |                            ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  569 | 
  570 |             // Click the title cell link to open the notification edit page
  571 |             const titleLink = notifRow.locator('td').first().locator('div').filter({ hasText: pattern }).first();
  572 |             await titleLink.waitFor({ state: 'visible', timeout: 10000 });
  573 |             await titleLink.click();
  574 |             await this.page.waitForLoadState('networkidle');
  575 |             await this.page.waitForTimeout(1000);
  576 | 
  577 |             // Assert editor loaded with non-empty subject/header and matches expected template tokens
  578 |             const headerInput = this.page.locator('.cbx-inputText-container input, input.cbx-inputText-input, input[id*="cbx-inputText"]').first();
  579 |             await expect(headerInput).toBeVisible({ timeout: 10000 });
  580 |             const headerVal = await headerInput.inputValue();
  581 |             expect(headerVal.length).toBeGreaterThan(0);
  582 | 
  583 |             // Check body / editor content (.ql-editor or contenteditable)
  584 |             const bodyContent = this.page.locator('.ql-editor, [contenteditable="true"]').first();
  585 |             await expect(bodyContent).toBeVisible({ timeout: 10000 });
  586 |             const bodyText = await bodyContent.innerText();
  587 |             expect(bodyText.length).toBeGreaterThan(0);
  588 | 
  589 |             const combined = `${headerVal} ${bodyText}`;
  590 |             for (const kw of expectedKeywords) {
  591 |                 if (typeof kw === 'string') {
  592 |                     expect(combined).toContain(kw);
  593 |                 } else {
  594 |                     expect(combined).toMatch(kw);
  595 |                 }
  596 |             }
  597 |         });
  598 |     }
  599 | 
  600 |     /**
  601 |      * Verifies error message display when attempting to create a schedule without assigned professionals (OVAC-5185).
  602 |      */
  603 |     async verifyScheduleCreationWithoutProfessionalsShowsError(companyId: number = 1112) {
  604 |         await test.step('Verify error message display when attempting to create schedule without assigned professionals', async () => {
  605 |             await this.dismissToastOrModal();
  606 |             await this.page.goto(resolveCompanyUrl(companyId, `companies/edit/${companyId}/administration/schedule`));
  607 |             await this.page.waitForLoadState('networkidle');
  608 |             await this.dismissToastOrModal();
  609 | 
  610 |             // In schedule table, click add available period button
  611 |             const addBtn = this.page.locator('button:has(.ri-add-line), button:has-text("Add"), button:has-text("Añadir")').first();
  612 |             await addBtn.waitFor({ state: 'visible', timeout: 10000 });
  613 |             await addBtn.click();
  614 |             await this.page.waitForTimeout(500);
  615 | 
  616 |             // In dropdown menu, select "Available period"
  617 |             const periodOption = this.page.getByRole('button', { name: /Available period|Período disponible/i })
  618 |                 .or(this.page.locator('[role="menu"] button:has-text("Available period"), [role="menuitem"]:has-text("Available period")'))
  619 |                 .first();
  620 |             if (await periodOption.isVisible({ timeout: 5000 }).catch(() => false)) {
  621 |                 await periodOption.click();
  622 |                 await this.page.waitForTimeout(1000);
  623 |             }
  624 | 
  625 |             // Assert drawer or dialog is opened
  626 |             const drawer = this.page.locator('.MuiDrawer-root:visible, .MuiDialog-root:visible, [role="dialog"]:visible').last();
  627 |             await expect(drawer).toBeVisible({ timeout: 10000 });
  628 | 
  629 |             // Inside drawer, click "Add" / "Save" button without assigning professionals
  630 |             const saveBtn = drawer.getByRole('button', { name: /^Add$|^Añadir$|^Save$|^Guardar$/i })
  631 |                 .or(drawer.locator('button[type="submit"]'))
  632 |                 .last();
  633 |             if (await saveBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  634 |                 await saveBtn.click();
  635 |                 await this.page.waitForTimeout(1000);
  636 |             }
  637 | 
  638 |             // Assert alert, error message, or required validation is displayed
  639 |             const alertOrError = this.page.locator('.MuiAlert-root, [role="alert"], .cbx-Alert, .Mui-error, [aria-invalid="true"]').first();
  640 |             await expect(alertOrError).toBeVisible({ timeout: 10000 });
  641 | 
  642 |             // Close drawer with Escape
  643 |             await this.page.keyboard.press('Escape');
  644 |             await this.page.waitForTimeout(500);
  645 |         });
  646 |     }
  647 | 
  648 |     /**
  649 |      * Gets the company Main language setting text (OVAC-5768 / XR-1627).
  650 |      */
  651 |     async getCompanyMainLanguage(): Promise<string> {
  652 |         return await test.step('Get company main language', async () => {
  653 |             const langContainer = this.page.locator('.cbx-inputText-container, .MuiFormControl-root')
  654 |                 .filter({ hasText: /Main language|Idioma principal/i })
  655 |                 .first();
  656 |             await langContainer.waitFor({ state: 'visible', timeout: 10000 });
  657 |             return (await langContainer.innerText()).trim();
  658 |         });
  659 |     }
  660 | 
  661 |     /**
  662 |      * Updates the company Main language selector (OVAC-5768 / XR-1627).
  663 |      */
  664 |     async updateCompanyMainLanguage(languageName: string = 'English') {
  665 |         await test.step(`Update company main language to: "${languageName}"`, async () => {
  666 |             const langContainer = this.page.locator('.cbx-inputText-container, .MuiFormControl-root')
  667 |                 .filter({ hasText: /Main language|Idioma principal/i })
  668 |                 .first();
```