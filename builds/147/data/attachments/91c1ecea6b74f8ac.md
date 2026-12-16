# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> The administrator can upload documents to the "Other documentation" section @OVAC-5773 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:884:3

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: /Search|Buscar/i }).or(locator('input[placeholder="Search"], input[placeholder*="participant" i]')).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - generic [ref=f5e4]:
      - button "" [ref=f5e5] [cursor=pointer]
      - generic [ref=f5e10]:
        - link [ref=f5e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Ekintzak" [ref=f5e13]:
            - generic [ref=f5e14]: 
            - generic [ref=f5e16]: Ekintzak
        - link [ref=f5e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Hitzorduak" [ref=f5e19]:
            - generic [ref=f5e20]: 
            - generic [ref=f5e22]: Hitzorduak
        - link [ref=f5e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Kudeaketak" [ref=f5e25]:
            - generic [ref=f5e26]: 
            - generic [ref=f5e28]: Kudeaketak
        - link [ref=f5e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Izapideak" [ref=f5e31]:
            - generic [ref=f5e32]: 
            - generic [ref=f5e34]: Izapideak
        - link [ref=f5e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Txantiloiak" [ref=f5e37]:
            - generic [ref=f5e38]: 
            - generic [ref=f5e40]: Txantiloiak
        - link [ref=f5e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Dokumentazioa" [ref=f5e43]:
            - generic [ref=f5e44]: 
            - generic [ref=f5e46]: Dokumentazioa
        - link [ref=f5e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entitateak" [ref=f5e49]:
            - generic [ref=f5e50]: 
            - generic [ref=f5e52]: Entitateak
        - link [ref=f5e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Erabiltzaileak" [ref=f5e55]:
            - generic [ref=f5e56]: 
            - generic [ref=f5e58]: Erabiltzaileak
      - generic [ref=f5e60]:
        - img "CBX white Logo" [ref=f5e61]
        - generic [ref=f5e62]: © 2026 v8.8.4
    - generic [ref=f5e64]:
      - banner [ref=f5e65]:
        - button [ref=f5e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e68]
        - generic [ref=f5e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=f5e75]:
          - button [ref=f5e78] [cursor=pointer]:
            - button "Notifications" [ref=f5e79]:
              - generic [ref=f5e80]: 
          - button [ref=f5e82] [cursor=pointer]:
            - button "Button user" [ref=f5e84]:
              - generic [ref=f5e87]:
                - img "Logo Herritarren Arretarako Bulego Birtuala" [ref=f5e89]
                - generic [ref=f5e90]: 
      - generic [ref=f5e92]:
        - button "Actions" [ref=f5e95] [cursor=pointer]:
          - generic [ref=f5e96]: 
        - generic [ref=f5e98]:
          - tablist "Pestañas" [ref=f5e102]:
            - tab "Bideo bidezko hitzorduak" [selected] [ref=f5e103] [cursor=pointer]:
              - paragraph [ref=f5e105]: Bideo bidezko hitzorduak
            - tab "Aurrez aurreko hitzorduak" [ref=f5e106] [cursor=pointer]:
              - paragraph [ref=f5e108]: Aurrez aurreko hitzorduak
          - generic [ref=f5e110]:
            - generic [ref=f5e112]:
              - generic [ref=f5e113]:
                - generic [ref=f5e115]:
                  - generic [ref=f5e118]:
                    - generic [ref=f5e119] [cursor=pointer]:
                      - generic [ref=f5e121]:
                        - generic [ref=f5e122]: 
                        - generic [ref=f5e123]: Zerrenda ikuspegia
                      - combobox "Campo de texto": "[object Object]"
                    - group [aria-hidden]
                  - generic [ref=f5e129]:
                    - generic [ref=f5e130] [cursor=pointer]:
                      - generic [ref=f5e131]: Berretsi da, Abian, Txostenaren zain, Bukatuta, Etenaldian
                      - combobox "Egoera": Berretsi da, Abian, Txostenaren zain, Bukatuta, Etenaldian
                      - generic [ref=f5e132]: Egoera
                    - group [aria-hidden]
                  - generic [ref=f5e138]:
                    - generic [ref=f5e139] [cursor=pointer]:
                      - generic [ref=f5e140]: Aste honetan
                      - combobox "Aldia": Aste honetan
                      - generic [ref=f5e141]: Aldia
                    - group [aria-hidden]
                  - button "Botón" [ref=f5e145] [cursor=pointer]:
                    - generic [ref=f5e146]: 
                - generic [ref=f5e147]:
                  - generic [ref=f5e148]:
                    - paragraph [ref=f5e149]: Bilatu parte-hartzailearen edo espedientearen arabera
                    - generic [ref=f5e152]:
                      - button "Bilatu" [ref=f5e154] [cursor=pointer]:
                        - generic [ref=f5e155]: 
                      - textbox "Bilatu parte-hartzailearen edo espedientearen arabera" [ref=f5e156]:
                        - /placeholder: Bilatu
                  - button "Laguntza" [ref=f5e157] [cursor=pointer]:
                    - generic [ref=f5e158]: 
              - generic [ref=f5e166]:
                - table [ref=f5e167]:
                  - rowgroup [ref=f5e168]:
                    - row [ref=f5e169]:
                      - columnheader "Hautapena" [ref=f5e170]
                      - columnheader "Data Data " [ref=f5e172]:
                        - generic [ref=f5e173]: Data
                        - button "Data " [ref=f5e174] [cursor=pointer]:
                          - generic [ref=f5e175]: Data
                          - generic [ref=f5e176]: 
                      - columnheader "Erref. Erref. " [ref=f5e178]:
                        - generic [ref=f5e179]: Erref.
                        - button "Erref. " [ref=f5e180] [cursor=pointer]:
                          - generic [ref=f5e181]: Erref.
                          - generic [ref=f5e182]: 
                      - columnheader "Kanpoko identifikadorea Kanpoko identifikadorea " [ref=f5e184]:
                        - generic [ref=f5e185]: Kanpoko identifikadorea
                        - button "Kanpoko identifikadorea " [ref=f5e186] [cursor=pointer]:
                          - generic [ref=f5e187]: Kanpoko identifikadorea
                          - generic [ref=f5e188]: 
                      - columnheader "Espedientea Espedientea " [ref=f5e190]:
                        - generic [ref=f5e191]: Espedientea
                        - button "Espedientea " [ref=f5e192] [cursor=pointer]:
                          - generic [ref=f5e193]: Espedientea
                          - generic [ref=f5e194]: 
                      - columnheader "Dokumentuak" [ref=f5e196]
                      - columnheader "Entitatea Entitatea " [ref=f5e197]:
                        - generic [ref=f5e198]: Entitatea
                        - button "Entitatea " [ref=f5e199] [cursor=pointer]:
                          - generic [ref=f5e200]: Entitatea
                          - generic [ref=f5e201]: 
                      - columnheader "Egoera Egoera " [ref=f5e203]:
                        - generic [ref=f5e204]: Egoera
                        - button "Egoera " [ref=f5e205] [cursor=pointer]:
                          - generic [ref=f5e206]: Egoera
                          - generic [ref=f5e207]: 
                      - columnheader "Actions [object Object]" [ref=f5e209]:
                        - generic [ref=f5e210]: Actions
                        - generic [ref=f5e213]:
                          - generic [ref=f5e214] [cursor=pointer]:
                            - generic [aria-hidden] [ref=f5e216]: 
                            - combobox "Konfigurazioa": "[object Object]"
                          - group [aria-hidden]
                  - rowgroup [ref=f5e218]:
                    - row [ref=f5e219] [cursor=pointer]:
                      - cell [ref=f5e220]:
                        - checkbox "Hautatu" [ref=f5e225]
                      - cell " 20/12/2026 20:30" [ref=f5e228]:
                        - generic [ref=f5e229]:
                          - generic [ref=f5e230]: 
                          - generic [ref=f5e233]:
                            - generic [ref=f5e234]: 20/12/2026
                            - generic [ref=f5e235]: 20:30
                      - cell "68781" [ref=f5e236]
                      - cell [ref=f5e237]
                      - cell "1112111268781202681955" [ref=f5e238]
                      - cell [ref=f5e239]:
                        - button "0" [ref=f5e241]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e242]
                      - cell "Berretsi da" [ref=f5e245]
                      - cell [ref=f5e253]:
                        - button "Gehiago" [ref=f5e256]:
                          - generic [ref=f5e257]: 
                    - row [ref=f5e259] [cursor=pointer]:
                      - cell [ref=f5e260]:
                        - checkbox "Hautatu" [ref=f5e265]
                      - cell " 20/12/2026 19:15" [ref=f5e268]:
                        - generic [ref=f5e269]:
                          - generic [ref=f5e270]: 
                          - generic [ref=f5e273]:
                            - generic [ref=f5e274]: 20/12/2026
                            - generic [ref=f5e275]: 19:15
                      - cell "68853" [ref=f5e276]
                      - cell [ref=f5e277]
                      - cell "11121112688532026dd9d5" [ref=f5e278]
                      - cell [ref=f5e279]:
                        - button "0" [ref=f5e281]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e282]
                      - cell "Berretsi da" [ref=f5e285]
                      - cell [ref=f5e293]:
                        - button "Gehiago" [ref=f5e296]:
                          - generic [ref=f5e297]: 
                    - row [ref=f5e299] [cursor=pointer]:
                      - cell [ref=f5e300]:
                        - checkbox "Hautatu" [ref=f5e305]
                      - cell " 20/12/2026 16:15" [ref=f5e308]:
                        - generic [ref=f5e309]:
                          - generic [ref=f5e310]: 
                          - generic [ref=f5e313]:
                            - generic [ref=f5e314]: 20/12/2026
                            - generic [ref=f5e315]: 16:15
                      - cell "68916" [ref=f5e316]
                      - cell [ref=f5e317]
                      - cell "111211126891620267a36d" [ref=f5e318]
                      - cell [ref=f5e319]:
                        - button "0" [ref=f5e321]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e322]
                      - cell "Berretsi da" [ref=f5e325]
                      - cell [ref=f5e333]:
                        - button "Gehiago" [ref=f5e336]:
                          - generic [ref=f5e337]: 
                    - row [ref=f5e339] [cursor=pointer]:
                      - cell [ref=f5e340]:
                        - checkbox "Hautatu" [ref=f5e345]
                      - cell " 19/12/2026 08:00" [ref=f5e348]:
                        - generic [ref=f5e349]:
                          - generic [ref=f5e350]: 
                          - generic [ref=f5e353]:
                            - generic [ref=f5e354]: 19/12/2026
                            - generic [ref=f5e355]: 08:00
                      - cell "68839" [ref=f5e356]
                      - cell [ref=f5e357]
                      - cell "111211126883920263cc45" [ref=f5e358]
                      - cell [ref=f5e359]:
                        - button "4" [ref=f5e361]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e363]
                      - cell "Berretsi da" [ref=f5e366]
                      - cell [ref=f5e374]:
                        - button "Gehiago" [ref=f5e377]:
                          - generic [ref=f5e378]: 
                    - row [ref=f5e380] [cursor=pointer]:
                      - cell [ref=f5e381]:
                        - checkbox "Hautatu" [ref=f5e386]
                      - cell " 18/12/2026 15:45" [ref=f5e389]:
                        - generic [ref=f5e390]:
                          - generic [ref=f5e391]: 
                          - generic [ref=f5e394]:
                            - generic [ref=f5e395]: 18/12/2026
                            - generic [ref=f5e396]: 15:45
                      - cell "68891" [ref=f5e397]
                      - cell [ref=f5e398]
                      - cell "11121112688912026b43c6" [ref=f5e399]
                      - cell [ref=f5e400]:
                        - button "0" [ref=f5e402]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e403]
                      - cell "Berretsi da" [ref=f5e406]
                      - cell [ref=f5e414]:
                        - button "Gehiago" [ref=f5e417]:
                          - generic [ref=f5e418]: 
                    - row [ref=f5e420] [cursor=pointer]:
                      - cell [ref=f5e421]:
                        - checkbox "Hautatu" [ref=f5e426]
                      - cell " 18/12/2026 13:45" [ref=f5e429]:
                        - generic [ref=f5e430]:
                          - generic [ref=f5e431]: 
                          - generic [ref=f5e434]:
                            - generic [ref=f5e435]: 18/12/2026
                            - generic [ref=f5e436]: 13:45
                      - cell "68879" [ref=f5e437]
                      - cell [ref=f5e438]
                      - cell "111211126887920266b53f" [ref=f5e439]
                      - cell [ref=f5e440]:
                        - button "0" [ref=f5e442]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e443]
                      - cell "Berretsi da" [ref=f5e446]
                      - cell [ref=f5e454]:
                        - button "Gehiago" [ref=f5e457]:
                          - generic [ref=f5e458]: 
                    - row [ref=f5e460] [cursor=pointer]:
                      - cell [ref=f5e461]:
                        - checkbox "Hautatu" [ref=f5e466]
                      - cell " 17/12/2026 10:00 " [ref=f5e469]:
                        - generic [ref=f5e470]:
                          - generic [ref=f5e471]: 
                          - generic [ref=f5e474]:
                            - generic [ref=f5e475]: 17/12/2026
                            - generic [ref=f5e476]: 10:00
                          - generic [ref=f5e477]: 
                      - cell "68975" [ref=f5e480]
                      - cell [ref=f5e481]
                      - cell "11121112689752026f57eb" [ref=f5e482]
                      - cell [ref=f5e483]:
                        - button "1" [ref=f5e485]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e486]
                      - cell "Berretsi da" [ref=f5e489]
                      - cell [ref=f5e497]:
                        - button "Gehiago" [ref=f5e500]:
                          - generic [ref=f5e501]: 
                    - row [ref=f5e503] [cursor=pointer]:
                      - cell [ref=f5e504]:
                        - checkbox "Hautatu" [ref=f5e509]
                      - cell " 17/12/2026 10:00 " [ref=f5e512]:
                        - generic [ref=f5e513]:
                          - generic [ref=f5e514]: 
                          - generic [ref=f5e517]:
                            - generic [ref=f5e518]: 17/12/2026
                            - generic [ref=f5e519]: 10:00
                          - generic [ref=f5e520]: 
                      - cell "68972" [ref=f5e523]
                      - cell [ref=f5e524]
                      - cell "11121112689722026657b2" [ref=f5e525]
                      - cell [ref=f5e526]:
                        - button "1" [ref=f5e528]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e529]
                      - cell "Berretsi da" [ref=f5e532]
                      - cell [ref=f5e540]:
                        - button "Gehiago" [ref=f5e543]:
                          - generic [ref=f5e544]: 
                    - row [ref=f5e546] [cursor=pointer]:
                      - cell [ref=f5e547]:
                        - checkbox "Hautatu" [ref=f5e552]
                      - cell " 17/12/2026 10:00 " [ref=f5e555]:
                        - generic [ref=f5e556]:
                          - generic [ref=f5e557]: 
                          - generic [ref=f5e560]:
                            - generic [ref=f5e561]: 17/12/2026
                            - generic [ref=f5e562]: 10:00
                          - generic [ref=f5e563]: 
                      - cell "68977" [ref=f5e566]
                      - cell [ref=f5e567]
                      - cell "11121112689772026c05dd" [ref=f5e568]
                      - cell [ref=f5e569]:
                        - button "1" [ref=f5e571]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e572]
                      - cell "Berretsi da" [ref=f5e575]
                      - cell [ref=f5e583]:
                        - button "Gehiago" [ref=f5e586]:
                          - generic [ref=f5e587]: 
                    - row [ref=f5e589] [cursor=pointer]:
                      - cell [ref=f5e590]:
                        - checkbox "Hautatu" [ref=f5e595]
                      - cell " 17/12/2026 10:00 " [ref=f5e598]:
                        - generic [ref=f5e599]:
                          - generic [ref=f5e600]: 
                          - generic [ref=f5e603]:
                            - generic [ref=f5e604]: 17/12/2026
                            - generic [ref=f5e605]: 10:00
                          - generic [ref=f5e606]: 
                      - cell "68969" [ref=f5e609]
                      - cell [ref=f5e610]
                      - cell "11121112689692026ed691" [ref=f5e611]
                      - cell [ref=f5e612]:
                        - button "1" [ref=f5e614]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e615]
                      - cell "Berretsi da" [ref=f5e618]
                      - cell [ref=f5e626]:
                        - button "Gehiago" [ref=f5e629]:
                          - generic [ref=f5e630]: 
                    - row [ref=f5e632] [cursor=pointer]:
                      - cell [ref=f5e633]:
                        - checkbox "Hautatu" [ref=f5e638]
                      - cell " 17/12/2026 10:00 " [ref=f5e641]:
                        - generic [ref=f5e642]:
                          - generic [ref=f5e643]: 
                          - generic [ref=f5e646]:
                            - generic [ref=f5e647]: 17/12/2026
                            - generic [ref=f5e648]: 10:00
                          - generic [ref=f5e649]: 
                      - cell "68966" [ref=f5e652]
                      - cell [ref=f5e653]
                      - cell "1112111268966202649061" [ref=f5e654]
                      - cell [ref=f5e655]:
                        - button "1" [ref=f5e657]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e658]
                      - cell "Berretsi da" [ref=f5e661]
                      - cell [ref=f5e669]:
                        - button "Gehiago" [ref=f5e672]:
                          - generic [ref=f5e673]: 
                    - row [ref=f5e675] [cursor=pointer]:
                      - cell [ref=f5e676]:
                        - checkbox "Hautatu" [ref=f5e681]
                      - cell " 17/12/2026 10:00 " [ref=f5e684]:
                        - generic [ref=f5e685]:
                          - generic [ref=f5e686]: 
                          - generic [ref=f5e689]:
                            - generic [ref=f5e690]: 17/12/2026
                            - generic [ref=f5e691]: 10:00
                          - generic [ref=f5e692]: 
                      - cell "68968" [ref=f5e695]
                      - cell [ref=f5e696]
                      - cell "1112111268968202610977" [ref=f5e697]
                      - cell [ref=f5e698]:
                        - button "1" [ref=f5e700]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e701]
                      - cell "Berretsi da" [ref=f5e704]
                      - cell [ref=f5e712]:
                        - button "Gehiago" [ref=f5e715]:
                          - generic [ref=f5e716]: 
                    - row [ref=f5e718] [cursor=pointer]:
                      - cell [ref=f5e719]:
                        - checkbox "Hautatu" [ref=f5e724]
                      - cell " 17/12/2026 10:00 " [ref=f5e727]:
                        - generic [ref=f5e728]:
                          - generic [ref=f5e729]: 
                          - generic [ref=f5e732]:
                            - generic [ref=f5e733]: 17/12/2026
                            - generic [ref=f5e734]: 10:00
                          - generic [ref=f5e735]: 
                      - cell "68970" [ref=f5e738]
                      - cell [ref=f5e739]
                      - cell "1112111268970202649423" [ref=f5e740]
                      - cell [ref=f5e741]:
                        - button "1" [ref=f5e743]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e744]
                      - cell "Berretsi da" [ref=f5e747]
                      - cell [ref=f5e755]:
                        - button "Gehiago" [ref=f5e758]:
                          - generic [ref=f5e759]: 
                    - row [ref=f5e761] [cursor=pointer]:
                      - cell [ref=f5e762]:
                        - checkbox "Hautatu" [ref=f5e767]
                      - cell " 17/12/2026 10:00 " [ref=f5e770]:
                        - generic [ref=f5e771]:
                          - generic [ref=f5e772]: 
                          - generic [ref=f5e775]:
                            - generic [ref=f5e776]: 17/12/2026
                            - generic [ref=f5e777]: 10:00
                          - generic [ref=f5e778]: 
                      - cell "68962" [ref=f5e781]
                      - cell [ref=f5e782]
                      - cell "11121112689622026d9e49" [ref=f5e783]
                      - cell [ref=f5e784]:
                        - button "1" [ref=f5e786]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e787]
                      - cell "Berretsi da" [ref=f5e790]
                      - cell [ref=f5e798]:
                        - button "Gehiago" [ref=f5e801]:
                          - generic [ref=f5e802]: 
                    - row [ref=f5e804] [cursor=pointer]:
                      - cell [ref=f5e805]:
                        - checkbox "Hautatu" [ref=f5e810]
                      - cell " 17/12/2026 10:00 " [ref=f5e813]:
                        - generic [ref=f5e814]:
                          - generic [ref=f5e815]: 
                          - generic [ref=f5e818]:
                            - generic [ref=f5e819]: 17/12/2026
                            - generic [ref=f5e820]: 10:00
                          - generic [ref=f5e821]: 
                      - cell "68971" [ref=f5e824]
                      - cell [ref=f5e825]
                      - cell "11121112689712026e600d" [ref=f5e826]
                      - cell [ref=f5e827]:
                        - button "1" [ref=f5e829]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e830]
                      - cell "Berretsi da" [ref=f5e833]
                      - cell [ref=f5e841]:
                        - button "Gehiago" [ref=f5e844]:
                          - generic [ref=f5e845]: 
                    - row [ref=f5e847] [cursor=pointer]:
                      - cell [ref=f5e848]:
                        - checkbox "Hautatu" [ref=f5e853]
                      - cell " 17/12/2026 10:00 " [ref=f5e856]:
                        - generic [ref=f5e857]:
                          - generic [ref=f5e858]: 
                          - generic [ref=f5e861]:
                            - generic [ref=f5e862]: 17/12/2026
                            - generic [ref=f5e863]: 10:00
                          - generic [ref=f5e864]: 
                      - cell "68973" [ref=f5e867]
                      - cell [ref=f5e868]
                      - cell "111211126897320267b2e9" [ref=f5e869]
                      - cell [ref=f5e870]:
                        - button "1" [ref=f5e872]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e873]
                      - cell "Berretsi da" [ref=f5e876]
                      - cell [ref=f5e884]:
                        - button "Gehiago" [ref=f5e887]:
                          - generic [ref=f5e888]: 
                    - row [ref=f5e890] [cursor=pointer]:
                      - cell [ref=f5e891]:
                        - checkbox "Hautatu" [ref=f5e896]
                      - cell " 17/12/2026 10:00 " [ref=f5e899]:
                        - generic [ref=f5e900]:
                          - generic [ref=f5e901]: 
                          - generic [ref=f5e904]:
                            - generic [ref=f5e905]: 17/12/2026
                            - generic [ref=f5e906]: 10:00
                          - generic [ref=f5e907]: 
                      - cell "68974" [ref=f5e910]
                      - cell [ref=f5e911]
                      - cell "11121112689742026a38c4" [ref=f5e912]
                      - cell [ref=f5e913]:
                        - button "1" [ref=f5e915]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e916]
                      - cell "Berretsi da" [ref=f5e919]
                      - cell [ref=f5e927]:
                        - button "Gehiago" [ref=f5e930]:
                          - generic [ref=f5e931]: 
                    - row [ref=f5e933] [cursor=pointer]:
                      - cell [ref=f5e934]:
                        - checkbox "Hautatu" [ref=f5e939]
                      - cell " 17/12/2026 10:00 " [ref=f5e942]:
                        - generic [ref=f5e943]:
                          - generic [ref=f5e944]: 
                          - generic [ref=f5e947]:
                            - generic [ref=f5e948]: 17/12/2026
                            - generic [ref=f5e949]: 10:00
                          - generic [ref=f5e950]: 
                      - cell "68967" [ref=f5e953]
                      - cell [ref=f5e954]
                      - cell "111211126896720265c921" [ref=f5e955]
                      - cell [ref=f5e956]:
                        - button "1" [ref=f5e958]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e959]
                      - cell "Abian" [ref=f5e962]
                      - cell [ref=f5e970]:
                        - button "Gehiago" [ref=f5e973]:
                          - generic [ref=f5e974]: 
                    - row [ref=f5e976] [cursor=pointer]:
                      - cell [ref=f5e977]:
                        - checkbox "Hautatu" [ref=f5e982]
                      - cell " 17/12/2026 10:00 " [ref=f5e985]:
                        - generic [ref=f5e986]:
                          - generic [ref=f5e987]: 
                          - generic [ref=f5e990]:
                            - generic [ref=f5e991]: 17/12/2026
                            - generic [ref=f5e992]: 10:00
                          - generic [ref=f5e993]: 
                      - cell "68976" [ref=f5e996]
                      - cell [ref=f5e997]
                      - cell "111211126897620269c70c" [ref=f5e998]
                      - cell [ref=f5e999]:
                        - button "2" [ref=f5e1001]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e1002]
                      - cell "Berretsi da" [ref=f5e1005]
                      - cell [ref=f5e1013]:
                        - button "Gehiago" [ref=f5e1016]:
                          - generic [ref=f5e1017]: 
                    - row [ref=f5e1019] [cursor=pointer]:
                      - cell [ref=f5e1020]:
                        - checkbox "Hautatu" [ref=f5e1025]
                      - cell " 17/12/2026 10:00 " [ref=f5e1028]:
                        - generic [ref=f5e1029]:
                          - generic [ref=f5e1030]: 
                          - generic [ref=f5e1033]:
                            - generic [ref=f5e1034]: 17/12/2026
                            - generic [ref=f5e1035]: 10:00
                          - generic [ref=f5e1036]: 
                      - cell "68978" [ref=f5e1039]
                      - cell [ref=f5e1040]
                      - cell "11121112689782026e761f" [ref=f5e1041]
                      - cell [ref=f5e1042]:
                        - button "1" [ref=f5e1044]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e1045]
                      - cell "Berretsi da" [ref=f5e1048]
                      - cell [ref=f5e1056]:
                        - button "Gehiago" [ref=f5e1059]:
                          - generic [ref=f5e1060]: 
                - generic [ref=f5e1062]:
                  - generic [ref=f5e1063]: 1 - 20 of 83
                  - navigation "Paginación de resultados" [ref=f5e1066]:
                    - generic [ref=f5e1067]:
                      - button "Página 1" [ref=f5e1068] [cursor=pointer]: "1"
                      - button "Página 2" [ref=f5e1069] [cursor=pointer]: "2"
                      - button "Página 3" [ref=f5e1070] [cursor=pointer]: "3"
                      - button "Página 4" [ref=f5e1071] [cursor=pointer]: "4"
                      - button "Página 5" [ref=f5e1072] [cursor=pointer]: "5"
                    - button "Página siguiente" [ref=f5e1074] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e1075]: 
            - generic [ref=f5e1077]:
              - generic [ref=f5e1078] [cursor=pointer]: Aviso legal y Términos y condiciones de uso
              - generic [ref=f5e1079] [cursor=pointer]: Política de privacidad de Councilbox Technology S.L.
            - generic [ref=f5e1080]:
              - generic [ref=f5e1081]:
                - generic [ref=f5e1082] [cursor=pointer]: 
                - generic [ref=f5e1084]: 0 hautatuta
              - generic [ref=f5e1087] [cursor=pointer]:
                - generic [ref=f5e1089]: 
                - generic [ref=f5e1090]: HAUTATU GUZTIAK
  - generic [ref=f5e1091]:
    - generic [ref=f5e1095]:
      - generic [ref=f5e1096]: Bertsio berria OVAC 8.8
      - generic [ref=f5e1097]:
        - generic [ref=f5e1098]: Aplikazioa azken bertsiora eguneratu dugu esperientziarik onena eskaintzeko. Eguneraketa honek hobekuntza garrantzitsuak, akatsen zuzenketak eta optimizazioak dakartza, erabiltzeko atseginagoa eta errazagoa izan dadin.
        - generic [ref=f5e1099]: Ikusi berritasunak
    - button [ref=f5e1105] [cursor=pointer]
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