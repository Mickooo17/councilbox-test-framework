# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Details Page Tests >> The administrator can modify the role of a user @OVAC-5511 @regression
- Location: tests/users/usersTests.spec.ts:779:7

# Error details

```
Test timeout of 60000ms exceeded while running "beforeEach" hook.
```

```
Error: page.waitForLoadState: Test timeout of 60000ms exceeded.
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
        - generic [ref=e62]: © 2026 v8.8.5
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
                      - cell " 26/12/2026 15:30" [ref=e228]:
                        - generic [ref=e229]:
                          - generic [ref=e230]: 
                          - generic [ref=e233]:
                            - generic [ref=e234]: 26/12/2026
                            - generic [ref=e235]: 15:30
                      - cell "68888" [ref=e236]
                      - cell [ref=e237]
                      - cell "111211126888820267c7ae" [ref=e238]
                      - cell [ref=e239]:
                        - button "0" [ref=e241]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e242]
                      - cell "Confirmed" [ref=e245]
                      - cell [ref=e253]:
                        - button "More" [ref=e256]:
                          - generic [ref=e257]: 
                    - row [ref=e259] [cursor=pointer]:
                      - cell [ref=e260]:
                        - checkbox "Select" [ref=e265]
                      - cell " 26/12/2026 13:30" [ref=e268]:
                        - generic [ref=e269]:
                          - generic [ref=e270]: 
                          - generic [ref=e273]:
                            - generic [ref=e274]: 26/12/2026
                            - generic [ref=e275]: 13:30
                      - cell "68885" [ref=e276]
                      - cell [ref=e277]
                      - cell "1112111268885202602f08" [ref=e278]
                      - cell [ref=e279]:
                        - button "0" [ref=e281]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e282]
                      - cell "Confirmed" [ref=e285]
                      - cell [ref=e293]:
                        - button "More" [ref=e296]:
                          - generic [ref=e297]: 
                    - row [ref=e299] [cursor=pointer]:
                      - cell [ref=e300]:
                        - checkbox "Select" [ref=e305]
                      - cell " 26/12/2026 10:45" [ref=e308]:
                        - generic [ref=e309]:
                          - generic [ref=e310]: 
                          - generic [ref=e313]:
                            - generic [ref=e314]: 26/12/2026
                            - generic [ref=e315]: 10:45
                      - cell "68882" [ref=e316]
                      - cell [ref=e317]
                      - cell "111211126888220269f42b" [ref=e318]
                      - cell [ref=e319]:
                        - button "0" [ref=e321]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e322]
                      - cell "Confirmed" [ref=e325]
                      - cell [ref=e333]:
                        - button "More" [ref=e336]:
                          - generic [ref=e337]: 
                    - row [ref=e339] [cursor=pointer]:
                      - cell [ref=e340]:
                        - checkbox "Select" [ref=e345]
                      - cell " 26/12/2026 08:45" [ref=e348]:
                        - generic [ref=e349]:
                          - generic [ref=e350]: 
                          - generic [ref=e353]:
                            - generic [ref=e354]: 26/12/2026
                            - generic [ref=e355]: 08:45
                      - cell "69605" [ref=e356]
                      - cell [ref=e357]
                      - cell "111211126960520261dc92" [ref=e358]
                      - cell [ref=e359]:
                        - button "4" [ref=e361]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e363]
                      - cell "Confirmed" [ref=e366]
                      - cell [ref=e374]:
                        - button "More" [ref=e377]:
                          - generic [ref=e378]: 
                    - row [ref=e380] [cursor=pointer]:
                      - cell [ref=e381]:
                        - checkbox "Select" [ref=e386]
                      - cell " 26/12/2026 08:00" [ref=e389]:
                        - generic [ref=e390]:
                          - generic [ref=e391]: 
                          - generic [ref=e394]:
                            - generic [ref=e395]: 26/12/2026
                            - generic [ref=e396]: 08:00
                      - cell "69604" [ref=e397]
                      - cell [ref=e398]
                      - cell "1112111269604202634f57" [ref=e399]
                      - cell [ref=e400]:
                        - button "4" [ref=e402]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e404]
                      - cell "Pending report" [ref=e407]
                      - cell [ref=e415]:
                        - button "More" [ref=e418]:
                          - generic [ref=e419]: 
                    - row [ref=e421] [cursor=pointer]:
                      - cell [ref=e422]:
                        - checkbox "Select" [ref=e427]
                      - cell " 25/12/2026 10:00 " [ref=e430]:
                        - generic [ref=e431]:
                          - generic [ref=e432]: 
                          - generic [ref=e435]:
                            - generic [ref=e436]: 25/12/2026
                            - generic [ref=e437]: 10:00
                          - generic [ref=e438]: 
                      - cell "69704" [ref=e441]
                      - cell [ref=e442]
                      - cell "11121112697042026ec88a" [ref=e443]
                      - cell [ref=e444]:
                        - button "1" [ref=e446]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e447]
                      - cell "Confirmed" [ref=e450]
                      - cell [ref=e458]:
                        - button "More" [ref=e461]:
                          - generic [ref=e462]: 
                    - row [ref=e464] [cursor=pointer]:
                      - cell [ref=e465]:
                        - checkbox "Select" [ref=e470]
                      - cell " 25/12/2026 10:00 " [ref=e473]:
                        - generic [ref=e474]:
                          - generic [ref=e475]: 
                          - generic [ref=e478]:
                            - generic [ref=e479]: 25/12/2026
                            - generic [ref=e480]: 10:00
                          - generic [ref=e481]: 
                      - cell "69702" [ref=e484]
                      - cell [ref=e485]
                      - cell "11121112697022026c7b05" [ref=e486]
                      - cell [ref=e487]:
                        - button "1" [ref=e489]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e490]
                      - cell "Confirmed" [ref=e493]
                      - cell [ref=e501]:
                        - button "More" [ref=e504]:
                          - generic [ref=e505]: 
                    - row [ref=e507] [cursor=pointer]:
                      - cell [ref=e508]:
                        - checkbox "Select" [ref=e513]
                      - cell " 25/12/2026 10:00 " [ref=e516]:
                        - generic [ref=e517]:
                          - generic [ref=e518]: 
                          - generic [ref=e521]:
                            - generic [ref=e522]: 25/12/2026
                            - generic [ref=e523]: 10:00
                          - generic [ref=e524]: 
                      - cell "69705" [ref=e527]
                      - cell [ref=e528]
                      - cell "111211126970520269c721" [ref=e529]
                      - cell [ref=e530]:
                        - button "2" [ref=e532]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e533]
                      - cell "Confirmed" [ref=e536]
                      - cell [ref=e544]:
                        - button "More" [ref=e547]:
                          - generic [ref=e548]: 
                    - row [ref=e550] [cursor=pointer]:
                      - cell [ref=e551]:
                        - checkbox "Select" [ref=e556]
                      - cell " 25/12/2026 10:00 " [ref=e559]:
                        - generic [ref=e560]:
                          - generic [ref=e561]: 
                          - generic [ref=e564]:
                            - generic [ref=e565]: 25/12/2026
                            - generic [ref=e566]: 10:00
                          - generic [ref=e567]: 
                      - cell "69695" [ref=e570]
                      - cell [ref=e571]
                      - cell "1112111269695202630671" [ref=e572]
                      - cell [ref=e573]:
                        - button "1" [ref=e575]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e576]
                      - cell "Confirmed" [ref=e579]
                      - cell [ref=e587]:
                        - button "More" [ref=e590]:
                          - generic [ref=e591]: 
                    - row [ref=e593] [cursor=pointer]:
                      - cell [ref=e594]:
                        - checkbox "Select" [ref=e599]
                      - cell " 25/12/2026 10:00 " [ref=e602]:
                        - generic [ref=e603]:
                          - generic [ref=e604]: 
                          - generic [ref=e607]:
                            - generic [ref=e608]: 25/12/2026
                            - generic [ref=e609]: 10:00
                          - generic [ref=e610]: 
                      - cell "69703" [ref=e613]
                      - cell [ref=e614]
                      - cell "11121112697032026057f7" [ref=e615]
                      - cell [ref=e616]:
                        - button "1" [ref=e618]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e619]
                      - cell "Confirmed" [ref=e622]
                      - cell [ref=e630]:
                        - button "More" [ref=e633]:
                          - generic [ref=e634]: 
                    - row [ref=e636] [cursor=pointer]:
                      - cell [ref=e637]:
                        - checkbox "Select" [ref=e642]
                      - cell " 25/12/2026 10:00 " [ref=e645]:
                        - generic [ref=e646]:
                          - generic [ref=e647]: 
                          - generic [ref=e650]:
                            - generic [ref=e651]: 25/12/2026
                            - generic [ref=e652]: 10:00
                          - generic [ref=e653]: 
                      - cell "69698" [ref=e656]
                      - cell [ref=e657]
                      - cell "1112111269698202610342" [ref=e658]
                      - cell [ref=e659]:
                        - button "1" [ref=e661]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e662]
                      - cell "Confirmed" [ref=e665]
                      - cell [ref=e673]:
                        - button "More" [ref=e676]:
                          - generic [ref=e677]: 
                    - row [ref=e679] [cursor=pointer]:
                      - cell [ref=e680]:
                        - checkbox "Select" [ref=e685]
                      - cell " 25/12/2026 10:00 " [ref=e688]:
                        - generic [ref=e689]:
                          - generic [ref=e690]: 
                          - generic [ref=e693]:
                            - generic [ref=e694]: 25/12/2026
                            - generic [ref=e695]: 10:00
                          - generic [ref=e696]: 
                      - cell "69697" [ref=e699]
                      - cell [ref=e700]
                      - cell "11121112696972026e3ee3" [ref=e701]
                      - cell [ref=e702]:
                        - button "1" [ref=e704]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e705]
                      - cell "Confirmed" [ref=e708]
                      - cell [ref=e716]:
                        - button "More" [ref=e719]:
                          - generic [ref=e720]: 
                    - row [ref=e722] [cursor=pointer]:
                      - cell [ref=e723]:
                        - checkbox "Select" [ref=e728]
                      - cell " 25/12/2026 10:00 " [ref=e731]:
                        - generic [ref=e732]:
                          - generic [ref=e733]: 
                          - generic [ref=e736]:
                            - generic [ref=e737]: 25/12/2026
                            - generic [ref=e738]: 10:00
                          - generic [ref=e739]: 
                      - cell "69701" [ref=e742]
                      - cell [ref=e743]
                      - cell "1112111269701202638751" [ref=e744]
                      - cell [ref=e745]:
                        - button "1" [ref=e747]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e748]
                      - cell "Confirmed" [ref=e751]
                      - cell [ref=e759]:
                        - button "More" [ref=e762]:
                          - generic [ref=e763]: 
                    - row [ref=e765] [cursor=pointer]:
                      - cell [ref=e766]:
                        - checkbox "Select" [ref=e771]
                      - cell " 25/12/2026 10:00 " [ref=e774]:
                        - generic [ref=e775]:
                          - generic [ref=e776]: 
                          - generic [ref=e779]:
                            - generic [ref=e780]: 25/12/2026
                            - generic [ref=e781]: 10:00
                          - generic [ref=e782]: 
                      - cell "69700" [ref=e785]
                      - cell [ref=e786]
                      - cell "1112111269700202627c6c" [ref=e787]
                      - cell [ref=e788]:
                        - button "1" [ref=e790]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e791]
                      - cell "Confirmed" [ref=e794]
                      - cell [ref=e802]:
                        - button "More" [ref=e805]:
                          - generic [ref=e806]: 
                    - row [ref=e808] [cursor=pointer]:
                      - cell [ref=e809]:
                        - checkbox "Select" [ref=e814]
                      - cell " 25/12/2026 10:00 " [ref=e817]:
                        - generic [ref=e818]:
                          - generic [ref=e819]: 
                          - generic [ref=e822]:
                            - generic [ref=e823]: 25/12/2026
                            - generic [ref=e824]: 10:00
                          - generic [ref=e825]: 
                      - cell "69690" [ref=e828]
                      - cell [ref=e829]
                      - cell "1112111269690202653755" [ref=e830]
                      - cell [ref=e831]:
                        - button "1" [ref=e833]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e834]
                      - cell "Confirmed" [ref=e837]
                      - cell [ref=e845]:
                        - button "More" [ref=e848]:
                          - generic [ref=e849]: 
                    - row [ref=e851] [cursor=pointer]:
                      - cell [ref=e852]:
                        - checkbox "Select" [ref=e857]
                      - cell " 25/12/2026 10:00 " [ref=e860]:
                        - generic [ref=e861]:
                          - generic [ref=e862]: 
                          - generic [ref=e865]:
                            - generic [ref=e866]: 25/12/2026
                            - generic [ref=e867]: 10:00
                          - generic [ref=e868]: 
                      - cell "69694" [ref=e871]
                      - cell [ref=e872]
                      - cell "11121112696942026001a5" [ref=e873]
                      - cell [ref=e874]:
                        - button "1" [ref=e876]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e877]
                      - cell "Confirmed" [ref=e880]
                      - cell [ref=e888]:
                        - button "More" [ref=e891]:
                          - generic [ref=e892]: 
                    - row [ref=e894] [cursor=pointer]:
                      - cell [ref=e895]:
                        - checkbox "Select" [ref=e900]
                      - cell " 25/12/2026 10:00 " [ref=e903]:
                        - generic [ref=e904]:
                          - generic [ref=e905]: 
                          - generic [ref=e908]:
                            - generic [ref=e909]: 25/12/2026
                            - generic [ref=e910]: 10:00
                          - generic [ref=e911]: 
                      - cell "69696" [ref=e914]
                      - cell [ref=e915]
                      - cell "111211126969620267ded3" [ref=e916]
                      - cell [ref=e917]:
                        - button "1" [ref=e919]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e920]
                      - cell "Confirmed" [ref=e923]
                      - cell [ref=e931]:
                        - button "More" [ref=e934]:
                          - generic [ref=e935]: 
                    - row [ref=e937] [cursor=pointer]:
                      - cell [ref=e938]:
                        - checkbox "Select" [ref=e943]
                      - cell " 25/12/2026 10:00 " [ref=e946]:
                        - generic [ref=e947]:
                          - generic [ref=e948]: 
                          - generic [ref=e951]:
                            - generic [ref=e952]: 25/12/2026
                            - generic [ref=e953]: 10:00
                          - generic [ref=e954]: 
                      - cell "69706" [ref=e957]
                      - cell [ref=e958]
                      - cell "11121112697062026060d4" [ref=e959]
                      - cell [ref=e960]:
                        - button "1" [ref=e962]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e963]
                      - cell "Confirmed" [ref=e966]
                      - cell [ref=e974]:
                        - button "More" [ref=e977]:
                          - generic [ref=e978]: 
                    - row [ref=e980] [cursor=pointer]:
                      - cell [ref=e981]:
                        - checkbox "Select" [ref=e986]
                      - cell " 25/12/2026 10:00 " [ref=e989]:
                        - generic [ref=e990]:
                          - generic [ref=e991]: 
                          - generic [ref=e994]:
                            - generic [ref=e995]: 25/12/2026
                            - generic [ref=e996]: 10:00
                          - generic [ref=e997]: 
                      - cell "69707" [ref=e1000]
                      - cell [ref=e1001]
                      - cell "11121112697072026a6e0a" [ref=e1002]
                      - cell [ref=e1003]:
                        - button "1" [ref=e1005]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e1006]
                      - cell "Confirmed" [ref=e1009]
                      - cell [ref=e1017]:
                        - button "More" [ref=e1020]:
                          - generic [ref=e1021]: 
                    - row [ref=e1023] [cursor=pointer]:
                      - cell [ref=e1024]:
                        - checkbox "Select" [ref=e1029]
                      - cell " 25/12/2026 10:00 " [ref=e1032]:
                        - generic [ref=e1033]:
                          - generic [ref=e1034]: 
                          - generic [ref=e1037]:
                            - generic [ref=e1038]: 25/12/2026
                            - generic [ref=e1039]: 10:00
                          - generic [ref=e1040]: 
                      - cell "69709" [ref=e1043]
                      - cell [ref=e1044]
                      - cell "1112111269709202643082" [ref=e1045]
                      - cell [ref=e1046]:
                        - button "1" [ref=e1048]
                      - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e1049]
                      - cell "Confirmed" [ref=e1052]
                      - cell [ref=e1060]:
                        - button "More" [ref=e1063]:
                          - generic [ref=e1064]: 
                - generic [ref=e1066]:
                  - generic [ref=e1067]: 1 - 20 of 248
                  - navigation "Paginación de resultados" [ref=e1070]:
                    - generic [ref=e1071]:
                      - button "Página 1" [ref=e1072] [cursor=pointer]: "1"
                      - button "Página 2" [ref=e1073] [cursor=pointer]: "2"
                      - button "Página 3" [ref=e1074] [cursor=pointer]: "3"
                      - generic [ref=e1078]:
                        - generic [ref=e1079] [cursor=pointer]:
                          - generic [ref=e1080]: ...
                          - combobox "Ir a otra página": ...
                        - group [aria-hidden]
                      - button "Página 11" [ref=e1082] [cursor=pointer]: "11"
                      - button "Página 12" [ref=e1083] [cursor=pointer]: "12"
                      - button "Página 13" [ref=e1084] [cursor=pointer]: "13"
                    - button "Página siguiente" [ref=e1086] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e1087]: 
            - generic [ref=e1089]:
              - generic [ref=e1090] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=e1091] [cursor=pointer]: Privacy policy
            - generic [ref=e1092]:
              - generic [ref=e1093]:
                - generic [ref=e1094] [cursor=pointer]: 
                - generic [ref=e1096]: 0 selected
              - generic [ref=e1099] [cursor=pointer]:
                - generic [ref=e1101]: 
                - generic [ref=e1102]: SELECT ALL
  - generic [ref=e1103]:
    - generic [ref=e1107]:
      - generic [ref=e1108]: New version OVAC 8.8
      - generic [ref=e1109]:
        - generic [ref=e1110]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e1111]: Review upgrades
    - button [ref=e1117] [cursor=pointer]
```

# Test source

```ts
  448 |         }
  449 |     });
  450 | });
  451 | 
  452 | f.test.describe('Users - Edit Language Tests', () => {
  453 |     f.test.describe.configure({ mode: 'serial' });
  454 | 
  455 |     let sharedUser: CreatedUserData;
  456 | 
  457 |     f.test.beforeAll(async ({ request }) => {
  458 |         // Create 1 single Admin Agent user via API for all language tests
  459 |         sharedUser = await UserApiHelper.createAdminAgentUser(request, { preferredLanguage: 'en' });
  460 |         expect(sharedUser).toBeDefined();
  461 |         expect(sharedUser.id).toBeGreaterThan(0);
  462 |     });
  463 | 
  464 |     f.test.beforeEach(async ({ homePage, usersPage }) => {
  465 |         await homePage.validateHomePageIsOpened();
  466 |         await usersPage.dismissToastOrModal();
  467 |         if (!usersPage.page.url().includes('/users')) {
  468 |             await usersPage.navigateToUsers();
  469 |         }
  470 |         await usersPage.searchUser(sharedUser.email);
  471 |         await usersPage.verifyUserInTable(sharedUser.fullName);
  472 |     });
  473 | 
  474 |     f.test('The user is able to change the Language to Italiano @smoke @regression @XR-2540', async ({ usersPage }) => {
  475 |         await usersPage.editUser({ language: 'Italiano' });
  476 |         await usersPage.verifyUserEditedAlert();
  477 |         await usersPage.verifyLanguageInEditForm('Italiano');
  478 |         await usersPage.clickBackButton();
  479 |     });
  480 | 
  481 |     f.test('The user is able to change the Language to Catala @smoke @regression @XR-2541', async ({ usersPage }) => {
  482 |         await usersPage.editUser({ language: 'Catala' });
  483 |         await usersPage.verifyUserEditedAlert();
  484 |         await usersPage.verifyLanguageInEditForm('Catala');
  485 |         await usersPage.clickBackButton();
  486 |     });
  487 | 
  488 |     f.test('The user is able to change the Language to Euskera @smoke @regression @XR-2542', async ({ usersPage }) => {
  489 |         await usersPage.editUser({ language: 'Euskera' });
  490 |         await usersPage.verifyUserEditedAlert();
  491 |         await usersPage.verifyLanguageInEditForm('Euskera');
  492 |         await usersPage.clickBackButton();
  493 |     });
  494 | 
  495 |     f.test('The user is able to change the Language to Espanol @smoke @regression @XR-2543', async ({ usersPage }) => {
  496 |         await usersPage.editUser({ language: 'Español' });
  497 |         await usersPage.verifyUserEditedAlert();
  498 |         await usersPage.verifyLanguageInEditForm('Español');
  499 |         await usersPage.clickBackButton();
  500 | 
  501 |         // Cleanup: re-filter after Back reset and delete the shared user
  502 |         await usersPage.searchUser(sharedUser.email);
  503 |         await usersPage.verifyUserInTable(sharedUser.fullName);
  504 |         await usersPage.deleteUser(sharedUser.fullName);
  505 |         await usersPage.verifyUserDeletedAlert();
  506 |     });
  507 | 
  508 |     f.test.afterAll(async ({ request }) => {
  509 |         if (sharedUser?.id) {
  510 |             await UserApiHelper.deleteUser(request, sharedUser.id).catch(() => {});
  511 |         }
  512 |     });
  513 | });
  514 | 
  515 | f.test.describe('Users - Table Header & Display Tests', () => {
  516 |     f.test.beforeEach(async ({ homePage, usersPage }) => {
  517 |         await homePage.validateHomePageIsOpened();
  518 |         await usersPage.dismissModal();
  519 |         await usersPage.selectQADevCompany();
  520 |         await usersPage.page.waitForLoadState('networkidle');
  521 |         await usersPage.navigateToUsers();
  522 |     });
  523 | 
  524 |     f.test('When opening "Users" page - external ID label is displayed properly in the header @XR-3032 @regression', async ({ usersPage }) => {
  525 |         await usersPage.verifyExternalIdHeaderDisplayed();
  526 |     });
  527 | 
  528 |     f.test('Ratings are showing in proper colour on the "Users" page @XR-3060 @regression', async ({ usersPage }) => {
  529 |         await usersPage.verifyRatingColorsInTable();
  530 |     });
  531 | 
  532 |     f.test('It is possible to filter users by "Name" on the "Users" page @XR-2989 @regression', async ({ usersPage }) => {
  533 |         await usersPage.selectColumnSortOption('Name');
  534 |         await usersPage.clickSortArrowInFirstColumn();
  535 |     });
  536 | 
  537 |     f.test('It is possible to filter users by "Surname" on the "Users" page @XR-2988 @regression', async ({ usersPage }) => {
  538 |         await usersPage.selectColumnSortOption('Surname');
  539 |         await usersPage.clickSortArrowInFirstColumn();
  540 |     });
  541 | });
  542 | 
  543 | f.test.describe('Users - Details Page Tests', () => {
  544 |     f.test.beforeEach(async ({ homePage, usersPage }) => {
  545 |         await homePage.validateHomePageIsOpened();
  546 |         await usersPage.dismissModal();
  547 |         await usersPage.selectQADevCompany();
> 548 |         await usersPage.page.waitForLoadState('networkidle');
      |                              ^ Error: page.waitForLoadState: Test timeout of 60000ms exceeded.
  549 |         await usersPage.navigateToUsers();
  550 |     });
  551 | 
  552 |     f.test('On the user page, the appointments tab with appointments is displayed @XR-2967 @regression', async ({ usersPage }) => {
  553 |         await usersPage.clickUserRow(/Ammar\s+Mi[cč]ijevi[cć]/i);
  554 |         await usersPage.clickAppointmentsTabOnUserDetails();
  555 |         await usersPage.verifyUserAppointmentsTableDisplayed();
  556 |     });
  557 | 
  558 |     f.test('The users page shows the "Activity" tab for users @XR-2999 @regression', async ({ usersPage }) => {
  559 |         await usersPage.clickUserRow('Ammar Professional');
  560 |         await usersPage.verifyActivityTabDisplayed();
  561 |     });
  562 | 
  563 |     f.test('The user can modify the month on the "Activity" tab @XR-3000 @regression', async ({ usersPage }) => {
  564 |         await usersPage.clickUserRow('Ammar Professional');
  565 |         await usersPage.clickActivityTabOnUserDetails();
  566 |         await usersPage.modifyMonthOnActivityTab();
  567 |     });
  568 | 
  569 |     f.test('On the users page, on the "Activity" tab, the user can hover over the charts @XR-3001 @regression', async ({ usersPage }) => {
  570 |         await usersPage.clickUserRow('Ammar Professional');
  571 |         await usersPage.clickActivityTabOnUserDetails();
  572 |         await usersPage.hoverOverActivityChart();
  573 |     });
  574 | 
  575 |     f.test('Verify that "Edit user" page contains all fields @XR-2564 @OVAC-5197 @regression', async ({ usersPage }) => {
  576 |         // 1-3. Logged in and navigate to Users
  577 |         // 4. Click on user row and verify all edit fields and tabs are displayed
  578 |         await usersPage.clickFirstUserRow();
  579 |         await usersPage.verifyEditUserPageContainsAllFieldsAndTabs();
  580 |     });
  581 | 
  582 | 
  583 |     f.test('The user can choose appointments with a In pause status on the Users page @XR-3275 @OVAC-5734 @regression', async ({ usersPage, page }) => {
  584 |         await usersPage.clickFirstUserRow();
  585 |         const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
  586 |         await appTab.waitFor({ state: 'visible', timeout: 10000 });
  587 |         await appTab.click();
  588 | 
  589 |         const statusCombo = page.getByRole('combobox', { name: /Status|Estado/i }).or(
  590 |             page.locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"]')
  591 |         ).first();
  592 |         await f.expect(statusCombo).toBeVisible({ timeout: 15000 });
  593 |         await statusCombo.click({ force: true });
  594 |         const inPauseOpt = page.locator('[role="option"], li').filter({ hasText: /In pause|En pausa/i }).first();
  595 |         await f.expect(inPauseOpt).toBeVisible({ timeout: 5000 });
  596 |         await page.keyboard.press('Escape');
  597 |     });
  598 | 
  599 |     f.test('The Activity tab on the Users page displays appointments pie chart @XR-3276 @OVAC-5692 @regression', async ({ usersPage, page }) => {
  600 |         await usersPage.clickFirstUserRow();
  601 |         const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
  602 |         await appTab.waitFor({ state: 'visible', timeout: 10000 });
  603 |         await appTab.click();
  604 | 
  605 |         const charts = page.locator('canvas, svg, [class*="chart" i]').first();
  606 |         await f.expect(charts).toBeVisible({ timeout: 15000 });
  607 |     });
  608 | 
  609 |     f.test('The "Process" tab is visible on the user\'s page @OVAC-5048 @regression', async ({ usersPage }) => {
  610 |         // 1-3. Navigate to Users page and click user
  611 |         await usersPage.clickFirstUserRow();
  612 | 
  613 |         // 4. Verify "Process" / "Processes" tab is displayed
  614 |         await usersPage.verifyProcessesTabDisplayed();
  615 |     });
  616 | 
  617 |     f.test('The "Process" tab accurately displays the count of processes on the user\'s page @OVAC-5047 @regression', async ({ usersPage }) => {
  618 |         // 1-4. Navigate to Users and open user details
  619 |         await usersPage.clickFirstUserRow();
  620 | 
  621 |         // 5. Click on "Process" tab and verify table and process count
  622 |         await usersPage.clickProcessesTabOnUserDetails();
  623 |         const countText = await usersPage.verifyUserProcessesTableDisplayed();
  624 |         f.expect(countText).toBeTruthy();
  625 |     });
  626 | 
  627 |     f.test('The user can access and apply all filters on the "Process" tab of the user\'s page @OVAC-5045 @regression', async ({ usersPage }) => {
  628 |         // 1-4. Navigate to user details
  629 |         await usersPage.clickFirstUserRow();
  630 | 
  631 |         // 5-6. Click Process tab and verify filters can be accessed
  632 |         await usersPage.clickProcessesTabOnUserDetails();
  633 |         await usersPage.verifyProcessesFiltersDisplayed();
  634 |     });
  635 | 
  636 |     f.test('The super administrator or administrator can export a file with users by using a certain filter on the users page @OVAC-5280 @regression', async ({ usersPage }) => {
  637 |         // 1-4. Trigger export procedure on Users page and verify file is downloaded
  638 |         const filename = await usersPage.exportUsersReport();
  639 |         f.expect(filename).toMatch(/\.(csv|xlsx|xls)$/i);
  640 |     });
  641 | 
  642 |     f.test('A file with appointments for a specific user can be exported by the super administrator or administrator @OVAC-5294 @regression', async ({ usersPage, page }) => {
  643 |         // 1-4. Navigate to user details
  644 |         await usersPage.clickUserRow('Ammar Professional');
  645 | 
  646 |         // 5. Navigate to Appointments tab
  647 |         const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
  648 |         await appTab.waitFor({ state: 'visible', timeout: 10000 });
```