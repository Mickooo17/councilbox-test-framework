# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify observations display in appointment Review tab @OVAC-5841 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:660:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: /Search|Buscar/i }).or(locator('input[placeholder="Search"], input[placeholder*="participant" i]')).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f6e2]:
  - generic [ref=f6e3]:
    - generic [ref=f6e4]:
      - button "" [ref=f6e5] [cursor=pointer]
      - generic [ref=f6e10]:
        - link [ref=f6e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Ekintzak" [ref=f6e13]:
            - generic [ref=f6e14]: 
            - generic [ref=f6e16]: Ekintzak
        - link [ref=f6e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Hitzorduak" [ref=f6e19]:
            - generic [ref=f6e20]: 
            - generic [ref=f6e22]: Hitzorduak
        - link [ref=f6e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Kudeaketak" [ref=f6e25]:
            - generic [ref=f6e26]: 
            - generic [ref=f6e28]: Kudeaketak
        - link [ref=f6e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Izapideak" [ref=f6e31]:
            - generic [ref=f6e32]: 
            - generic [ref=f6e34]: Izapideak
        - link [ref=f6e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Txantiloiak" [ref=f6e37]:
            - generic [ref=f6e38]: 
            - generic [ref=f6e40]: Txantiloiak
        - link [ref=f6e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Dokumentazioa" [ref=f6e43]:
            - generic [ref=f6e44]: 
            - generic [ref=f6e46]: Dokumentazioa
        - link [ref=f6e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entitateak" [ref=f6e49]:
            - generic [ref=f6e50]: 
            - generic [ref=f6e52]: Entitateak
        - link [ref=f6e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Erabiltzaileak" [ref=f6e55]:
            - generic [ref=f6e56]: 
            - generic [ref=f6e58]: Erabiltzaileak
      - generic [ref=f6e60]:
        - img "CBX white Logo" [ref=f6e61]
        - generic [ref=f6e62]: © 2026 v8.8.2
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
                - img "Logo Herritarren Arretarako Bulego Birtuala" [ref=f6e89]
                - generic [ref=f6e90]: 
      - generic [ref=f6e92]:
        - button "Actions" [ref=f6e95] [cursor=pointer]:
          - generic [ref=f6e96]: 
        - generic [ref=f6e98]:
          - tablist "Pestañas" [ref=f6e102]:
            - tab "Bideo bidezko hitzorduak" [selected] [ref=f6e103] [cursor=pointer]:
              - paragraph [ref=f6e105]: Bideo bidezko hitzorduak
            - tab "Aurrez aurreko hitzorduak" [ref=f6e106] [cursor=pointer]:
              - paragraph [ref=f6e108]: Aurrez aurreko hitzorduak
          - generic [ref=f6e110]:
            - generic [ref=f6e112]:
              - generic [ref=f6e113]:
                - generic [ref=f6e115]:
                  - generic [ref=f6e118]:
                    - generic [ref=f6e119] [cursor=pointer]:
                      - generic [ref=f6e121]:
                        - generic [ref=f6e122]: 
                        - generic [ref=f6e123]: Zerrenda ikuspegia
                      - combobox "Campo de texto": "[object Object]"
                    - group [aria-hidden]
                  - generic [ref=f6e129]:
                    - generic [ref=f6e130] [cursor=pointer]:
                      - generic [ref=f6e131]: Berretsi da, Abian, Txostenaren zain, Bukatuta, Etenaldian
                      - combobox "Egoera": Berretsi da, Abian, Txostenaren zain, Bukatuta, Etenaldian
                      - generic [ref=f6e132]: Egoera
                    - group [aria-hidden]
                  - generic [ref=f6e138]:
                    - generic [ref=f6e139] [cursor=pointer]:
                      - generic [ref=f6e140]: Aste honetan
                      - combobox "Aldia": Aste honetan
                      - generic [ref=f6e141]: Aldia
                    - group [aria-hidden]
                  - button "Botón" [ref=f6e145] [cursor=pointer]:
                    - generic [ref=f6e146]: 
                - generic [ref=f6e147]:
                  - generic [ref=f6e148]:
                    - paragraph [ref=f6e149]: Bilatu parte-hartzailearen edo espedientearen arabera
                    - generic [ref=f6e152]:
                      - button "Bilatu" [ref=f6e154] [cursor=pointer]:
                        - generic [ref=f6e155]: 
                      - textbox "Bilatu parte-hartzailearen edo espedientearen arabera" [ref=f6e156]:
                        - /placeholder: Bilatu
                  - button "Laguntza" [ref=f6e157] [cursor=pointer]:
                    - generic [ref=f6e158]: 
              - generic [ref=f6e166]:
                - table [ref=f6e167]:
                  - rowgroup [ref=f6e168]:
                    - row [ref=f6e169]:
                      - columnheader "Hautapena" [ref=f6e170]
                      - columnheader "Data Data " [ref=f6e172]:
                        - generic [ref=f6e173]: Data
                        - button "Data " [ref=f6e174] [cursor=pointer]:
                          - generic [ref=f6e175]: Data
                          - generic [ref=f6e176]: 
                      - columnheader "Erref. Erref. " [ref=f6e178]:
                        - generic [ref=f6e179]: Erref.
                        - button "Erref. " [ref=f6e180] [cursor=pointer]:
                          - generic [ref=f6e181]: Erref.
                          - generic [ref=f6e182]: 
                      - columnheader "Kanpoko identifikadorea Kanpoko identifikadorea " [ref=f6e184]:
                        - generic [ref=f6e185]: Kanpoko identifikadorea
                        - button "Kanpoko identifikadorea " [ref=f6e186] [cursor=pointer]:
                          - generic [ref=f6e187]: Kanpoko identifikadorea
                          - generic [ref=f6e188]: 
                      - columnheader "Espedientea Espedientea " [ref=f6e190]:
                        - generic [ref=f6e191]: Espedientea
                        - button "Espedientea " [ref=f6e192] [cursor=pointer]:
                          - generic [ref=f6e193]: Espedientea
                          - generic [ref=f6e194]: 
                      - columnheader "Dokumentuak" [ref=f6e196]
                      - columnheader "Entitatea Entitatea " [ref=f6e197]:
                        - generic [ref=f6e198]: Entitatea
                        - button "Entitatea " [ref=f6e199] [cursor=pointer]:
                          - generic [ref=f6e200]: Entitatea
                          - generic [ref=f6e201]: 
                      - columnheader "Egoera Egoera " [ref=f6e203]:
                        - generic [ref=f6e204]: Egoera
                        - button "Egoera " [ref=f6e205] [cursor=pointer]:
                          - generic [ref=f6e206]: Egoera
                          - generic [ref=f6e207]: 
                      - columnheader "Actions [object Object]" [ref=f6e209]:
                        - generic [ref=f6e210]: Actions
                        - generic [ref=f6e213]:
                          - generic [ref=f6e214] [cursor=pointer]:
                            - generic [aria-hidden] [ref=f6e216]: 
                            - combobox "Konfigurazioa": "[object Object]"
                          - group [aria-hidden]
                  - rowgroup [ref=f6e218]:
                    - row [ref=f6e219] [cursor=pointer]:
                      - cell [ref=f6e220]:
                        - checkbox "Hautatu" [ref=f6e225]
                      - cell " 11/12/2026 22:15" [ref=f6e228]:
                        - generic [ref=f6e229]:
                          - generic [ref=f6e230]: 
                          - generic [ref=f6e233]:
                            - generic [ref=f6e234]: 11/12/2026
                            - generic [ref=f6e235]: 22:15
                      - cell "68342" [ref=f6e236]
                      - cell [ref=f6e237]
                      - cell "11121112683422026a7855" [ref=f6e238]
                      - cell [ref=f6e239]:
                        - button "0" [ref=f6e241]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e242]
                      - cell "Berretsi da" [ref=f6e245]
                      - cell [ref=f6e253]:
                        - button "Gehiago" [ref=f6e256]:
                          - generic [ref=f6e257]: 
                    - row [ref=f6e259] [cursor=pointer]:
                      - cell [ref=f6e260]:
                        - checkbox "Hautatu" [ref=f6e265]
                      - cell " 11/12/2026 18:15" [ref=f6e268]:
                        - generic [ref=f6e269]:
                          - generic [ref=f6e270]: 
                          - generic [ref=f6e273]:
                            - generic [ref=f6e274]: 11/12/2026
                            - generic [ref=f6e275]: 18:15
                      - cell "68385" [ref=f6e276]
                      - cell [ref=f6e277]
                      - cell "1112111268385202602daa" [ref=f6e278]
                      - cell [ref=f6e279]:
                        - button "0" [ref=f6e281]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e282]
                      - cell "Berretsi da" [ref=f6e285]
                      - cell [ref=f6e293]:
                        - button "Gehiago" [ref=f6e296]:
                          - generic [ref=f6e297]: 
                    - row [ref=f6e299] [cursor=pointer]:
                      - cell [ref=f6e300]:
                        - checkbox "Hautatu" [ref=f6e305]
                      - cell " 11/12/2026 17:30" [ref=f6e308]:
                        - generic [ref=f6e309]:
                          - generic [ref=f6e310]: 
                          - generic [ref=f6e313]:
                            - generic [ref=f6e314]: 11/12/2026
                            - generic [ref=f6e315]: 17:30
                      - cell "68364" [ref=f6e316]
                      - cell [ref=f6e317]
                      - cell "111211126836420264f301" [ref=f6e318]
                      - cell [ref=f6e319]:
                        - button "0" [ref=f6e321]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e322]
                      - cell "Berretsi da" [ref=f6e325]
                      - cell [ref=f6e333]:
                        - button "Gehiago" [ref=f6e336]:
                          - generic [ref=f6e337]: 
                    - row [ref=f6e339] [cursor=pointer]:
                      - cell [ref=f6e340]:
                        - checkbox "Hautatu" [ref=f6e345]
                      - cell " 10/12/2026 10:45" [ref=f6e348]:
                        - generic [ref=f6e349]:
                          - generic [ref=f6e350]: 
                          - generic [ref=f6e353]:
                            - generic [ref=f6e354]: 10/12/2026
                            - generic [ref=f6e355]: 10:45
                      - cell "68383" [ref=f6e356]
                      - cell [ref=f6e357]
                      - cell "11121112683832026b1b47" [ref=f6e358]
                      - cell [ref=f6e359]:
                        - button "0" [ref=f6e361]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e362]
                      - cell "Berretsi da" [ref=f6e365]
                      - cell [ref=f6e373]:
                        - button "Gehiago" [ref=f6e376]:
                          - generic [ref=f6e377]: 
                    - row [ref=f6e379] [cursor=pointer]:
                      - cell [ref=f6e380]:
                        - checkbox "Hautatu" [ref=f6e385]
                      - cell " 10/12/2026 08:15" [ref=f6e388]:
                        - generic [ref=f6e389]:
                          - generic [ref=f6e390]: 
                          - generic [ref=f6e393]:
                            - generic [ref=f6e394]: 10/12/2026
                            - generic [ref=f6e395]: 08:15
                      - cell "68415" [ref=f6e396]
                      - cell [ref=f6e397]
                      - cell "-" [ref=f6e398]
                      - cell [ref=f6e399]:
                        - button "0" [ref=f6e401]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e402]
                      - cell "Berretsi da" [ref=f6e405]
                      - cell [ref=f6e413]:
                        - button "Gehiago" [ref=f6e416]:
                          - generic [ref=f6e417]: 
                    - row [ref=f6e419] [cursor=pointer]:
                      - cell [ref=f6e420]:
                        - checkbox "Hautatu" [ref=f6e425]
                      - cell " 08/12/2026 18:15" [ref=f6e428]:
                        - generic [ref=f6e429]:
                          - generic [ref=f6e430]: 
                          - generic [ref=f6e433]:
                            - generic [ref=f6e434]: 08/12/2026
                            - generic [ref=f6e435]: 18:15
                      - cell "68411" [ref=f6e436]
                      - cell [ref=f6e437]
                      - cell "111211126841120265a386" [ref=f6e438]
                      - cell [ref=f6e439]:
                        - button "0" [ref=f6e441]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e442]
                      - cell "Berretsi da" [ref=f6e445]
                      - cell [ref=f6e453]:
                        - button "Gehiago" [ref=f6e456]:
                          - generic [ref=f6e457]: 
                    - row [ref=f6e459] [cursor=pointer]:
                      - cell [ref=f6e460]:
                        - checkbox "Hautatu" [ref=f6e465]
                      - cell " 08/12/2026 10:00 " [ref=f6e468]:
                        - generic [ref=f6e469]:
                          - generic [ref=f6e470]: 
                          - generic [ref=f6e473]:
                            - generic [ref=f6e474]: 08/12/2026
                            - generic [ref=f6e475]: 10:00
                          - generic [ref=f6e476]: 
                      - cell "68575" [ref=f6e479]
                      - cell [ref=f6e480]
                      - cell "1112111268575202636e05" [ref=f6e481]
                      - cell [ref=f6e482]:
                        - button "1" [ref=f6e484]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e485]
                      - cell "Berretsi da" [ref=f6e488]
                      - cell [ref=f6e496]:
                        - button "Gehiago" [ref=f6e499]:
                          - generic [ref=f6e500]: 
                    - row [ref=f6e502] [cursor=pointer]:
                      - cell [ref=f6e503]:
                        - checkbox "Hautatu" [ref=f6e508]
                      - cell " 08/12/2026 10:00 " [ref=f6e511]:
                        - generic [ref=f6e512]:
                          - generic [ref=f6e513]: 
                          - generic [ref=f6e516]:
                            - generic [ref=f6e517]: 08/12/2026
                            - generic [ref=f6e518]: 10:00
                          - generic [ref=f6e519]: 
                      - cell "68571" [ref=f6e522]
                      - cell [ref=f6e523]
                      - cell "1112111268571202655ffd" [ref=f6e524]
                      - cell [ref=f6e525]:
                        - button "1" [ref=f6e527]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e528]
                      - cell "Berretsi da" [ref=f6e531]
                      - cell [ref=f6e539]:
                        - button "Gehiago" [ref=f6e542]:
                          - generic [ref=f6e543]: 
                    - row [ref=f6e545] [cursor=pointer]:
                      - cell [ref=f6e546]:
                        - checkbox "Hautatu" [ref=f6e551]
                      - cell " 08/12/2026 10:00 " [ref=f6e554]:
                        - generic [ref=f6e555]:
                          - generic [ref=f6e556]: 
                          - generic [ref=f6e559]:
                            - generic [ref=f6e560]: 08/12/2026
                            - generic [ref=f6e561]: 10:00
                          - generic [ref=f6e562]: 
                      - cell "68577" [ref=f6e565]
                      - cell [ref=f6e566]
                      - cell "1112111268577202671bf6" [ref=f6e567]
                      - cell [ref=f6e568]:
                        - button "1" [ref=f6e570]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e571]
                      - cell "Berretsi da" [ref=f6e574]
                      - cell [ref=f6e582]:
                        - button "Gehiago" [ref=f6e585]:
                          - generic [ref=f6e586]: 
                    - row [ref=f6e588] [cursor=pointer]:
                      - cell [ref=f6e589]:
                        - checkbox "Hautatu" [ref=f6e594]
                      - cell " 08/12/2026 10:00 " [ref=f6e597]:
                        - generic [ref=f6e598]:
                          - generic [ref=f6e599]: 
                          - generic [ref=f6e602]:
                            - generic [ref=f6e603]: 08/12/2026
                            - generic [ref=f6e604]: 10:00
                          - generic [ref=f6e605]: 
                      - cell "68576" [ref=f6e608]
                      - cell [ref=f6e609]
                      - cell "11121112685762026292ed" [ref=f6e610]
                      - cell [ref=f6e611]:
                        - button "1" [ref=f6e613]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e614]
                      - cell "Berretsi da" [ref=f6e617]
                      - cell [ref=f6e625]:
                        - button "Gehiago" [ref=f6e628]:
                          - generic [ref=f6e629]: 
                    - row [ref=f6e631] [cursor=pointer]:
                      - cell [ref=f6e632]:
                        - checkbox "Hautatu" [ref=f6e637]
                      - cell " 07/12/2026 20:00  " [ref=f6e640]:
                        - generic [ref=f6e641]:
                          - generic [ref=f6e642]: 
                          - generic [ref=f6e645]:
                            - generic [ref=f6e646]: 07/12/2026
                            - generic [ref=f6e647]: 20:00
                          - generic [ref=f6e648]:
                            - generic [ref=f6e649]: 
                            - generic [ref=f6e651]: 
                      - cell "68573" [ref=f6e653]
                      - cell [ref=f6e654]
                      - cell "11121112685732026c48c4" [ref=f6e655]
                      - cell [ref=f6e656]:
                        - button "1" [ref=f6e658]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e659]
                      - cell "Berretsi da" [ref=f6e662]
                      - cell [ref=f6e670]:
                        - button "Gehiago" [ref=f6e673]:
                          - generic [ref=f6e674]: 
                    - row [ref=f6e676] [cursor=pointer]:
                      - cell [ref=f6e677]:
                        - checkbox "Hautatu" [ref=f6e682]
                      - cell " 07/12/2026 16:45 " [ref=f6e685]:
                        - generic [ref=f6e686]:
                          - generic [ref=f6e687]: 
                          - generic [ref=f6e690]:
                            - generic [ref=f6e691]: 07/12/2026
                            - generic [ref=f6e692]: 16:45
                          - generic [ref=f6e693]: 
                      - cell "68363" [ref=f6e696]
                      - cell [ref=f6e697]
                      - cell "111211126836320267c6d2" [ref=f6e698]
                      - cell [ref=f6e699]:
                        - button "0" [ref=f6e701]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e702]
                      - cell "Berretsi da" [ref=f6e705]
                      - cell [ref=f6e713]:
                        - button "Gehiago" [ref=f6e716]:
                          - generic [ref=f6e717]: 
                    - row [ref=f6e719] [cursor=pointer]:
                      - cell [ref=f6e720]:
                        - checkbox "Hautatu" [ref=f6e725]
                      - cell " 07/12/2026 13:00 " [ref=f6e728]:
                        - generic [ref=f6e729]:
                          - generic [ref=f6e730]: 
                          - generic [ref=f6e733]:
                            - generic [ref=f6e734]: 07/12/2026
                            - generic [ref=f6e735]: 13:00
                          - generic [ref=f6e736]: 
                      - cell "68341" [ref=f6e739]
                      - cell [ref=f6e740]
                      - cell "11121112683412026a8d39" [ref=f6e741]
                      - cell [ref=f6e742]:
                        - button "0" [ref=f6e744]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e745]
                      - cell "Berretsi da" [ref=f6e748]
                      - cell [ref=f6e756]:
                        - button "Gehiago" [ref=f6e759]:
                          - generic [ref=f6e760]: 
                    - row [ref=f6e762] [cursor=pointer]:
                      - cell [ref=f6e763]:
                        - checkbox "Hautatu" [ref=f6e768]
                      - cell " 07/12/2026 13:00 " [ref=f6e771]:
                        - generic [ref=f6e772]:
                          - generic [ref=f6e773]: 
                          - generic [ref=f6e776]:
                            - generic [ref=f6e777]: 07/12/2026
                            - generic [ref=f6e778]: 13:00
                          - generic [ref=f6e779]: 
                      - cell "68492" [ref=f6e782]
                      - cell [ref=f6e783]
                      - cell "1112111268492202637ebe" [ref=f6e784]
                      - cell [ref=f6e785]:
                        - button "4" [ref=f6e787]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e788]
                      - cell "Berretsi da" [ref=f6e791]
                      - cell [ref=f6e799]:
                        - button "Gehiago" [ref=f6e802]:
                          - generic [ref=f6e803]: 
                    - row [ref=f6e805] [cursor=pointer]:
                      - cell [ref=f6e806]:
                        - checkbox "Hautatu" [ref=f6e811]
                      - cell " 07/12/2026 09:00  " [ref=f6e814]:
                        - generic [ref=f6e815]:
                          - generic [ref=f6e816]: 
                          - generic [ref=f6e819]:
                            - generic [ref=f6e820]: 07/12/2026
                            - generic [ref=f6e821]: 09:00
                          - generic [ref=f6e822]:
                            - generic [ref=f6e823]: 
                            - generic [ref=f6e825]: 
                      - cell "68524" [ref=f6e827]
                      - cell [ref=f6e828]
                      - cell "111211126852420262aa08" [ref=f6e829]
                      - cell [ref=f6e830]:
                        - button "1" [ref=f6e832]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e833]
                      - cell "Berretsi da" [ref=f6e836]
                      - cell [ref=f6e844]:
                        - button "Gehiago" [ref=f6e847]:
                          - generic [ref=f6e848]: 
                    - row [ref=f6e850] [cursor=pointer]:
                      - cell [ref=f6e851]:
                        - checkbox "Hautatu" [ref=f6e856]
                      - cell " 07/12/2026 09:00 " [ref=f6e859]:
                        - generic [ref=f6e860]:
                          - generic [ref=f6e861]: 
                          - generic [ref=f6e864]:
                            - generic [ref=f6e865]: 07/12/2026
                            - generic [ref=f6e866]: 09:00
                          - generic [ref=f6e867]: 
                      - cell "68531" [ref=f6e870]
                      - cell [ref=f6e871]
                      - cell "11121112685312026d8706" [ref=f6e872]
                      - cell [ref=f6e873]:
                        - button "1" [ref=f6e875]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e876]
                      - cell "Berretsi da" [ref=f6e879]
                      - cell [ref=f6e887]:
                        - button "Gehiago" [ref=f6e890]:
                          - generic [ref=f6e891]: 
                    - row [ref=f6e893] [cursor=pointer]:
                      - cell [ref=f6e894]:
                        - checkbox "Hautatu" [ref=f6e899]
                      - cell " 07/12/2026 09:00  " [ref=f6e902]:
                        - generic [ref=f6e903]:
                          - generic [ref=f6e904]: 
                          - generic [ref=f6e907]:
                            - generic [ref=f6e908]: 07/12/2026
                            - generic [ref=f6e909]: 09:00
                          - generic [ref=f6e910]:
                            - generic [ref=f6e911]: 
                            - generic [ref=f6e913]: 
                      - cell "68540" [ref=f6e915]
                      - cell [ref=f6e916]
                      - cell "11121112685402026dc8b4" [ref=f6e917]
                      - cell [ref=f6e918]:
                        - button "1" [ref=f6e920]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e921]
                      - cell "Berretsi da" [ref=f6e924]
                      - cell [ref=f6e932]:
                        - button "Gehiago" [ref=f6e935]:
                          - generic [ref=f6e936]: 
                    - row [ref=f6e938] [cursor=pointer]:
                      - cell [ref=f6e939]:
                        - checkbox "Hautatu" [ref=f6e944]
                      - cell " 07/12/2026 09:00  " [ref=f6e947]:
                        - generic [ref=f6e948]:
                          - generic [ref=f6e949]: 
                          - generic [ref=f6e952]:
                            - generic [ref=f6e953]: 07/12/2026
                            - generic [ref=f6e954]: 09:00
                          - generic [ref=f6e955]:
                            - generic [ref=f6e956]: 
                            - generic [ref=f6e958]: 
                      - cell "68518" [ref=f6e960]
                      - cell [ref=f6e961]
                      - cell "11121112685182026e0b0a" [ref=f6e962]
                      - cell [ref=f6e963]:
                        - button "2" [ref=f6e965]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e966]
                      - cell "Berretsi da" [ref=f6e969]
                      - cell [ref=f6e977]:
                        - button "Gehiago" [ref=f6e980]:
                          - generic [ref=f6e981]: 
                    - row [ref=f6e983] [cursor=pointer]:
                      - cell [ref=f6e984]:
                        - checkbox "Hautatu" [ref=f6e989]
                      - cell " 07/12/2026 09:00  " [ref=f6e992]:
                        - generic [ref=f6e993]:
                          - generic [ref=f6e994]: 
                          - generic [ref=f6e997]:
                            - generic [ref=f6e998]: 07/12/2026
                            - generic [ref=f6e999]: 09:00
                          - generic [ref=f6e1000]:
                            - generic [ref=f6e1001]: 
                            - generic [ref=f6e1003]: 
                      - cell "68517" [ref=f6e1005]
                      - cell [ref=f6e1006]
                      - cell "11121112685172026c08f4" [ref=f6e1007]
                      - cell [ref=f6e1008]:
                        - button "1" [ref=f6e1010]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e1011]
                      - cell "Berretsi da" [ref=f6e1014]
                      - cell [ref=f6e1022]:
                        - button "Gehiago" [ref=f6e1025]:
                          - generic [ref=f6e1026]: 
                    - row [ref=f6e1028] [cursor=pointer]:
                      - cell [ref=f6e1029]:
                        - checkbox "Hautatu" [ref=f6e1034]
                      - cell " 07/12/2026 09:00  " [ref=f6e1037]:
                        - generic [ref=f6e1038]:
                          - generic [ref=f6e1039]: 
                          - generic [ref=f6e1042]:
                            - generic [ref=f6e1043]: 07/12/2026
                            - generic [ref=f6e1044]: 09:00
                          - generic [ref=f6e1045]:
                            - generic [ref=f6e1046]: 
                            - generic [ref=f6e1048]: 
                      - cell "68516" [ref=f6e1050]
                      - cell [ref=f6e1051]
                      - cell "111211126851620263d8c0" [ref=f6e1052]
                      - cell [ref=f6e1053]:
                        - button "1" [ref=f6e1055]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e1056]
                      - cell "Berretsi da" [ref=f6e1059]
                      - cell [ref=f6e1067]:
                        - button "Gehiago" [ref=f6e1070]:
                          - generic [ref=f6e1071]: 
                - generic [ref=f6e1073]:
                  - generic [ref=f6e1074]: 1 - 20 of 22
                  - navigation "Paginación de resultados" [ref=f6e1077]:
                    - generic [ref=f6e1078]:
                      - button "Página 1" [ref=f6e1079] [cursor=pointer]: "1"
                      - button "Página 2" [ref=f6e1080] [cursor=pointer]: "2"
                    - button "Página siguiente" [ref=f6e1082] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f6e1083]: 
            - generic [ref=f6e1085]:
              - generic [ref=f6e1086] [cursor=pointer]: Aviso legal y Términos y condiciones de uso
              - generic [ref=f6e1087] [cursor=pointer]: Política de privacidad de Councilbox Technology S.L.
            - generic [ref=f6e1088]:
              - generic [ref=f6e1089]:
                - generic [ref=f6e1090] [cursor=pointer]: 
                - generic [ref=f6e1092]: 0 hautatuta
              - generic [ref=f6e1095] [cursor=pointer]:
                - generic [ref=f6e1097]: 
                - generic [ref=f6e1098]: HAUTATU GUZTIAK
  - generic [ref=f6e1099]:
    - generic [ref=f6e1103]:
      - generic [ref=f6e1104]: Bertsio berria OVAC 8.8
      - generic [ref=f6e1105]:
        - generic [ref=f6e1106]: Aplikazioa azken bertsiora eguneratu dugu esperientziarik onena eskaintzeko. Eguneraketa honek hobekuntza garrantzitsuak, akatsen zuzenketak eta optimizazioak dakartza, erabiltzeko atseginagoa eta errazagoa izan dadin.
        - generic [ref=f6e1107]: Ikusi berritasunak
    - button [ref=f6e1113] [cursor=pointer]
```

# Test source

```ts
  68  |       .first();
  69  |     this.dayViewRadio = page.getByRole('radio', { name: /^Day$|^Día$/i })
  70  |       .or(page.locator('label, span').filter({ hasText: /^Day$|^Día$/i }))
  71  |       .first();
  72  |     this.appointmentsTable = page.locator('table').first();
  73  |     this.tableRows = page.locator('tbody tr');
  74  | 
  75  |     // Details view elements
  76  |     this.backButton = page.locator('button:has(.ri-arrow-left-line)').or(page.getByRole('button', { name: /back/i })).first();
  77  |     this.appointmentDetailsHeader = page.getByRole('heading', { name: /Details|Detalles|Appointment|Cita/i })
  78  |       .or(page.getByText(/^Details$|^Detalles$/i))
  79  |       .first();
  80  |     this.procedureTitleText = page.locator('div, p').filter({ hasText: /ALL in ONE/i }).first();
  81  |     this.statusSection = page.locator('div, p').filter({ hasText: /^Status$|^Estado$/i }).or(page.getByText(/^Status$|^Estado$/i)).first();
  82  |     this.canceledBySection = page.locator('div, p').filter({ hasText: /^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i })
  83  |       .or(page.getByText(/^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i))
  84  |       .first();
  85  |     this.reasonSection = page.locator('div, p').filter({ hasText: /^Reason$|^Motivo$/i }).or(page.getByText(/^Reason$|^Motivo$/i)).first();
  86  |     this.observationsSection = page.locator('div, p').filter({ hasText: /^Observations$|^Observaciones$/i }).or(page.getByText(/^Observations$|^Observaciones$/i)).first();
  87  |     this.participantsSection = page.locator('div, p').filter({ hasText: /^Participants$|^Participantes$/i }).or(page.getByText(/^Participants$|^Participantes$/i)).first();
  88  | 
  89  |     // Cancel modal elements
  90  |     this.cancelModal = page.locator('.cbx-Modal-content, [class*="Modal-content"], [role="dialog"]')
  91  |       .filter({ hasText: /Cancel the appointment|Cancelar cita/i })
  92  |       .first();
  93  |     this.cancelObservationsLabel = this.cancelModal.locator('text=/Observations|Observaciones/i').first();
  94  |     this.cancelObservationsInput = this.cancelModal.getByRole('textbox').first();
  95  |     this.cancelErrorHelperText = this.cancelModal.locator('[id$="-error"], p.MuiFormHelperText-root, [class*="helper-text"]')
  96  |       .or(this.cancelModal.getByText(/Required|Obligatorio/i))
  97  |       .first();
  98  |     this.cancelAcceptButton = this.cancelModal.getByRole('button', { name: /^ACCEPT$|^Aceptar$/i }).or(
  99  |       this.cancelModal.locator('#modal-button-accept')
  100 |     ).first();
  101 |     this.cancelCloseButton = this.cancelModal.getByRole('button', { name: /^CLOSE$|^Cerrar$/i }).or(
  102 |       this.cancelModal.locator('#modal-button-cancel')
  103 |     ).first();
  104 |   }
  105 | 
  106 |   async navigateToAppointmentsPage(companyId: number = 1112) {
  107 |     await test.step('Navigate to Appointments page', async () => {
  108 |       await this.page.goto(resolveCompanyUrl(companyId), { waitUntil: 'domcontentloaded' });
  109 |       await this.page.waitForLoadState('load');
  110 |       await this.dismissToastOrModal();
  111 |     }, {
  112 |       params: { companyId },
  113 |       subtitle: 'Open company appointments view and wait for data load',
  114 |     });
  115 |   }
  116 | 
  117 |   async filterByStatus(statusName: string = 'Canceled') {
  118 |     await test.step(`Filter appointments by status: "${statusName}"`, async () => {
  119 |       await this.dismissToastOrModal();
  120 |       await this.statusFilterButton.waitFor({ state: 'visible', timeout: 10000 });
  121 |       // Click the parent container of the combobox which has cursor:pointer and handles the click
  122 |       await this.statusFilterButton.locator('..').click({ force: true });
  123 |       await this.page.waitForTimeout(500);
  124 | 
  125 |       const optionRegex = new RegExp(statusName, 'i');
  126 |       const statusOption = this.page.getByRole('option', { name: optionRegex }).or(
  127 |         this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
  128 |       ).first();
  129 |       await statusOption.waitFor({ state: 'visible', timeout: 5000 });
  130 |       await statusOption.click();
  131 | 
  132 |       // Close dropdown by pressing Escape or clicking outside
  133 |       await this.page.keyboard.press('Escape');
  134 |       await this.page.waitForTimeout(1000);
  135 |       await this.page.waitForLoadState('load');
  136 |     }, {
  137 |       params: { statusName },
  138 |       subtitle: 'Open status filter dropdown, select option, and close menu',
  139 |     });
  140 |   }
  141 | 
  142 |   async filterByPeriod(periodName: string = 'This month') {
  143 |     await test.step(`Filter appointments by period: "${periodName}"`, async () => {
  144 |       await this.dismissToastOrModal();
  145 |       await this.periodFilterButton.waitFor({ state: 'visible', timeout: 10000 });
  146 |       await this.periodFilterButton.locator('..').click({ force: true });
  147 |       await this.page.waitForTimeout(500);
  148 | 
  149 |       const optionRegex = new RegExp(periodName, 'i');
  150 |       const periodOption = this.page.getByRole('option', { name: optionRegex }).or(
  151 |         this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
  152 |       ).first();
  153 |       await periodOption.waitFor({ state: 'visible', timeout: 5000 });
  154 |       await periodOption.click();
  155 | 
  156 |       await this.page.keyboard.press('Escape');
  157 |       await this.page.waitForTimeout(1000);
  158 |       await this.page.waitForLoadState('load');
  159 |     }, {
  160 |       params: { periodName },
  161 |       subtitle: 'Open period filter dropdown, select option, and close menu',
  162 |     });
  163 |   }
  164 | 
  165 |   async searchAppointment(identifier: string | number) {
  166 |     await test.step(`Search appointment by identifier: "${identifier}"`, async () => {
  167 |       await this.dismissToastOrModal();
> 168 |       await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
      |                              ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  169 |       await this.searchInput.fill(String(identifier));
  170 |       await this.searchInput.press('Enter');
  171 |       await this.page.waitForTimeout(1500);
  172 |       await this.page.waitForLoadState('load');
  173 |     }, {
  174 |       params: { identifier: String(identifier) },
  175 |       subtitle: 'Input identifier into search field and press Enter',
  176 |     });
  177 |   }
  178 | 
  179 |   async getAppointmentRow(identifier: string | number): Promise<Locator> {
  180 |     const idStr = String(identifier);
  181 |     const row = this.page.locator('tr').filter({ hasText: idStr }).first();
  182 |     await row.waitFor({ state: 'visible', timeout: 15000 });
  183 |     return row;
  184 |   }
  185 | 
  186 |   async clickAppointmentStatus(identifier: string | number) {
  187 |     await test.step(`Click on Status section for appointment "${identifier}"`, async () => {
  188 |       const row = await this.getAppointmentRow(identifier);
  189 |       const statusCell = row.locator('td').filter({ hasText: /Cancel/i }).first();
  190 |       await statusCell.waitFor({ state: 'visible', timeout: 10000 });
  191 |       await statusCell.click();
  192 |       await this.page.waitForLoadState('load');
  193 |       await this.page.waitForTimeout(1500);
  194 |       await this.dismissToastOrModal();
  195 |     }, {
  196 |       params: { identifier: String(identifier) },
  197 |       subtitle: 'Locate appointment row and click its status badge/cell',
  198 |     });
  199 |   }
  200 | 
  201 |   async verifyCanceledAppointmentDetailsWindow(expected?: CanceledAppointmentDetailsExpected) {
  202 |     await test.step('Verify Canceled Appointment Details window appears with correct information', async () => {
  203 |       await this.dismissToastOrModal();
  204 | 
  205 |       // Verify Appointment details header / window is visible
  206 |       await expect(this.appointmentDetailsHeader).toBeVisible({ timeout: 15000 });
  207 | 
  208 |       // Verify Canceled by section and label
  209 |       await expect(this.canceledBySection).toBeVisible({ timeout: 10000 });
  210 |       if (expected?.canceledBy) {
  211 |         await expect(this.page.getByText(expected.canceledBy).first()).toBeVisible({ timeout: 10000 });
  212 |       }
  213 | 
  214 |       // Verify Reason section and label
  215 |       await expect(this.reasonSection).toBeVisible({ timeout: 10000 });
  216 |       if (expected?.reason) {
  217 |         const reasonPattern = new RegExp(expected.reason, 'i');
  218 |         await expect(this.page.getByText(reasonPattern).first()).toBeVisible({ timeout: 10000 });
  219 |       }
  220 | 
  221 |       // Verify Observations section and comments if provided
  222 |       if (expected?.observations) {
  223 |         await expect(this.observationsSection).toBeVisible({ timeout: 10000 });
  224 |         await expect(this.page.getByText(expected.observations).first()).toBeVisible({ timeout: 10000 });
  225 |       }
  226 | 
  227 |       // Verify Participant details
  228 |       if (expected?.participantName) {
  229 |         await expect(this.page.getByText(expected.participantName).first()).toBeVisible({ timeout: 10000 });
  230 |       }
  231 |     }, {
  232 |       params: { expected },
  233 |       subtitle: 'Assert Details window heading, status, canceled by, reason, observations, and participants',
  234 |     });
  235 |   }
  236 | 
  237 |   async switchToCalendarView() {
  238 |     await test.step('Switch to Calendar view (Day view)', async () => {
  239 |       await this.dismissToastOrModal();
  240 |       
  241 |       const currentUrl = this.page.url();
  242 |       if (!currentUrl.includes('/appointments/one_on_one') && !currentUrl.includes('/appointments')) {
  243 |         await this.navigateToAppointmentsPage();
  244 |       }
  245 | 
  246 |       // Check if already in calendar view
  247 |       if (!await this.page.locator('.rbc-calendar, [class*="calendar"], [class*="rbc-"]').isVisible({ timeout: 2000 }).catch(() => false)) {
  248 |         // Click on "List view" text/element directly to open dropdown
  249 |         const listViewLabel = this.page.locator('text="List view"').or(this.page.getByText('List view', { exact: true })).first();
  250 |         await listViewLabel.waitFor({ state: 'visible', timeout: 10000 });
  251 |         await listViewLabel.click();
  252 |         await this.page.waitForTimeout(500);
  253 | 
  254 |         // Click Calendar view
  255 |         const calendarItem = this.page.locator('text="Calendar view"').or(this.page.getByRole('menuitem', { name: /Calendar view/i })).first();
  256 |         await calendarItem.waitFor({ state: 'visible', timeout: 5000 });
  257 |         await calendarItem.click();
  258 |         await this.page.waitForLoadState('load');
  259 |         await this.page.waitForTimeout(1000);
  260 |       }
  261 | 
  262 |       // Switch to 'Day' view if available as described in XR-3139
  263 |       if (await this.dayViewRadio.isVisible({ timeout: 3000 }).catch(() => false)) {
  264 |         await this.dayViewRadio.click();
  265 |         await this.page.waitForLoadState('load');
  266 |         await this.page.waitForTimeout(1000);
  267 |       }
  268 | 
```