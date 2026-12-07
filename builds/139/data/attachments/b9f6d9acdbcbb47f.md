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
                        - cell [ref=f2e236]: "68342"
                        - cell [ref=f2e237]
                        - cell [ref=f2e238]: 11121112683422026a7855
                        - cell [ref=f2e239]:
                          - button [ref=f2e241]: "0"
                        - cell [ref=f2e242]:
                          - generic [ref=f2e243]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e245]:
                          - generic [ref=f2e246]: Confirmed
                        - cell [ref=f2e253]:
                          - button [ref=f2e256]:
                            - generic [ref=f2e257]: 
                      - row [ref=f2e259] [cursor=pointer]:
                        - cell [ref=f2e260]:
                          - checkbox [ref=f2e265]
                        - cell [ref=f2e268]:
                          - generic [ref=f2e269]:
                            - generic [ref=f2e270]: 
                            - generic [ref=f2e273]:
                              - generic [ref=f2e274]: 11/12/2026
                              - generic [ref=f2e275]: 18:15
                        - cell [ref=f2e276]: "68385"
                        - cell [ref=f2e277]
                        - cell [ref=f2e278]: 1112111268385202602daa
                        - cell [ref=f2e279]:
                          - button [ref=f2e281]: "0"
                        - cell [ref=f2e282]:
                          - generic [ref=f2e283]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e285]:
                          - generic [ref=f2e286]: Confirmed
                        - cell [ref=f2e293]:
                          - button [ref=f2e296]:
                            - generic [ref=f2e297]: 
                      - row [ref=f2e299] [cursor=pointer]:
                        - cell [ref=f2e300]:
                          - checkbox [ref=f2e305]
                        - cell [ref=f2e308]:
                          - generic [ref=f2e309]:
                            - generic [ref=f2e310]: 
                            - generic [ref=f2e313]:
                              - generic [ref=f2e314]: 11/12/2026
                              - generic [ref=f2e315]: 17:30
                        - cell [ref=f2e316]: "68364"
                        - cell [ref=f2e317]
                        - cell [ref=f2e318]: 111211126836420264f301
                        - cell [ref=f2e319]:
                          - button [ref=f2e321]: "0"
                        - cell [ref=f2e322]:
                          - generic [ref=f2e323]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e325]:
                          - generic [ref=f2e326]: Confirmed
                        - cell [ref=f2e333]:
                          - button [ref=f2e336]:
                            - generic [ref=f2e337]: 
                      - row [ref=f2e339] [cursor=pointer]:
                        - cell [ref=f2e340]:
                          - checkbox [ref=f2e345]
                        - cell [ref=f2e348]:
                          - generic [ref=f2e349]:
                            - generic [ref=f2e350]: 
                            - generic [ref=f2e353]:
                              - generic [ref=f2e354]: 10/12/2026
                              - generic [ref=f2e355]: 10:45
                        - cell [ref=f2e356]: "68383"
                        - cell [ref=f2e357]
                        - cell [ref=f2e358]: 11121112683832026b1b47
                        - cell [ref=f2e359]:
                          - button [ref=f2e361]: "0"
                        - cell [ref=f2e362]:
                          - generic [ref=f2e363]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e365]:
                          - generic [ref=f2e366]: Confirmed
                        - cell [ref=f2e373]:
                          - button [ref=f2e376]:
                            - generic [ref=f2e377]: 
                      - row [ref=f2e379] [cursor=pointer]:
                        - cell [ref=f2e380]:
                          - checkbox [ref=f2e385]
                        - cell [ref=f2e388]:
                          - generic [ref=f2e389]:
                            - generic [ref=f2e390]: 
                            - generic [ref=f2e393]:
                              - generic [ref=f2e394]: 10/12/2026
                              - generic [ref=f2e395]: 08:15
                        - cell [ref=f2e396]: "68415"
                        - cell [ref=f2e397]
                        - cell [ref=f2e398]: "-"
                        - cell [ref=f2e399]:
                          - button [ref=f2e401]: "0"
                        - cell [ref=f2e402]:
                          - generic [ref=f2e403]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e405]:
                          - generic [ref=f2e406]: Confirmed
                        - cell [ref=f2e413]:
                          - button [ref=f2e416]:
                            - generic [ref=f2e417]: 
                      - row [ref=f2e419] [cursor=pointer]:
                        - cell [ref=f2e420]:
                          - checkbox [ref=f2e425]
                        - cell [ref=f2e428]:
                          - generic [ref=f2e429]:
                            - generic [ref=f2e430]: 
                            - generic [ref=f2e433]:
                              - generic [ref=f2e434]: 08/12/2026
                              - generic [ref=f2e435]: 18:15
                        - cell [ref=f2e436]: "68411"
                        - cell [ref=f2e437]
                        - cell [ref=f2e438]: 111211126841120265a386
                        - cell [ref=f2e439]:
                          - button [ref=f2e441]: "0"
                        - cell [ref=f2e442]:
                          - generic [ref=f2e443]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e445]:
                          - generic [ref=f2e446]: Confirmed
                        - cell [ref=f2e453]:
                          - button [ref=f2e456]:
                            - generic [ref=f2e457]: 
                      - row [ref=f2e459] [cursor=pointer]:
                        - cell [ref=f2e460]:
                          - checkbox [ref=f2e465]
                        - cell [ref=f2e468]:
                          - generic [ref=f2e469]:
                            - generic [ref=f2e470]: 
                            - generic [ref=f2e473]:
                              - generic [ref=f2e474]: 08/12/2026
                              - generic [ref=f2e475]: 10:00
                            - generic [ref=f2e476]: 
                        - cell [ref=f2e479]: "68577"
                        - cell [ref=f2e480]
                        - cell [ref=f2e481]: 1112111268577202671bf6
                        - cell [ref=f2e482]:
                          - button [ref=f2e484]: "1"
                        - cell [ref=f2e485]:
                          - generic [ref=f2e486]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e488]:
                          - generic [ref=f2e489]: Confirmed
                        - cell [ref=f2e496]:
                          - button [ref=f2e499]:
                            - generic [ref=f2e500]: 
                      - row [ref=f2e502] [cursor=pointer]:
                        - cell [ref=f2e503]:
                          - checkbox [ref=f2e508]
                        - cell [ref=f2e511]:
                          - generic [ref=f2e512]:
                            - generic [ref=f2e513]: 
                            - generic [ref=f2e516]:
                              - generic [ref=f2e517]: 08/12/2026
                              - generic [ref=f2e518]: 10:00
                            - generic [ref=f2e519]: 
                        - cell [ref=f2e522]: "68576"
                        - cell [ref=f2e523]
                        - cell [ref=f2e524]: 11121112685762026292ed
                        - cell [ref=f2e525]:
                          - button [ref=f2e527]: "1"
                        - cell [ref=f2e528]:
                          - generic [ref=f2e529]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e531]:
                          - generic [ref=f2e532]: Confirmed
                        - cell [ref=f2e539]:
                          - button [ref=f2e542]:
                            - generic [ref=f2e543]: 
                      - row [ref=f2e545] [cursor=pointer]:
                        - cell [ref=f2e546]:
                          - checkbox [ref=f2e551]
                        - cell [ref=f2e554]:
                          - generic [ref=f2e555]:
                            - generic [ref=f2e556]: 
                            - generic [ref=f2e559]:
                              - generic [ref=f2e560]: 08/12/2026
                              - generic [ref=f2e561]: 10:00
                            - generic [ref=f2e562]: 
                        - cell [ref=f2e565]: "68575"
                        - cell [ref=f2e566]
                        - cell [ref=f2e567]: "1112111268575202636e05"
                        - cell [ref=f2e568]:
                          - button [ref=f2e570]: "1"
                        - cell [ref=f2e571]:
                          - generic [ref=f2e572]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e574]:
                          - generic [ref=f2e575]: Confirmed
                        - cell [ref=f2e582]:
                          - button [ref=f2e585]:
                            - generic [ref=f2e586]: 
                      - row [ref=f2e588] [cursor=pointer]:
                        - cell [ref=f2e589]:
                          - checkbox [ref=f2e594]
                        - cell [ref=f2e597]:
                          - generic [ref=f2e598]:
                            - generic [ref=f2e599]: 
                            - generic [ref=f2e602]:
                              - generic [ref=f2e603]: 08/12/2026
                              - generic [ref=f2e604]: 10:00
                            - generic [ref=f2e605]: 
                        - cell [ref=f2e608]: "68571"
                        - cell [ref=f2e609]
                        - cell [ref=f2e610]: 1112111268571202655ffd
                        - cell [ref=f2e611]:
                          - button [ref=f2e613]: "1"
                        - cell [ref=f2e614]:
                          - generic [ref=f2e615]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e617]:
                          - generic [ref=f2e618]: Confirmed
                        - cell [ref=f2e625]:
                          - button [ref=f2e628]:
                            - generic [ref=f2e629]: 
                      - row [ref=f2e631] [cursor=pointer]:
                        - cell [ref=f2e632]:
                          - checkbox [ref=f2e637]
                        - cell [ref=f2e640]:
                          - generic [ref=f2e641]:
                            - generic [ref=f2e642]: 
                            - generic [ref=f2e645]:
                              - generic [ref=f2e646]: 08/12/2026
                              - generic [ref=f2e647]: 10:00
                            - generic [ref=f2e648]: 
                        - cell [ref=f2e651]: "68581"
                        - cell [ref=f2e652]
                        - cell [ref=f2e653]: 111211126858120265b385
                        - cell [ref=f2e654]:
                          - button [ref=f2e656]: "1"
                        - cell [ref=f2e657]:
                          - generic [ref=f2e658]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e660]:
                          - generic [ref=f2e661]: Confirmed
                        - cell [ref=f2e668]:
                          - button [ref=f2e671]:
                            - generic [ref=f2e672]: 
                      - row [ref=f2e674] [cursor=pointer]:
                        - cell [ref=f2e675]:
                          - checkbox [ref=f2e680]
                        - cell [ref=f2e683]:
                          - generic [ref=f2e684]:
                            - generic [ref=f2e685]: 
                            - generic [ref=f2e688]:
                              - generic [ref=f2e689]: 08/12/2026
                              - generic [ref=f2e690]: 10:00
                            - generic [ref=f2e691]: 
                        - cell [ref=f2e694]: "68580"
                        - cell [ref=f2e695]
                        - cell [ref=f2e696]: "1112111268580202660305"
                        - cell [ref=f2e697]:
                          - button [ref=f2e699]: "1"
                        - cell [ref=f2e700]:
                          - generic [ref=f2e701]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e703]:
                          - generic [ref=f2e704]: Confirmed
                        - cell [ref=f2e711]:
                          - button [ref=f2e714]:
                            - generic [ref=f2e715]: 
                      - row [ref=f2e717] [cursor=pointer]:
                        - cell [ref=f2e718]:
                          - checkbox [ref=f2e723]
                        - cell [ref=f2e726]:
                          - generic [ref=f2e727]:
                            - generic [ref=f2e728]: 
                            - generic [ref=f2e731]:
                              - generic [ref=f2e732]: 08/12/2026
                              - generic [ref=f2e733]: 10:00
                            - generic [ref=f2e734]: 
                        - cell [ref=f2e737]: "68579"
                        - cell [ref=f2e738]
                        - cell [ref=f2e739]: 11121112685792026cc19c
                        - cell [ref=f2e740]:
                          - button [ref=f2e742]: "1"
                        - cell [ref=f2e743]:
                          - generic [ref=f2e744]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e746]:
                          - generic [ref=f2e747]: Confirmed
                        - cell [ref=f2e754]:
                          - button [ref=f2e757]:
                            - generic [ref=f2e758]: 
                      - row [ref=f2e760] [cursor=pointer]:
                        - cell [ref=f2e761]:
                          - checkbox [ref=f2e766]
                        - cell [ref=f2e769]:
                          - generic [ref=f2e770]:
                            - generic [ref=f2e771]: 
                            - generic [ref=f2e774]:
                              - generic [ref=f2e775]: 08/12/2026
                              - generic [ref=f2e776]: 10:00
                            - generic [ref=f2e777]: 
                        - cell [ref=f2e780]: "68578"
                        - cell [ref=f2e781]
                        - cell [ref=f2e782]: 11121112685782026ea431
                        - cell [ref=f2e783]:
                          - button [ref=f2e785]: "1"
                        - cell [ref=f2e786]:
                          - generic [ref=f2e787]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e789]:
                          - generic [ref=f2e790]: Confirmed
                        - cell [ref=f2e797]:
                          - button [ref=f2e800]:
                            - generic [ref=f2e801]: 
                      - row [ref=f2e803] [cursor=pointer]:
                        - cell [ref=f2e804]:
                          - checkbox [ref=f2e809]
                        - cell [ref=f2e812]:
                          - generic [ref=f2e813]:
                            - generic [ref=f2e814]: 
                            - generic [ref=f2e817]:
                              - generic [ref=f2e818]: 07/12/2026
                              - generic [ref=f2e819]: 20:00
                            - generic [ref=f2e820]:
                              - generic [ref=f2e821]: 
                              - generic [ref=f2e823]: 
                        - cell [ref=f2e825]: "68573"
                        - cell [ref=f2e826]
                        - cell [ref=f2e827]: 11121112685732026c48c4
                        - cell [ref=f2e828]:
                          - button [ref=f2e830]: "1"
                        - cell [ref=f2e831]:
                          - generic [ref=f2e832]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e834]:
                          - generic [ref=f2e835]: Confirmed
                        - cell [ref=f2e842]:
                          - button [ref=f2e845]:
                            - generic [ref=f2e846]: 
                      - row [ref=f2e848] [cursor=pointer]:
                        - cell [ref=f2e849]:
                          - checkbox [ref=f2e854]
                        - cell [ref=f2e857]:
                          - generic [ref=f2e858]:
                            - generic [ref=f2e859]: 
                            - generic [ref=f2e862]:
                              - generic [ref=f2e863]: 07/12/2026
                              - generic [ref=f2e864]: 16:45
                            - generic [ref=f2e865]: 
                        - cell [ref=f2e868]: "68363"
                        - cell [ref=f2e869]
                        - cell [ref=f2e870]: 111211126836320267c6d2
                        - cell [ref=f2e871]:
                          - button [ref=f2e873]: "0"
                        - cell [ref=f2e874]:
                          - generic [ref=f2e875]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e877]:
                          - generic [ref=f2e878]: Confirmed
                        - cell [ref=f2e885]:
                          - button [ref=f2e888]:
                            - generic [ref=f2e889]: 
                      - row [ref=f2e891] [cursor=pointer]:
                        - cell [ref=f2e892]:
                          - checkbox [ref=f2e897]
                        - cell [ref=f2e900]:
                          - generic [ref=f2e901]:
                            - generic [ref=f2e902]: 
                            - generic [ref=f2e905]:
                              - generic [ref=f2e906]: 07/12/2026
                              - generic [ref=f2e907]: 13:00
                            - generic [ref=f2e908]: 
                        - cell [ref=f2e911]: "68341"
                        - cell [ref=f2e912]
                        - cell [ref=f2e913]: 11121112683412026a8d39
                        - cell [ref=f2e914]:
                          - button [ref=f2e916]: "0"
                        - cell [ref=f2e917]:
                          - generic [ref=f2e918]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e920]:
                          - generic [ref=f2e921]: Confirmed
                        - cell [ref=f2e928]:
                          - button [ref=f2e931]:
                            - generic [ref=f2e932]: 
                      - row [ref=f2e934] [cursor=pointer]:
                        - cell [ref=f2e935]:
                          - checkbox [ref=f2e940]
                        - cell [ref=f2e943]:
                          - generic [ref=f2e944]:
                            - generic [ref=f2e945]: 
                            - generic [ref=f2e948]:
                              - generic [ref=f2e949]: 07/12/2026
                              - generic [ref=f2e950]: 13:00
                            - generic [ref=f2e951]: 
                        - cell [ref=f2e954]: "68492"
                        - cell [ref=f2e955]
                        - cell [ref=f2e956]: 1112111268492202637ebe
                        - cell [ref=f2e957]:
                          - button [ref=f2e959]: "4"
                        - cell [ref=f2e960]:
                          - generic [ref=f2e961]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e963]:
                          - generic [ref=f2e964]: Confirmed
                        - cell [ref=f2e971]:
                          - button [ref=f2e974]:
                            - generic [ref=f2e975]: 
                      - row [ref=f2e977] [cursor=pointer]:
                        - cell [ref=f2e978]:
                          - checkbox [ref=f2e983]
                        - cell [ref=f2e986]:
                          - generic [ref=f2e987]:
                            - generic [ref=f2e988]: 
                            - generic [ref=f2e991]:
                              - generic [ref=f2e992]: 07/12/2026
                              - generic [ref=f2e993]: 09:00
                            - generic [ref=f2e994]:
                              - generic [ref=f2e995]: 
                              - generic [ref=f2e997]: 
                        - cell [ref=f2e999]: "68518"
                        - cell [ref=f2e1000]
                        - cell [ref=f2e1001]: 11121112685182026e0b0a
                        - cell [ref=f2e1002]:
                          - button [ref=f2e1004]: "2"
                        - cell [ref=f2e1005]:
                          - generic [ref=f2e1006]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e1008]:
                          - generic [ref=f2e1009]: Confirmed
                        - cell [ref=f2e1016]:
                          - button [ref=f2e1019]:
                            - generic [ref=f2e1020]: 
                      - row [ref=f2e1022] [cursor=pointer]:
                        - cell [ref=f2e1023]:
                          - checkbox [ref=f2e1028]
                        - cell [ref=f2e1031]:
                          - generic [ref=f2e1032]:
                            - generic [ref=f2e1033]: 
                            - generic [ref=f2e1036]:
                              - generic [ref=f2e1037]: 07/12/2026
                              - generic [ref=f2e1038]: 09:00
                            - generic [ref=f2e1039]:
                              - generic [ref=f2e1040]: 
                              - generic [ref=f2e1042]: 
                        - cell [ref=f2e1044]: "68524"
                        - cell [ref=f2e1045]
                        - cell [ref=f2e1046]: 111211126852420262aa08
                        - cell [ref=f2e1047]:
                          - button [ref=f2e1049]: "1"
                        - cell [ref=f2e1050]:
                          - generic [ref=f2e1051]: Grupo Castelar Servicios Legales y Financieros S.A
                        - cell [ref=f2e1053]:
                          - generic [ref=f2e1054]: Confirmed
                        - cell [ref=f2e1061]:
                          - button [ref=f2e1064]:
                            - generic [ref=f2e1065]: 
                  - generic [ref=f2e1067]:
                    - generic [ref=f2e1068]: 1 - 20 of 31
                    - navigation [ref=f2e1071]:
                      - generic [ref=f2e1072]:
                        - button [ref=f2e1073] [cursor=pointer]: "1"
                        - button [ref=f2e1074] [cursor=pointer]: "2"
                      - button [ref=f2e1076] [cursor=pointer]:
                        - generic [aria-hidden] [ref=f2e1077]: 
              - generic [ref=f2e1079]:
                - generic [ref=f2e1080] [cursor=pointer]: Legal notice and Terms and conditions of use
                - generic [ref=f2e1081] [cursor=pointer]: Privacy policy
              - generic [ref=f2e1082]:
                - generic [ref=f2e1083]:
                  - generic [ref=f2e1084] [cursor=pointer]: 
                  - generic [ref=f2e1086]: 0 selected
                - generic [ref=f2e1089] [cursor=pointer]:
                  - generic [ref=f2e1091]: 
                  - generic [ref=f2e1092]: SELECT ALL
    - generic [ref=f2e1093]:
      - generic [ref=f2e1097]:
        - generic [ref=f2e1098]: New version OVAC 8.8
        - generic [ref=f2e1099]:
          - generic [ref=f2e1100]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
          - generic [ref=f2e1101]: Review upgrades
      - button [ref=f2e1107] [cursor=pointer]
  - dialog [ref=f2e1111]:
    - generic [ref=f2e1112]:
      - button "Close panel" [active] [ref=f2e1114] [cursor=pointer]:
        - generic [aria-hidden] [ref=f2e1115]: 
      - heading "Documents" [level=1] [ref=f2e1117]
    - generic [ref=f2e1119]:
      - generic [ref=f2e1123]:
        - generic [ref=f2e1130]:
          - generic [ref=f2e1131]: 
          - generic [ref=f2e1138]:
            - generic [ref=f2e1139]:
              - generic [ref=f2e1140]: Add documents
              - button "button" [ref=f2e1144] [cursor=pointer]:
                - generic [ref=f2e1145]: 
            - generic [ref=f2e1148]:
              - generic [ref=f2e1149]:
                - generic [ref=f2e1150]:
                  - generic [ref=f2e1151]: 
                  - generic [ref=f2e1152]: "0"
                - generic [ref=f2e1153]:
                  - generic [ref=f2e1154]: 
                  - generic [ref=f2e1155]: "0"
              - generic [ref=f2e1156]: Other
        - button "Actions" [ref=f2e1160] [cursor=pointer]:
          - generic [ref=f2e1161]: 
      - generic [ref=f2e1162]:
        - generic [ref=f2e1163]:
          - generic [ref=f2e1164] [cursor=pointer]: 
          - generic [ref=f2e1166]: 0 selected
        - generic "Select all" [ref=f2e1167]: 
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