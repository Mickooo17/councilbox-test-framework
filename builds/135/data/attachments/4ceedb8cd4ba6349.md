# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Organization & Company Settings Tests >> The user can add or edit support email for organization @XR-2605 @OVAC-5387 @smoke @regression
- Location: tests/institutions/institutionsTests.spec.ts:139:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('.cbx-inputText-container').filter({ hasText: /Support email|Email de soporte/i }).locator('input').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f6e3]:
  - generic [ref=f6e4]:
    - button "" [ref=f6e5] [cursor=pointer]
    - generic [ref=f6e10]:
      - link [ref=f6e12] [cursor=pointer]:
        - /url: /company/1112/activity/dashboardCouncils
        - button " Activity" [ref=f6e13]:
          - generic [ref=f6e14]: 
          - generic [ref=f6e16]: Activity
      - link [ref=f6e18] [cursor=pointer]:
        - /url: /company/1112
        - button " Appointments" [ref=f6e19]:
          - generic [ref=f6e20]: 
          - generic [ref=f6e22]: Appointments
      - link [ref=f6e24] [cursor=pointer]:
        - /url: /company/1112/managements
        - button " Processes" [ref=f6e25]:
          - generic [ref=f6e26]: 
          - generic [ref=f6e28]: Processes
      - link [ref=f6e30] [cursor=pointer]:
        - /url: /company/1112/procedures
        - button " Procedures" [ref=f6e31]:
          - generic [ref=f6e32]: 
          - generic [ref=f6e34]: Procedures
      - link [ref=f6e36] [cursor=pointer]:
        - /url: /company/1112/drafts
        - button " Templates" [ref=f6e37]:
          - generic [ref=f6e38]: 
          - generic [ref=f6e40]: Templates
      - link [ref=f6e42] [cursor=pointer]:
        - /url: /company/1112/documentation
        - button " Documents" [ref=f6e43]:
          - generic [ref=f6e44]: 
          - generic [ref=f6e46]: Documents
      - link [ref=f6e48] [cursor=pointer]:
        - /url: /company/1112/entities
        - button " Entities" [ref=f6e49]:
          - generic [ref=f6e50]: 
          - generic [ref=f6e52]: Entities
      - link [ref=f6e54] [cursor=pointer]:
        - /url: /company/1112/users
        - button " Users" [ref=f6e55]:
          - generic [ref=f6e56]: 
          - generic [ref=f6e58]: Users
    - generic [ref=f6e60]:
      - img "CBX white Logo" [ref=f6e61]
      - generic [ref=f6e62]: © 2026 v8.8.1
  - generic [ref=f6e64]:
    - banner [ref=f6e65]:
      - button [ref=f6e67] [cursor=pointer]:
        - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e68]
      - generic [ref=f6e69]: Grupo Castelar Servicios Legales y Financieros S.A
      - generic [ref=f6e75]:
        - button [ref=f6e78] [cursor=pointer]:
          - button "Notifications" [ref=f6e79]:
            - generic [ref=f6e80]: 
        - button [ref=f6e82] [cursor=pointer]:
          - button "Button user" [ref=f6e84]:
            - generic [ref=f6e87]:
              - img "Logo Virtual Citizen Service Office" [ref=f6e89]
              - generic [ref=f6e90]: 
    - generic [ref=f6e92]:
      - button "Actions" [ref=f6e95] [cursor=pointer]:
        - generic [ref=f6e96]: 
      - generic [ref=f6e98]:
        - tablist "Pestañas" [ref=f6e102]:
          - tab "Video-appointments" [selected] [ref=f6e103] [cursor=pointer]:
            - paragraph [ref=f6e105]: Video-appointments
          - tab "In-person appointments" [ref=f6e106] [cursor=pointer]:
            - paragraph [ref=f6e108]: In-person appointments
        - generic [ref=f6e110]:
          - generic [ref=f6e112]:
            - generic [ref=f6e113]:
              - generic [ref=f6e115]:
                - generic [ref=f6e118]:
                  - generic [ref=f6e119] [cursor=pointer]:
                    - generic [ref=f6e121]:
                      - generic [ref=f6e122]: 
                      - generic [ref=f6e123]: List view
                    - combobox "Campo de texto": "[object Object]"
                  - group [aria-hidden]
                - generic [ref=f6e129]:
                  - generic [ref=f6e130] [cursor=pointer]:
                    - generic [ref=f6e131]: Confirmed, In progress, Pending report, Completed, In pause
                    - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                    - generic [ref=f6e132]: Status
                  - group [aria-hidden]
                - generic [ref=f6e138]:
                  - generic [ref=f6e139] [cursor=pointer]:
                    - generic [ref=f6e140]: This week
                    - combobox "Period": This week
                    - generic [ref=f6e141]: Period
                  - group [aria-hidden]
                - button "Botón" [ref=f6e145] [cursor=pointer]:
                  - generic [ref=f6e146]: 
              - generic [ref=f6e147]:
                - generic [ref=f6e148]:
                  - paragraph [ref=f6e149]: Search by participant or record
                  - generic [ref=f6e152]:
                    - button "Search" [ref=f6e154] [cursor=pointer]:
                      - generic [ref=f6e155]: 
                    - textbox "Search by participant or record" [ref=f6e156]:
                      - /placeholder: Search
                - button "Help" [ref=f6e157] [cursor=pointer]:
                  - generic [ref=f6e158]: 
            - generic [ref=f6e166]:
              - table [ref=f6e167]:
                - rowgroup [ref=f6e168]:
                  - row [ref=f6e169]:
                    - columnheader "Selection" [ref=f6e170]
                    - columnheader "Date Date " [ref=f6e172]:
                      - generic [ref=f6e173]: Date
                      - button "Date " [ref=f6e174] [cursor=pointer]:
                        - generic [ref=f6e175]: Date
                        - generic [ref=f6e176]: 
                    - columnheader "Ref. Ref. " [ref=f6e178]:
                      - generic [ref=f6e179]: Ref.
                      - button "Ref. " [ref=f6e180] [cursor=pointer]:
                        - generic [ref=f6e181]: Ref.
                        - generic [ref=f6e182]: 
                    - columnheader "External ID External ID " [ref=f6e184]:
                      - generic [ref=f6e185]: External ID
                      - button "External ID " [ref=f6e186] [cursor=pointer]:
                        - generic [ref=f6e187]: External ID
                        - generic [ref=f6e188]: 
                    - columnheader "Record Record " [ref=f6e190]:
                      - generic [ref=f6e191]: Record
                      - button "Record " [ref=f6e192] [cursor=pointer]:
                        - generic [ref=f6e193]: Record
                        - generic [ref=f6e194]: 
                    - columnheader "Documents" [ref=f6e196]
                    - columnheader "Entity Entity " [ref=f6e197]:
                      - generic [ref=f6e198]: Entity
                      - button "Entity " [ref=f6e199] [cursor=pointer]:
                        - generic [ref=f6e200]: Entity
                        - generic [ref=f6e201]: 
                    - columnheader "Status Status " [ref=f6e203]:
                      - generic [ref=f6e204]: Status
                      - button "Status " [ref=f6e205] [cursor=pointer]:
                        - generic [ref=f6e206]: Status
                        - generic [ref=f6e207]: 
                    - columnheader "Actions [object Object]" [ref=f6e209]:
                      - generic [ref=f6e210]: Actions
                      - generic [ref=f6e213]:
                        - generic [ref=f6e214] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f6e216]: 
                          - combobox "Settings": "[object Object]"
                        - group [aria-hidden]
                - rowgroup [ref=f6e218]:
                  - row [ref=f6e219] [cursor=pointer]:
                    - cell [ref=f6e220]:
                      - checkbox "Select" [ref=f6e225]
                    - cell " 05/12/2026 08:00" [ref=f6e228]:
                      - generic [ref=f6e229]:
                        - generic [ref=f6e230]: 
                        - generic [ref=f6e233]:
                          - generic [ref=f6e234]: 05/12/2026
                          - generic [ref=f6e235]: 08:00
                    - cell "68148" [ref=f6e236]
                    - cell [ref=f6e237]
                    - cell "11121112681482026fda66" [ref=f6e238]
                    - cell [ref=f6e239]:
                      - button "4" [ref=f6e241]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e243]
                    - cell "In progress" [ref=f6e246]
                    - cell [ref=f6e254]:
                      - button "More" [ref=f6e257]:
                        - generic [ref=f6e258]: 
                  - row [ref=f6e260] [cursor=pointer]:
                    - cell [ref=f6e261]:
                      - checkbox "Select" [ref=f6e266]
                    - cell " 04/12/2026 08:00 " [ref=f6e269]:
                      - generic [ref=f6e270]:
                        - generic [ref=f6e271]: 
                        - generic [ref=f6e274]:
                          - generic [ref=f6e275]: 04/12/2026
                          - generic [ref=f6e276]: 08:00
                        - generic [ref=f6e277]: 
                    - cell "67023" [ref=f6e280]
                    - cell [ref=f6e281]
                    - cell "11121112670232026d7942" [ref=f6e282]
                    - cell [ref=f6e283]:
                      - button "5" [ref=f6e285]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e286]
                    - cell "Confirmed" [ref=f6e289]
                    - cell [ref=f6e297]:
                      - button "More" [ref=f6e300]:
                        - generic [ref=f6e301]: 
                  - row [ref=f6e303] [cursor=pointer]:
                    - cell [ref=f6e304]:
                      - checkbox "Select" [ref=f6e309]
                    - cell " 01/12/2026 10:00 " [ref=f6e312]:
                      - generic [ref=f6e313]:
                        - generic [ref=f6e314]: 
                        - generic [ref=f6e317]:
                          - generic [ref=f6e318]: 01/12/2026
                          - generic [ref=f6e319]: 10:00
                        - generic [ref=f6e320]: 
                    - cell "68150" [ref=f6e323]
                    - cell [ref=f6e324]
                    - cell "111211126815020268f16d" [ref=f6e325]
                    - cell [ref=f6e326]:
                      - button "1" [ref=f6e328]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e329]
                    - cell "Confirmed" [ref=f6e332]
                    - cell [ref=f6e340]:
                      - button "More" [ref=f6e343]:
                        - generic [ref=f6e344]: 
                  - row [ref=f6e346] [cursor=pointer]:
                    - cell [ref=f6e347]:
                      - checkbox "Select" [ref=f6e352]
                    - cell " 01/12/2026 10:00 " [ref=f6e355]:
                      - generic [ref=f6e356]:
                        - generic [ref=f6e357]: 
                        - generic [ref=f6e360]:
                          - generic [ref=f6e361]: 01/12/2026
                          - generic [ref=f6e362]: 10:00
                        - generic [ref=f6e363]: 
                    - cell "68154" [ref=f6e366]
                    - cell [ref=f6e367]
                    - cell "111211126815420261ca85" [ref=f6e368]
                    - cell [ref=f6e369]:
                      - button "1" [ref=f6e371]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e372]
                    - cell "Confirmed" [ref=f6e375]
                    - cell [ref=f6e383]:
                      - button "More" [ref=f6e386]:
                        - generic [ref=f6e387]: 
                  - row [ref=f6e389] [cursor=pointer]:
                    - cell [ref=f6e390]:
                      - checkbox "Select" [ref=f6e395]
                    - cell " 01/12/2026 10:00 " [ref=f6e398]:
                      - generic [ref=f6e399]:
                        - generic [ref=f6e400]: 
                        - generic [ref=f6e403]:
                          - generic [ref=f6e404]: 01/12/2026
                          - generic [ref=f6e405]: 10:00
                        - generic [ref=f6e406]: 
                    - cell "68155" [ref=f6e409]
                    - cell [ref=f6e410]
                    - cell "11121112681552026024f8" [ref=f6e411]
                    - cell [ref=f6e412]:
                      - button "1" [ref=f6e414]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e415]
                    - cell "Confirmed" [ref=f6e418]
                    - cell [ref=f6e426]:
                      - button "More" [ref=f6e429]:
                        - generic [ref=f6e430]: 
                  - row [ref=f6e432] [cursor=pointer]:
                    - cell [ref=f6e433]:
                      - checkbox "Select" [ref=f6e438]
                    - cell " 30/11/2026 20:00  " [ref=f6e441]:
                      - generic [ref=f6e442]:
                        - generic [ref=f6e443]: 
                        - generic [ref=f6e446]:
                          - generic [ref=f6e447]: 30/11/2026
                          - generic [ref=f6e448]: 20:00
                        - generic [ref=f6e449]:
                          - generic [ref=f6e450]: 
                          - generic [ref=f6e452]: 
                    - cell "68152" [ref=f6e454]
                    - cell [ref=f6e455]
                    - cell "11121112681522026e1809" [ref=f6e456]
                    - cell [ref=f6e457]:
                      - button "1" [ref=f6e459]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e460]
                    - cell "Confirmed" [ref=f6e463]
                    - cell [ref=f6e471]:
                      - button "More" [ref=f6e474]:
                        - generic [ref=f6e475]: 
                  - row [ref=f6e477] [cursor=pointer]:
                    - cell [ref=f6e478]:
                      - checkbox "Select" [ref=f6e483]
                    - cell " 30/11/2026 18:00" [ref=f6e486]:
                      - generic [ref=f6e487]:
                        - generic [ref=f6e488]: 
                        - generic [ref=f6e491]:
                          - generic [ref=f6e492]: 30/11/2026
                          - generic [ref=f6e493]: 18:00
                    - cell "68014" [ref=f6e494]
                    - cell [ref=f6e495]
                    - cell "11121112680142026b8384" [ref=f6e496]
                    - cell [ref=f6e497]:
                      - button "4" [ref=f6e499]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e501]
                    - cell "Pending report" [ref=f6e504]
                    - cell [ref=f6e512]:
                      - button "More" [ref=f6e515]:
                        - generic [ref=f6e516]: 
                  - row [ref=f6e518] [cursor=pointer]:
                    - cell [ref=f6e519]:
                      - checkbox "Select" [ref=f6e524]
                    - cell " 30/11/2026 17:15 " [ref=f6e527]:
                      - generic [ref=f6e528]:
                        - generic [ref=f6e529]: 
                        - generic [ref=f6e532]:
                          - generic [ref=f6e533]: 30/11/2026
                          - generic [ref=f6e534]: 17:15
                        - generic [ref=f6e535]: 
                    - cell "68007" [ref=f6e538]
                    - cell [ref=f6e539]
                    - cell "111211126395020251053" [ref=f6e540]
                    - cell [ref=f6e541]:
                      - button "5" [ref=f6e543]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e545]
                    - cell "Confirmed" [ref=f6e548]
                    - cell [ref=f6e556]:
                      - button "More" [ref=f6e559]:
                        - generic [ref=f6e560]: 
                  - row [ref=f6e562] [cursor=pointer]:
                    - cell [ref=f6e563]:
                      - checkbox "Select" [ref=f6e568]
                    - cell " 30/11/2026 14:00" [ref=f6e571]:
                      - generic [ref=f6e572]:
                        - generic [ref=f6e573]: 
                        - generic [ref=f6e576]:
                          - generic [ref=f6e577]: 30/11/2026
                          - generic [ref=f6e578]: 14:00
                    - cell "68115" [ref=f6e579]
                    - cell [ref=f6e580]
                    - cell "11121112681152026eaf65" [ref=f6e581]
                    - cell [ref=f6e582]:
                      - button "0" [ref=f6e584]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e585]
                    - cell "Pending report" [ref=f6e588]
                    - cell [ref=f6e596]:
                      - button "More" [ref=f6e599]:
                        - generic [ref=f6e600]: 
                  - row [ref=f6e602] [cursor=pointer]:
                    - cell [ref=f6e603]:
                      - checkbox "Select" [ref=f6e608]
                    - cell " 30/11/2026 14:00 " [ref=f6e611]:
                      - generic [ref=f6e612]:
                        - generic [ref=f6e613]: 
                        - generic [ref=f6e616]:
                          - generic [ref=f6e617]: 30/11/2026
                          - generic [ref=f6e618]: 14:00
                        - generic [ref=f6e619]: 
                    - cell "68114" [ref=f6e622]
                    - cell [ref=f6e623]
                    - cell "1112111268114202608893" [ref=f6e624]
                    - cell [ref=f6e625]:
                      - button "0" [ref=f6e627]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e628]
                    - cell "Confirmed" [ref=f6e631]
                    - cell [ref=f6e639]:
                      - button "More" [ref=f6e642]:
                        - generic [ref=f6e643]: 
                  - row [ref=f6e645] [cursor=pointer]:
                    - cell [ref=f6e646]:
                      - checkbox "Select" [ref=f6e651]
                    - cell " 30/11/2026 14:00 " [ref=f6e654]:
                      - generic [ref=f6e655]:
                        - generic [ref=f6e656]: 
                        - generic [ref=f6e659]:
                          - generic [ref=f6e660]: 30/11/2026
                          - generic [ref=f6e661]: 14:00
                        - generic [ref=f6e662]: 
                    - cell "68112" [ref=f6e665]
                    - cell [ref=f6e666]
                    - cell "11121112681122026d0e36" [ref=f6e667]
                    - cell [ref=f6e668]:
                      - button "0" [ref=f6e670]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e671]
                    - cell "Confirmed" [ref=f6e674]
                    - cell [ref=f6e682]:
                      - button "More" [ref=f6e685]:
                        - generic [ref=f6e686]: 
                  - row [ref=f6e688] [cursor=pointer]:
                    - cell [ref=f6e689]:
                      - checkbox "Select" [ref=f6e694]
                    - cell " 30/11/2026 13:45 " [ref=f6e697]:
                      - generic [ref=f6e698]:
                        - generic [ref=f6e699]: 
                        - generic [ref=f6e702]:
                          - generic [ref=f6e703]: 30/11/2026
                          - generic [ref=f6e704]: 13:45
                        - generic [ref=f6e705]: 
                    - cell "68108" [ref=f6e708]
                    - cell [ref=f6e709]
                    - cell "11121112681082026096fe" [ref=f6e710]
                    - cell [ref=f6e711]:
                      - button "0" [ref=f6e713]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e714]
                    - cell "Confirmed" [ref=f6e717]
                    - cell [ref=f6e725]:
                      - button "More" [ref=f6e728]:
                        - generic [ref=f6e729]: 
                  - row [ref=f6e731] [cursor=pointer]:
                    - cell [ref=f6e732]:
                      - checkbox "Select" [ref=f6e737]
                    - cell " 30/11/2026 13:45 " [ref=f6e740]:
                      - generic [ref=f6e741]:
                        - generic [ref=f6e742]: 
                        - generic [ref=f6e745]:
                          - generic [ref=f6e746]: 30/11/2026
                          - generic [ref=f6e747]: 13:45
                        - generic [ref=f6e748]: 
                    - cell "68109" [ref=f6e751]
                    - cell [ref=f6e752]
                    - cell "1112111268109202618b1e" [ref=f6e753]
                    - cell [ref=f6e754]:
                      - button "0" [ref=f6e756]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e757]
                    - cell "Confirmed" [ref=f6e760]
                    - cell [ref=f6e768]:
                      - button "More" [ref=f6e771]:
                        - generic [ref=f6e772]: 
                  - row [ref=f6e774] [cursor=pointer]:
                    - cell [ref=f6e775]:
                      - checkbox "Select" [ref=f6e780]
                    - cell " 30/11/2026 13:45 " [ref=f6e783]:
                      - generic [ref=f6e784]:
                        - generic [ref=f6e785]: 
                        - generic [ref=f6e788]:
                          - generic [ref=f6e789]: 30/11/2026
                          - generic [ref=f6e790]: 13:45
                        - generic [ref=f6e791]: 
                    - cell "68110" [ref=f6e794]
                    - cell [ref=f6e795]
                    - cell "111211126811020269c87f" [ref=f6e796]
                    - cell [ref=f6e797]:
                      - button "0" [ref=f6e799]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e800]
                    - cell "Confirmed" [ref=f6e803]
                    - cell [ref=f6e811]:
                      - button "More" [ref=f6e814]:
                        - generic [ref=f6e815]: 
                  - row [ref=f6e817] [cursor=pointer]:
                    - cell [ref=f6e818]:
                      - checkbox "Select" [ref=f6e823]
                    - cell " 30/11/2026 13:45 " [ref=f6e826]:
                      - generic [ref=f6e827]:
                        - generic [ref=f6e828]: 
                        - generic [ref=f6e831]:
                          - generic [ref=f6e832]: 30/11/2026
                          - generic [ref=f6e833]: 13:45
                        - generic [ref=f6e834]: 
                    - cell "68111" [ref=f6e837]
                    - cell [ref=f6e838]
                    - cell "111211126811120265fc06" [ref=f6e839]
                    - cell [ref=f6e840]:
                      - button "0" [ref=f6e842]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e843]
                    - cell "Confirmed" [ref=f6e846]
                    - cell [ref=f6e854]:
                      - button "More" [ref=f6e857]:
                        - generic [ref=f6e858]: 
                  - row [ref=f6e860] [cursor=pointer]:
                    - cell [ref=f6e861]:
                      - checkbox "Select" [ref=f6e866]
                    - cell " 30/11/2026 13:30 " [ref=f6e869]:
                      - generic [ref=f6e870]:
                        - generic [ref=f6e871]: 
                        - generic [ref=f6e874]:
                          - generic [ref=f6e875]: 30/11/2026
                          - generic [ref=f6e876]: 13:30
                        - generic [ref=f6e877]: 
                    - cell "68104" [ref=f6e880]
                    - cell [ref=f6e881]
                    - cell "111211126810420262176f" [ref=f6e882]
                    - cell [ref=f6e883]:
                      - button "0" [ref=f6e885]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e886]
                    - cell "Confirmed" [ref=f6e889]
                    - cell [ref=f6e897]:
                      - button "More" [ref=f6e900]:
                        - generic [ref=f6e901]: 
                  - row [ref=f6e903] [cursor=pointer]:
                    - cell [ref=f6e904]:
                      - checkbox "Select" [ref=f6e909]
                    - cell " 30/11/2026 13:30 " [ref=f6e912]:
                      - generic [ref=f6e913]:
                        - generic [ref=f6e914]: 
                        - generic [ref=f6e917]:
                          - generic [ref=f6e918]: 30/11/2026
                          - generic [ref=f6e919]: 13:30
                        - generic [ref=f6e920]: 
                    - cell "68105" [ref=f6e923]
                    - cell [ref=f6e924]
                    - cell "11121112681052026a474d" [ref=f6e925]
                    - cell [ref=f6e926]:
                      - button "0" [ref=f6e928]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e929]
                    - cell "Confirmed" [ref=f6e932]
                    - cell [ref=f6e940]:
                      - button "More" [ref=f6e943]:
                        - generic [ref=f6e944]: 
                  - row [ref=f6e946] [cursor=pointer]:
                    - cell [ref=f6e947]:
                      - checkbox "Select" [ref=f6e952]
                    - cell " 30/11/2026 13:30 " [ref=f6e955]:
                      - generic [ref=f6e956]:
                        - generic [ref=f6e957]: 
                        - generic [ref=f6e960]:
                          - generic [ref=f6e961]: 30/11/2026
                          - generic [ref=f6e962]: 13:30
                        - generic [ref=f6e963]: 
                    - cell "68106" [ref=f6e966]
                    - cell [ref=f6e967]
                    - cell "11121112681062026ea68f" [ref=f6e968]
                    - cell [ref=f6e969]:
                      - button "0" [ref=f6e971]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e972]
                    - cell "Confirmed" [ref=f6e975]
                    - cell [ref=f6e983]:
                      - button "More" [ref=f6e986]:
                        - generic [ref=f6e987]: 
                  - row [ref=f6e989] [cursor=pointer]:
                    - cell [ref=f6e990]:
                      - checkbox "Select" [ref=f6e995]
                    - cell " 30/11/2026 13:30 " [ref=f6e998]:
                      - generic [ref=f6e999]:
                        - generic [ref=f6e1000]: 
                        - generic [ref=f6e1003]:
                          - generic [ref=f6e1004]: 30/11/2026
                          - generic [ref=f6e1005]: 13:30
                        - generic [ref=f6e1006]: 
                    - cell "68107" [ref=f6e1009]
                    - cell [ref=f6e1010]
                    - cell "11121112681072026ed356" [ref=f6e1011]
                    - cell [ref=f6e1012]:
                      - button "0" [ref=f6e1014]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e1015]
                    - cell "Confirmed" [ref=f6e1018]
                    - cell [ref=f6e1026]:
                      - button "More" [ref=f6e1029]:
                        - generic [ref=f6e1030]: 
                  - row [ref=f6e1032] [cursor=pointer]:
                    - cell [ref=f6e1033]:
                      - checkbox "Select" [ref=f6e1038]
                    - cell " 30/11/2026 13:15 " [ref=f6e1041]:
                      - generic [ref=f6e1042]:
                        - generic [ref=f6e1043]: 
                        - generic [ref=f6e1046]:
                          - generic [ref=f6e1047]: 30/11/2026
                          - generic [ref=f6e1048]: 13:15
                        - generic [ref=f6e1049]: 
                    - cell "68102" [ref=f6e1052]
                    - cell [ref=f6e1053]
                    - cell "1112111268102202651b58" [ref=f6e1054]
                    - cell [ref=f6e1055]:
                      - button "0" [ref=f6e1057]
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e1058]
                    - cell "Confirmed" [ref=f6e1061]
                    - cell [ref=f6e1069]:
                      - button "More" [ref=f6e1072]:
                        - generic [ref=f6e1073]: 
              - generic [ref=f6e1075]:
                - generic [ref=f6e1076]: 1 - 20 of 108
                - navigation "Paginación de resultados" [ref=f6e1079]:
                  - generic [ref=f6e1080]:
                    - button "Página 1" [ref=f6e1081] [cursor=pointer]: "1"
                    - button "Página 2" [ref=f6e1082] [cursor=pointer]: "2"
                    - button "Página 3" [ref=f6e1083] [cursor=pointer]: "3"
                    - button "Página 4" [ref=f6e1084] [cursor=pointer]: "4"
                    - button "Página 5" [ref=f6e1085] [cursor=pointer]: "5"
                    - button "Página 6" [ref=f6e1086] [cursor=pointer]: "6"
                  - button "Página siguiente" [ref=f6e1088] [cursor=pointer]:
                    - generic [aria-hidden] [ref=f6e1089]: 
          - generic [ref=f6e1091]:
            - generic [ref=f6e1092] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=f6e1093] [cursor=pointer]: Privacy policy
          - generic [ref=f6e1094]:
            - generic [ref=f6e1095]:
              - generic [ref=f6e1096] [cursor=pointer]: 
              - generic [ref=f6e1098]: 0 selected
            - generic [ref=f6e1101] [cursor=pointer]:
              - generic [ref=f6e1103]: 
              - generic [ref=f6e1104]: SELECT ALL
```

# Test source

```ts
  320 |             const editBtn = this.page.getByRole('button', { name: /Edit|Editar/i })
  321 |                 .or(this.page.locator('[role="menuitem"]:has-text("Edit"), button:has-text("Edit")'))
  322 |                 .first();
  323 |             await editBtn.waitFor({ state: 'visible', timeout: 5000 });
  324 |             await editBtn.click();
  325 | 
  326 |             await this.page.waitForURL(/\/companies\/edit\/\d+/i, { timeout: 10000 });
  327 |         });
  328 |     }
  329 | 
  330 |     /**
  331 |      * Navigates to Administration -> Agenda tab (XR-2697).
  332 |      */
  333 |     async navigateToAdministrationAgenda() {
  334 |         await test.step('Navigate to Administration -> Agenda tab', async () => {
  335 |             const adminTab = this.page.getByRole('button', { name: /Administration|Administración/i }).first();
  336 |             await adminTab.waitFor({ state: 'visible', timeout: 10000 });
  337 |             await adminTab.click();
  338 |             await this.page.waitForTimeout(1000);
  339 | 
  340 |             if (!this.page.url().includes('/administration/schedule')) {
  341 |                 const agendaTab = this.page.locator('button[role="tab"]:has-text("Agenda"), [role="tab"]:has-text("Agenda"), button:has-text("Agenda")').first();
  342 |                 await agendaTab.waitFor({ state: 'visible', timeout: 10000 });
  343 |                 await agendaTab.click();
  344 |             }
  345 |             await this.page.waitForURL(/\/administration\/schedule/i, { timeout: 10000 });
  346 |             await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 });
  347 |         });
  348 |     }
  349 | 
  350 |     /**
  351 |      * Opens the edit drawer for the first available schedule period (XR-2697).
  352 |      */
  353 |     async openEditSchedulePeriod() {
  354 |         await test.step('Open edit schedule period drawer', async () => {
  355 |             const firstRow = this.page.locator('table tbody tr').first();
  356 |             await firstRow.waitFor({ state: 'visible', timeout: 10000 });
  357 |             const threeDotsBtn = firstRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first();
  358 |             await threeDotsBtn.click();
  359 |             await this.page.waitForTimeout(400);
  360 | 
  361 |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  362 |                 .or(this.page.locator('#schedule_edit_button, button:has-text("Edit"), [role="menuitem"]:has-text("Edit"), [role="button"]:has-text("Edit")'))
  363 |                 .first();
  364 |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  365 |             await editOption.click();
  366 |             await this.page.waitForTimeout(600);
  367 |         });
  368 |     }
  369 | 
  370 |     /**
  371 |      * Sets the Minimum notice (advance time) in the schedule period edit drawer (XR-2697).
  372 |      */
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
> 420 |             await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
      |                                     ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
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
```