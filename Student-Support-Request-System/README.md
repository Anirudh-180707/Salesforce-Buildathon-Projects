# Student Support Request System 📩

A Slack-based request management system developed as part of the **Salesforce Buildathon**. The project uses Slack Workflow Builder to collect student support requests through structured forms and automatically route them to the appropriate support channels.

## 📌 Project Overview

Students may need assistance with technical issues, academic doubts, or event-related requirements. Managing these requests manually can make communication and tracking difficult.

The **Student Support Request System** simplifies this process by providing a centralized Slack-based workflow where users can select their support category, submit the required details, and have their requests automatically delivered to the relevant support channel.

## 🎯 Objectives

- Simplify student support request submission.
- Organize requests into separate support categories.
- Automate request routing using Slack workflows.
- Ensure support teams receive all relevant request details.
- Provide confirmation messages after successful submissions.
- Improve communication and request management.

## ⚙️ Technologies Used

- **Slack** – Communication and collaboration platform.
- **Slack Workflow Builder** – Workflow creation and automation.
- **Slack Forms** – Structured request collection.
- **Slack Channels** – Category-based request routing.
- **Slack Workflow Variables** – Passing form responses into notifications.

## 🔄 Workflow Architecture

The system contains three support categories.

### 1. Technical Support

**Destination:** `#tech-support`

Collects technical issues related to systems, applications, and devices.

**Form Fields:**
1. Describe your technical issue.
2. How urgent is this issue?
3. Which system or application is affected?
4. Have you tried any troubleshooting steps?

**Workflow:** The submitted technical support request is automatically sent to the Technical Support channel with the corresponding form responses.

### 2. Event Support

**Destination:** `#event-support`

Collects requests related to organizing and managing events.

**Form Fields:**
1. Event name.
2. Support type.
3. Scheduled event date.
4. Venue.
5. Event requirements.
6. Expected number of participants.

**Workflow:** Event-related requests are automatically routed to the Event Support channel with all submitted details.

### 3. Academic Support

**Destination:** `#academic-support`

Collects academic assistance requests from students.

**Form Fields:**
1. Course or subject name.
2. Type of academic assistance.
3. Current semester.
4. Academic issue details.
5. When assistance is needed.

**Workflow:** Academic requests are automatically delivered to the Academic Support channel with the submitted information.

## ✨ Key Features

- **Category-Based Request Submission:** Students can select the appropriate support category.
- **Structured Forms:** Each category has a dedicated form with relevant questions.
- **Automated Routing:** Requests are delivered to their respective Slack channels.
- **Detailed Notifications:** Support teams receive the submitted form responses.
- **User Confirmations:** Users receive confirmation messages after submitting requests.
- **Centralized Communication:** All support requests are managed within a Slack workspace.
- **Separate Support Channels:** Technical, event, and academic requests remain organized.

## 🧪 Testing and Validation

The workflows were tested using sample requests to verify form submission, automated routing, notification details, and user confirmations.

| Test ID | Category | Test Scenario | Result |
|---|---|---|---|
| TEST-TECH-003 | Technical | Wi-Fi disconnecting frequently on Windows 11 | Passed |
| TEST-EVENT-001 | Event | TechFest 2026 audio/visual support request | Passed |
| TEST-ACAD-001 | Academic | DBMS clarification on normalization and functional dependencies | Passed |

### Validation Results

- Technical support form submission verified.
- Event support form submission verified.
- Academic support form submission verified.
- Notifications successfully delivered to the respective channels.
- Submitted response details verified in notifications.
- User confirmation messages verified through Slack.
- Published workflow tested successfully.

## 📸 Screenshots

The `Screenshots/` directory contains the project implementation and testing evidence.

| Screenshot | Description |
|---|---|
| 01_Workflow_Overview.png | Overall workflow overview |
| 02_Technical_Form.png | Technical support form |
| 03_Event_Form.png | Event support form |
| 04_Academic_Form.png | Academic support form |
| 05_Technical_Notification.png | Technical support notification |
| 06_Event_Notification.png | Event support notification |
| 07_Academic_Notification.png | Academic support notification |
| 08_Technical_Test.png | Technical support test |
| 09_Event_Test.png | Event support test |
| 10_Academic_Test.png | Academic support test |
| 11_User_Confirmations.png | User confirmation messages |
| 12_Workflow_Published.png | Published workflow evidence |

## 📁 Project Structure

```text
Student-Support-Request-System/
│
├── README.md
│
├── Screenshots/
│   ├── 01_Workflow_Overview.png
│   ├── 02_Technical_Form.png
│   ├── 03_Event_Form.png
│   ├── 04_Academic_Form.png
│   ├── 05_Technical_Notification.png
│   ├── 06_Event_Notification.png
│   ├── 07_Academic_Notification.png
│   ├── 08_Technical_Test.png
│   ├── 09_Event_Test.png
│   ├── 10_Academic_Test.png
│   ├── 11_User_Confirmations.png
│   └── 12_Workflow_Published.png
│
└── Student_Support_Request_System.json
```

## 🚀 How to Use

1. Open the published Slack workflow using the link below.
2. Select the required support category.
3. Complete the corresponding request form.
4. Submit the request.
5. The workflow routes the request to the appropriate support channel.
6. The user receives a confirmation message.

### Launch Workflow

[Open Student Support Request System in Slack](https://slack.com/shortcuts/Ft0CRS4G707M/6542f8ea95191573f8c75b001b87e226)

*Access depends on the workflow being available to the user in the relevant Slack workspace.*

## 🔮 Future Enhancements

- Request status tracking.
- Support team assignment.
- Priority-based request handling.
- Request history and reporting.
- Automated reminders for pending requests.
- Dashboard for monitoring support requests.

## 🏁 Conclusion

The Student Support Request System demonstrates how Slack Workflow Builder can be used to simplify support request management through structured forms and automated communication.

By separating requests into technical, event, and academic categories, the system provides an organized approach to collecting and routing student support requirements.

---

**Event:** Salesforce Buildathon  
**Project:** Student Support Request System  
**Platform:** Slack  
**Automation Tool:** Slack Workflow Builder  
**Status:** Published and Tested
