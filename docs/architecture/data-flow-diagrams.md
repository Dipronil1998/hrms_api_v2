# HRMS Platform: Data Flow Diagrams

This document provides visual representations of data flows within the HRMS platform, illustrating how information moves between different components and modules of the system.

## 1. High-Level System Data Flow

```mermaid
graph TD
    A[Client] -->|HTTP Requests| B[API Gateway]
    B -->|Authentication| C[Auth Module]
    B -->|Route Requests| D[Module Router]
    D -->|Employee Data| E[Employee Module]
    D -->|Attendance Data| F[Attendance Module]
    D -->|Payroll Data| G[Payroll Module]
    E -->|Query/Update| H[(Database)]
    F -->|Query/Update| H
    G -->|Query/Update| H
    E -->|Notifications| I[Notification Service]
    F -->|Notifications| I
    G -->|Notifications| I
    I -->|Send Notifications| J[External Services]
```

## 2. Authentication Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API Gateway
    participant AM as Auth Module
    participant D as Database

    C->>A: Login Request
    A->>AM: Validate Credentials
    AM->>D: Query User
    D-->>AM: User Data
    AM->>AM: Verify Password
    AM-->>A: Generate JWT
    A-->>C: Return JWT
```

## 3. Employee Onboarding Flow

```mermaid
graph TD
    A[Start] --> B[Recruitment Module: Create Candidate]
    B --> C{Candidate Selected?}
    C -->|Yes| D[Employee Module: Create Employee]
    C -->|No| E[End]
    D --> F[Assign Employee ID]
    F --> G[Create User Account]
    G --> H[Assign to Department]
    H --> I[Initiate Onboarding Tasks]
    I --> J[Send Welcome Email]
    J --> K[End]
```

## 4. Payroll Processing Flow

```mermaid
graph TD
    A[Start Payroll Run] --> B[Fetch Employee Data]
    B --> C[Fetch Attendance Data]
    C --> D[Calculate Base Pay]
    D --> E[Calculate Overtime]
    E --> F[Apply Deductions]
    F --> G[Calculate Taxes]
    G --> H[Generate Pay Slips]
    H --> I[Update Payroll Records]
    I --> J[Initiate Bank Transfers]
    J --> K[Send Notification to Employees]
    K --> L[End Payroll Run]
```

## 5. Performance Review Flow

```mermaid
sequenceDiagram
    participant E as Employee
    participant M as Manager
    participant PM as Performance Module
    participant N as Notification Service

    M->>PM: Initiate Review
    PM->>N: Notify Employee
    N->>E: Review Notification
    E->>PM: Submit Self-Assessment
    PM->>N: Notify Manager
    N->>M: Assessment Submitted
    M->>PM: Complete Manager Assessment
    PM->>PM: Calculate Performance Score
    PM->>N: Notify Employee and Manager
    N->>E: Review Complete Notification
    N->>M: Review Complete Notification
```

These diagrams provide a visual representation of key processes within the HRMS platform. They should be updated as the system evolves or new features are added.
