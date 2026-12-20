# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PracticeProgram.spec.ts >> Login into RWE application
- Location: tests\PracticeProgram.spec.ts:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//a[@class="rmLink rmRootLink rmSelected"]')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//a[@class="rmLink rmRootLink rmSelected"]') with timeout 15000ms
  - waiting for locator('//a[@class="rmLink rmRootLink rmSelected"]')
  - Test timeout of 30000ms exceeded.

```

```yaml
- table:
  - rowgroup:
    - row "Home Page Tools Administration Project Parcel Reports My Preferences Learn Submit geoAMPS, Support Logout":
      - cell "Home Page Tools Administration Project Parcel Reports My Preferences Learn Submit geoAMPS, Support Logout":
        - table:
          - rowgroup:
            - row "Home Page Tools Administration Project Parcel Reports My Preferences Learn Submit geoAMPS, Support Logout":
              - cell
              - cell "Home Page":
                - button "Home Page"
              - cell
              - cell "Tools Administration Project Parcel Reports My Preferences Learn":
                - list:
                  - listitem:
                    - link "Tools":
                      - /url: "#"
                  - listitem:
                    - link "Administration":
                      - /url: "#"
                  - listitem:
                    - link "Project":
                      - /url: "#"
                  - listitem:
                    - link "Parcel":
                      - /url: "#"
                  - listitem:
                    - link "Reports":
                      - /url: "#"
                  - listitem:
                    - link "My Preferences":
                      - /url: "#"
                  - listitem:
                    - link "Learn":
                      - /url: "#"
              - cell
              - cell
              - cell "Submit":
                - button "Submit"
              - cell
              - cell "geoAMPS, Support Logout":
                - text: geoAMPS, Support
                - button "Logout"
              - cell
        - iframe
    - row:
      - cell "Favorite Links My Approvals My Requests Quick Links Inbox Requested Documents My Project Checklog Approvals Project Approvals":
        - table:
          - rowgroup:
            - row "Favorite Links My Approvals My Requests Quick Links Inbox Requested Documents My Project Checklog Approvals Project Approvals":
              - cell "Favorite Links My Approvals My Requests Quick Links Inbox Requested Documents My Project Checklog Approvals Project Approvals":
                - list:
                  - listitem:
                    - link "Favorite Links":
                      - /url: "#"
                    - table:
                      - rowgroup:
                        - row "My Approvals":
                          - cell "My Approvals"
                        - row "My Requests":
                          - cell "My Requests"
                  - listitem:
                    - link "Quick Links":
                      - /url: "#"
                    - table:
                      - rowgroup:
                        - row "Inbox":
                          - cell "Inbox":
                            - link "Inbox":
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkInbox", "", true, "", "", false, true))
                        - row "Requested Documents":
                          - cell "Requested Documents":
                            - link "Requested Documents":
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkReqDocuments", "", true, "", "", false, true))
                        - row "My Project":
                          - cell "My Project":
                            - link "My Project":
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkMyProjects", "", true, "", "", false, true))
                        - row "Checklog Approvals":
                          - cell "Checklog Approvals":
                            - link "Checklog Approvals":
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkCheckLogApprovals", "", true, "", "", false, true))
                        - row "Project Approvals":
                          - cell "Project Approvals":
                            - link "Project Approvals":
                              - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ConPHLeftTop$rpbLinkPanelBar$i1$lnkProjectApprovals", "", true, "", "", false, true))
            - row:
              - cell
      - cell:
        - table:
          - rowgroup:
            - row:
              - cell
            - row:
              - cell:
                - table:
                  - rowgroup:
                    - row:
                      - cell:
                        - table:
                          - rowgroup:
                            - row:
                              - cell:
                                - button "Submit"
                                - button "Submit"
                                - table:
                                  - rowgroup:
                                    - row:
                                      - cell:
                                        - table:
                                          - caption
                                          - rowgroup:
                                            - row "Submit Refresh | Submit Submit Submit":
                                              - cell
                                              - cell "Submit Refresh | Submit Submit Submit":
                                                - button "Submit"
                                                - link "Refresh":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl00$RebindGridButton','')
                                                - text: "|"
                                                - button "Submit"
                                                - button "Submit"
                                                - button "Submit"
                                    - row "Message Information Sent By Priority":
                                      - columnheader:
                                        - checkbox
                                      - columnheader "Message Information":
                                        - link "Message Information":
                                          - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl02$ctl01','')
                                      - columnheader "Sent By":
                                        - link "Sent By":
                                          - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl02$ctl03','')
                                      - columnheader "Priority":
                                        - link "Priority":
                                          - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl02$ctl02$ctl07','')
                                  - rowgroup:
                                    - row "Data pager":
                                      - cell "Data pager":
                                        - table "Data pager":
                                          - rowgroup:
                                            - row "1 2 3 4 5 6 7 8 Page 1 of 8, items 1 to 25 of 200.":
                                              - cell
                                              - cell "1 2 3 4 5 6 7 8 Page 1 of 8, items 1 to 25 of 200.":
                                                - link "1":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl02','')
                                                - link "2":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl04','')
                                                - link "3":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl06','')
                                                - link "4":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl08','')
                                                - link "5":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl10','')
                                                - link "6":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl12','')
                                                - link "7":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl14','')
                                                - link "8":
                                                  - /url: javascript:__doPostBack('ctl00$ConPHRightTop$YALROGenGrid1$RadGrid1$ctl00$ctl03$ctl01$ctl16','')
                                                - text: Page
                                                - strong: "1"
                                                - text: of
                                                - strong: "8"
                                                - text: ", items"
                                                - strong: "1"
                                                - text: to
                                                - strong: "25"
                                                - text: of
                                                - strong: "200"
                                                - text: .
                                  - rowgroup:
                                    - 'row "MESSAGE : A new project NEW2 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A geosupport High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project NEW2 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project NEW2 has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1154
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project Notification Payment has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A geosupport High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project Notification Payment has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project Notification Payment has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1153
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project powerbi tsting 2 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A geosupport High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project powerbi tsting 2 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project powerbi tsting 2 has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1189
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project test for central region has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A geosupport High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project test for central region has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project test for central region has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1188
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project Test Project 06_10_2026 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A geosupport High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project Test Project 06_10_2026 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project Test Project 06_10_2026 has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1186
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project TestProj_new has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A geosupport High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project TestProj_new has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project TestProj_new has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1183
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project 10/05 Test Proj 02 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A JDAVIS High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project 10/05 Test Proj 02 has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project 10/05 Test Proj 02 has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1185
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "JDAVIS"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project 10/05 Test Proj has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A JDAVIS High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project 10/05 Test Proj has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project 10/05 Test Proj has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1184
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "JDAVIS"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project 9/4 project has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A JDAVIS High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project 9/4 project has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project 9/4 project has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1155
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "JDAVIS"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project Cowden Ranch has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A KBHAKTA High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project Cowden Ranch has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project Cowden Ranch has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1129
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "KBHAKTA"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project Hammerhead has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A KBHAKTA High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project Hammerhead has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project Hammerhead has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1089
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "KBHAKTA"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project One Big Beautiful BESS has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A KBHAKTA High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project One Big Beautiful BESS has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project One Big Beautiful BESS has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1128
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "KBHAKTA"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project Rosa Road BESS has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A KBHAKTA High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project Rosa Road BESS has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project Rosa Road BESS has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1127
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "KBHAKTA"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project Valdosta has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A KBHAKTA High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project Valdosta has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project Valdosta has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=1076
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "KBHAKTA"
                                      - cell "High"
                                    - 'row "MESSAGE : A new project Maple Ridge Solar + Storage has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A rdhing High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A new project Maple Ridge Solar + Storage has been created and requires your approval. Please click on this link to approve this project DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A new project Maple Ridge Solar + Storage has been created and requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=Project&keyID=932
                                          - text: to approve this project
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "rdhing"
                                      - cell "High"
                                    - 'row "MESSAGE : A payment template Option Fee for project Avery Row BESS requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A KBHAKTA High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A payment template Option Fee for project Avery Row BESS requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A payment template Option Fee for project Avery Row BESS requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4438&prjID=1053
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "KBHAKTA"
                                      - cell "High"
                                    - 'row "MESSAGE : A payment template Ana-Scholarship for project Corporate requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A rdhing High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A payment template Ana-Scholarship for project Corporate requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A payment template Ana-Scholarship for project Corporate requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=876&prjID=1
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "rdhing"
                                      - cell "High"
                                    - 'row "MESSAGE : A payment template ExtensionPayment for project 360 Solar requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A rdhing High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A payment template ExtensionPayment for project 360 Solar requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A payment template ExtensionPayment for project 360 Solar requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4467&prjID=803
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "rdhing"
                                      - cell "High"
                                    - 'row "MESSAGE : A payment template Collection Fee for project Baron Winds II requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A rwhite High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A payment template Collection Fee for project Baron Winds II requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A payment template Collection Fee for project Baron Winds II requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4081&prjID=618
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "rwhite"
                                      - cell "High"
                                    - 'row "MESSAGE : A payment template Rent-DEG Prop for project Alamo 7 requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A rwhite High"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : A payment template Rent-DEG Prop for project Alamo 7 requires your approval. Please click on this link to approve this template DATE SENT: 12/19/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: A payment template Rent-DEG Prop for project Alamo 7 requires your approval. Please click on this
                                          - link "link":
                                            - /url: https://landsupport.irth.com/RWE/Common/RedirectPage.aspx?PageID=LeasePaymentTerms&keyID=4184&prjID=842
                                          - text: to approve this template
                                        - text: "DATE SENT:"
                                        - strong: 12/19/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "rwhite"
                                      - cell "High"
                                    - 'row "MESSAGE : Workflow ID: 95: Workflow S3-Without SLA is Returned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A geosupport Low"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : Workflow ID: 95: Workflow S3-Without SLA is Returned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: "Workflow ID: 95: Workflow S3-Without SLA is Returned. Please click"
                                          - link "here":
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=95&LinkType=G&ApproveTypeID=13687&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "Low"
                                    - 'row "MESSAGE : Workflow ID: 95: Workflow S3-Without SLA is assigned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A geosupport Low"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : Workflow ID: 95: Workflow S3-Without SLA is assigned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: "Workflow ID: 95: Workflow S3-Without SLA is assigned. Please click"
                                          - link "here":
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=95&LinkType=G&ApproveTypeID=13687&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "Low"
                                    - 'row "MESSAGE : Workflow ID: 94: Workflow S3-Without SLA is Approved. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A geosupport Low"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : Workflow ID: 94: Workflow S3-Without SLA is Approved. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: "Workflow ID: 94: Workflow S3-Without SLA is Approved. Please click"
                                          - link "here":
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=94&LinkType=G&ApproveTypeID=13687&WFKeyType=APP
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "Low"
                                    - 'row "MESSAGE : Workflow ID: 94: Workflow S3-Without SLA is assigned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A geosupport Low"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : Workflow ID: 94: Workflow S3-Without SLA is assigned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: "Workflow ID: 94: Workflow S3-Without SLA is assigned. Please click"
                                          - link "here":
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=94&LinkType=G&ApproveTypeID=13687&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "Low"
                                    - 'row "MESSAGE : Workflow ID: 93: Workflow S2-Business Days is Returned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A geosupport Low"':
                                      - cell:
                                        - checkbox
                                      - 'cell "MESSAGE : Workflow ID: 93: Workflow S2-Business Days is Returned. Please click here to review. DATE SENT: 12/15/2026 Acknowledgement : N/A"':
                                        - text: "MESSAGE :"
                                        - strong:
                                          - text: "Workflow ID: 93: Workflow S2-Business Days is Returned. Please click"
                                          - link "here":
                                            - /url: https://landsupport.irth.com/RWE/Common/ManageApprovals.aspx?ID=93&LinkType=G&ApproveTypeID=13685&WFKeyType=G
                                          - text: to review.
                                        - text: "DATE SENT:"
                                        - strong: 12/15/2026
                                        - text: "Acknowledgement :"
                                        - strong: N/A
                                      - cell "geosupport"
                                      - cell "Low"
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
  22 | 
  23 |  await page.waitForLoadState('networkidle');
  24 | 
  25 | 
  26 | const HoverProject = page.locator('//a[@class="rmLink rmRootLink rmSelected"]')
> 27 |     await expect(HoverProject).toBeVisible({ timeout: 15000 });
     |                                ^ Error: expect(locator).toBeVisible() failed
  28 | await HoverProject.hover()
  29 | 
  30 | const Royalty =page .getByText('Royalty Processing', {exact : true})
  31 |     await expect(Royalty).toBeVisible();
  32 | 
  33 | await Royalty.hover()
  34 | 
  35 |  
  36 |  
  37 | 
  38 | 
  39 | 
  40 | 
  41 | })
  42 | 
  43 | 
  44 | 
  45 | 
```