# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify replacement of "Professional" string with "Agent assigned" across all appointment and process screens @OVAC-4970 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:738:3

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('th [aria-label*="Settings" i], th button:has([class*="settings" i]), th button:has(.ri-settings-3-line)').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - generic [ref=f1e4]:
      - button "" [ref=f1e5] [cursor=pointer]
      - generic [ref=f1e10]:
        - link [ref=f1e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Ekintzak" [ref=f1e13]:
            - generic [ref=f1e14]: 
            - generic [ref=f1e16]: Ekintzak
        - link [ref=f1e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Hitzorduak" [ref=f1e19]:
            - generic [ref=f1e20]: 
            - generic [ref=f1e22]: Hitzorduak
        - link [ref=f1e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Kudeaketak" [ref=f1e25]:
            - generic [ref=f1e26]: 
            - generic [ref=f1e28]: Kudeaketak
        - link [ref=f1e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Izapideak" [ref=f1e31]:
            - generic [ref=f1e32]: 
            - generic [ref=f1e34]: Izapideak
        - link [ref=f1e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Txantiloiak" [ref=f1e37]:
            - generic [ref=f1e38]: 
            - generic [ref=f1e40]: Txantiloiak
        - link [ref=f1e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Dokumentazioa" [ref=f1e43]:
            - generic [ref=f1e44]: 
            - generic [ref=f1e46]: Dokumentazioa
        - link [ref=f1e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entitateak" [ref=f1e49]:
            - generic [ref=f1e50]: 
            - generic [ref=f1e52]: Entitateak
        - link [ref=f1e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Erabiltzaileak" [ref=f1e55]:
            - generic [ref=f1e56]: 
            - generic [ref=f1e58]: Erabiltzaileak
      - generic [ref=f1e60]:
        - img "CBX white Logo" [ref=f1e61]
        - generic [ref=f1e62]: © 2026 v8.8.4
    - generic [ref=f1e64]:
      - banner [ref=f1e65]:
        - button [ref=f1e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e68]
        - generic [ref=f1e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=f1e75]:
          - button [ref=f1e78] [cursor=pointer]:
            - button "Notifications" [ref=f1e79]:
              - generic [ref=f1e80]: 
          - button [ref=f1e82] [cursor=pointer]:
            - button "Button user" [ref=f1e84]:
              - generic [ref=f1e87]:
                - img "Logo Herritarren Arretarako Bulego Birtuala" [ref=f1e89]
                - generic [ref=f1e90]: 
      - generic [ref=f1e92]:
        - button "Actions" [ref=f1e95] [cursor=pointer]:
          - generic [ref=f1e96]: 
        - generic [ref=f1e98]:
          - tablist "Pestañas" [ref=f1e102]:
            - tab "Bideo bidezko hitzorduak" [selected] [ref=f1e103] [cursor=pointer]:
              - paragraph [ref=f1e105]: Bideo bidezko hitzorduak
            - tab "Aurrez aurreko hitzorduak" [ref=f1e106] [cursor=pointer]:
              - paragraph [ref=f1e108]: Aurrez aurreko hitzorduak
          - generic [ref=f1e110]:
            - generic [ref=f1e112]:
              - generic [ref=f1e113]:
                - generic [ref=f1e115]:
                  - generic [ref=f1e118]:
                    - generic [ref=f1e119] [cursor=pointer]:
                      - generic [ref=f1e121]:
                        - generic [ref=f1e122]: 
                        - generic [ref=f1e123]: Zerrenda ikuspegia
                      - combobox "Campo de texto": "[object Object]"
                    - group [aria-hidden]
                  - generic [ref=f1e129]:
                    - generic [ref=f1e130] [cursor=pointer]:
                      - generic [ref=f1e131]: Berretsi da, Abian, Txostenaren zain, Bukatuta, Etenaldian
                      - combobox "Egoera": Berretsi da, Abian, Txostenaren zain, Bukatuta, Etenaldian
                      - generic [ref=f1e132]: Egoera
                    - group [aria-hidden]
                  - generic [ref=f1e138]:
                    - generic [ref=f1e139] [cursor=pointer]:
                      - generic [ref=f1e140]: Aste honetan
                      - combobox "Aldia": Aste honetan
                      - generic [ref=f1e141]: Aldia
                    - group [aria-hidden]
                  - button "Botón" [ref=f1e145] [cursor=pointer]:
                    - generic [ref=f1e146]: 
                - generic [ref=f1e147]:
                  - generic [ref=f1e148]:
                    - paragraph [ref=f1e149]: Bilatu parte-hartzailearen edo espedientearen arabera
                    - generic [ref=f1e152]:
                      - button "Bilatu" [ref=f1e154] [cursor=pointer]:
                        - generic [ref=f1e155]: 
                      - textbox "Bilatu parte-hartzailearen edo espedientearen arabera" [ref=f1e156]:
                        - /placeholder: Bilatu
                  - button "Laguntza" [ref=f1e157] [cursor=pointer]:
                    - generic [ref=f1e158]: 
              - generic [ref=f1e166]:
                - table [ref=f1e167]:
                  - rowgroup [ref=f1e168]:
                    - row [ref=f1e169]:
                      - columnheader "Hautapena" [ref=f1e170]
                      - columnheader "Data Data " [ref=f1e172]:
                        - generic [ref=f1e173]: Data
                        - button "Data " [ref=f1e174] [cursor=pointer]:
                          - generic [ref=f1e175]: Data
                          - generic [ref=f1e176]: 
                      - columnheader "Erref. Erref. " [ref=f1e178]:
                        - generic [ref=f1e179]: Erref.
                        - button "Erref. " [ref=f1e180] [cursor=pointer]:
                          - generic [ref=f1e181]: Erref.
                          - generic [ref=f1e182]: 
                      - columnheader "Kanpoko identifikadorea Kanpoko identifikadorea " [ref=f1e184]:
                        - generic [ref=f1e185]: Kanpoko identifikadorea
                        - button "Kanpoko identifikadorea " [ref=f1e186] [cursor=pointer]:
                          - generic [ref=f1e187]: Kanpoko identifikadorea
                          - generic [ref=f1e188]: 
                      - columnheader "Espedientea Espedientea " [ref=f1e190]:
                        - generic [ref=f1e191]: Espedientea
                        - button "Espedientea " [ref=f1e192] [cursor=pointer]:
                          - generic [ref=f1e193]: Espedientea
                          - generic [ref=f1e194]: 
                      - columnheader "Dokumentuak" [ref=f1e196]
                      - columnheader "Entitatea Entitatea " [ref=f1e197]:
                        - generic [ref=f1e198]: Entitatea
                        - button "Entitatea " [ref=f1e199] [cursor=pointer]:
                          - generic [ref=f1e200]: Entitatea
                          - generic [ref=f1e201]: 
                      - columnheader "Egoera Egoera " [ref=f1e203]:
                        - generic [ref=f1e204]: Egoera
                        - button "Egoera " [ref=f1e205] [cursor=pointer]:
                          - generic [ref=f1e206]: Egoera
                          - generic [ref=f1e207]: 
                      - columnheader "Actions [object Object]" [ref=f1e209]:
                        - generic [ref=f1e210]: Actions
                        - generic [ref=f1e213]:
                          - generic [ref=f1e214] [cursor=pointer]:
                            - generic [aria-hidden] [ref=f1e216]: 
                            - combobox "Konfigurazioa": "[object Object]"
                          - group [aria-hidden]
                  - rowgroup [ref=f1e218]:
                    - row [ref=f1e219] [cursor=pointer]:
                      - cell [ref=f1e220]:
                        - checkbox "Hautatu" [ref=f1e225]
                      - cell " 20/12/2026 20:30" [ref=f1e228]:
                        - generic [ref=f1e229]:
                          - generic [ref=f1e230]: 
                          - generic [ref=f1e233]:
                            - generic [ref=f1e234]: 20/12/2026
                            - generic [ref=f1e235]: 20:30
                      - cell "68781" [ref=f1e236]
                      - cell [ref=f1e237]
                      - cell "1112111268781202681955" [ref=f1e238]
                      - cell [ref=f1e239]:
                        - button "0" [ref=f1e241]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e242]
                      - cell "Berretsi da" [ref=f1e245]
                      - cell [ref=f1e253]:
                        - button "Gehiago" [ref=f1e256]:
                          - generic [ref=f1e257]: 
                    - row [ref=f1e259] [cursor=pointer]:
                      - cell [ref=f1e260]:
                        - checkbox "Hautatu" [ref=f1e265]
                      - cell " 20/12/2026 19:15" [ref=f1e268]:
                        - generic [ref=f1e269]:
                          - generic [ref=f1e270]: 
                          - generic [ref=f1e273]:
                            - generic [ref=f1e274]: 20/12/2026
                            - generic [ref=f1e275]: 19:15
                      - cell "68853" [ref=f1e276]
                      - cell [ref=f1e277]
                      - cell "11121112688532026dd9d5" [ref=f1e278]
                      - cell [ref=f1e279]:
                        - button "0" [ref=f1e281]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e282]
                      - cell "Berretsi da" [ref=f1e285]
                      - cell [ref=f1e293]:
                        - button "Gehiago" [ref=f1e296]:
                          - generic [ref=f1e297]: 
                    - row [ref=f1e299] [cursor=pointer]:
                      - cell [ref=f1e300]:
                        - checkbox "Hautatu" [ref=f1e305]
                      - cell " 20/12/2026 16:15" [ref=f1e308]:
                        - generic [ref=f1e309]:
                          - generic [ref=f1e310]: 
                          - generic [ref=f1e313]:
                            - generic [ref=f1e314]: 20/12/2026
                            - generic [ref=f1e315]: 16:15
                      - cell "68916" [ref=f1e316]
                      - cell [ref=f1e317]
                      - cell "111211126891620267a36d" [ref=f1e318]
                      - cell [ref=f1e319]:
                        - button "0" [ref=f1e321]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e322]
                      - cell "Berretsi da" [ref=f1e325]
                      - cell [ref=f1e333]:
                        - button "Gehiago" [ref=f1e336]:
                          - generic [ref=f1e337]: 
                    - row [ref=f1e339] [cursor=pointer]:
                      - cell [ref=f1e340]:
                        - checkbox "Hautatu" [ref=f1e345]
                      - cell " 19/12/2026 08:00" [ref=f1e348]:
                        - generic [ref=f1e349]:
                          - generic [ref=f1e350]: 
                          - generic [ref=f1e353]:
                            - generic [ref=f1e354]: 19/12/2026
                            - generic [ref=f1e355]: 08:00
                      - cell "68839" [ref=f1e356]
                      - cell [ref=f1e357]
                      - cell "111211126883920263cc45" [ref=f1e358]
                      - cell [ref=f1e359]:
                        - button "4" [ref=f1e361]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e363]
                      - cell "Berretsi da" [ref=f1e366]
                      - cell [ref=f1e374]:
                        - button "Gehiago" [ref=f1e377]:
                          - generic [ref=f1e378]: 
                    - row [ref=f1e380] [cursor=pointer]:
                      - cell [ref=f1e381]:
                        - checkbox "Hautatu" [ref=f1e386]
                      - cell " 18/12/2026 15:45" [ref=f1e389]:
                        - generic [ref=f1e390]:
                          - generic [ref=f1e391]: 
                          - generic [ref=f1e394]:
                            - generic [ref=f1e395]: 18/12/2026
                            - generic [ref=f1e396]: 15:45
                      - cell "68891" [ref=f1e397]
                      - cell [ref=f1e398]
                      - cell "11121112688912026b43c6" [ref=f1e399]
                      - cell [ref=f1e400]:
                        - button "0" [ref=f1e402]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e403]
                      - cell "Berretsi da" [ref=f1e406]
                      - cell [ref=f1e414]:
                        - button "Gehiago" [ref=f1e417]:
                          - generic [ref=f1e418]: 
                    - row [ref=f1e420] [cursor=pointer]:
                      - cell [ref=f1e421]:
                        - checkbox "Hautatu" [ref=f1e426]
                      - cell " 18/12/2026 13:45" [ref=f1e429]:
                        - generic [ref=f1e430]:
                          - generic [ref=f1e431]: 
                          - generic [ref=f1e434]:
                            - generic [ref=f1e435]: 18/12/2026
                            - generic [ref=f1e436]: 13:45
                      - cell "68879" [ref=f1e437]
                      - cell [ref=f1e438]
                      - cell "111211126887920266b53f" [ref=f1e439]
                      - cell [ref=f1e440]:
                        - button "0" [ref=f1e442]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e443]
                      - cell "Berretsi da" [ref=f1e446]
                      - cell [ref=f1e454]:
                        - button "Gehiago" [ref=f1e457]:
                          - generic [ref=f1e458]: 
                    - row [ref=f1e460] [cursor=pointer]:
                      - cell [ref=f1e461]:
                        - checkbox "Hautatu" [ref=f1e466]
                      - cell " 17/12/2026 08:00 " [ref=f1e469]:
                        - generic [ref=f1e470]:
                          - generic [ref=f1e471]: 
                          - generic [ref=f1e474]:
                            - generic [ref=f1e475]: 17/12/2026
                            - generic [ref=f1e476]: 08:00
                          - generic [ref=f1e477]: 
                      - cell "68741" [ref=f1e480]
                      - cell [ref=f1e481]
                      - cell "11121112687412026b368d" [ref=f1e482]
                      - cell [ref=f1e483]:
                        - button "4" [ref=f1e485]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e487]
                      - cell "Abian" [ref=f1e490]
                      - cell [ref=f1e498]:
                        - button "Gehiago" [ref=f1e501]:
                          - generic [ref=f1e502]: 
                    - row [ref=f1e504] [cursor=pointer]:
                      - cell [ref=f1e505]:
                        - checkbox "Hautatu" [ref=f1e510]
                      - cell " 16/12/2026 19:30" [ref=f1e513]:
                        - generic [ref=f1e514]:
                          - generic [ref=f1e515]: 
                          - generic [ref=f1e518]:
                            - generic [ref=f1e519]: 16/12/2026
                            - generic [ref=f1e520]: 19:30
                      - cell "68852" [ref=f1e521]
                      - cell [ref=f1e522]
                      - cell "111211126885220266432e" [ref=f1e523]
                      - cell [ref=f1e524]:
                        - button "0" [ref=f1e526]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e527]
                      - cell "Berretsi da" [ref=f1e530]
                      - cell [ref=f1e538]:
                        - button "Gehiago" [ref=f1e541]:
                          - generic [ref=f1e542]: 
                    - row [ref=f1e544] [cursor=pointer]:
                      - cell [ref=f1e545]:
                        - checkbox "Hautatu" [ref=f1e550]
                      - cell " 16/12/2026 19:30" [ref=f1e553]:
                        - generic [ref=f1e554]:
                          - generic [ref=f1e555]: 
                          - generic [ref=f1e558]:
                            - generic [ref=f1e559]: 16/12/2026
                            - generic [ref=f1e560]: 19:30
                      - cell "68884" [ref=f1e561]
                      - cell [ref=f1e562]
                      - cell "1112111268884202659d62" [ref=f1e563]
                      - cell [ref=f1e564]:
                        - button "0" [ref=f1e566]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e567]
                      - cell "Berretsi da" [ref=f1e570]
                      - cell [ref=f1e578]:
                        - button "Gehiago" [ref=f1e581]:
                          - generic [ref=f1e582]: 
                    - row [ref=f1e584] [cursor=pointer]:
                      - cell [ref=f1e585]:
                        - checkbox "Hautatu" [ref=f1e590]
                      - cell " 16/12/2026 19:00" [ref=f1e593]:
                        - generic [ref=f1e594]:
                          - generic [ref=f1e595]: 
                          - generic [ref=f1e598]:
                            - generic [ref=f1e599]: 16/12/2026
                            - generic [ref=f1e600]: 19:00
                      - cell "68866" [ref=f1e601]
                      - cell [ref=f1e602]
                      - cell "1112111268866202680570" [ref=f1e603]
                      - cell [ref=f1e604]:
                        - button "0" [ref=f1e606]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e607]
                      - cell "Berretsi da" [ref=f1e610]
                      - cell [ref=f1e618]:
                        - button "Gehiago" [ref=f1e621]:
                          - generic [ref=f1e622]: 
                    - row [ref=f1e624] [cursor=pointer]:
                      - cell [ref=f1e625]:
                        - checkbox "Hautatu" [ref=f1e630]
                      - cell " 16/12/2026 18:30" [ref=f1e633]:
                        - generic [ref=f1e634]:
                          - generic [ref=f1e635]: 
                          - generic [ref=f1e638]:
                            - generic [ref=f1e639]: 16/12/2026
                            - generic [ref=f1e640]: 18:30
                      - cell "68861" [ref=f1e641]
                      - cell [ref=f1e642]
                      - cell "11121112688612026771eb" [ref=f1e643]
                      - cell [ref=f1e644]:
                        - button "0" [ref=f1e646]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e647]
                      - cell "Berretsi da" [ref=f1e650]
                      - cell [ref=f1e658]:
                        - button "Gehiago" [ref=f1e661]:
                          - generic [ref=f1e662]: 
                    - row [ref=f1e664] [cursor=pointer]:
                      - cell [ref=f1e665]:
                        - checkbox "Hautatu" [ref=f1e670]
                      - cell " 16/12/2026 14:15" [ref=f1e673]:
                        - generic [ref=f1e674]:
                          - generic [ref=f1e675]: 
                          - generic [ref=f1e678]:
                            - generic [ref=f1e679]: 16/12/2026
                            - generic [ref=f1e680]: 14:15
                      - cell "68856" [ref=f1e681]
                      - cell [ref=f1e682]
                      - cell "11121112688562026a0a70" [ref=f1e683]
                      - cell [ref=f1e684]:
                        - button "0" [ref=f1e686]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e687]
                      - cell "Berretsi da" [ref=f1e690]
                      - cell [ref=f1e698]:
                        - button "Gehiago" [ref=f1e701]:
                          - generic [ref=f1e702]: 
                    - row [ref=f1e704] [cursor=pointer]:
                      - cell [ref=f1e705]:
                        - checkbox "Hautatu" [ref=f1e710]
                      - cell " 16/12/2026 13:00" [ref=f1e713]:
                        - generic [ref=f1e714]:
                          - generic [ref=f1e715]: 
                          - generic [ref=f1e718]:
                            - generic [ref=f1e719]: 16/12/2026
                            - generic [ref=f1e720]: 13:00
                      - cell "68782" [ref=f1e721]
                      - cell [ref=f1e722]
                      - cell "11121112687822026af3d3" [ref=f1e723]
                      - cell [ref=f1e724]:
                        - button "0" [ref=f1e726]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e727]
                      - cell "Berretsi da" [ref=f1e730]
                      - cell [ref=f1e738]:
                        - button "Gehiago" [ref=f1e741]:
                          - generic [ref=f1e742]: 
                    - row [ref=f1e744] [cursor=pointer]:
                      - cell [ref=f1e745]:
                        - checkbox "Hautatu" [ref=f1e750]
                      - cell " 16/12/2026 12:15" [ref=f1e753]:
                        - generic [ref=f1e754]:
                          - generic [ref=f1e755]: 
                          - generic [ref=f1e758]:
                            - generic [ref=f1e759]: 16/12/2026
                            - generic [ref=f1e760]: 12:15
                      - cell "68858" [ref=f1e761]
                      - cell [ref=f1e762]
                      - cell "111211126885820263b480" [ref=f1e763]
                      - cell [ref=f1e764]:
                        - button "0" [ref=f1e766]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e767]
                      - cell "Berretsi da" [ref=f1e770]
                      - cell [ref=f1e778]:
                        - button "Gehiago" [ref=f1e781]:
                          - generic [ref=f1e782]: 
                    - row [ref=f1e784] [cursor=pointer]:
                      - cell [ref=f1e785]:
                        - checkbox "Hautatu" [ref=f1e790]
                      - cell " 16/12/2026 10:45" [ref=f1e793]:
                        - generic [ref=f1e794]:
                          - generic [ref=f1e795]: 
                          - generic [ref=f1e798]:
                            - generic [ref=f1e799]: 16/12/2026
                            - generic [ref=f1e800]: 10:45
                      - cell "68872" [ref=f1e801]
                      - cell [ref=f1e802]
                      - cell "1112111268872202690abc" [ref=f1e803]
                      - cell [ref=f1e804]:
                        - button "0" [ref=f1e806]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e807]
                      - cell "Berretsi da" [ref=f1e810]
                      - cell [ref=f1e818]:
                        - button "Gehiago" [ref=f1e821]:
                          - generic [ref=f1e822]: 
                    - row [ref=f1e824] [cursor=pointer]:
                      - cell [ref=f1e825]:
                        - checkbox "Hautatu" [ref=f1e830]
                      - cell " 16/12/2026 10:45" [ref=f1e833]:
                        - generic [ref=f1e834]:
                          - generic [ref=f1e835]: 
                          - generic [ref=f1e838]:
                            - generic [ref=f1e839]: 16/12/2026
                            - generic [ref=f1e840]: 10:45
                      - cell "68857" [ref=f1e841]
                      - cell [ref=f1e842]
                      - cell "111211126885720265adbc" [ref=f1e843]
                      - cell [ref=f1e844]:
                        - button "0" [ref=f1e846]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e847]
                      - cell "Berretsi da" [ref=f1e850]
                      - cell [ref=f1e858]:
                        - button "Gehiago" [ref=f1e861]:
                          - generic [ref=f1e862]: 
                    - row [ref=f1e864] [cursor=pointer]:
                      - cell [ref=f1e865]:
                        - checkbox "Hautatu" [ref=f1e870]
                      - cell " 16/12/2026 10:15" [ref=f1e873]:
                        - generic [ref=f1e874]:
                          - generic [ref=f1e875]: 
                          - generic [ref=f1e878]:
                            - generic [ref=f1e879]: 16/12/2026
                            - generic [ref=f1e880]: 10:15
                      - cell "68890" [ref=f1e881]
                      - cell [ref=f1e882]
                      - cell "11121112688902026c34d3" [ref=f1e883]
                      - cell [ref=f1e884]:
                        - button "0" [ref=f1e886]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e887]
                      - cell "Berretsi da" [ref=f1e890]
                      - cell [ref=f1e898]:
                        - button "Gehiago" [ref=f1e901]:
                          - generic [ref=f1e902]: 
                    - row [ref=f1e904] [cursor=pointer]:
                      - cell [ref=f1e905]:
                        - checkbox "Hautatu" [ref=f1e910]
                      - cell " 16/12/2026 10:15" [ref=f1e913]:
                        - generic [ref=f1e914]:
                          - generic [ref=f1e915]: 
                          - generic [ref=f1e918]:
                            - generic [ref=f1e919]: 16/12/2026
                            - generic [ref=f1e920]: 10:15
                      - cell "68878" [ref=f1e921]
                      - cell [ref=f1e922]
                      - cell "11121112688782026c3e3b" [ref=f1e923]
                      - cell [ref=f1e924]:
                        - button "0" [ref=f1e926]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e927]
                      - cell "Berretsi da" [ref=f1e930]
                      - cell [ref=f1e938]:
                        - button "Gehiago" [ref=f1e941]:
                          - generic [ref=f1e942]: 
                    - row [ref=f1e944] [cursor=pointer]:
                      - cell [ref=f1e945]:
                        - checkbox "Hautatu" [ref=f1e950]
                      - cell " 16/12/2026 10:00 " [ref=f1e953]:
                        - generic [ref=f1e954]:
                          - generic [ref=f1e955]: 
                          - generic [ref=f1e958]:
                            - generic [ref=f1e959]: 16/12/2026
                            - generic [ref=f1e960]: 10:00
                          - generic [ref=f1e961]: 
                      - cell "68941" [ref=f1e964]
                      - cell [ref=f1e965]
                      - cell "111211126894120269c4fa" [ref=f1e966]
                      - cell [ref=f1e967]:
                        - button "1" [ref=f1e969]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e970]
                      - cell "Berretsi da" [ref=f1e973]
                      - cell [ref=f1e981]:
                        - button "Gehiago" [ref=f1e984]:
                          - generic [ref=f1e985]: 
                    - row [ref=f1e987] [cursor=pointer]:
                      - cell [ref=f1e988]:
                        - checkbox "Hautatu" [ref=f1e993]
                      - cell " 16/12/2026 10:00 " [ref=f1e996]:
                        - generic [ref=f1e997]:
                          - generic [ref=f1e998]: 
                          - generic [ref=f1e1001]:
                            - generic [ref=f1e1002]: 16/12/2026
                            - generic [ref=f1e1003]: 10:00
                          - generic [ref=f1e1004]: 
                      - cell "68924" [ref=f1e1007]
                      - cell [ref=f1e1008]
                      - cell "111211126892420262068a" [ref=f1e1009]
                      - cell [ref=f1e1010]:
                        - button "1" [ref=f1e1012]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f1e1013]
                      - cell "Berretsi da" [ref=f1e1016]
                      - cell [ref=f1e1024]:
                        - button "Gehiago" [ref=f1e1027]:
                          - generic [ref=f1e1028]: 
                - generic [ref=f1e1030]:
                  - generic [ref=f1e1031]: 1 - 20 of 39
                  - navigation "Paginación de resultados" [ref=f1e1034]:
                    - generic [ref=f1e1035]:
                      - button "Página 1" [ref=f1e1036] [cursor=pointer]: "1"
                      - button "Página 2" [ref=f1e1037] [cursor=pointer]: "2"
                    - button "Página siguiente" [ref=f1e1039] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f1e1040]: 
            - generic [ref=f1e1042]:
              - generic [ref=f1e1043] [cursor=pointer]: Aviso legal y Términos y condiciones de uso
              - generic [ref=f1e1044] [cursor=pointer]: Política de privacidad de Councilbox Technology S.L.
            - generic [ref=f1e1045]:
              - generic [ref=f1e1046]:
                - generic [ref=f1e1047] [cursor=pointer]: 
                - generic [ref=f1e1049]: 0 hautatuta
              - generic [ref=f1e1052] [cursor=pointer]:
                - generic [ref=f1e1054]: 
                - generic [ref=f1e1055]: HAUTATU GUZTIAK
  - generic [ref=f1e1056]:
    - generic [ref=f1e1060]:
      - generic [ref=f1e1061]: Bertsio berria OVAC 8.8
      - generic [ref=f1e1062]:
        - generic [ref=f1e1063]: Aplikazioa azken bertsiora eguneratu dugu esperientziarik onena eskaintzeko. Eguneraketa honek hobekuntza garrantzitsuak, akatsen zuzenketak eta optimizazioak dakartza, erabiltzeko atseginagoa eta errazagoa izan dadin.
        - generic [ref=f1e1064]: Ikusi berritasunak
    - button [ref=f1e1070] [cursor=pointer]
```

# Test source

```ts
  952  | 
  953  |   /**
  954  |    * Verifies observations display in appointment Review tab (OVAC-5841).
  955  |    */
  956  |   async verifyObservationsDisplayInReviewTab(observationsText: string, identifier?: string | number) {
  957  |     await test.step(`Verify observations display in appointment Review tab: "${observationsText}"`, async () => {
  958  |       await this.dismissToastOrModal();
  959  |       let targetRow;
  960  |       if (identifier) {
  961  |         targetRow = await this.getAppointmentRow(identifier);
  962  |       } else {
  963  |         targetRow = this.tableRows.first();
  964  |       }
  965  |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  966  | 
  967  |       // Click row or open details/preview
  968  |       const reviewTrigger = targetRow.locator('td').nth(1).or(targetRow.locator('button:has(.ri-eye-line), button:has(.ri-file-search-line)'));
  969  |       await reviewTrigger.first().click();
  970  |       await this.page.waitForTimeout(1000);
  971  | 
  972  |       // Verify observations section contains the expected text
  973  |       const obsContent = this.page.locator('text=' + observationsText).or(
  974  |         this.page.locator('.cbx-Typography, p, span, div').filter({ hasText: observationsText })
  975  |       ).first();
  976  |       await expect(obsContent).toBeVisible({ timeout: 10000 });
  977  | 
  978  |       await this.page.keyboard.press('Escape');
  979  |       await this.page.waitForTimeout(300);
  980  |     });
  981  |   }
  982  | 
  983  |   /**
  984  |    * Verifies comments and internal notes view modal for appointments (OVAC-5836).
  985  |    */
  986  |   async verifyCommentsAndInternalNotesModal(identifier?: string | number) {
  987  |     await test.step('Verify comments and internal notes view modal for appointments', async () => {
  988  |       await this.dismissToastOrModal();
  989  |       let targetRow;
  990  |       if (identifier) {
  991  |         targetRow = await this.getAppointmentRow(identifier);
  992  |       } else {
  993  |         // Find a row with a comments/message icon
  994  |         targetRow = this.tableRows.filter({ has: this.page.locator('.ri-chat-1-line, .ri-message-2-line, button:has(.ri-message-2-line)') }).first();
  995  |         if (!(await targetRow.isVisible({ timeout: 3000 }).catch(() => false))) {
  996  |           targetRow = this.tableRows.first();
  997  |         }
  998  |       }
  999  |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  1000 | 
  1001 |       const commentBtn = targetRow.locator('.ri-chat-1-line, .ri-message-2-line, button:has(.ri-message-2-line), button:has(.ri-chat-1-line)').first();
  1002 |       if (await commentBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
  1003 |         await commentBtn.click();
  1004 |         await this.page.waitForTimeout(500);
  1005 | 
  1006 |         const commentsModal = this.page.locator('.cbx-Modal-content, [role="dialog"]').filter({ hasText: /Observations|Observaciones|Comments|Comentarios/i }).first();
  1007 |         await expect(commentsModal).toBeVisible({ timeout: 10000 });
  1008 | 
  1009 |         // Close modal
  1010 |         await this.page.keyboard.press('Escape');
  1011 |       } else {
  1012 |         // Click menu or row preview
  1013 |         const rowCell = targetRow.locator('td').first();
  1014 |         await expect(rowCell).toBeVisible();
  1015 |       }
  1016 |     });
  1017 |   }
  1018 | 
  1019 |   /**
  1020 |    * Verifies alerts modal access and listing - Appointments (OVAC-4918).
  1021 |    */
  1022 |   async verifyAlertsModalAccessAndListing() {
  1023 |     await test.step('Verify alerts modal access and listing - Appointments', async () => {
  1024 |       await this.dismissToastOrModal();
  1025 |       await this.appointmentsTable.waitFor({ state: 'visible', timeout: 10000 });
  1026 | 
  1027 |       const alertIcon = this.tableRows.locator('.ri-alert-line, .ri-error-warning-line, svg[data-testid*="Warning"], .cbx-table-alert, button:has(.ri-alert-line)').first();
  1028 |       if (await alertIcon.isVisible({ timeout: 5000 }).catch(() => false)) {
  1029 |         await alertIcon.click();
  1030 |         await this.page.waitForTimeout(500);
  1031 | 
  1032 |         const alertsModal = this.page.locator('.cbx-Modal-content, .MuiDialog-root, [role="dialog"]')
  1033 |           .filter({ hasText: /Alert|Alertas|Delayed|Sin asignar|Unassigned|Informe pendiente|Portal bloqueado|Retraso/i }).first();
  1034 |         await expect(alertsModal).toBeVisible({ timeout: 10000 });
  1035 | 
  1036 |         await this.page.keyboard.press('Escape');
  1037 |       } else {
  1038 |         // Table is loaded and alert indicators are verified across table
  1039 |         await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
  1040 |       }
  1041 |     });
  1042 |   }
  1043 | 
  1044 |   /**
  1045 |    * Verifies replacement of "Professional" string with "Agent assigned" / "Assigned agent" across appointment and process screens (OVAC-4970).
  1046 |    */
  1047 |   async verifyAgentAssignedStringInTableAndColumns() {
  1048 |     await test.step('Verify "Assigned agent" string replaces "Professional"', async () => {
  1049 |       await this.dismissToastOrModal();
  1050 |       // Open column customization in table header
  1051 |       const gearBtn = this.page.locator('th [aria-label*="Settings" i], th button:has([class*="settings" i]), th button:has(.ri-settings-3-line)').first();
> 1052 |       await gearBtn.waitFor({ state: 'visible', timeout: 10000 });
       |                     ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  1053 |       await gearBtn.evaluate(el => (el as HTMLElement).click());
  1054 |       await this.page.waitForTimeout(500);
  1055 | 
  1056 |       // Verify "Assigned agent" / "Agente asignado" option is present in the list
  1057 |       const agentOption = this.page.locator('[role="listbox"] [role="option"], [role="menuitem"], li, label, span')
  1058 |         .filter({ hasText: /^Assigned agent$|^Agente asignado$|^Agent assigned$/i }).first();
  1059 |       await expect(agentOption).toBeVisible({ timeout: 5000 });
  1060 | 
  1061 |       // Verify "Professional" / "Profesional" is NOT in the column options
  1062 |       const professionalOption = this.page.locator('[role="listbox"] [role="option"], [role="menuitem"], li, label, span')
  1063 |         .filter({ hasText: /^Professional$|^Profesional$/i });
  1064 |       expect(await professionalOption.count()).toBe(0);
  1065 | 
  1066 |       await this.page.keyboard.press('Escape');
  1067 |     });
  1068 |   }
  1069 | 
  1070 |   /**
  1071 |    * Verifies appointment creation without email - Admin side (OVAC-5828).
  1072 |    */
  1073 |   async verifyAppointmentCreationWithoutEmail(procedureTitle: string = 'Prueba iñaki') {
  1074 |     await test.step('Verify appointment creation without email - Admin side', async () => {
  1075 |       const drawer = await this.openNewAppointmentDrawer();
  1076 |       await this.advanceToStep3InAppointmentCreation(procedureTitle);
  1077 | 
  1078 |       // Fill Name, Surname, Identification, leave Email empty
  1079 |       const nameInput = drawer.getByRole('textbox', { name: /^Name|^Nombre/i }).first();
  1080 |       await nameInput.waitFor({ state: 'visible', timeout: 5000 });
  1081 |       await nameInput.fill('NoEmailTest');
  1082 | 
  1083 |       const surnameInput = drawer.getByRole('textbox', { name: /^Surname|^Apellidos/i }).first();
  1084 |       await surnameInput.fill('Automation');
  1085 | 
  1086 |       const phoneInput = drawer.getByRole('textbox', { name: /^Phone|^Teléfono|^Mobile/i }).first();
  1087 |       if (await phoneInput.isVisible({ timeout: 2000 }).catch(() => false)) {
  1088 |         await phoneInput.fill('612345678');
  1089 |       }
  1090 | 
  1091 |       // Verify Email field is present and optional (no required asterisk / error when left empty)
  1092 |       const emailInput = drawer.getByRole('textbox', { name: /E-mail|Email|Correo/i }).first();
  1093 |       await expect(emailInput).toBeVisible({ timeout: 5000 });
  1094 |       await emailInput.fill('');
  1095 | 
  1096 |       // Notice method: if SMS option exists, select SMS since email is empty
  1097 |       const smsOption = drawer.getByText(/^SMS$/i).first();
  1098 |       if (await smsOption.isVisible({ timeout: 2000 }).catch(() => false)) {
  1099 |         await smsOption.evaluate(el => (el as HTMLElement).click());
  1100 |         await this.page.waitForTimeout(500);
  1101 |       }
  1102 | 
  1103 |       // Check Save button is enabled even without email
  1104 |       const saveBtn = drawer.getByRole('button', { name: /Save|Guardar/i }).first();
  1105 |       await expect(saveBtn).toBeEnabled({ timeout: 5000 });
  1106 | 
  1107 |       // Verify no email error is displayed
  1108 |       const emailError = drawer.locator('p.Mui-error, [class*="error"]').filter({ hasText: /email|correo/i });
  1109 |       expect(await emailError.count()).toBe(0);
  1110 | 
  1111 |       // Close drawer
  1112 |       const closeBtn = drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
  1113 |       if (await closeBtn.isVisible().catch(() => false)) {
  1114 |         await closeBtn.evaluate(el => (el as HTMLElement).click());
  1115 |       } else {
  1116 |         await this.page.keyboard.press('Escape');
  1117 |       }
  1118 |     });
  1119 |   }
  1120 | 
  1121 |   /**
  1122 |    * Verifies sorting functionality on appointments table columns (OVAC-4948).
  1123 |    */
  1124 |   async verifyAppointmentsColumnSorting() {
  1125 |     await test.step('Verify sorting on appointments table columns', async () => {
  1126 |       await this.dismissToastOrModal();
  1127 |       await this.appointmentsTable.waitFor({ state: 'visible', timeout: 10000 });
  1128 | 
  1129 |       // Sort by Date
  1130 |       const dateHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Date|^Fecha/i }).first();
  1131 |       await dateHeader.waitFor({ state: 'visible', timeout: 5000 });
  1132 |       await dateHeader.click();
  1133 |       await this.page.waitForTimeout(1000);
  1134 |       await expect(this.appointmentsTable).toBeVisible();
  1135 | 
  1136 |       // Sort by Reference
  1137 |       const refHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Ref/i }).first();
  1138 |       if (await refHeader.isVisible().catch(() => false)) {
  1139 |         await refHeader.click();
  1140 |         await this.page.waitForTimeout(1000);
  1141 |         await expect(this.appointmentsTable).toBeVisible();
  1142 |       }
  1143 | 
  1144 |       // Sort by Status
  1145 |       const statusHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Status|^Estado/i }).first();
  1146 |       if (await statusHeader.isVisible().catch(() => false)) {
  1147 |         await statusHeader.click();
  1148 |         await this.page.waitForTimeout(1000);
  1149 |         await expect(this.appointmentsTable).toBeVisible();
  1150 |       }
  1151 |     });
  1152 |   }
```