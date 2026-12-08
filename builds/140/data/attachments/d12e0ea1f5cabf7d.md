# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> The user is not able to add participant if the Telephone number field is populated with invalid data - Participant tab @OVAC-5259 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1187:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for getByRole('dialog', { name: /New appointment|Nueva cita/i }).locator('#appointment-kiosk-participant-name').or(getByRole('dialog', { name: /New appointment|Nueva cita/i }).getByRole('textbox', { name: /^Name|^Nombre/i })).first() to be visible

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [aria-hidden] [ref=f1e2]:
    - generic [ref=f1e3]:
      - generic [ref=f1e4]:
        - button [ref=f1e5] [cursor=pointer]:
          - generic [ref=f1e6]: 
        - generic [ref=f1e10]:
          - link [ref=f1e12] [cursor=pointer]:
            - /url: /company/1112/activity/dashboardCouncils
            - button [ref=f1e13]:
              - generic [ref=f1e14]: 
              - generic [ref=f1e16]: Activity
          - link [ref=f1e18] [cursor=pointer]:
            - /url: /company/1112
            - button [ref=f1e19]:
              - generic [ref=f1e20]: 
              - generic [ref=f1e22]: Appointments
          - link [ref=f1e24] [cursor=pointer]:
            - /url: /company/1112/managements
            - button [ref=f1e25]:
              - generic [ref=f1e26]: 
              - generic [ref=f1e28]: Processes
          - link [ref=f1e30] [cursor=pointer]:
            - /url: /company/1112/procedures
            - button [ref=f1e31]:
              - generic [ref=f1e32]: 
              - generic [ref=f1e34]: Procedures
          - link [ref=f1e36] [cursor=pointer]:
            - /url: /company/1112/drafts
            - button [ref=f1e37]:
              - generic [ref=f1e38]: 
              - generic [ref=f1e40]: Templates
          - link [ref=f1e42] [cursor=pointer]:
            - /url: /company/1112/documentation
            - button [ref=f1e43]:
              - generic [ref=f1e44]: 
              - generic [ref=f1e46]: Documents
          - link [ref=f1e48] [cursor=pointer]:
            - /url: /company/1112/entities
            - button [ref=f1e49]:
              - generic [ref=f1e50]: 
              - generic [ref=f1e52]: Entities
          - link [ref=f1e54] [cursor=pointer]:
            - /url: /company/1112/users
            - button [ref=f1e55]:
              - generic [ref=f1e56]: 
              - generic [ref=f1e58]: Users
        - generic [ref=f1e59]: © 2026 v8.8.2
      - generic [ref=f1e64]:
        - banner [ref=f1e65]:
          - button [ref=f1e67] [cursor=pointer]
          - generic [ref=f1e69]: Grupo Castelar Servicios Legales y Financieros S.A
          - generic [ref=f1e75]:
            - button [ref=f1e78] [cursor=pointer]:
              - button [ref=f1e79]:
                - generic [ref=f1e80]: 
            - button [ref=f1e82] [cursor=pointer]:
              - button [ref=f1e84]:
                - generic [ref=f1e85]: 
        - generic [ref=f1e92]:
          - button [ref=f1e95] [cursor=pointer]:
            - generic [ref=f1e96]: 
          - generic [ref=f1e98]:
            - tablist [ref=f1e102]:
              - tab [selected] [ref=f1e103] [cursor=pointer]:
                - paragraph [ref=f1e105]: Video-appointments
              - tab [ref=f1e106] [cursor=pointer]:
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
                        - combobox: "[object Object]"
                      - group [aria-hidden]
                    - generic [ref=f1e129]:
                      - generic [ref=f1e130] [cursor=pointer]:
                        - generic [ref=f1e131]: Confirmed, In progress, Pending report, Completed, In pause
                        - combobox: Confirmed, In progress, Pending report, Completed, In pause
                        - generic [ref=f1e132]: Status
                      - group [aria-hidden]
                    - generic [ref=f1e138]:
                      - generic [ref=f1e139] [cursor=pointer]:
                        - generic [ref=f1e140]: This week
                        - combobox: This week
                        - generic [ref=f1e141]: Period
                      - group [aria-hidden]
                    - button [ref=f1e145] [cursor=pointer]:
                      - generic [ref=f1e146]: 
                  - generic [ref=f1e147]:
                    - generic [ref=f1e148]:
                      - paragraph [ref=f1e149]: Search by participant or record
                      - generic [ref=f1e152]:
                        - button [ref=f1e154] [cursor=pointer]:
                          - generic [ref=f1e155]: 
                        - textbox [ref=f1e156]:
                          - /placeholder: Search
                    - button [ref=f1e157] [cursor=pointer]:
                      - generic [ref=f1e158]: 
                - generic [ref=f1e166]:
                  - table [ref=f1e167]:
                    - rowgroup [ref=f1e168]:
                      - row [ref=f1e169]:
                        - columnheader [ref=f1e170]:
                          - generic [ref=f1e171]: Selection
                        - columnheader [ref=f1e172]:
                          - generic [ref=f1e173]: Date
                          - button [ref=f1e174] [cursor=pointer]:
                            - generic [ref=f1e175]: Date
                            - generic [ref=f1e176]: 
                        - columnheader [ref=f1e178]:
                          - generic [ref=f1e179]: Ref.
                          - button [ref=f1e180] [cursor=pointer]:
                            - generic [ref=f1e181]: Ref.
                            - generic [ref=f1e182]: 
                        - columnheader [ref=f1e184]:
                          - generic [ref=f1e185]: External ID
                          - button [ref=f1e186] [cursor=pointer]:
                            - generic [ref=f1e187]: External ID
                            - generic [ref=f1e188]: 
                        - columnheader [ref=f1e190]:
                          - generic [ref=f1e191]: Record
                          - button [ref=f1e192] [cursor=pointer]:
                            - generic [ref=f1e193]: Record
                            - generic [ref=f1e194]: 
                        - columnheader [ref=f1e196]: Documents
                        - columnheader [ref=f1e197]:
                          - generic [ref=f1e198]: Entity
                          - button [ref=f1e199] [cursor=pointer]:
                            - generic [ref=f1e200]: Entity
                            - generic [ref=f1e201]: 
                        - columnheader [ref=f1e203]:
                          - generic [ref=f1e204]: Status
                          - button [ref=f1e205] [cursor=pointer]:
                            - generic [ref=f1e206]: Status
                            - generic [ref=f1e207]: 
                        - columnheader [ref=f1e209]:
                          - generic [ref=f1e210]: Actions
                          - generic [ref=f1e213]:
                            - generic [ref=f1e214] [cursor=pointer]:
                              - generic [aria-hidden] [ref=f1e216]: 
                              - combobox: "[object Object]"
                            - group [aria-hidden]
                    - rowgroup [ref=f1e218]:
                      - row [ref=f1e219] [cursor=pointer]:
                        - cell [ref=f1e220]:
                          - checkbox [ref=f1e225]
                        - cell [ref=f1e228]:
                          - generic [ref=f1e229]:
                            - generic [ref=f1e230]: 
                            - generic [ref=f1e233]:
                              - generic [ref=f1e234]: 11/12/2026
                              - generic [ref=f1e235]: 22:15
                            - generic [ref=f1e236]: 
                        - cell [ref=f1e239]: "68342"
                        - cell [ref=f1e240]
                        - cell [ref=f1e241]: 11121112683422026a7855
                        - cell [ref=f1e242]:
                          - button [ref=f1e244]: "0"
                        - cell [ref=f1e245]:
                          - generic [ref=f1e246]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e248]:
                          - generic [ref=f1e249]: In progress
                        - cell [ref=f1e256]:
                          - button [ref=f1e259]:
                            - generic [ref=f1e260]: 
                      - row [ref=f1e262] [cursor=pointer]:
                        - cell [ref=f1e263]:
                          - checkbox [ref=f1e268]
                        - cell [ref=f1e271]:
                          - generic [ref=f1e272]:
                            - generic [ref=f1e273]: 
                            - generic [ref=f1e276]:
                              - generic [ref=f1e277]: 11/12/2026
                              - generic [ref=f1e278]: 18:15
                        - cell [ref=f1e279]: "68385"
                        - cell [ref=f1e280]
                        - cell [ref=f1e281]: 1112111268385202602daa
                        - cell [ref=f1e282]:
                          - button [ref=f1e284]: "0"
                        - cell [ref=f1e285]:
                          - generic [ref=f1e286]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e288]:
                          - generic [ref=f1e289]: Confirmed
                        - cell [ref=f1e296]:
                          - button [ref=f1e299]:
                            - generic [ref=f1e300]: 
                      - row [ref=f1e302] [cursor=pointer]:
                        - cell [ref=f1e303]:
                          - checkbox [ref=f1e308]
                        - cell [ref=f1e311]:
                          - generic [ref=f1e312]:
                            - generic [ref=f1e313]: 
                            - generic [ref=f1e316]:
                              - generic [ref=f1e317]: 11/12/2026
                              - generic [ref=f1e318]: 17:30
                        - cell [ref=f1e319]: "68364"
                        - cell [ref=f1e320]
                        - cell [ref=f1e321]: 111211126836420264f301
                        - cell [ref=f1e322]:
                          - button [ref=f1e324]: "0"
                        - cell [ref=f1e325]:
                          - generic [ref=f1e326]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e328]:
                          - generic [ref=f1e329]: Confirmed
                        - cell [ref=f1e336]:
                          - button [ref=f1e339]:
                            - generic [ref=f1e340]: 
                      - row [ref=f1e342] [cursor=pointer]:
                        - cell [ref=f1e343]:
                          - checkbox [ref=f1e348]
                        - cell [ref=f1e351]:
                          - generic [ref=f1e352]:
                            - generic [ref=f1e353]: 
                            - generic [ref=f1e356]:
                              - generic [ref=f1e357]: 11/12/2026
                              - generic [ref=f1e358]: 16:30
                            - generic [ref=f1e359]: 
                        - cell [ref=f1e362]: "68634"
                        - cell [ref=f1e363]
                        - cell [ref=f1e364]: 11121112686342026ea974
                        - cell [ref=f1e365]:
                          - button [ref=f1e367]: "4"
                        - cell [ref=f1e369]:
                          - generic [ref=f1e370]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e372]:
                          - generic [ref=f1e373]: In progress
                        - cell [ref=f1e380]:
                          - button [ref=f1e383]:
                            - generic [ref=f1e384]: 
                      - row [ref=f1e386] [cursor=pointer]:
                        - cell [ref=f1e387]:
                          - checkbox [ref=f1e392]
                        - cell [ref=f1e395]:
                          - generic [ref=f1e396]:
                            - generic [ref=f1e397]: 
                            - generic [ref=f1e400]:
                              - generic [ref=f1e401]: 11/12/2026
                              - generic [ref=f1e402]: 08:00
                        - cell [ref=f1e403]: "68614"
                        - cell [ref=f1e404]
                        - cell [ref=f1e405]: 11121112686142026925ff
                        - cell [ref=f1e406]:
                          - button [ref=f1e408]: "4"
                        - cell [ref=f1e410]:
                          - generic [ref=f1e411]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e413]:
                          - generic [ref=f1e414]: Confirmed
                        - cell [ref=f1e421]:
                          - button [ref=f1e424]:
                            - generic [ref=f1e425]: 
                      - row [ref=f1e427] [cursor=pointer]:
                        - cell [ref=f1e428]:
                          - checkbox [ref=f1e433]
                        - cell [ref=f1e436]:
                          - generic [ref=f1e437]:
                            - generic [ref=f1e438]: 
                            - generic [ref=f1e441]:
                              - generic [ref=f1e442]: 10/12/2026
                              - generic [ref=f1e443]: 10:45
                        - cell [ref=f1e444]: "68383"
                        - cell [ref=f1e445]
                        - cell [ref=f1e446]: 11121112683832026b1b47
                        - cell [ref=f1e447]:
                          - button [ref=f1e449]: "0"
                        - cell [ref=f1e450]:
                          - generic [ref=f1e451]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e453]:
                          - generic [ref=f1e454]: Confirmed
                        - cell [ref=f1e461]:
                          - button [ref=f1e464]:
                            - generic [ref=f1e465]: 
                      - row [ref=f1e467] [cursor=pointer]:
                        - cell [ref=f1e468]:
                          - checkbox [ref=f1e473]
                        - cell [ref=f1e476]:
                          - generic [ref=f1e477]:
                            - generic [ref=f1e478]: 
                            - generic [ref=f1e481]:
                              - generic [ref=f1e482]: 10/12/2026
                              - generic [ref=f1e483]: 08:15
                        - cell [ref=f1e484]: "68415"
                        - cell [ref=f1e485]
                        - cell [ref=f1e486]: "-"
                        - cell [ref=f1e487]:
                          - button [ref=f1e489]: "0"
                        - cell [ref=f1e490]:
                          - generic [ref=f1e491]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e493]:
                          - generic [ref=f1e494]: Confirmed
                        - cell [ref=f1e501]:
                          - button [ref=f1e504]:
                            - generic [ref=f1e505]: 
                      - row [ref=f1e507] [cursor=pointer]:
                        - cell [ref=f1e508]:
                          - checkbox [ref=f1e513]
                        - cell [ref=f1e516]:
                          - generic [ref=f1e517]:
                            - generic [ref=f1e518]: 
                            - generic [ref=f1e521]:
                              - generic [ref=f1e522]: 09/12/2026
                              - generic [ref=f1e523]: 10:00
                            - generic [ref=f1e524]: 
                        - cell [ref=f1e527]: "68646"
                        - cell [ref=f1e528]
                        - cell [ref=f1e529]: 111211126864620265603b
                        - cell [ref=f1e530]:
                          - button [ref=f1e532]: "1"
                        - cell [ref=f1e533]:
                          - generic [ref=f1e534]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e536]:
                          - generic [ref=f1e537]: Confirmed
                        - cell [ref=f1e544]:
                          - button [ref=f1e547]:
                            - generic [ref=f1e548]: 
                      - row [ref=f1e550] [cursor=pointer]:
                        - cell [ref=f1e551]:
                          - checkbox [ref=f1e556]
                        - cell [ref=f1e559]:
                          - generic [ref=f1e560]:
                            - generic [ref=f1e561]: 
                            - generic [ref=f1e564]:
                              - generic [ref=f1e565]: 09/12/2026
                              - generic [ref=f1e566]: 10:00
                            - generic [ref=f1e567]: 
                        - cell [ref=f1e570]: "68644"
                        - cell [ref=f1e571]
                        - cell [ref=f1e572]: 111211126864420263af75
                        - cell [ref=f1e573]:
                          - button [ref=f1e575]: "1"
                        - cell [ref=f1e576]:
                          - generic [ref=f1e577]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e579]:
                          - generic [ref=f1e580]: Confirmed
                        - cell [ref=f1e587]:
                          - button [ref=f1e590]:
                            - generic [ref=f1e591]: 
                      - row [ref=f1e593] [cursor=pointer]:
                        - cell [ref=f1e594]:
                          - checkbox [ref=f1e599]
                        - cell [ref=f1e602]:
                          - generic [ref=f1e603]:
                            - generic [ref=f1e604]: 
                            - generic [ref=f1e607]:
                              - generic [ref=f1e608]: 09/12/2026
                              - generic [ref=f1e609]: 10:00
                            - generic [ref=f1e610]: 
                        - cell [ref=f1e613]: "68647"
                        - cell [ref=f1e614]
                        - cell [ref=f1e615]: 11121112686472026a46b3
                        - cell [ref=f1e616]:
                          - button [ref=f1e618]: "1"
                        - cell [ref=f1e619]:
                          - generic [ref=f1e620]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e622]:
                          - generic [ref=f1e623]: Confirmed
                        - cell [ref=f1e630]:
                          - button [ref=f1e633]:
                            - generic [ref=f1e634]: 
                      - row [ref=f1e636] [cursor=pointer]:
                        - cell [ref=f1e637]:
                          - checkbox [ref=f1e642]
                        - cell [ref=f1e645]:
                          - generic [ref=f1e646]:
                            - generic [ref=f1e647]: 
                            - generic [ref=f1e650]:
                              - generic [ref=f1e651]: 09/12/2026
                              - generic [ref=f1e652]: 10:00
                            - generic [ref=f1e653]: 
                        - cell [ref=f1e656]: "68640"
                        - cell [ref=f1e657]
                        - cell [ref=f1e658]: 1112111268640202623f09
                        - cell [ref=f1e659]:
                          - button [ref=f1e661]: "1"
                        - cell [ref=f1e662]:
                          - generic [ref=f1e663]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e665]:
                          - generic [ref=f1e666]: Confirmed
                        - cell [ref=f1e673]:
                          - button [ref=f1e676]:
                            - generic [ref=f1e677]: 
                      - row [ref=f1e679] [cursor=pointer]:
                        - cell [ref=f1e680]:
                          - checkbox [ref=f1e685]
                        - cell [ref=f1e688]:
                          - generic [ref=f1e689]:
                            - generic [ref=f1e690]: 
                            - generic [ref=f1e693]:
                              - generic [ref=f1e694]: 09/12/2026
                              - generic [ref=f1e695]: 10:00
                            - generic [ref=f1e696]: 
                        - cell [ref=f1e699]: "68643"
                        - cell [ref=f1e700]
                        - cell [ref=f1e701]: 111211126864320260364d
                        - cell [ref=f1e702]:
                          - button [ref=f1e704]: "1"
                        - cell [ref=f1e705]:
                          - generic [ref=f1e706]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e708]:
                          - generic [ref=f1e709]: Confirmed
                        - cell [ref=f1e716]:
                          - button [ref=f1e719]:
                            - generic [ref=f1e720]: 
                      - row [ref=f1e722] [cursor=pointer]:
                        - cell [ref=f1e723]:
                          - checkbox [ref=f1e728]
                        - cell [ref=f1e731]:
                          - generic [ref=f1e732]:
                            - generic [ref=f1e733]: 
                            - generic [ref=f1e736]:
                              - generic [ref=f1e737]: 09/12/2026
                              - generic [ref=f1e738]: 10:00
                            - generic [ref=f1e739]: 
                        - cell [ref=f1e742]: "68639"
                        - cell [ref=f1e743]
                        - cell [ref=f1e744]: "1112111268639202682676"
                        - cell [ref=f1e745]:
                          - button [ref=f1e747]: "1"
                        - cell [ref=f1e748]:
                          - generic [ref=f1e749]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e751]:
                          - generic [ref=f1e752]: Confirmed
                        - cell [ref=f1e759]:
                          - button [ref=f1e762]:
                            - generic [ref=f1e763]: 
                      - row [ref=f1e765] [cursor=pointer]:
                        - cell [ref=f1e766]:
                          - checkbox [ref=f1e771]
                        - cell [ref=f1e774]:
                          - generic [ref=f1e775]:
                            - generic [ref=f1e776]: 
                            - generic [ref=f1e779]:
                              - generic [ref=f1e780]: 09/12/2026
                              - generic [ref=f1e781]: 10:00
                            - generic [ref=f1e782]: 
                        - cell [ref=f1e785]: "68645"
                        - cell [ref=f1e786]
                        - cell [ref=f1e787]: 111211126864520261f619
                        - cell [ref=f1e788]:
                          - button [ref=f1e790]: "1"
                        - cell [ref=f1e791]:
                          - generic [ref=f1e792]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e794]:
                          - generic [ref=f1e795]: Confirmed
                        - cell [ref=f1e802]:
                          - button [ref=f1e805]:
                            - generic [ref=f1e806]: 
                      - row [ref=f1e808] [cursor=pointer]:
                        - cell [ref=f1e809]:
                          - checkbox [ref=f1e814]
                        - cell [ref=f1e817]:
                          - generic [ref=f1e818]:
                            - generic [ref=f1e819]: 
                            - generic [ref=f1e822]:
                              - generic [ref=f1e823]: 09/12/2026
                              - generic [ref=f1e824]: 10:00
                            - generic [ref=f1e825]: 
                        - cell [ref=f1e828]: "68641"
                        - cell [ref=f1e829]
                        - cell [ref=f1e830]: "11121112686412026858e3"
                        - cell [ref=f1e831]:
                          - button [ref=f1e833]: "1"
                        - cell [ref=f1e834]:
                          - generic [ref=f1e835]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e837]:
                          - generic [ref=f1e838]: Confirmed
                        - cell [ref=f1e845]:
                          - button [ref=f1e848]:
                            - generic [ref=f1e849]: 
                      - row [ref=f1e851] [cursor=pointer]:
                        - cell [ref=f1e852]:
                          - checkbox [ref=f1e857]
                        - cell [ref=f1e860]:
                          - generic [ref=f1e861]:
                            - generic [ref=f1e862]: 
                            - generic [ref=f1e865]:
                              - generic [ref=f1e866]: 09/12/2026
                              - generic [ref=f1e867]: 10:00
                            - generic [ref=f1e868]: 
                        - cell [ref=f1e871]: "68636"
                        - cell [ref=f1e872]
                        - cell [ref=f1e873]: 111211126863620266c600
                        - cell [ref=f1e874]:
                          - button [ref=f1e876]: "1"
                        - cell [ref=f1e877]:
                          - generic [ref=f1e878]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e880]:
                          - generic [ref=f1e881]: Confirmed
                        - cell [ref=f1e888]:
                          - button [ref=f1e891]:
                            - generic [ref=f1e892]: 
                      - row [ref=f1e894] [cursor=pointer]:
                        - cell [ref=f1e895]:
                          - checkbox [ref=f1e900]
                        - cell [ref=f1e903]:
                          - generic [ref=f1e904]:
                            - generic [ref=f1e905]: 
                            - generic [ref=f1e908]:
                              - generic [ref=f1e909]: 09/12/2026
                              - generic [ref=f1e910]: 10:00
                            - generic [ref=f1e911]: 
                        - cell [ref=f1e914]: "68642"
                        - cell [ref=f1e915]
                        - cell [ref=f1e916]: 111211126864220266fa2d
                        - cell [ref=f1e917]:
                          - button [ref=f1e919]: "1"
                        - cell [ref=f1e920]:
                          - generic [ref=f1e921]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e923]:
                          - generic [ref=f1e924]: Confirmed
                        - cell [ref=f1e931]:
                          - button [ref=f1e934]:
                            - generic [ref=f1e935]: 
                      - row [ref=f1e937] [cursor=pointer]:
                        - cell [ref=f1e938]:
                          - checkbox [ref=f1e943]
                        - cell [ref=f1e946]:
                          - generic [ref=f1e947]:
                            - generic [ref=f1e948]: 
                            - generic [ref=f1e951]:
                              - generic [ref=f1e952]: 09/12/2026
                              - generic [ref=f1e953]: 10:00
                            - generic [ref=f1e954]: 
                        - cell [ref=f1e957]: "68648"
                        - cell [ref=f1e958]
                        - cell [ref=f1e959]: 111211126864820264c835
                        - cell [ref=f1e960]:
                          - button [ref=f1e962]: "1"
                        - cell [ref=f1e963]:
                          - generic [ref=f1e964]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e966]:
                          - generic [ref=f1e967]: Confirmed
                        - cell [ref=f1e974]:
                          - button [ref=f1e977]:
                            - generic [ref=f1e978]: 
                      - row [ref=f1e980] [cursor=pointer]:
                        - cell [ref=f1e981]:
                          - checkbox [ref=f1e986]
                        - cell [ref=f1e989]:
                          - generic [ref=f1e990]:
                            - generic [ref=f1e991]: 
                            - generic [ref=f1e994]:
                              - generic [ref=f1e995]: 09/12/2026
                              - generic [ref=f1e996]: 10:00
                            - generic [ref=f1e997]: 
                        - cell [ref=f1e1000]: "68649"
                        - cell [ref=f1e1001]
                        - cell [ref=f1e1002]: 111211126864920266fc33
                        - cell [ref=f1e1003]:
                          - button [ref=f1e1005]: "2"
                        - cell [ref=f1e1006]:
                          - generic [ref=f1e1007]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e1009]:
                          - generic [ref=f1e1010]: Confirmed
                        - cell [ref=f1e1017]:
                          - button [ref=f1e1020]:
                            - generic [ref=f1e1021]: 
                      - row [ref=f1e1023] [cursor=pointer]:
                        - cell [ref=f1e1024]:
                          - checkbox [ref=f1e1029]
                        - cell [ref=f1e1032]:
                          - generic [ref=f1e1033]:
                            - generic [ref=f1e1034]: 
                            - generic [ref=f1e1037]:
                              - generic [ref=f1e1038]: 09/12/2026
                              - generic [ref=f1e1039]: 10:00
                            - generic [ref=f1e1040]: 
                        - cell [ref=f1e1043]: "68650"
                        - cell [ref=f1e1044]
                        - cell [ref=f1e1045]: 11121112686502026e2a9b
                        - cell [ref=f1e1046]:
                          - button [ref=f1e1048]: "1"
                        - cell [ref=f1e1049]:
                          - generic [ref=f1e1050]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f1e1052]:
                          - generic [ref=f1e1053]: Confirmed
                        - cell [ref=f1e1060]:
                          - button [ref=f1e1063]:
                            - generic [ref=f1e1064]: 
                  - generic [ref=f1e1066]:
                    - generic [ref=f1e1067]: 1 - 20 of 74
                    - navigation [ref=f1e1070]:
                      - generic [ref=f1e1071]:
                        - button [ref=f1e1072] [cursor=pointer]: "1"
                        - button [ref=f1e1073] [cursor=pointer]: "2"
                        - button [ref=f1e1074] [cursor=pointer]: "3"
                        - button [ref=f1e1075] [cursor=pointer]: "4"
                      - button [ref=f1e1077] [cursor=pointer]:
                        - generic [aria-hidden] [ref=f1e1078]: 
              - generic [ref=f1e1080]:
                - generic [ref=f1e1081] [cursor=pointer]: Legal notice and Terms and conditions of use
                - generic [ref=f1e1082] [cursor=pointer]: Privacy policy
              - generic [ref=f1e1083]:
                - generic [ref=f1e1084]:
                  - generic [ref=f1e1085] [cursor=pointer]: 
                  - generic [ref=f1e1087]: 0 selected
                - generic [ref=f1e1090] [cursor=pointer]:
                  - generic [ref=f1e1092]: 
                  - generic [ref=f1e1093]: SELECT ALL
    - generic [ref=f1e1094]:
      - generic [ref=f1e1098]:
        - generic [ref=f1e1099]: New version OVAC 8.8
        - generic [ref=f1e1100]:
          - generic [ref=f1e1101]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
          - generic [ref=f1e1102]: Review upgrades
      - button [ref=f1e1108] [cursor=pointer]
  - dialog [ref=f1e1112]:
    - generic [ref=f1e1113]:
      - button "Close panel" [ref=f1e1115] [cursor=pointer]:
        - generic [aria-hidden] [ref=f1e1116]: 
      - heading "New appointment" [level=1] [ref=f1e1118]
    - generic [ref=f1e1123]:
      - heading "Add appointment" [level=1] [ref=f1e1125]
      - generic [ref=f1e1126]:
        - generic [ref=f1e1128] [cursor=pointer]:
          - generic [ref=f1e1129]: 
          - generic [ref=f1e1133]: Procedures
        - generic [ref=f1e1139]:
          - generic [ref=f1e1140] [cursor=pointer]:
            - generic [ref=f1e1141]: "2"
            - generic [ref=f1e1146]:
              - generic [ref=f1e1147]: Date and time
              - generic [ref=f1e1148]:
                - button "Help" [ref=f1e1150]:
                  - generic [ref=f1e1151]: 
                - button "Continue " [ref=f1e1155]:
                  - generic [ref=f1e1156]:
                    - text: Continue
                    - generic [ref=f1e1157]: 
          - generic [ref=f1e1163]:
            - generic [ref=f1e1165]:
              - generic [ref=f1e1168]:
                - generic [ref=f1e1169]: Assigned agent
                - generic [ref=f1e1170]:
                  - combobox "Assigned agent" [ref=f1e1171]: Automatically assigned
                  - button "Open" [ref=f1e1173] [cursor=pointer]
              - generic [ref=f1e1177]:
                - generic [ref=f1e1181]:
                  - generic [ref=f1e1182] [cursor=pointer]:
                    - generic [ref=f1e1183]: Appointment
                    - combobox "Campo de texto": Appointment
                  - group [aria-hidden]
                - generic [ref=f1e1187]:
                  - textbox "Day" [disabled] [ref=f1e1188]:
                    - /placeholder: ""
                    - text: 08/12/2026
                  - generic [ref=f1e1189]: Day
                  - group [aria-hidden]
                  - generic [aria-hidden] [ref=f1e1191]: 
                - generic [ref=f1e1195]:
                  - textbox "hours" [disabled] [ref=f1e1196]:
                    - /placeholder: ""
                    - text: 21:15 - 21:30
                  - generic [ref=f1e1197]: hours
                  - group [aria-hidden]
                  - generic [aria-hidden] [ref=f1e1199]: 
            - generic [ref=f1e1202]:
              - generic [ref=f1e1205]:
                - generic [ref=f1e1206]:
                  - button "" [disabled] [ref=f1e1207]
                  - button "December 2026" [disabled] [ref=f1e1209]
                  - button "" [ref=f1e1210] [cursor=pointer]
                - generic [ref=f1e1216]:
                  - button "December 1, 2026" [disabled] [ref=f1e1217]:
                    - generic "December 1, 2026" [ref=f1e1218]: "1"
                  - button "December 2, 2026" [disabled] [ref=f1e1219]:
                    - generic "December 2, 2026" [ref=f1e1220]: "2"
                  - button "December 3, 2026" [disabled] [ref=f1e1221]:
                    - generic "December 3, 2026" [ref=f1e1222]: "3"
                  - button "December 4, 2026" [disabled] [ref=f1e1223]:
                    - generic "December 4, 2026" [ref=f1e1224]: "4"
                  - button "December 5, 2026" [disabled] [ref=f1e1225]:
                    - generic "December 5, 2026" [ref=f1e1226]: "5"
                  - button "December 6, 2026" [disabled] [ref=f1e1227]:
                    - generic "December 6, 2026" [ref=f1e1228]: "6"
                  - button "December 7, 2026" [disabled] [ref=f1e1229]:
                    - generic "December 7, 2026" [ref=f1e1230]: "7"
                  - button "December 8, 2026" [ref=f1e1231] [cursor=pointer]:
                    - generic "December 8, 2026" [ref=f1e1232]: "8"
                  - button "December 9, 2026" [ref=f1e1233] [cursor=pointer]:
                    - generic "December 9, 2026" [ref=f1e1234]: "9"
                  - button "December 10, 2026" [ref=f1e1235] [cursor=pointer]:
                    - generic "December 10, 2026" [ref=f1e1236]: "10"
                  - button "December 11, 2026" [disabled] [ref=f1e1237]:
                    - generic "December 11, 2026" [ref=f1e1238]: "11"
                  - button "December 12, 2026" [disabled] [ref=f1e1239]:
                    - generic "December 12, 2026" [ref=f1e1240]: "12"
                  - button "December 13, 2026" [disabled] [ref=f1e1241]:
                    - generic "December 13, 2026" [ref=f1e1242]: "13"
                  - button "December 14, 2026" [disabled] [ref=f1e1243]:
                    - generic "December 14, 2026" [ref=f1e1244]: "14"
                  - button "December 15, 2026" [disabled] [ref=f1e1245]:
                    - generic "December 15, 2026" [ref=f1e1246]: "15"
                  - button "December 16, 2026" [disabled] [ref=f1e1247]:
                    - generic "December 16, 2026" [ref=f1e1248]: "16"
                  - button "December 17, 2026" [disabled] [ref=f1e1249]:
                    - generic "December 17, 2026" [ref=f1e1250]: "17"
                  - button "December 18, 2026" [disabled] [ref=f1e1251]:
                    - generic "December 18, 2026" [ref=f1e1252]: "18"
                  - button "December 19, 2026" [disabled] [ref=f1e1253]:
                    - generic "December 19, 2026" [ref=f1e1254]: "19"
                  - button "December 20, 2026" [disabled] [ref=f1e1255]:
                    - generic "December 20, 2026" [ref=f1e1256]: "20"
                  - button "December 21, 2026" [disabled] [ref=f1e1257]:
                    - generic "December 21, 2026" [ref=f1e1258]: "21"
                  - button "December 22, 2026" [disabled] [ref=f1e1259]:
                    - generic "December 22, 2026" [ref=f1e1260]: "22"
                  - button "December 23, 2026" [disabled] [ref=f1e1261]:
                    - generic "December 23, 2026" [ref=f1e1262]: "23"
                  - button "December 24, 2026" [disabled] [ref=f1e1263]:
                    - generic "December 24, 2026" [ref=f1e1264]: "24"
                  - button "December 25, 2026" [disabled] [ref=f1e1265]:
                    - generic "December 25, 2026" [ref=f1e1266]: "25"
                  - button "December 26, 2026" [disabled] [ref=f1e1267]:
                    - generic "December 26, 2026" [ref=f1e1268]: "26"
                  - button "December 27, 2026" [disabled] [ref=f1e1269]:
                    - generic "December 27, 2026" [ref=f1e1270]: "27"
                  - button "December 28, 2026" [disabled] [ref=f1e1271]:
                    - generic "December 28, 2026" [ref=f1e1272]: "28"
                  - button "December 29, 2026" [disabled] [ref=f1e1273]:
                    - generic "December 29, 2026" [ref=f1e1274]: "29"
                  - button "December 30, 2026" [disabled] [ref=f1e1275]:
                    - generic "December 30, 2026" [ref=f1e1276]: "30"
                  - button "December 31, 2026" [disabled] [ref=f1e1277]:
                    - generic "December 31, 2026" [ref=f1e1278]: "31"
              - generic [ref=f1e1283]:
                - button "21:15 - 21:30" [pressed] [ref=f1e1285] [cursor=pointer]
                - button "21:30 - 21:45" [ref=f1e1287] [cursor=pointer]
                - button "21:45 - 22:00" [ref=f1e1289] [cursor=pointer]
                - button "22:00 - 22:15" [ref=f1e1291] [cursor=pointer]
                - button "22:15 - 22:30" [ref=f1e1293] [cursor=pointer]
        - generic [ref=f1e1297]:
          - generic [ref=f1e1298]: "3"
          - generic [ref=f1e1301]: Personal details
```

# Test source

```ts
  2375 |       const firstTypeOption = listbox.locator('[role="option"], li').first();
  2376 |       await firstTypeOption.click();
  2377 |       await this.page.keyboard.press('Escape');
  2378 |       await this.page.waitForTimeout(300);
  2379 | 
  2380 |       const applyBtn = filterDialog.getByRole('button', { name: /^Apply$|^Aplicar$|^Save$|^Guardar$/i }).first();
  2381 |       if (await applyBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  2382 |         await applyBtn.click();
  2383 |       } else {
  2384 |         await this.page.keyboard.press('Escape');
  2385 |       }
  2386 |       await this.page.waitForTimeout(1000);
  2387 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
  2388 |     });
  2389 |   }
  2390 | 
  2391 |   /**
  2392 |    * Verifies that Entities filter is available when linked to multiple entities and filters appointments cleanly (OVAC-5162).
  2393 |    */
  2394 |   async verifyEntitiesFilterWithMultipleEntities() {
  2395 |     await test.step('Verify Entities filter in Appointments drawer displays linked entities and applies filter', async () => {
  2396 |       await this.dismissToastOrModal();
  2397 |       const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
  2398 |       await eqBtn.waitFor({ state: 'visible', timeout: 10000 });
  2399 |       await eqBtn.click();
  2400 |       await this.page.waitForTimeout(500);
  2401 | 
  2402 |       const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
  2403 |       await expect(filterDialog).toBeVisible({ timeout: 10000 });
  2404 | 
  2405 |       const entitiesCombo = filterDialog.getByRole('combobox', { name: /Entities|Entidades/i }).first();
  2406 |       await expect(entitiesCombo).toBeVisible({ timeout: 5000 });
  2407 |       await entitiesCombo.evaluate((el: HTMLElement) => el.click());
  2408 |       await this.page.waitForTimeout(400);
  2409 | 
  2410 |       const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
  2411 |       await expect(listbox).toBeVisible({ timeout: 5000 });
  2412 |       const options = listbox.locator('[role="option"], li');
  2413 |       expect(await options.count()).toBeGreaterThan(1);
  2414 | 
  2415 |       // Select Grupo Castelar option and close
  2416 |       const targetOption = options.filter({ hasText: /Grupo Castelar/i }).first();
  2417 |       await targetOption.click();
  2418 |       await this.page.keyboard.press('Escape');
  2419 |       await this.page.waitForTimeout(300);
  2420 | 
  2421 |       const applyBtn = filterDialog.getByRole('button', { name: /^Apply$|^Aplicar$|^Save$|^Guardar$/i }).first();
  2422 |       if (await applyBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  2423 |         await applyBtn.click();
  2424 |       } else {
  2425 |         await this.page.keyboard.press('Escape');
  2426 |       }
  2427 |       await this.page.waitForTimeout(1000);
  2428 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
  2429 |     });
  2430 |   }
  2431 | 
  2432 |   private async advanceNewAppointmentWizardToStep3(procedureTitle: string) {
  2433 |     const drawer = await this.openNewAppointmentDrawer();
  2434 | 
  2435 |     // Step 1: Select procedure
  2436 |     const addProc = drawer.getByText(/Add procedure|Añadir trámite/i).first();
  2437 |     await addProc.waitFor({ state: 'visible', timeout: 5000 });
  2438 |     await addProc.evaluate(el => (el as HTMLElement).click());
  2439 |     await this.page.waitForTimeout(800);
  2440 | 
  2441 |     const procModal = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ has: this.page.locator('table') }).first();
  2442 |     await procModal.waitFor({ state: 'visible', timeout: 5000 });
  2443 |     const procSearch = procModal.getByPlaceholder(/Search for procedures|Buscar/i);
  2444 |     if (await procSearch.isVisible({ timeout: 2000 }).catch(() => false)) {
  2445 |       await procSearch.fill(procedureTitle);
  2446 |       await this.page.waitForTimeout(800);
  2447 |     }
  2448 |     const firstRow = procModal.locator('table tbody tr').first();
  2449 |     await firstRow.waitFor({ state: 'visible', timeout: 5000 });
  2450 |     await firstRow.locator('input[type="checkbox"]').first().evaluate(el => (el as HTMLElement).click());
  2451 |     await procModal.getByRole('button', { name: /Continue|Continuar/i }).first().evaluate(el => (el as HTMLElement).click());
  2452 |     await this.page.waitForTimeout(800);
  2453 | 
  2454 |     const continueStep1 = drawer.getByRole('button', { name: /Continue|Continuar/i }).first();
  2455 |     if (await continueStep1.isVisible({ timeout: 2000 }).catch(() => false)) {
  2456 |       await continueStep1.evaluate(el => (el as HTMLElement).click());
  2457 |       await this.page.waitForTimeout(800);
  2458 |     }
  2459 | 
  2460 |     // Step 2: Select first available day AND first available time slot
  2461 |     const enabledDay = drawer.locator('button:not([disabled])').filter({ hasText: /^\d{1,2}$/ }).first();
  2462 |     if (await enabledDay.isVisible({ timeout: 3000 }).catch(() => false)) {
  2463 |       await enabledDay.evaluate(el => (el as HTMLElement).click());
  2464 |       await this.page.waitForTimeout(800);
  2465 |     }
  2466 |     const timeSlot = drawer.locator('button:not([disabled])').filter({ hasText: /\d{1,2}:\d{2}\s*-/ }).first();
  2467 |     if (await timeSlot.isVisible({ timeout: 3000 }).catch(() => false)) {
  2468 |       await timeSlot.evaluate(el => (el as HTMLElement).click());
  2469 |       await this.page.waitForTimeout(500);
  2470 |     }
  2471 |     await drawer.getByRole('button', { name: /Continue|Continuar/i }).first().evaluate(el => (el as HTMLElement).click());
  2472 |     await this.page.waitForTimeout(1000);
  2473 | 
  2474 |     const nameInput = drawer.locator('#appointment-kiosk-participant-name').or(drawer.getByRole('textbox', { name: /^Name|^Nombre/i })).first();
> 2475 |     await nameInput.waitFor({ state: 'visible', timeout: 10000 });
       |                     ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  2476 |     return { drawer, nameInput };
  2477 |   }
  2478 | 
  2479 |   /**
  2480 |    * Attempts to advance from Step 3 (Personal details / Add participant) without populating required fields and verifies errors (OVAC-5260).
  2481 |    */
  2482 |   async verifyAddParticipantRequiredFieldsValidation(procedureTitle: string = 'Prueba iñaki') {
  2483 |     await test.step('Verify participant required fields validation in Appointment creation Step 3', async () => {
  2484 |       const { drawer, nameInput } = await this.advanceNewAppointmentWizardToStep3(procedureTitle);
  2485 |       await nameInput.fill('');
  2486 | 
  2487 |       const submitBtn = drawer.getByRole('button', { name: /Save|Continue|Guardar|Continuar/i }).first();
  2488 |       await submitBtn.evaluate(el => (el as HTMLElement).click());
  2489 |       await this.page.waitForTimeout(600);
  2490 | 
  2491 |       const errorMessages = drawer.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error"], [role="alert"]')
  2492 |         .filter({ hasText: /required|obligatorio|requerido/i });
  2493 |       await expect(errorMessages.first()).toBeVisible({ timeout: 10000 });
  2494 |       expect(await errorMessages.count()).toBeGreaterThanOrEqual(2);
  2495 |       await expect(nameInput).toBeVisible();
  2496 | 
  2497 |       await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
  2498 |     });
  2499 |   }
  2500 | 
  2501 |   /**
  2502 |    * Attempts to submit participant with invalid Telephone number on Step 3 and verifies phone validation error (OVAC-5259).
  2503 |    */
  2504 |   async verifyAddParticipantInvalidPhoneValidation(procedureTitle: string = 'Prueba iñaki') {
  2505 |     await test.step('Verify invalid Telephone number validation in Step 3', async () => {
  2506 |       const { drawer, nameInput } = await this.advanceNewAppointmentWizardToStep3(procedureTitle);
  2507 | 
  2508 |       await nameInput.fill('PhoneTest');
  2509 |       const surnameInput = drawer.getByRole('textbox', { name: /Surnames|Surname|Apellidos/i }).first();
  2510 |       if (await surnameInput.isVisible({ timeout: 2000 }).catch(() => false)) {
  2511 |         await surnameInput.fill('Validator');
  2512 |       }
  2513 |       const emailInput = drawer.locator('input[type="email"], input[name*="email" i]').or(drawer.getByRole('textbox', { name: /Email|Correo/i })).first();
  2514 |       if (await emailInput.isVisible({ timeout: 2000 }).catch(() => false)) {
  2515 |         await emailInput.fill(`phone.invalid.${Date.now()}@councilbox.com`);
  2516 |       }
  2517 | 
  2518 |       const phoneInput = drawer.locator('input[type="tel"], input[name*="phone" i], input[id*="phone" i]')
  2519 |         .or(drawer.getByRole('textbox', { name: /Phone|Telephone|Móvil|Teléfono/i }))
  2520 |         .first();
  2521 |       await phoneInput.waitFor({ state: 'visible', timeout: 5000 });
  2522 |       await phoneInput.fill('abc');
  2523 | 
  2524 |       const submitBtn = drawer.getByRole('button', { name: /Save|Continue|Guardar|Continuar/i }).first();
  2525 |       await submitBtn.evaluate(el => (el as HTMLElement).click());
  2526 |       await this.page.waitForTimeout(600);
  2527 | 
  2528 |       const phoneError = drawer.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [role="alert"]')
  2529 |         .filter({ hasText: /phone|teléfono|format|formato|invalid|inválido|valid|number|número/i })
  2530 |         .first();
  2531 |       await expect(phoneError).toBeVisible({ timeout: 10000 });
  2532 |       await expect(nameInput).toBeVisible();
  2533 | 
  2534 |       await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
  2535 |     });
  2536 |   }
  2537 | 
  2538 |   /**
  2539 |    * Opens Participants drawer for an appointment, edits an existing participant's name, saves, and verifies update (OVAC-5288).
  2540 |    */
  2541 |   async editParticipantInAppointment(appointmentId: number | string, updatedFirstName: string) {
  2542 |     await test.step(`Edit participant on appointment ${appointmentId} to "${updatedFirstName}"`, async () => {
  2543 |       await this.dismissToastOrModal();
  2544 |       const row = await this.getAppointmentRow(appointmentId);
  2545 |       const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2546 |       await menuBtn.click();
  2547 |       await this.page.waitForTimeout(400);
  2548 | 
  2549 |       await this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2550 |         .getByText(/^Participants$|^Participantes$/i)
  2551 |         .first()
  2552 |         .click();
  2553 |       await this.page.waitForTimeout(800);
  2554 | 
  2555 |       const drawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').first();
  2556 |       await expect(drawer).toBeVisible({ timeout: 10000 });
  2557 | 
  2558 |       const attendeeMenuBtn = drawer.locator('tbody tr td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2559 |       await attendeeMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
  2560 |       await attendeeMenuBtn.click();
  2561 |       await this.page.waitForTimeout(400);
  2562 | 
  2563 |       const editOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2564 |         .getByText(/^Edit$|^Editar$/i)
  2565 |         .first();
  2566 |       await editOpt.waitFor({ state: 'visible', timeout: 5000 });
  2567 |       await editOpt.click();
  2568 |       await this.page.waitForTimeout(600);
  2569 | 
  2570 |       const editDialog = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
  2571 |       const nameInput = editDialog.getByRole('textbox', { name: /^Name$|^Nombre$/i }).first();
  2572 |       await nameInput.waitFor({ state: 'visible', timeout: 5000 });
  2573 |       await nameInput.clear();
  2574 |       await nameInput.fill(updatedFirstName);
  2575 | 
```