# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify appointment storage options, including "OVAC Storage" and the "Upload" button @OVAC-5111 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:818:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('.MuiDialog-root, [role="dialog"]').first().getByText(/Documentación del participante|Interna/i).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - generic [aria-hidden] [ref=f2e2]:
    - generic [ref=f2e3]:
      - generic [ref=f2e4]:
        - button [ref=f2e5] [cursor=pointer]:
          - generic [ref=f2e6]: 
        - generic [ref=f2e10]:
          - link [ref=f2e12] [cursor=pointer]:
            - /url: /company/1112/activity/dashboardCouncils
            - button [ref=f2e13]:
              - generic [ref=f2e14]: 
              - generic [ref=f2e16]: Activity
          - link [ref=f2e18] [cursor=pointer]:
            - /url: /company/1112
            - button [ref=f2e19]:
              - generic [ref=f2e20]: 
              - generic [ref=f2e22]: Appointments
          - link [ref=f2e24] [cursor=pointer]:
            - /url: /company/1112/managements
            - button [ref=f2e25]:
              - generic [ref=f2e26]: 
              - generic [ref=f2e28]: Processes
          - link [ref=f2e30] [cursor=pointer]:
            - /url: /company/1112/procedures
            - button [ref=f2e31]:
              - generic [ref=f2e32]: 
              - generic [ref=f2e34]: Procedures
          - link [ref=f2e36] [cursor=pointer]:
            - /url: /company/1112/drafts
            - button [ref=f2e37]:
              - generic [ref=f2e38]: 
              - generic [ref=f2e40]: Templates
          - link [ref=f2e42] [cursor=pointer]:
            - /url: /company/1112/documentation
            - button [ref=f2e43]:
              - generic [ref=f2e44]: 
              - generic [ref=f2e46]: Documents
          - link [ref=f2e48] [cursor=pointer]:
            - /url: /company/1112/entities
            - button [ref=f2e49]:
              - generic [ref=f2e50]: 
              - generic [ref=f2e52]: Entities
          - link [ref=f2e54] [cursor=pointer]:
            - /url: /company/1112/users
            - button [ref=f2e55]:
              - generic [ref=f2e56]: 
              - generic [ref=f2e58]: Users
        - generic [ref=f2e59]: © 2026 v8.8.2
      - generic [ref=f2e64]:
        - banner [ref=f2e65]:
          - button [ref=f2e67] [cursor=pointer]
          - generic [ref=f2e69]: Grupo Castelar Servicios Legales y Financieros S.A
          - generic [ref=f2e75]:
            - button [ref=f2e78] [cursor=pointer]:
              - button [ref=f2e79]:
                - generic [ref=f2e80]: 
            - button [ref=f2e82] [cursor=pointer]:
              - button [ref=f2e84]:
                - generic [ref=f2e85]: 
        - generic [ref=f2e92]:
          - button [ref=f2e95] [cursor=pointer]:
            - generic [ref=f2e96]: 
          - generic [ref=f2e98]:
            - tablist [ref=f2e102]:
              - tab [selected] [ref=f2e103] [cursor=pointer]:
                - paragraph [ref=f2e105]: Video-appointments
              - tab [ref=f2e106] [cursor=pointer]:
                - paragraph [ref=f2e108]: In-person appointments
            - generic [ref=f2e110]:
              - generic [ref=f2e112]:
                - generic [ref=f2e113]:
                  - generic [ref=f2e115]:
                    - generic [ref=f2e118]:
                      - generic [ref=f2e119] [cursor=pointer]:
                        - generic [ref=f2e121]:
                          - generic [ref=f2e122]: 
                          - generic [ref=f2e123]: List view
                        - combobox: "[object Object]"
                      - group [aria-hidden]
                    - generic [ref=f2e129]:
                      - generic [ref=f2e130] [cursor=pointer]:
                        - generic [ref=f2e131]: Confirmed, In progress, Pending report, Completed, In pause
                        - combobox: Confirmed, In progress, Pending report, Completed, In pause
                        - generic [ref=f2e132]: Status
                      - group [aria-hidden]
                    - generic [ref=f2e138]:
                      - generic [ref=f2e139] [cursor=pointer]:
                        - generic [ref=f2e140]: This week
                        - combobox: This week
                        - generic [ref=f2e141]: Period
                      - group [aria-hidden]
                    - button [ref=f2e145] [cursor=pointer]:
                      - generic [ref=f2e146]: 
                  - generic [ref=f2e147]:
                    - generic [ref=f2e148]:
                      - paragraph [ref=f2e149]: Search by participant or record
                      - generic [ref=f2e152]:
                        - button [ref=f2e154] [cursor=pointer]:
                          - generic [ref=f2e155]: 
                        - textbox [ref=f2e156]:
                          - /placeholder: Search
                    - button [ref=f2e157] [cursor=pointer]:
                      - generic [ref=f2e158]: 
                - generic [ref=f2e166]:
                  - table [ref=f2e167]:
                    - rowgroup [ref=f2e168]:
                      - row [ref=f2e169]:
                        - columnheader [ref=f2e170]:
                          - generic [ref=f2e171]: Selection
                        - columnheader [ref=f2e172]:
                          - generic [ref=f2e173]: Date
                          - button [ref=f2e174] [cursor=pointer]:
                            - generic [ref=f2e175]: Date
                            - generic [ref=f2e176]: 
                        - columnheader [ref=f2e178]:
                          - generic [ref=f2e179]: Ref.
                          - button [ref=f2e180] [cursor=pointer]:
                            - generic [ref=f2e181]: Ref.
                            - generic [ref=f2e182]: 
                        - columnheader [ref=f2e184]:
                          - generic [ref=f2e185]: External ID
                          - button [ref=f2e186] [cursor=pointer]:
                            - generic [ref=f2e187]: External ID
                            - generic [ref=f2e188]: 
                        - columnheader [ref=f2e190]:
                          - generic [ref=f2e191]: Record
                          - button [ref=f2e192] [cursor=pointer]:
                            - generic [ref=f2e193]: Record
                            - generic [ref=f2e194]: 
                        - columnheader [ref=f2e196]: Documents
                        - columnheader [ref=f2e197]:
                          - generic [ref=f2e198]: Entity
                          - button [ref=f2e199] [cursor=pointer]:
                            - generic [ref=f2e200]: Entity
                            - generic [ref=f2e201]: 
                        - columnheader [ref=f2e203]:
                          - generic [ref=f2e204]: Status
                          - button [ref=f2e205] [cursor=pointer]:
                            - generic [ref=f2e206]: Status
                            - generic [ref=f2e207]: 
                        - columnheader [ref=f2e209]:
                          - generic [ref=f2e210]: Actions
                          - generic [ref=f2e213]:
                            - generic [ref=f2e214] [cursor=pointer]:
                              - generic [aria-hidden] [ref=f2e216]: 
                              - combobox: "[object Object]"
                            - group [aria-hidden]
                    - rowgroup [ref=f2e218]:
                      - row [ref=f2e219] [cursor=pointer]:
                        - cell [ref=f2e220]:
                          - checkbox [ref=f2e225]
                        - cell [ref=f2e228]:
                          - generic [ref=f2e229]:
                            - generic [ref=f2e230]: 
                            - generic [ref=f2e233]:
                              - generic [ref=f2e234]: 11/12/2026
                              - generic [ref=f2e235]: 22:15
                            - generic [ref=f2e236]: 
                        - cell [ref=f2e239]: "68342"
                        - cell [ref=f2e240]
                        - cell [ref=f2e241]: 11121112683422026a7855
                        - cell [ref=f2e242]:
                          - button [ref=f2e244]: "0"
                        - cell [ref=f2e245]:
                          - generic [ref=f2e246]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e248]:
                          - generic [ref=f2e249]: In progress
                        - cell [ref=f2e256]:
                          - button [ref=f2e259]:
                            - generic [ref=f2e260]: 
                      - row [ref=f2e262] [cursor=pointer]:
                        - cell [ref=f2e263]:
                          - checkbox [ref=f2e268]
                        - cell [ref=f2e271]:
                          - generic [ref=f2e272]:
                            - generic [ref=f2e273]: 
                            - generic [ref=f2e276]:
                              - generic [ref=f2e277]: 11/12/2026
                              - generic [ref=f2e278]: 18:15
                        - cell [ref=f2e279]: "68385"
                        - cell [ref=f2e280]
                        - cell [ref=f2e281]: 1112111268385202602daa
                        - cell [ref=f2e282]:
                          - button [ref=f2e284]: "0"
                        - cell [ref=f2e285]:
                          - generic [ref=f2e286]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e288]:
                          - generic [ref=f2e289]: Confirmed
                        - cell [ref=f2e296]:
                          - button [ref=f2e299]:
                            - generic [ref=f2e300]: 
                      - row [ref=f2e302] [cursor=pointer]:
                        - cell [ref=f2e303]:
                          - checkbox [ref=f2e308]
                        - cell [ref=f2e311]:
                          - generic [ref=f2e312]:
                            - generic [ref=f2e313]: 
                            - generic [ref=f2e316]:
                              - generic [ref=f2e317]: 11/12/2026
                              - generic [ref=f2e318]: 17:30
                        - cell [ref=f2e319]: "68364"
                        - cell [ref=f2e320]
                        - cell [ref=f2e321]: 111211126836420264f301
                        - cell [ref=f2e322]:
                          - button [ref=f2e324]: "0"
                        - cell [ref=f2e325]:
                          - generic [ref=f2e326]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e328]:
                          - generic [ref=f2e329]: Confirmed
                        - cell [ref=f2e336]:
                          - button [ref=f2e339]:
                            - generic [ref=f2e340]: 
                      - row [ref=f2e342] [cursor=pointer]:
                        - cell [ref=f2e343]:
                          - checkbox [ref=f2e348]
                        - cell [ref=f2e351]:
                          - generic [ref=f2e352]:
                            - generic [ref=f2e353]: 
                            - generic [ref=f2e356]:
                              - generic [ref=f2e357]: 11/12/2026
                              - generic [ref=f2e358]: 16:30
                            - generic [ref=f2e359]: 
                        - cell [ref=f2e362]: "68634"
                        - cell [ref=f2e363]
                        - cell [ref=f2e364]: 11121112686342026ea974
                        - cell [ref=f2e365]:
                          - button [ref=f2e367]: "4"
                        - cell [ref=f2e369]:
                          - generic [ref=f2e370]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e372]:
                          - generic [ref=f2e373]: In progress
                        - cell [ref=f2e380]:
                          - button [ref=f2e383]:
                            - generic [ref=f2e384]: 
                      - row [ref=f2e386] [cursor=pointer]:
                        - cell [ref=f2e387]:
                          - checkbox [ref=f2e392]
                        - cell [ref=f2e395]:
                          - generic [ref=f2e396]:
                            - generic [ref=f2e397]: 
                            - generic [ref=f2e400]:
                              - generic [ref=f2e401]: 11/12/2026
                              - generic [ref=f2e402]: 08:00
                        - cell [ref=f2e403]: "68614"
                        - cell [ref=f2e404]
                        - cell [ref=f2e405]: 11121112686142026925ff
                        - cell [ref=f2e406]:
                          - button [ref=f2e408]: "4"
                        - cell [ref=f2e410]:
                          - generic [ref=f2e411]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e413]:
                          - generic [ref=f2e414]: Confirmed
                        - cell [ref=f2e421]:
                          - button [ref=f2e424]:
                            - generic [ref=f2e425]: 
                      - row [ref=f2e427] [cursor=pointer]:
                        - cell [ref=f2e428]:
                          - checkbox [ref=f2e433]
                        - cell [ref=f2e436]:
                          - generic [ref=f2e437]:
                            - generic [ref=f2e438]: 
                            - generic [ref=f2e441]:
                              - generic [ref=f2e442]: 10/12/2026
                              - generic [ref=f2e443]: 10:45
                        - cell [ref=f2e444]: "68383"
                        - cell [ref=f2e445]
                        - cell [ref=f2e446]: 11121112683832026b1b47
                        - cell [ref=f2e447]:
                          - button [ref=f2e449]: "0"
                        - cell [ref=f2e450]:
                          - generic [ref=f2e451]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e453]:
                          - generic [ref=f2e454]: Confirmed
                        - cell [ref=f2e461]:
                          - button [ref=f2e464]:
                            - generic [ref=f2e465]: 
                      - row [ref=f2e467] [cursor=pointer]:
                        - cell [ref=f2e468]:
                          - checkbox [ref=f2e473]
                        - cell [ref=f2e476]:
                          - generic [ref=f2e477]:
                            - generic [ref=f2e478]: 
                            - generic [ref=f2e481]:
                              - generic [ref=f2e482]: 10/12/2026
                              - generic [ref=f2e483]: 08:15
                        - cell [ref=f2e484]: "68415"
                        - cell [ref=f2e485]
                        - cell [ref=f2e486]: "-"
                        - cell [ref=f2e487]:
                          - button [ref=f2e489]: "0"
                        - cell [ref=f2e490]:
                          - generic [ref=f2e491]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e493]:
                          - generic [ref=f2e494]: Confirmed
                        - cell [ref=f2e501]:
                          - button [ref=f2e504]:
                            - generic [ref=f2e505]: 
                      - row [ref=f2e507] [cursor=pointer]:
                        - cell [ref=f2e508]:
                          - checkbox [ref=f2e513]
                        - cell [ref=f2e516]:
                          - generic [ref=f2e517]:
                            - generic [ref=f2e518]: 
                            - generic [ref=f2e521]:
                              - generic [ref=f2e522]: 09/12/2026
                              - generic [ref=f2e523]: 10:00
                            - generic [ref=f2e524]: 
                        - cell [ref=f2e527]: "68645"
                        - cell [ref=f2e528]
                        - cell [ref=f2e529]: 111211126864520261f619
                        - cell [ref=f2e530]:
                          - button [ref=f2e532]: "1"
                        - cell [ref=f2e533]:
                          - generic [ref=f2e534]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e536]:
                          - generic [ref=f2e537]: Confirmed
                        - cell [ref=f2e544]:
                          - button [ref=f2e547]:
                            - generic [ref=f2e548]: 
                      - row [ref=f2e550] [cursor=pointer]:
                        - cell [ref=f2e551]:
                          - checkbox [ref=f2e556]
                        - cell [ref=f2e559]:
                          - generic [ref=f2e560]:
                            - generic [ref=f2e561]: 
                            - generic [ref=f2e564]:
                              - generic [ref=f2e565]: 09/12/2026
                              - generic [ref=f2e566]: 10:00
                            - generic [ref=f2e567]: 
                        - cell [ref=f2e570]: "68643"
                        - cell [ref=f2e571]
                        - cell [ref=f2e572]: 111211126864320260364d
                        - cell [ref=f2e573]:
                          - button [ref=f2e575]: "1"
                        - cell [ref=f2e576]:
                          - generic [ref=f2e577]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e579]:
                          - generic [ref=f2e580]: Confirmed
                        - cell [ref=f2e587]:
                          - button [ref=f2e590]:
                            - generic [ref=f2e591]: 
                      - row [ref=f2e593] [cursor=pointer]:
                        - cell [ref=f2e594]:
                          - checkbox [ref=f2e599]
                        - cell [ref=f2e602]:
                          - generic [ref=f2e603]:
                            - generic [ref=f2e604]: 
                            - generic [ref=f2e607]:
                              - generic [ref=f2e608]: 09/12/2026
                              - generic [ref=f2e609]: 10:00
                            - generic [ref=f2e610]: 
                        - cell [ref=f2e613]: "68644"
                        - cell [ref=f2e614]
                        - cell [ref=f2e615]: 111211126864420263af75
                        - cell [ref=f2e616]:
                          - button [ref=f2e618]: "1"
                        - cell [ref=f2e619]:
                          - generic [ref=f2e620]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e622]:
                          - generic [ref=f2e623]: Confirmed
                        - cell [ref=f2e630]:
                          - button [ref=f2e633]:
                            - generic [ref=f2e634]: 
                      - row [ref=f2e636] [cursor=pointer]:
                        - cell [ref=f2e637]:
                          - checkbox [ref=f2e642]
                        - cell [ref=f2e645]:
                          - generic [ref=f2e646]:
                            - generic [ref=f2e647]: 
                            - generic [ref=f2e650]:
                              - generic [ref=f2e651]: 09/12/2026
                              - generic [ref=f2e652]: 10:00
                            - generic [ref=f2e653]: 
                        - cell [ref=f2e656]: "68640"
                        - cell [ref=f2e657]
                        - cell [ref=f2e658]: 1112111268640202623f09
                        - cell [ref=f2e659]:
                          - button [ref=f2e661]: "1"
                        - cell [ref=f2e662]:
                          - generic [ref=f2e663]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e665]:
                          - generic [ref=f2e666]: Confirmed
                        - cell [ref=f2e673]:
                          - button [ref=f2e676]:
                            - generic [ref=f2e677]: 
                      - row [ref=f2e679] [cursor=pointer]:
                        - cell [ref=f2e680]:
                          - checkbox [ref=f2e685]
                        - cell [ref=f2e688]:
                          - generic [ref=f2e689]:
                            - generic [ref=f2e690]: 
                            - generic [ref=f2e693]:
                              - generic [ref=f2e694]: 09/12/2026
                              - generic [ref=f2e695]: 10:00
                            - generic [ref=f2e696]: 
                        - cell [ref=f2e699]: "68639"
                        - cell [ref=f2e700]
                        - cell [ref=f2e701]: "1112111268639202682676"
                        - cell [ref=f2e702]:
                          - button [ref=f2e704]: "1"
                        - cell [ref=f2e705]:
                          - generic [ref=f2e706]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e708]:
                          - generic [ref=f2e709]: Confirmed
                        - cell [ref=f2e716]:
                          - button [ref=f2e719]:
                            - generic [ref=f2e720]: 
                      - row [ref=f2e722] [cursor=pointer]:
                        - cell [ref=f2e723]:
                          - checkbox [ref=f2e728]
                        - cell [ref=f2e731]:
                          - generic [ref=f2e732]:
                            - generic [ref=f2e733]: 
                            - generic [ref=f2e736]:
                              - generic [ref=f2e737]: 09/12/2026
                              - generic [ref=f2e738]: 10:00
                            - generic [ref=f2e739]: 
                        - cell [ref=f2e742]: "68641"
                        - cell [ref=f2e743]
                        - cell [ref=f2e744]: "11121112686412026858e3"
                        - cell [ref=f2e745]:
                          - button [ref=f2e747]: "1"
                        - cell [ref=f2e748]:
                          - generic [ref=f2e749]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e751]:
                          - generic [ref=f2e752]: Confirmed
                        - cell [ref=f2e759]:
                          - button [ref=f2e762]:
                            - generic [ref=f2e763]: 
                      - row [ref=f2e765] [cursor=pointer]:
                        - cell [ref=f2e766]:
                          - checkbox [ref=f2e771]
                        - cell [ref=f2e774]:
                          - generic [ref=f2e775]:
                            - generic [ref=f2e776]: 
                            - generic [ref=f2e779]:
                              - generic [ref=f2e780]: 09/12/2026
                              - generic [ref=f2e781]: 10:00
                            - generic [ref=f2e782]: 
                        - cell [ref=f2e785]: "68636"
                        - cell [ref=f2e786]
                        - cell [ref=f2e787]: 111211126863620266c600
                        - cell [ref=f2e788]:
                          - button [ref=f2e790]: "1"
                        - cell [ref=f2e791]:
                          - generic [ref=f2e792]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e794]:
                          - generic [ref=f2e795]: Confirmed
                        - cell [ref=f2e802]:
                          - button [ref=f2e805]:
                            - generic [ref=f2e806]: 
                      - row [ref=f2e808] [cursor=pointer]:
                        - cell [ref=f2e809]:
                          - checkbox [ref=f2e814]
                        - cell [ref=f2e817]:
                          - generic [ref=f2e818]:
                            - generic [ref=f2e819]: 
                            - generic [ref=f2e822]:
                              - generic [ref=f2e823]: 09/12/2026
                              - generic [ref=f2e824]: 10:00
                            - generic [ref=f2e825]: 
                        - cell [ref=f2e828]: "68642"
                        - cell [ref=f2e829]
                        - cell [ref=f2e830]: 111211126864220266fa2d
                        - cell [ref=f2e831]:
                          - button [ref=f2e833]: "1"
                        - cell [ref=f2e834]:
                          - generic [ref=f2e835]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e837]:
                          - generic [ref=f2e838]: Confirmed
                        - cell [ref=f2e845]:
                          - button [ref=f2e848]:
                            - generic [ref=f2e849]: 
                      - row [ref=f2e851] [cursor=pointer]:
                        - cell [ref=f2e852]:
                          - checkbox [ref=f2e857]
                        - cell [ref=f2e860]:
                          - generic [ref=f2e861]:
                            - generic [ref=f2e862]: 
                            - generic [ref=f2e865]:
                              - generic [ref=f2e866]: 08/12/2026
                              - generic [ref=f2e867]: 19:00
                            - generic [ref=f2e868]:
                              - generic [ref=f2e869]: 
                              - generic [ref=f2e871]: 
                        - cell [ref=f2e873]: "68637"
                        - cell [ref=f2e874]
                        - cell [ref=f2e875]: 11121112686372026c4c67
                        - cell [ref=f2e876]:
                          - button [ref=f2e878]: "1"
                        - cell [ref=f2e879]:
                          - generic [ref=f2e880]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e882]:
                          - generic [ref=f2e883]: Confirmed
                        - cell [ref=f2e890]:
                          - button [ref=f2e893]:
                            - generic [ref=f2e894]: 
                      - row [ref=f2e896] [cursor=pointer]:
                        - cell [ref=f2e897]:
                          - checkbox [ref=f2e902]
                        - cell [ref=f2e905]:
                          - generic [ref=f2e906]:
                            - generic [ref=f2e907]: 
                            - generic [ref=f2e910]:
                              - generic [ref=f2e911]: 08/12/2026
                              - generic [ref=f2e912]: 18:15
                        - cell [ref=f2e913]: "68411"
                        - cell [ref=f2e914]
                        - cell [ref=f2e915]: 111211126841120265a386
                        - cell [ref=f2e916]:
                          - button [ref=f2e918]: "0"
                        - cell [ref=f2e919]:
                          - generic [ref=f2e920]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e922]:
                          - generic [ref=f2e923]: Confirmed
                        - cell [ref=f2e930]:
                          - button [ref=f2e933]:
                            - generic [ref=f2e934]: 
                      - row [ref=f2e936] [cursor=pointer]:
                        - cell [ref=f2e937]:
                          - checkbox [ref=f2e942]
                        - cell [ref=f2e945]:
                          - generic [ref=f2e946]:
                            - generic [ref=f2e947]: 
                            - generic [ref=f2e950]:
                              - generic [ref=f2e951]: 08/12/2026
                              - generic [ref=f2e952]: 10:00
                            - generic [ref=f2e953]:
                              - generic [ref=f2e954]: 
                              - generic [ref=f2e956]: 
                        - cell [ref=f2e958]: "68581"
                        - cell [ref=f2e959]
                        - cell [ref=f2e960]: 111211126858120265b385
                        - cell [ref=f2e961]:
                          - button [ref=f2e963]: "1"
                        - cell [ref=f2e964]:
                          - generic [ref=f2e965]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e967]:
                          - generic [ref=f2e968]: Confirmed
                        - cell [ref=f2e975]:
                          - button [ref=f2e978]:
                            - generic [ref=f2e979]: 
                      - row [ref=f2e981] [cursor=pointer]:
                        - cell [ref=f2e982]:
                          - checkbox [ref=f2e987]
                        - cell [ref=f2e990]:
                          - generic [ref=f2e991]:
                            - generic [ref=f2e992]: 
                            - generic [ref=f2e995]:
                              - generic [ref=f2e996]: 08/12/2026
                              - generic [ref=f2e997]: 10:00
                            - generic [ref=f2e998]:
                              - generic [ref=f2e999]: 
                              - generic [ref=f2e1001]: 
                        - cell [ref=f2e1003]: "68583"
                        - cell [ref=f2e1004]
                        - cell [ref=f2e1005]: 111211126858320266fc0d
                        - cell [ref=f2e1006]:
                          - button [ref=f2e1008]: "1"
                        - cell [ref=f2e1009]:
                          - generic [ref=f2e1010]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e1012]:
                          - generic [ref=f2e1013]: Confirmed
                        - cell [ref=f2e1020]:
                          - button [ref=f2e1023]:
                            - generic [ref=f2e1024]: 
                      - row [ref=f2e1026] [cursor=pointer]:
                        - cell [ref=f2e1027]:
                          - checkbox [ref=f2e1032]
                        - cell [ref=f2e1035]:
                          - generic [ref=f2e1036]:
                            - generic [ref=f2e1037]: 
                            - generic [ref=f2e1040]:
                              - generic [ref=f2e1041]: 08/12/2026
                              - generic [ref=f2e1042]: 10:00
                            - generic [ref=f2e1043]:
                              - generic [ref=f2e1044]: 
                              - generic [ref=f2e1046]: 
                        - cell [ref=f2e1048]: "68580"
                        - cell [ref=f2e1049]
                        - cell [ref=f2e1050]: "1112111268580202660305"
                        - cell [ref=f2e1051]:
                          - button [ref=f2e1053]: "1"
                        - cell [ref=f2e1054]:
                          - generic [ref=f2e1055]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e1057]:
                          - generic [ref=f2e1058]: Confirmed
                        - cell [ref=f2e1065]:
                          - button [ref=f2e1068]:
                            - generic [ref=f2e1069]: 
                  - generic [ref=f2e1071]:
                    - generic [ref=f2e1072]: 1 - 20 of 63
                    - navigation [ref=f2e1075]:
                      - generic [ref=f2e1076]:
                        - button [ref=f2e1077] [cursor=pointer]: "1"
                        - button [ref=f2e1078] [cursor=pointer]: "2"
                        - button [ref=f2e1079] [cursor=pointer]: "3"
                        - button [ref=f2e1080] [cursor=pointer]: "4"
                      - button [ref=f2e1082] [cursor=pointer]:
                        - generic [aria-hidden] [ref=f2e1083]: 
              - generic [ref=f2e1085]:
                - generic [ref=f2e1086] [cursor=pointer]: Legal notice and Terms and conditions of use
                - generic [ref=f2e1087] [cursor=pointer]: Privacy policy
              - generic [ref=f2e1088]:
                - generic [ref=f2e1089]:
                  - generic [ref=f2e1090] [cursor=pointer]: 
                  - generic [ref=f2e1092]: 0 selected
                - generic [ref=f2e1095] [cursor=pointer]:
                  - generic [ref=f2e1097]: 
                  - generic [ref=f2e1098]: SELECT ALL
    - generic [ref=f2e1099]:
      - generic [ref=f2e1103]:
        - generic [ref=f2e1104]: New version OVAC 8.8
        - generic [ref=f2e1105]:
          - generic [ref=f2e1106]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
          - generic [ref=f2e1107]: Review upgrades
      - button [ref=f2e1113] [cursor=pointer]
  - dialog [ref=f2e1117]:
    - generic [ref=f2e1118]:
      - button "Close panel" [active] [ref=f2e1120] [cursor=pointer]:
        - generic [aria-hidden] [ref=f2e1121]: 
      - heading "Documents" [level=1] [ref=f2e1123]
    - generic [ref=f2e1125]:
      - generic [ref=f2e1129]:
        - generic [ref=f2e1136]:
          - generic [ref=f2e1137]: 
          - generic [ref=f2e1144]:
            - generic [ref=f2e1145]:
              - generic [ref=f2e1146]: Add documents
              - button "button" [ref=f2e1150] [cursor=pointer]:
                - generic [ref=f2e1151]: 
            - generic [ref=f2e1154]:
              - generic [ref=f2e1155]:
                - generic [ref=f2e1156]:
                  - generic [ref=f2e1157]: 
                  - generic [ref=f2e1158]: "0"
                - generic [ref=f2e1159]:
                  - generic [ref=f2e1160]: 
                  - generic [ref=f2e1161]: "0"
              - generic [ref=f2e1162]: Other
        - button "Actions" [ref=f2e1166] [cursor=pointer]:
          - generic [ref=f2e1167]: 
      - generic [ref=f2e1168]:
        - generic [ref=f2e1169]:
          - generic [ref=f2e1170] [cursor=pointer]: 
          - generic [ref=f2e1172]: 0 selected
        - generic "Select all" [ref=f2e1173]: 
```

# Test source

```ts
  1263 |   }
  1264 | 
  1265 |   /**
  1266 |    * Navigates to the Processes / Managements page.
  1267 |    */
  1268 |   async navigateToProcessesPage(companyId: number = 1112) {
  1269 |     await test.step(`Navigate to Processes page for company #${companyId}`, async () => {
  1270 |       await this.page.goto(`https://qa.ovac.pre.councilbox.com/company/${companyId}/managements`, { waitUntil: 'domcontentloaded' });
  1271 |       await this.page.waitForLoadState('load');
  1272 |       await this.dismissToastOrModal();
  1273 |       await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
  1274 |     });
  1275 |   }
  1276 | 
  1277 |   /**
  1278 |    * Verifies "Block access" option availability in process actions menu (OVAC-5549).
  1279 |    */
  1280 |   async verifyBlockAccessOptionInProcessActionsMenu() {
  1281 |     await test.step('Verify "Block access" option availability in process actions menu', async () => {
  1282 |       await this.dismissToastOrModal();
  1283 |       const row = this.tableRows.first();
  1284 |       await row.waitFor({ state: 'visible', timeout: 10000 });
  1285 | 
  1286 |       // Open 3-dots actions menu
  1287 |       const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="process-menu"], [id^="appointment-menu"]').first();
  1288 |       await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
  1289 |       await menuBtn.click();
  1290 |       await this.page.waitForTimeout(500);
  1291 | 
  1292 |       // Verify "Block access" / "Bloquear acceso" option is available
  1293 |       const blockItem = this.page.getByRole('button', { name: /Block access|Bloquear acceso/i }).first();
  1294 |       await expect(blockItem).toBeVisible({ timeout: 10000 });
  1295 | 
  1296 |       await this.page.keyboard.press('Escape');
  1297 |       await this.page.waitForTimeout(500);
  1298 |     });
  1299 |   }
  1300 | 
  1301 |   /**
  1302 |    * Verifies "Cancel" action availability in process actions menu (OVAC-4977).
  1303 |    */
  1304 |   async verifyCancelActionInProcessActionsMenu() {
  1305 |     await test.step('Verify "Cancel" action availability in process actions menu', async () => {
  1306 |       await this.dismissToastOrModal();
  1307 |       const row = this.tableRows.filter({ hasText: /Confirmed|Confirmada/i }).first();
  1308 |       await row.waitFor({ state: 'visible', timeout: 10000 });
  1309 | 
  1310 |       // Open 3-dots actions menu
  1311 |       const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="process-menu"], [id^="appointment-menu"]').first();
  1312 |       await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
  1313 |       await menuBtn.click();
  1314 |       await this.page.waitForTimeout(500);
  1315 | 
  1316 |       // Verify "Cancel the appointment" / "Cancel the process" option is available in the menu
  1317 |       const cancelItem = this.page.getByRole('button', { name: /Cancel the appointment|Cancel the process|Cancelar cita|Cancelar proceso|Cancel/i })
  1318 |         .or(this.page.locator('.MuiPopover-root:visible [role="menuitem"], .MuiPopover-root:visible li').filter({ hasText: /Cancel the appointment|Cancel the process|Cancelar cita|Cancelar proceso/i }))
  1319 |         .first();
  1320 |       await expect(cancelItem).toBeVisible({ timeout: 10000 });
  1321 | 
  1322 |       // Click to verify Cancel appointment modal opens
  1323 |       await cancelItem.click();
  1324 |       await this.page.waitForTimeout(500);
  1325 | 
  1326 |       const cancelDialog = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ hasText: /Cancel|Cancelar/i }).first();
  1327 |       await expect(cancelDialog).toBeVisible({ timeout: 10000 });
  1328 | 
  1329 |       // Close modal
  1330 |       await this.page.keyboard.press('Escape');
  1331 |       await this.page.waitForTimeout(500);
  1332 |     });
  1333 |   }
  1334 | 
  1335 |   /**
  1336 |    * Verifies appointment storage options, including "OVAC Storage" and the "Upload" button (OVAC-5111).
  1337 |    */
  1338 |   async verifyAppointmentStorageOptionsAndUploadZone() {
  1339 |     await test.step('Verify appointment storage options: OVAC Storage, Upload button, and drag-and-drop zone', async () => {
  1340 |       await this.dismissToastOrModal();
  1341 |       const row = this.tableRows.first();
  1342 |       await row.waitFor({ state: 'visible', timeout: 10000 });
  1343 | 
  1344 |       // Open 3-dots actions menu
  1345 |       const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="process-menu"], [id^="appointment-menu"]').first();
  1346 |       await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
  1347 |       await menuBtn.click();
  1348 |       await this.page.waitForTimeout(500);
  1349 | 
  1350 |       // Click "Documents" / "Documentos"
  1351 |       const docsOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  1352 |         .getByText(/^Documents$|^Documentos$/i).first();
  1353 |       await docsOption.waitFor({ state: 'visible', timeout: 5000 });
  1354 |       await docsOption.click();
  1355 |       await this.page.waitForTimeout(1500);
  1356 | 
  1357 |       // Verify Documents modal is displayed
  1358 |       const modal = this.page.locator('.MuiDialog-root, [role="dialog"]').first();
  1359 |       await expect(modal).toBeVisible({ timeout: 10000 });
  1360 | 
  1361 |       // Click on the first folder inside the modal
  1362 |       const folder = modal.getByText(/Documentación del participante|Interna/i).first();
> 1363 |       await folder.waitFor({ state: 'visible', timeout: 10000 });
       |                    ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  1364 |       await folder.click();
  1365 |       await this.page.waitForTimeout(1500);
  1366 | 
  1367 |       // Step 5: Verify "Available documents" section
  1368 |       const availableDocs = modal.getByText(/Available documents|Documentos disponibles/i).first();
  1369 |       await expect(availableDocs).toBeVisible({ timeout: 10000 });
  1370 | 
  1371 |       // Verify "Drag your files here or click" drop zone
  1372 |       const dropZone = modal.getByText(/Drag your files here or click|Arrastra tus archivos aquí|Drag your files here/i).first();
  1373 |       await expect(dropZone).toBeVisible({ timeout: 10000 });
  1374 | 
  1375 |       // Verify "OVAC STORAGE" button/option
  1376 |       const storageOption = modal.getByText(/OVAC STORAGE/i)
  1377 |         .or(modal.locator('button, [role="button"], span').filter({ hasText: /OVAC STORAGE/i }))
  1378 |         .first();
  1379 |       await expect(storageOption).toBeVisible({ timeout: 10000 });
  1380 | 
  1381 |       // Close modal
  1382 |       await this.page.keyboard.press('Escape');
  1383 |       await this.page.waitForTimeout(500);
  1384 |     });
  1385 |   }
  1386 | 
  1387 |   /**
  1388 |    * Opens reschedule appointment modal from row 3-dots actions menu (OVAC-5755).
  1389 |    */
  1390 |   async openRescheduleAppointmentModal(identifier: string | number) {
  1391 |     await test.step(`Open reschedule appointment modal for #${identifier}`, async () => {
  1392 |       await this.dismissToastOrModal();
  1393 |       const targetRow = await this.getAppointmentRow(identifier);
  1394 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  1395 |       const menuBtn = targetRow.locator('#appointment-menu').or(
  1396 |         targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
  1397 |       ).first();
  1398 |       await menuBtn.click();
  1399 |       await this.page.waitForTimeout(500);
  1400 | 
  1401 |       const rescheduleOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  1402 |         .getByText(/Reschedule|Reagendar|Cambiar fecha/i).first();
  1403 |       await rescheduleOption.waitFor({ state: 'visible', timeout: 5000 });
  1404 |       await rescheduleOption.click();
  1405 |       await this.page.waitForTimeout(1000);
  1406 | 
  1407 |       const rescheduleModal = this.page.locator('[role="dialog"], .cbx-Modal-container, .MuiDialog-root')
  1408 |         .filter({ hasText: /Reschedule|Reagendar/i }).first();
  1409 |       await expect(rescheduleModal).toBeVisible({ timeout: 10000 });
  1410 | 
  1411 |       // Close modal
  1412 |       const closeBtn = rescheduleModal.locator('button:has(.ri-close-line), button:has-text("Close"), button:has-text("Cerrar")').first();
  1413 |       if (await closeBtn.isVisible().catch(() => false)) {
  1414 |         await closeBtn.click();
  1415 |       } else {
  1416 |         await this.page.keyboard.press('Escape');
  1417 |       }
  1418 |       await this.page.waitForTimeout(500);
  1419 |     });
  1420 |   }
  1421 | 
  1422 |   /**
  1423 |    * Uploads a document into the "Other documentation" section from appointment Documents modal (OVAC-5773).
  1424 |    */
  1425 |   async uploadOtherDocumentInAppointment(identifier: string | number, filePath: string) {
  1426 |     await test.step(`Upload document to 'Other documentation' section for appointment #${identifier}`, async () => {
  1427 |       await this.dismissToastOrModal();
  1428 |       const targetRow = await this.getAppointmentRow(identifier);
  1429 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  1430 |       const menuBtn = targetRow.locator('#appointment-menu').or(
  1431 |         targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
  1432 |       ).first();
  1433 |       await menuBtn.click();
  1434 |       await this.page.waitForTimeout(500);
  1435 | 
  1436 |       const docsOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  1437 |         .getByText(/^Documents$|^Documentos$/i).first();
  1438 |       await docsOption.waitFor({ state: 'visible', timeout: 5000 });
  1439 |       await docsOption.click();
  1440 |       await this.page.waitForTimeout(1000);
  1441 | 
  1442 |       const docsModal = this.page.locator('.MuiDialog-root, [role="dialog"]').first();
  1443 |       await expect(docsModal).toBeVisible({ timeout: 15000 });
  1444 | 
  1445 |       // Locate folder (Interna, Documentación del participante, or Other documentation)
  1446 |       const folder = docsModal.getByText(/Interna|Other documentation|Otra documentación|Documentación del participante/i).first();
  1447 |       if (await folder.isVisible({ timeout: 3000 }).catch(() => false)) {
  1448 |         await folder.click().catch(() => {});
  1449 |         await this.page.waitForTimeout(1000);
  1450 |       }
  1451 | 
  1452 |       // Expand "Available documents" accordion if collapsed
  1453 |       const availDocsBtn = docsModal.getByRole('button', { name: /Available documents|Documentos disponibles/i }).first();
  1454 |       if (await availDocsBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
  1455 |         const expanded = await availDocsBtn.getAttribute('aria-expanded');
  1456 |         if (expanded !== 'true') {
  1457 |           await availDocsBtn.click().catch(() => {});
  1458 |           await this.page.waitForTimeout(800);
  1459 |         }
  1460 |       }
  1461 | 
  1462 |       // Upload file
  1463 |       const fileInput = docsModal.locator('input[type="file"]').first();
```