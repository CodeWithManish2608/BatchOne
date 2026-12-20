# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PracticeProgram.spec.ts >> Login into RWE application
- Location: tests\PracticeProgram.spec.ts:4:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Project', { exact: true })
Expected: visible
Error: strict mode violation: getByText('Project', { exact: true }) resolved to 16 elements:
    1) <span class="rmText rmExpandDown">Project</span> aka getByRole('link', { name: 'Project', exact: true })
    2) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__0').getByText('Project', { exact: true })
    3) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__1').getByText('Project', { exact: true })
    4) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__2').getByText('Project', { exact: true })
    5) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__3').getByText('Project', { exact: true })
    6) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__4').getByText('Project', { exact: true })
    7) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__5 td').filter({ hasText: /^Project$/ })
    8) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__6 > td:nth-child(14)')
    9) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__7 > td:nth-child(14)')
    10) <td>Project</td> aka locator('#ctl00_ConPHRightTop_YALROGenGrid1_RadGrid1_ctl00__8 > td:nth-child(14)')
    ...

Call log:
  - Expect "toBeVisible" getByText('Project', { exact: true }) with timeout 15000ms
  - waiting for getByText('Project', { exact: true })

```

# Page snapshot

```yaml
- table [ref=f1e3]:
  - rowgroup [ref=f1e4]:
    - row [ref=f1e5]:
      - cell [ref=f1e6]:
        - table [ref=f1e7]:
          - rowgroup [ref=f1e8]:
            - row [ref=f1e9]:
              - cell [ref=f1e10]
              - cell [ref=f1e11]:
                - button "Home Page" [ref=f1e13] [cursor=pointer]
              - cell [ref=f1e14]
              - cell [ref=f1e15]:
                - list [ref=f1e17]:
                  - listitem [ref=f1e18]:
                    - link "Tools" [ref=f1e19] [cursor=pointer]:
                      - /url: "#"
                  - listitem [ref=f1e21]:
                    - link "Administration" [ref=f1e22] [cursor=pointer]:
                      - /url: "#"
                  - listitem [ref=f1e24]:
                    - link "Project" [ref=f1e25] [cursor=pointer]:
                      - /url: "#"
                  - listitem [ref=f1e27]:
                    - link "Parcel" [ref=f1e28] [cursor=pointer]:
                      - /url: "#"
                  - listitem [ref=f1e30]:
                    - link "Reports" [ref=f1e31] [cursor=pointer]:
                      - /url: "#"
                  - listitem [ref=f1e33]:
                    - link "My Preferences" [ref=f1e34] [cursor=pointer]:
                      - /url: "#"
                  - listitem [ref=f1e36]:
                    - link "Learn" [ref=f1e37] [cursor=pointer]:
                      - /url: "#"
              - cell [ref=f1e39]
              - cell
              - cell [ref=f1e40]:
                - button "Submit" [ref=f1e41] [cursor=pointer]
              - cell [ref=f1e42]
              - cell [ref=f1e43]:
                - generic [ref=f1e44]:
                  - text: geoAMPS, Support
                  - button "Logout" [ref=f1e45] [cursor=pointer]
              - cell [ref=f1e46]
        - iframe
    - row [ref=f1e47]:
      - cell [ref=f1e48]:
        - table [ref=f1e49]:
          - rowgroup [ref=f1e50]:
            - row [ref=f1e51]:
              - cell [ref=f1e52]:
                - list [ref=f1e54]:
                  - listitem [ref=f1e55]:
                    - link "Favorite Links" [ref=f1e56] [cursor=pointer]:
                      - /url: "#"
                    - table [ref=f1e61]:
                      - rowgroup [ref=f1e62]:
                        - row [ref=f1e63]:
                          - cell "My Approvals" [ref=f1e64] [cursor=pointer]
                        - row [ref=f1e65]:
                          - cell "My Requests" [ref=f1e66] [cursor=pointer]
                  - listitem [ref=f1e67]:
                    - link "Quick Links" [ref=f1e68] [cursor=pointer]:
                      - /url: "#"
                    - table [ref=f1e73]:
                      - rowgroup [ref=f1e74]:
                        - row [ref=f1e75]:
                          - cell [ref=f1e76]:
                            - link "Inbox" [ref=f1e77] [cursor=pointer]:
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkInbox", "", true, "", "", false, true))
                        - row [ref=f1e78]:
                          - cell [ref=f1e79]:
                            - link "Requested Documents" [ref=f1e80] [cursor=pointer]:
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkReqDocuments", "", true, "", "", false, true))
                        - row [ref=f1e81]:
                          - cell [ref=f1e82]:
                            - link "My Project" [ref=f1e83] [cursor=pointer]:
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkMyProjects", "", true, "", "", false, true))
                        - row [ref=f1e84]:
                          - cell [ref=f1e85]:
                            - link "Checklog Approvals" [ref=f1e86] [cursor=pointer]:
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkCheckLogApprovals", "", true, "", "", false, true))
                        - row [ref=f1e87]:
                          - cell [ref=f1e88]:
                            - link "Project Approvals" [ref=f1e89] [cursor=pointer]:
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkProjectApprovals", "", true, "", "", false, true))
            - row:
              - cell
      - cell [ref=f1e90]:
        - table [ref=f1e91]:
          - rowgroup [ref=f1e92]:
            - row:
              - cell
            - row [ref=f1e93]:
              - cell [ref=f1e94]:
                - table [ref=f1e95]:
                  - rowgroup [ref=f1e96]:
                    - row [ref=f1e97]:
                      - cell [ref=f1e98]:
                        - table [ref=f1e99]:
                          - rowgroup [ref=f1e100]:
                            - row [ref=f1e101]:
                              - cell [ref=f1e102]:
                                - button "Submit" [ref=f1e103] [cursor=pointer]
                                - button "Submit"
                                - table [ref=f1e106]:
                                  - rowgroup [ref=f1e112]:
                                    - row [ref=f1e113]:
                                      - cell [ref=f1e114]:
                                        - table [ref=f1e115]:
                                          - caption
                                          - rowgroup [ref=f1e116]:
                                            - row [ref=f1e117]:
                                              - cell [ref=f1e118]
                                              - cell [ref=f1e119]:
                                                - button "Submit" [ref=f1e120] [cursor=pointer]
                                                - link "Refresh" [ref=f1e121] [cursor=pointer]:
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl00$RebindGridButton','')
                                                - text: "|"
                                                - button "Submit" [ref=f1e122] [cursor=pointer]
                                                - button "Submit" [ref=f1e123] [cursor=pointer]
                                                - button "Submit" [ref=f1e124] [cursor=pointer]
                                    - row [ref=f1e125]:
                                      - columnheader [ref=f1e126]:
                                        - checkbox [ref=f1e127]
                                      - columnheader "Message Information" [ref=f1e128]:
                                        - link "Message Information" [ref=f1e129] [cursor=pointer]:
                                          - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl02$ctl01','')
                                      - columnheader "Sent By" [ref=f1e130]:
                                        - link "Sent By" [ref=f1e131] [cursor=pointer]:
                                          - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl02$ctl03','')
                                      - columnheader "Priority" [ref=f1e132]:
                                        - link "Priority" [ref=f1e133] [cursor=pointer]:
                                          - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl02$ctl07','')
                                  - rowgroup [ref=f1e134]:
                                    - row [ref=f1e135]:
                                      - cell "Data pager" [ref=f1e136]:
                                        - table "Data pager" [ref=f1e137]:
                                          - rowgroup [ref=f1e138]:
                                            - row [ref=f1e139]:
                                              - cell [ref=f1e140]
                                              - cell [ref=f1e141]:
                                                - generic [ref=f1e142]:
                                                  - link "1" [ref=f1e143]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl02','')
                                                  - link "2" [ref=f1e145] [cursor=pointer]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl04','')
                                                  - link "3" [ref=f1e147] [cursor=pointer]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl06','')
                                                  - link "4" [ref=f1e149] [cursor=pointer]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl08','')
                                                  - link "5" [ref=f1e151] [cursor=pointer]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl10','')
                                                  - link "6" [ref=f1e153] [cursor=pointer]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl12','')
                                                  - link "7" [ref=f1e155] [cursor=pointer]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl14','')
                                                  - link "8" [ref=f1e157] [cursor=pointer]:
                                                    - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl16','')
                                                - generic [ref=f1e159]:
                                                  - text: Page
                                                  - strong [ref=f1e160]: "1"
                                                  - text: of
                                                  - strong [ref=f1e161]: "8"
                                                  - text: ", items"
                                                  - strong [ref=f1e162]: "1"
                                                  - text: to
                                                  - strong [ref=f1e163]: "25"
                                                  - text: of
                                                  - strong [ref=f1e164]: "200"
                                                  - text: .
                                  - rowgroup [ref=f1e165]:
                                    - row [ref=f1e166]:
                                      - cell [ref=f1e167]:
                                        - checkbox [ref=f1e168]
                                      - cell [ref=f1e169]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e170]:
                                          - text: A new project NEW2 has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e171] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1154
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e172]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e173]: N/A
                                      - cell "geosupport" [ref=f1e174]
                                      - cell "High" [ref=f1e175]
                                    - row [ref=f1e176]:
                                      - cell [ref=f1e177]:
                                        - checkbox [ref=f1e178]
                                      - cell [ref=f1e179]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e180]:
                                          - text: A new project Notification Payment has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e181] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1153
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e182]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e183]: N/A
                                      - cell "geosupport" [ref=f1e184]
                                      - cell "High" [ref=f1e185]
                                    - row [ref=f1e186]:
                                      - cell [ref=f1e187]:
                                        - checkbox [ref=f1e188]
                                      - cell [ref=f1e189]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e190]:
                                          - text: A new project powerbi tsting 2 has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e191] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1189
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e192]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e193]: N/A
                                      - cell "geosupport" [ref=f1e194]
                                      - cell "High" [ref=f1e195]
                                    - row [ref=f1e196]:
                                      - cell [ref=f1e197]:
                                        - checkbox [ref=f1e198]
                                      - cell [ref=f1e199]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e200]:
                                          - text: A new project test for central region has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e201] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1188
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e202]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e203]: N/A
                                      - cell "geosupport" [ref=f1e204]
                                      - cell "High" [ref=f1e205]
                                    - row [ref=f1e206]:
                                      - cell [ref=f1e207]:
                                        - checkbox [ref=f1e208]
                                      - cell [ref=f1e209]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e210]:
                                          - text: A new project Test Project 06_10_2026 has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e211] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1186
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e212]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e213]: N/A
                                      - cell "geosupport" [ref=f1e214]
                                      - cell "High" [ref=f1e215]
                                    - row [ref=f1e216]:
                                      - cell [ref=f1e217]:
                                        - checkbox [ref=f1e218]
                                      - cell [ref=f1e219]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e220]:
                                          - text: A new project TestProj_new has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e221] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1183
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e222]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e223]: N/A
                                      - cell "geosupport" [ref=f1e224]
                                      - cell "High" [ref=f1e225]
                                    - row [ref=f1e226]:
                                      - cell [ref=f1e227]:
                                        - checkbox [ref=f1e228]
                                      - cell [ref=f1e229]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e230]:
                                          - text: A new project 10/05 Test Proj 02 has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e231] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1185
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e232]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e233]: N/A
                                      - cell "JDAVIS" [ref=f1e234]
                                      - cell "High" [ref=f1e235]
                                    - row [ref=f1e236]:
                                      - cell [ref=f1e237]:
                                        - checkbox [ref=f1e238]
                                      - cell [ref=f1e239]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e240]:
                                          - text: A new project 10/05 Test Proj has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e241] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1184
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e242]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e243]: N/A
                                      - cell "JDAVIS" [ref=f1e244]
                                      - cell "High" [ref=f1e245]
                                    - row [ref=f1e246]:
                                      - cell [ref=f1e247]:
                                        - checkbox [ref=f1e248]
                                      - cell [ref=f1e249]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e250]:
                                          - text: A new project 9/4 project has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e251] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1155
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e252]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e253]: N/A
                                      - cell "JDAVIS" [ref=f1e254]
                                      - cell "High" [ref=f1e255]
                                    - row [ref=f1e256]:
                                      - cell [ref=f1e257]:
                                        - checkbox [ref=f1e258]
                                      - cell [ref=f1e259]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e260]:
                                          - text: A new project Cowden Ranch has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e261] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1129
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e262]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e263]: N/A
                                      - cell "KBHAKTA" [ref=f1e264]
                                      - cell "High" [ref=f1e265]
                                    - row [ref=f1e266]:
                                      - cell [ref=f1e267]:
                                        - checkbox [ref=f1e268]
                                      - cell [ref=f1e269]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e270]:
                                          - text: A new project Hammerhead has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e271] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1089
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e272]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e273]: N/A
                                      - cell "KBHAKTA" [ref=f1e274]
                                      - cell "High" [ref=f1e275]
                                    - row [ref=f1e276]:
                                      - cell [ref=f1e277]:
                                        - checkbox [ref=f1e278]
                                      - cell [ref=f1e279]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e280]:
                                          - text: A new project One Big Beautiful BESS has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e281] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1128
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e282]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e283]: N/A
                                      - cell "KBHAKTA" [ref=f1e284]
                                      - cell "High" [ref=f1e285]
                                    - row [ref=f1e286]:
                                      - cell [ref=f1e287]:
                                        - checkbox [ref=f1e288]
                                      - cell [ref=f1e289]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e290]:
                                          - text: A new project Rosa Road BESS has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e291] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1127
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e292]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e293]: N/A
                                      - cell "KBHAKTA" [ref=f1e294]
                                      - cell "High" [ref=f1e295]
                                    - row [ref=f1e296]:
                                      - cell [ref=f1e297]:
                                        - checkbox [ref=f1e298]
                                      - cell [ref=f1e299]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e300]:
                                          - text: A new project Valdosta has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e301] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1076
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e302]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e303]: N/A
                                      - cell "KBHAKTA" [ref=f1e304]
                                      - cell "High" [ref=f1e305]
                                    - row [ref=f1e306]:
                                      - cell [ref=f1e307]:
                                        - checkbox [ref=f1e308]
                                      - cell [ref=f1e309]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e310]:
                                          - text: A new project Maple Ridge Solar + Storage has been created and requires your approval. Please click on this
                                          - link "link" [ref=f1e311] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=932
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e312]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e313]: N/A
                                      - cell "rdhing" [ref=f1e314]
                                      - cell "High" [ref=f1e315]
                                    - row [ref=f1e316]:
                                      - cell [ref=f1e317]:
                                        - checkbox [ref=f1e318]
                                      - cell [ref=f1e319]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e320]:
                                          - text: A payment template Option Fee for project Avery Row BESS requires your approval. Please click on this
                                          - link "link" [ref=f1e321] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4438&prjID=1053
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e322]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e323]: N/A
                                      - cell "KBHAKTA" [ref=f1e324]
                                      - cell "High" [ref=f1e325]
                                    - row [ref=f1e326]:
                                      - cell [ref=f1e327]:
                                        - checkbox [ref=f1e328]
                                      - cell [ref=f1e329]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e330]:
                                          - text: A payment template Ana-Scholarship for project Corporate requires your approval. Please click on this
                                          - link "link" [ref=f1e331] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=876&prjID=1
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e332]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e333]: N/A
                                      - cell "rdhing" [ref=f1e334]
                                      - cell "High" [ref=f1e335]
                                    - row [ref=f1e336]:
                                      - cell [ref=f1e337]:
                                        - checkbox [ref=f1e338]
                                      - cell [ref=f1e339]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e340]:
                                          - text: A payment template ExtensionPayment for project 360 Solar requires your approval. Please click on this
                                          - link "link" [ref=f1e341] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4467&prjID=803
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e342]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e343]: N/A
                                      - cell "rdhing" [ref=f1e344]
                                      - cell "High" [ref=f1e345]
                                    - row [ref=f1e346]:
                                      - cell [ref=f1e347]:
                                        - checkbox [ref=f1e348]
                                      - cell [ref=f1e349]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e350]:
                                          - text: A payment template Collection Fee for project Baron Winds II requires your approval. Please click on this
                                          - link "link" [ref=f1e351] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4081&prjID=618
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e352]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e353]: N/A
                                      - cell "rwhite" [ref=f1e354]
                                      - cell "High" [ref=f1e355]
                                    - row [ref=f1e356]:
                                      - cell [ref=f1e357]:
                                        - checkbox [ref=f1e358]
                                      - cell [ref=f1e359]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e360]:
                                          - text: A payment template Rent-DEG Prop for project Alamo 7 requires your approval. Please click on this
                                          - link "link" [ref=f1e361] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4184&prjID=842
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e362]: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e363]: N/A
                                      - cell "rwhite" [ref=f1e364]
                                      - cell "High" [ref=f1e365]
                                    - row [ref=f1e366]:
                                      - cell [ref=f1e367]:
                                        - checkbox [ref=f1e368]
                                      - cell [ref=f1e369]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e370]:
                                          - text: "Workflow ID: 95: Workflow S3-Without SLA is Returned. Please click"
                                          - link "here" [ref=f1e371] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=95&LinkType=G&ApproveTypeID=13687&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e372]: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e373]: N/A
                                      - cell "geosupport" [ref=f1e374]
                                      - cell "Low" [ref=f1e375]
                                    - row [ref=f1e376]:
                                      - cell [ref=f1e377]:
                                        - checkbox [ref=f1e378]
                                      - cell [ref=f1e379]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e380]:
                                          - text: "Workflow ID: 95: Workflow S3-Without SLA is assigned. Please click"
                                          - link "here" [ref=f1e381] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=95&LinkType=G&ApproveTypeID=13687&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e382]: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e383]: N/A
                                      - cell "geosupport" [ref=f1e384]
                                      - cell "Low" [ref=f1e385]
                                    - row [ref=f1e386]:
                                      - cell [ref=f1e387]:
                                        - checkbox [ref=f1e388]
                                      - cell [ref=f1e389]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e390]:
                                          - text: "Workflow ID: 94: Workflow S3-Without SLA is Approved. Please click"
                                          - link "here" [ref=f1e391] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=94&LinkType=G&ApproveTypeID=13687&WFKeyType=APP
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e392]: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e393]: N/A
                                      - cell "geosupport" [ref=f1e394]
                                      - cell "Low" [ref=f1e395]
                                    - row [ref=f1e396]:
                                      - cell [ref=f1e397]:
                                        - checkbox [ref=f1e398]
                                      - cell [ref=f1e399]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e400]:
                                          - text: "Workflow ID: 94: Workflow S3-Without SLA is assigned. Please click"
                                          - link "here" [ref=f1e401] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=94&LinkType=G&ApproveTypeID=13687&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e402]: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e403]: N/A
                                      - cell "geosupport" [ref=f1e404]
                                      - cell "Low" [ref=f1e405]
                                    - row [ref=f1e406]:
                                      - cell [ref=f1e407]:
                                        - checkbox [ref=f1e408]
                                      - cell [ref=f1e409]:
                                        - text: "MESSAGE :"
                                        - strong [ref=f1e410]:
                                          - text: "Workflow ID: 93: Workflow S2-Business Days is Returned. Please click"
                                          - link "here" [ref=f1e411] [cursor=pointer]:
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=93&LinkType=G&ApproveTypeID=13685&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong [ref=f1e412]: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong [ref=f1e413]: N/A
                                      - cell "geosupport" [ref=f1e414]
                                      - cell "Low" [ref=f1e415]
                            - row:
                              - cell
```

# Test source

```ts
  1  | import{test, expect}from '@playwright/test'
  2  | 
  3  | 
  4  | test('Login into RWE application', async({page})=>{
  5  | 
  6  | await page.goto('https://landsupport.irth.com/RWE/login/login.aspx')
  7  | 
  8  | 
  9  | const text = await page.getByText('The new name for geoAMPS')
  10 | expect(text).toHaveText('The new name for geoAMPS')
  11 | 
  12 | const username = page.locator('#UCLogin_inpTxtUserName')
  13 | await username.fill('geosupport')
  14 | 
  15 | const password = page.locator('#UCLogin_inpTxtPassword')
  16 | await password.fill('geoIrth@2024')
  17 | 
  18 | const loginButton = page.getByRole('button', {name:'Log in'})
  19 | await expect(loginButton).toBeVisible()
  20 | await loginButton.click()
  21 | 
  22 | const HoverProject = page.getByText('Project', {exact : true})
> 23 |     await expect(HoverProject).toBeVisible({ timeout: 15000 });
     |                                ^ Error: expect(locator).toBeVisible() failed
  24 | await HoverProject.hover()
  25 | 
  26 | const Royalty =page .getByText('Royalty Processing', {exact : true})
  27 |     await expect(Royalty).toBeVisible();
  28 | 
  29 | await Royalty.hover()
  30 | 
  31 |  
  32 |  
  33 | 
  34 | 
  35 | 
  36 | 
  37 | })
  38 | 
  39 | 
  40 | 
  41 | 
```