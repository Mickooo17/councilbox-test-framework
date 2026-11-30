# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Organization & Company Settings Tests >> The fields for the "Message" email notification should have default texts if the notification is not modified @OVAC-5714 @regression
- Location: tests/institutions/institutionsTests.spec.ts:272:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tr, li, [role="row"]').filter({ has: locator('td:first-child div, td:first-child p, td:first-child span').filter({ hasText: /Message|Mensaje/i }) }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f10e3]:
  - generic [ref=f10e4]:
    - button "" [ref=f10e5] [cursor=pointer]
    - generic [ref=f10e10]:
      - link [ref=f10e12] [cursor=pointer]:
        - /url: /company/1112/activity/dashboardCouncils
        - button " Activity" [ref=f10e13]:
          - generic [ref=f10e14]: 
          - generic [ref=f10e16]: Activity
      - link [ref=f10e18] [cursor=pointer]:
        - /url: /company/1112
        - button " Appointments" [ref=f10e19]:
          - generic [ref=f10e20]: 
          - generic [ref=f10e22]: Appointments
      - link [ref=f10e24] [cursor=pointer]:
        - /url: /company/1112/managements
        - button " Processes" [ref=f10e25]:
          - generic [ref=f10e26]: 
          - generic [ref=f10e28]: Processes
      - link [ref=f10e30] [cursor=pointer]:
        - /url: /company/1112/procedures
        - button " Procedures" [ref=f10e31]:
          - generic [ref=f10e32]: 
          - generic [ref=f10e34]: Procedures
      - link [ref=f10e36] [cursor=pointer]:
        - /url: /company/1112/drafts
        - button " Templates" [ref=f10e37]:
          - generic [ref=f10e38]: 
          - generic [ref=f10e40]: Templates
      - link [ref=f10e42] [cursor=pointer]:
        - /url: /company/1112/documentation
        - button " Documents" [ref=f10e43]:
          - generic [ref=f10e44]: 
          - generic [ref=f10e46]: Documents
      - link [ref=f10e48] [cursor=pointer]:
        - /url: /company/1112/entities
        - button " Entities" [ref=f10e49]:
          - generic [ref=f10e50]: 
          - generic [ref=f10e52]: Entities
      - link [ref=f10e54] [cursor=pointer]:
        - /url: /company/1112/users
        - button " Users" [ref=f10e55]:
          - generic [ref=f10e56]: 
          - generic [ref=f10e58]: Users
    - generic [ref=f10e60]:
      - img "CBX white Logo" [ref=f10e61]
      - generic [ref=f10e62]: © 2026 v8.8.1
  - generic [ref=f10e64]:
    - banner [ref=f10e65]:
      - button [ref=f10e67] [cursor=pointer]:
        - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e68]
      - generic [ref=f10e69]: Grupo Castelar Servicios Legales y Financieros S.A
      - generic [ref=f10e75]:
        - button [ref=f10e78] [cursor=pointer]:
          - button "Notifications" [ref=f10e79]:
            - generic [ref=f10e80]: 
        - button [ref=f10e82] [cursor=pointer]:
          - button "Button user" [ref=f10e84]:
            - generic [ref=f10e87]:
              - img "Logo Virtual Citizen Service Office" [ref=f10e89]
              - generic [ref=f10e90]: 
    - generic [ref=f10e92]:
      - button "Actions" [ref=f10e95] [cursor=pointer]:
        - generic [ref=f10e96]: 
      - generic [ref=f10e98]:
        - tablist "Pestañas" [ref=f10e102]:
          - tab "Video-appointments" [selected] [ref=f10e103] [cursor=pointer]:
            - paragraph [ref=f10e105]: Video-appointments
          - tab "In-person appointments" [ref=f10e106] [cursor=pointer]:
            - paragraph [ref=f10e108]: In-person appointments
        - generic [ref=f10e110]:
          - generic [ref=f10e112]:
            - generic [ref=f10e113]:
              - generic [ref=f10e115]:
                - generic [ref=f10e118]:
                  - generic [ref=f10e119] [cursor=pointer]:
                    - generic [ref=f10e121]:
                      - generic [ref=f10e122]: 
                      - generic [ref=f10e123]: List view
                    - combobox "Campo de texto": "[object Object]"
                  - group [aria-hidden]
                - generic [ref=f10e129]:
                  - generic [ref=f10e130] [cursor=pointer]:
                    - generic [ref=f10e131]: Confirmed, In progress, Pending report, Completed, In pause
                    - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                    - generic [ref=f10e132]: Status
                  - group [aria-hidden]
                - generic [ref=f10e138]:
                  - generic [ref=f10e139] [cursor=pointer]:
                    - generic [ref=f10e140]: This week
                    - combobox "Period": This week
                    - generic [ref=f10e141]: Period
                  - group [aria-hidden]
                - button "Botón" [ref=f10e145] [cursor=pointer]:
                  - generic [ref=f10e146]: 
              - generic [ref=f10e147]:
                - generic [ref=f10e148]:
                  - paragraph [ref=f10e149]: Search by participant or record
                  - generic [ref=f10e152]:
                    - button "Search" [ref=f10e154] [cursor=pointer]:
                      - generic [ref=f10e155]: 
                    - textbox "Search by participant or record" [ref=f10e156]:
                      - /placeholder: Search
                - button "Help" [ref=f10e157] [cursor=pointer]:
                  - generic [ref=f10e158]: 
            - generic [ref=f10e166]:
              - table [ref=f10e167]:
                - rowgroup [ref=f10e168]:
                  - row [ref=f10e169]:
                    - columnheader "Selection" [ref=f10e170]
                    - columnheader "Date Date " [ref=f10e172]:
                      - generic [ref=f10e173]: Date
                      - button "Date " [ref=f10e174] [cursor=pointer]:
                        - generic [ref=f10e175]: Date
                        - generic [ref=f10e176]: 
                    - columnheader "Ref. Ref. " [ref=f10e178]:
                      - generic [ref=f10e179]: Ref.
                      - button "Ref. " [ref=f10e180] [cursor=pointer]:
                        - generic [ref=f10e181]: Ref.
                        - generic [ref=f10e182]: 
                    - columnheader "External ID External ID " [ref=f10e184]:
                      - generic [ref=f10e185]: External ID
                      - button "External ID " [ref=f10e186] [cursor=pointer]:
                        - generic [ref=f10e187]: External ID
                        - generic [ref=f10e188]: 
                    - columnheader "Record Record " [ref=f10e190]:
                      - generic [ref=f10e191]: Record
                      - button "Record " [ref=f10e192] [cursor=pointer]:
                        - generic [ref=f10e193]: Record
                        - generic [ref=f10e194]: 
                    - columnheader "Documents" [ref=f10e196]
                    - columnheader "Entity Entity " [ref=f10e197]:
                      - generic [ref=f10e198]: Entity
                      - button "Entity " [ref=f10e199] [cursor=pointer]:
                        - generic [ref=f10e200]: Entity
                        - generic [ref=f10e201]: 
                    - columnheader "Status Status " [ref=f10e203]:
                      - generic [ref=f10e204]: Status
                      - button "Status " [ref=f10e205] [cursor=pointer]:
                        - generic [ref=f10e206]: Status
                        - generic [ref=f10e207]: 
                    - columnheader "Actions [object Object]" [ref=f10e209]:
                      - generic [ref=f10e210]: Actions
                      - generic [ref=f10e213]:
                        - generic [ref=f10e214] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f10e216]: 
                          - combobox "Settings": "[object Object]"
                        - group [aria-hidden]
                - rowgroup [ref=f10e218]:
                  - row [ref=f10e219] [cursor=pointer]:
                    - cell [ref=f10e220]:
                      - checkbox "Select" [ref=f10e225]
                    - cell " 05/12/2026 08:00" [ref=f10e228]:
                      - generic [ref=f10e229]:
                        - generic [ref=f10e230]: 
                        - generic [ref=f10e233]:
                          - generic [ref=f10e234]: 05/12/2026
                          - generic [ref=f10e235]: 08:00
                    - cell "68148" [ref=f10e236]
                    - cell [ref=f10e237]
                    - cell "11121112681482026fda66" [ref=f10e238]
                    - cell [ref=f10e239]:
                      - button "4" [ref=f10e241]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e243]
                    - cell "In progress" [ref=f10e246]
                    - cell [ref=f10e254]:
                      - button "More" [ref=f10e257]:
                        - generic [ref=f10e258]: 
                  - row [ref=f10e260] [cursor=pointer]:
                    - cell [ref=f10e261]:
                      - checkbox "Select" [ref=f10e266]
                    - cell " 04/12/2026 08:00 " [ref=f10e269]:
                      - generic [ref=f10e270]:
                        - generic [ref=f10e271]: 
                        - generic [ref=f10e274]:
                          - generic [ref=f10e275]: 04/12/2026
                          - generic [ref=f10e276]: 08:00
                        - generic [ref=f10e277]: 
                    - cell "67023" [ref=f10e280]
                    - cell [ref=f10e281]
                    - cell "11121112670232026d7942" [ref=f10e282]
                    - cell [ref=f10e283]:
                      - button "5" [ref=f10e285]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e286]
                    - cell "Confirmed" [ref=f10e289]
                    - cell [ref=f10e297]:
                      - button "More" [ref=f10e300]:
                        - generic [ref=f10e301]: 
                  - row [ref=f10e303] [cursor=pointer]:
                    - cell [ref=f10e304]:
                      - checkbox "Select" [ref=f10e309]
                    - cell " 01/12/2026 10:00 " [ref=f10e312]:
                      - generic [ref=f10e313]:
                        - generic [ref=f10e314]: 
                        - generic [ref=f10e317]:
                          - generic [ref=f10e318]: 01/12/2026
                          - generic [ref=f10e319]: 10:00
                        - generic [ref=f10e320]: 
                    - cell "68157" [ref=f10e323]
                    - cell [ref=f10e324]
                    - cell "11121112681572026e99de" [ref=f10e325]
                    - cell [ref=f10e326]:
                      - button "1" [ref=f10e328]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e329]
                    - cell "Confirmed" [ref=f10e332]
                    - cell [ref=f10e340]:
                      - button "More" [ref=f10e343]:
                        - generic [ref=f10e344]: 
                  - row [ref=f10e346] [cursor=pointer]:
                    - cell [ref=f10e347]:
                      - checkbox "Select" [ref=f10e352]
                    - cell " 01/12/2026 10:00 " [ref=f10e355]:
                      - generic [ref=f10e356]:
                        - generic [ref=f10e357]: 
                        - generic [ref=f10e360]:
                          - generic [ref=f10e361]: 01/12/2026
                          - generic [ref=f10e362]: 10:00
                        - generic [ref=f10e363]: 
                    - cell "68150" [ref=f10e366]
                    - cell [ref=f10e367]
                    - cell "111211126815020268f16d" [ref=f10e368]
                    - cell [ref=f10e369]:
                      - button "1" [ref=f10e371]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e372]
                    - cell "Confirmed" [ref=f10e375]
                    - cell [ref=f10e383]:
                      - button "More" [ref=f10e386]:
                        - generic [ref=f10e387]: 
                  - row [ref=f10e389] [cursor=pointer]:
                    - cell [ref=f10e390]:
                      - checkbox "Select" [ref=f10e395]
                    - cell " 01/12/2026 10:00 " [ref=f10e398]:
                      - generic [ref=f10e399]:
                        - generic [ref=f10e400]: 
                        - generic [ref=f10e403]:
                          - generic [ref=f10e404]: 01/12/2026
                          - generic [ref=f10e405]: 10:00
                        - generic [ref=f10e406]: 
                    - cell "68155" [ref=f10e409]
                    - cell [ref=f10e410]
                    - cell "11121112681552026024f8" [ref=f10e411]
                    - cell [ref=f10e412]:
                      - button "1" [ref=f10e414]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e415]
                    - cell "Confirmed" [ref=f10e418]
                    - cell [ref=f10e426]:
                      - button "More" [ref=f10e429]:
                        - generic [ref=f10e430]: 
                  - row [ref=f10e432] [cursor=pointer]:
                    - cell [ref=f10e433]:
                      - checkbox "Select" [ref=f10e438]
                    - cell " 01/12/2026 10:00 " [ref=f10e441]:
                      - generic [ref=f10e442]:
                        - generic [ref=f10e443]: 
                        - generic [ref=f10e446]:
                          - generic [ref=f10e447]: 01/12/2026
                          - generic [ref=f10e448]: 10:00
                        - generic [ref=f10e449]: 
                    - cell "68156" [ref=f10e452]
                    - cell [ref=f10e453]
                    - cell "111211126815620267d9f1" [ref=f10e454]
                    - cell [ref=f10e455]:
                      - button "1" [ref=f10e457]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e458]
                    - cell "Confirmed" [ref=f10e461]
                    - cell [ref=f10e469]:
                      - button "More" [ref=f10e472]:
                        - generic [ref=f10e473]: 
                  - row [ref=f10e475] [cursor=pointer]:
                    - cell [ref=f10e476]:
                      - checkbox "Select" [ref=f10e481]
                    - cell " 01/12/2026 10:00 " [ref=f10e484]:
                      - generic [ref=f10e485]:
                        - generic [ref=f10e486]: 
                        - generic [ref=f10e489]:
                          - generic [ref=f10e490]: 01/12/2026
                          - generic [ref=f10e491]: 10:00
                        - generic [ref=f10e492]: 
                    - cell "68154" [ref=f10e495]
                    - cell [ref=f10e496]
                    - cell "111211126815420261ca85" [ref=f10e497]
                    - cell [ref=f10e498]:
                      - button "1" [ref=f10e500]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e501]
                    - cell "Confirmed" [ref=f10e504]
                    - cell [ref=f10e512]:
                      - button "More" [ref=f10e515]:
                        - generic [ref=f10e516]: 
                  - row [ref=f10e518] [cursor=pointer]:
                    - cell [ref=f10e519]:
                      - checkbox "Select" [ref=f10e524]
                    - cell " 30/11/2026 20:00  " [ref=f10e527]:
                      - generic [ref=f10e528]:
                        - generic [ref=f10e529]: 
                        - generic [ref=f10e532]:
                          - generic [ref=f10e533]: 30/11/2026
                          - generic [ref=f10e534]: 20:00
                        - generic [ref=f10e535]:
                          - generic [ref=f10e536]: 
                          - generic [ref=f10e538]: 
                    - cell "68152" [ref=f10e540]
                    - cell [ref=f10e541]
                    - cell "11121112681522026e1809" [ref=f10e542]
                    - cell [ref=f10e543]:
                      - button "1" [ref=f10e545]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e546]
                    - cell "Confirmed" [ref=f10e549]
                    - cell [ref=f10e557]:
                      - button "More" [ref=f10e560]:
                        - generic [ref=f10e561]: 
                  - row [ref=f10e563] [cursor=pointer]:
                    - cell [ref=f10e564]:
                      - checkbox "Select" [ref=f10e569]
                    - cell " 30/11/2026 18:00" [ref=f10e572]:
                      - generic [ref=f10e573]:
                        - generic [ref=f10e574]: 
                        - generic [ref=f10e577]:
                          - generic [ref=f10e578]: 30/11/2026
                          - generic [ref=f10e579]: 18:00
                    - cell "68014" [ref=f10e580]
                    - cell [ref=f10e581]
                    - cell "11121112680142026b8384" [ref=f10e582]
                    - cell [ref=f10e583]:
                      - button "4" [ref=f10e585]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e587]
                    - cell "Pending report" [ref=f10e590]
                    - cell [ref=f10e598]:
                      - button "More" [ref=f10e601]:
                        - generic [ref=f10e602]: 
                  - row [ref=f10e604] [cursor=pointer]:
                    - cell [ref=f10e605]:
                      - checkbox "Select" [ref=f10e610]
                    - cell " 30/11/2026 17:15 " [ref=f10e613]:
                      - generic [ref=f10e614]:
                        - generic [ref=f10e615]: 
                        - generic [ref=f10e618]:
                          - generic [ref=f10e619]: 30/11/2026
                          - generic [ref=f10e620]: 17:15
                        - generic [ref=f10e621]: 
                    - cell "68007" [ref=f10e624]
                    - cell [ref=f10e625]
                    - cell "111211126395020251053" [ref=f10e626]
                    - cell [ref=f10e627]:
                      - button "5" [ref=f10e629]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e631]
                    - cell "Confirmed" [ref=f10e634]
                    - cell [ref=f10e642]:
                      - button "More" [ref=f10e645]:
                        - generic [ref=f10e646]: 
                  - row [ref=f10e648] [cursor=pointer]:
                    - cell [ref=f10e649]:
                      - checkbox "Select" [ref=f10e654]
                    - cell " 30/11/2026 14:00" [ref=f10e657]:
                      - generic [ref=f10e658]:
                        - generic [ref=f10e659]: 
                        - generic [ref=f10e662]:
                          - generic [ref=f10e663]: 30/11/2026
                          - generic [ref=f10e664]: 14:00
                    - cell "68115" [ref=f10e665]
                    - cell [ref=f10e666]
                    - cell "11121112681152026eaf65" [ref=f10e667]
                    - cell [ref=f10e668]:
                      - button "0" [ref=f10e670]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e671]
                    - cell "Pending report" [ref=f10e674]
                    - cell [ref=f10e682]:
                      - button "More" [ref=f10e685]:
                        - generic [ref=f10e686]: 
                  - row [ref=f10e688] [cursor=pointer]:
                    - cell [ref=f10e689]:
                      - checkbox "Select" [ref=f10e694]
                    - cell " 30/11/2026 14:00 " [ref=f10e697]:
                      - generic [ref=f10e698]:
                        - generic [ref=f10e699]: 
                        - generic [ref=f10e702]:
                          - generic [ref=f10e703]: 30/11/2026
                          - generic [ref=f10e704]: 14:00
                        - generic [ref=f10e705]: 
                    - cell "68114" [ref=f10e708]
                    - cell [ref=f10e709]
                    - cell "1112111268114202608893" [ref=f10e710]
                    - cell [ref=f10e711]:
                      - button "0" [ref=f10e713]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e714]
                    - cell "Confirmed" [ref=f10e717]
                    - cell [ref=f10e725]:
                      - button "More" [ref=f10e728]:
                        - generic [ref=f10e729]: 
                  - row [ref=f10e731] [cursor=pointer]:
                    - cell [ref=f10e732]:
                      - checkbox "Select" [ref=f10e737]
                    - cell " 30/11/2026 14:00 " [ref=f10e740]:
                      - generic [ref=f10e741]:
                        - generic [ref=f10e742]: 
                        - generic [ref=f10e745]:
                          - generic [ref=f10e746]: 30/11/2026
                          - generic [ref=f10e747]: 14:00
                        - generic [ref=f10e748]: 
                    - cell "68112" [ref=f10e751]
                    - cell [ref=f10e752]
                    - cell "11121112681122026d0e36" [ref=f10e753]
                    - cell [ref=f10e754]:
                      - button "0" [ref=f10e756]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e757]
                    - cell "Confirmed" [ref=f10e760]
                    - cell [ref=f10e768]:
                      - button "More" [ref=f10e771]:
                        - generic [ref=f10e772]: 
                  - row [ref=f10e774] [cursor=pointer]:
                    - cell [ref=f10e775]:
                      - checkbox "Select" [ref=f10e780]
                    - cell " 30/11/2026 13:45 " [ref=f10e783]:
                      - generic [ref=f10e784]:
                        - generic [ref=f10e785]: 
                        - generic [ref=f10e788]:
                          - generic [ref=f10e789]: 30/11/2026
                          - generic [ref=f10e790]: 13:45
                        - generic [ref=f10e791]: 
                    - cell "68108" [ref=f10e794]
                    - cell [ref=f10e795]
                    - cell "11121112681082026096fe" [ref=f10e796]
                    - cell [ref=f10e797]:
                      - button "0" [ref=f10e799]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e800]
                    - cell "Confirmed" [ref=f10e803]
                    - cell [ref=f10e811]:
                      - button "More" [ref=f10e814]:
                        - generic [ref=f10e815]: 
                  - row [ref=f10e817] [cursor=pointer]:
                    - cell [ref=f10e818]:
                      - checkbox "Select" [ref=f10e823]
                    - cell " 30/11/2026 13:45 " [ref=f10e826]:
                      - generic [ref=f10e827]:
                        - generic [ref=f10e828]: 
                        - generic [ref=f10e831]:
                          - generic [ref=f10e832]: 30/11/2026
                          - generic [ref=f10e833]: 13:45
                        - generic [ref=f10e834]: 
                    - cell "68109" [ref=f10e837]
                    - cell [ref=f10e838]
                    - cell "1112111268109202618b1e" [ref=f10e839]
                    - cell [ref=f10e840]:
                      - button "0" [ref=f10e842]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e843]
                    - cell "Confirmed" [ref=f10e846]
                    - cell [ref=f10e854]:
                      - button "More" [ref=f10e857]:
                        - generic [ref=f10e858]: 
                  - row [ref=f10e860] [cursor=pointer]:
                    - cell [ref=f10e861]:
                      - checkbox "Select" [ref=f10e866]
                    - cell " 30/11/2026 13:45 " [ref=f10e869]:
                      - generic [ref=f10e870]:
                        - generic [ref=f10e871]: 
                        - generic [ref=f10e874]:
                          - generic [ref=f10e875]: 30/11/2026
                          - generic [ref=f10e876]: 13:45
                        - generic [ref=f10e877]: 
                    - cell "68110" [ref=f10e880]
                    - cell [ref=f10e881]
                    - cell "111211126811020269c87f" [ref=f10e882]
                    - cell [ref=f10e883]:
                      - button "0" [ref=f10e885]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e886]
                    - cell "Confirmed" [ref=f10e889]
                    - cell [ref=f10e897]:
                      - button "More" [ref=f10e900]:
                        - generic [ref=f10e901]: 
                  - row [ref=f10e903] [cursor=pointer]:
                    - cell [ref=f10e904]:
                      - checkbox "Select" [ref=f10e909]
                    - cell " 30/11/2026 13:45 " [ref=f10e912]:
                      - generic [ref=f10e913]:
                        - generic [ref=f10e914]: 
                        - generic [ref=f10e917]:
                          - generic [ref=f10e918]: 30/11/2026
                          - generic [ref=f10e919]: 13:45
                        - generic [ref=f10e920]: 
                    - cell "68111" [ref=f10e923]
                    - cell [ref=f10e924]
                    - cell "111211126811120265fc06" [ref=f10e925]
                    - cell [ref=f10e926]:
                      - button "0" [ref=f10e928]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e929]
                    - cell "Confirmed" [ref=f10e932]
                    - cell [ref=f10e940]:
                      - button "More" [ref=f10e943]:
                        - generic [ref=f10e944]: 
                  - row [ref=f10e946] [cursor=pointer]:
                    - cell [ref=f10e947]:
                      - checkbox "Select" [ref=f10e952]
                    - cell " 30/11/2026 13:30 " [ref=f10e955]:
                      - generic [ref=f10e956]:
                        - generic [ref=f10e957]: 
                        - generic [ref=f10e960]:
                          - generic [ref=f10e961]: 30/11/2026
                          - generic [ref=f10e962]: 13:30
                        - generic [ref=f10e963]: 
                    - cell "68104" [ref=f10e966]
                    - cell [ref=f10e967]
                    - cell "111211126810420262176f" [ref=f10e968]
                    - cell [ref=f10e969]:
                      - button "0" [ref=f10e971]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e972]
                    - cell "Confirmed" [ref=f10e975]
                    - cell [ref=f10e983]:
                      - button "More" [ref=f10e986]:
                        - generic [ref=f10e987]: 
                  - row [ref=f10e989] [cursor=pointer]:
                    - cell [ref=f10e990]:
                      - checkbox "Select" [ref=f10e995]
                    - cell " 30/11/2026 13:30 " [ref=f10e998]:
                      - generic [ref=f10e999]:
                        - generic [ref=f10e1000]: 
                        - generic [ref=f10e1003]:
                          - generic [ref=f10e1004]: 30/11/2026
                          - generic [ref=f10e1005]: 13:30
                        - generic [ref=f10e1006]: 
                    - cell "68105" [ref=f10e1009]
                    - cell [ref=f10e1010]
                    - cell "11121112681052026a474d" [ref=f10e1011]
                    - cell [ref=f10e1012]:
                      - button "0" [ref=f10e1014]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e1015]
                    - cell "Confirmed" [ref=f10e1018]
                    - cell [ref=f10e1026]:
                      - button "More" [ref=f10e1029]:
                        - generic [ref=f10e1030]: 
                  - row [ref=f10e1032] [cursor=pointer]:
                    - cell [ref=f10e1033]:
                      - checkbox "Select" [ref=f10e1038]
                    - cell " 30/11/2026 13:30 " [ref=f10e1041]:
                      - generic [ref=f10e1042]:
                        - generic [ref=f10e1043]: 
                        - generic [ref=f10e1046]:
                          - generic [ref=f10e1047]: 30/11/2026
                          - generic [ref=f10e1048]: 13:30
                        - generic [ref=f10e1049]: 
                    - cell "68106" [ref=f10e1052]
                    - cell [ref=f10e1053]
                    - cell "11121112681062026ea68f" [ref=f10e1054]
                    - cell [ref=f10e1055]:
                      - button "0" [ref=f10e1057]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f10e1058]
                    - cell "Confirmed" [ref=f10e1061]
                    - cell [ref=f10e1069]:
                      - button "More" [ref=f10e1072]:
                        - generic [ref=f10e1073]: 
              - generic [ref=f10e1075]:
                - generic [ref=f10e1076]: 1 - 20 of 110
                - navigation "Paginación de resultados" [ref=f10e1079]:
                  - generic [ref=f10e1080]:
                    - button "Página 1" [ref=f10e1081] [cursor=pointer]: "1"
                    - button "Página 2" [ref=f10e1082] [cursor=pointer]: "2"
                    - button "Página 3" [ref=f10e1083] [cursor=pointer]: "3"
                    - button "Página 4" [ref=f10e1084] [cursor=pointer]: "4"
                    - button "Página 5" [ref=f10e1085] [cursor=pointer]: "5"
                    - button "Página 6" [ref=f10e1086] [cursor=pointer]: "6"
                  - button "Página siguiente" [ref=f10e1088] [cursor=pointer]:
                    - generic [aria-hidden] [ref=f10e1089]: 
          - generic [ref=f10e1091]:
            - generic [ref=f10e1092] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=f10e1093] [cursor=pointer]: Privacy policy
          - generic [ref=f10e1094]:
            - generic [ref=f10e1095]:
              - generic [ref=f10e1096] [cursor=pointer]: 
              - generic [ref=f10e1098]: 0 selected
            - generic [ref=f10e1101] [cursor=pointer]:
              - generic [ref=f10e1103]: 
              - generic [ref=f10e1104]: SELECT ALL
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