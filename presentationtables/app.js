/* =========================================================
   PROJECT KAF8 PRESENTATION
   FULL PRESENTATION CONTROLLER
========================================================= */


/* =========================================================
   GLOBAL STATE
========================================================= */

let currentSlide = 0;

let slides = [];


/* =========================================================
   SLIDE DATA
========================================================= */

const slideData = [

    /* =====================================================
       1. TITLE
    ====================================================== */

    {
        type: "title",

        title:
            "Project KAF8",

        subtitle:
            "A Church Capability Information and Coordination System for Barangay Disaster Response",

        chapter:
            "CHAPTER 3 — DESIGN METHODOLOGY"
    },


    /* =====================================================
       2. CHAPTER OVERVIEW
    ====================================================== */

    {
        type: "content",

        title:
            "Chapter 3: Design Methodology",

        subtitle:
            "Development approach, architecture, requirements, and system design",

        html: `

            <div class="card-grid">

                <div class="info-card">
                    <h3>Conceptual Framework</h3>
                    <p>
                        Uses the Input–Process–Output model
                        to explain how system data becomes
                        useful disaster response information.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Development Methodology</h3>
                    <p>
                        Uses Agile Incremental Development
                        through five functional iterations.
                    </p>
                </div>

                <div class="info-card">
                    <h3>System Architecture</h3>
                    <p>
                        Uses a three-tier architecture
                        consisting of presentation,
                        application, and database layers.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Database Design</h3>
                    <p>
                        Uses relational database tables
                        for users, churches, capabilities,
                        volunteers, and report logs.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Testing</h3>
                    <p>
                        Includes unit, integration,
                        system, and user acceptance testing.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Deployment</h3>
                    <p>
                        Designed for local-area network
                        deployment using Laravel, PHP,
                        MySQL, and modern browsers.
                    </p>
                </div>

            </div>
        `
    },


    /* =====================================================
       3. IPO
    ====================================================== */

    {
        type: "content",

        title:
            "Conceptual Framework: IPO Model",

        subtitle:
            "Figure 3.1 — Input–Process–Output Model",

        html: `

            <div class="flow-container">

                <div class="flow-box">

                    <strong>INPUT</strong>

                    <span>
                        Church Information<br>
                        Capability Information<br>
                        Volunteer Information<br>
                        Interview Findings<br>
                        User Requirements
                    </span>

                </div>

                <div class="flow-arrow">
                    →
                </div>

                <div class="flow-box">

                    <strong>PROCESS</strong>

                    <span>
                        Data Validation<br>
                        Church Registration<br>
                        Capability Management<br>
                        Volunteer Management<br>
                        Report Generation<br>
                        Dashboard Processing
                    </span>

                </div>

                <div class="flow-arrow">
                    →
                </div>

                <div class="flow-box">

                    <strong>OUTPUT</strong>

                    <span>
                        Church Registration<br>
                        Capability Profile<br>
                        Volunteer Registry<br>
                        Dashboard<br>
                        Printable Reports
                    </span>

                </div>

            </div>
        `
    },


    /* =====================================================
       4. AGILE
    ====================================================== */

    {
        type: "content",

        title:
            "Agile Incremental Development Model",

        subtitle:
            "Figure 3.2 — Five development iterations",

        html: `

            <div class="flow-container">

                <div class="flow-box">
                    <strong>Requirements</strong>
                    <span>Project Needs</span>
                </div>

                <div class="flow-arrow">→</div>

                <div class="flow-box">
                    <strong>Iteration 1</strong>
                    <span>Church Registration</span>
                </div>

                <div class="flow-arrow">→</div>

                <div class="flow-box">
                    <strong>Iteration 2</strong>
                    <span>Capability Profile</span>
                </div>

                <div class="flow-arrow">→</div>

                <div class="flow-box">
                    <strong>Iteration 3</strong>
                    <span>Volunteer Registry</span>
                </div>

            </div>

            <div class="flow-container"
                 style="margin-top:-20px">

                <div class="flow-box">
                    <strong>Iteration 4</strong>
                    <span>Dashboard</span>
                </div>

                <div class="flow-arrow">→</div>

                <div class="flow-box">
                    <strong>Iteration 5</strong>
                    <span>Reports</span>
                </div>

                <div class="flow-arrow">→</div>

                <div class="flow-box">
                    <strong>Testing</strong>
                    <span>Validation</span>
                </div>

                <div class="flow-arrow">→</div>

                <div class="flow-box">
                    <strong>Deployment</strong>
                    <span>Working System</span>
                </div>

            </div>
        `
    },


    /* =====================================================
       5. PROJECT TIMELINE
    ====================================================== */

    {
        type: "content",

        title:
            "Project Timeline",

        subtitle:
            "Four-month implementation schedule",

        html: `

            <div class="timeline">

                <div class="timeline-month">

                    <h3>Month 1</h3>

                    <div class="timeline-item active">
                        Requirements Gathering
                    </div>

                    <div class="timeline-item active">
                        System Design
                    </div>

                </div>


                <div class="timeline-month">

                    <h3>Month 2</h3>

                    <div class="timeline-item active">
                        Church Registration
                    </div>

                    <div class="timeline-item active">
                        Capability Profile
                    </div>

                </div>


                <div class="timeline-month">

                    <h3>Month 3</h3>

                    <div class="timeline-item active">
                        Volunteer Registry
                    </div>

                    <div class="timeline-item active">
                        Dashboard
                    </div>

                </div>


                <div class="timeline-month">

                    <h3>Month 4</h3>

                    <div class="timeline-item active">
                        Reports
                    </div>

                    <div class="timeline-item active">
                        Testing
                    </div>

                    <div class="timeline-item active">
                        Documentation
                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       6. SYSTEM SCOPE
    ====================================================== */

    {
        type: "content",

        title:
            "System Scope",

        subtitle:
            "Five functional modules of Project KAF8",

        html: `

            <div class="card-grid">

                <div class="info-card">
                    <h3>01 — Church Registration</h3>
                    <p>
                        Register and maintain
                        participating church profiles.
                    </p>
                </div>

                <div class="info-card">
                    <h3>02 — Capability Profile</h3>
                    <p>
                        Record available disaster
                        response services.
                    </p>
                </div>

                <div class="info-card">
                    <h3>03 — Volunteer Registry</h3>
                    <p>
                        Maintain volunteer profiles,
                        skills, and availability.
                    </p>
                </div>

                <div class="info-card">
                    <h3>04 — Dashboard</h3>
                    <p>
                        Display summarized information
                        from registered system data.
                    </p>
                </div>

                <div class="info-card">
                    <h3>05 — Reports</h3>
                    <p>
                        Generate printable and
                        PDF-ready reports.
                    </p>
                </div>

                <div class="info-card">
                    <h3>System Focus</h3>
                    <p>
                        Information management and
                        disaster preparedness coordination.
                    </p>
                </div>

            </div>
        `
    },


    /* =====================================================
       7. MODULE TABLE
    ====================================================== */

    {
        type: "content",

        title:
            "Functional Modules Summary",

        subtitle:
            "Inputs, processes, and outputs",

        html: `

            <div class="table-container">

                <table class="data-table">

                    <thead>

                        <tr>
                            <th>Module</th>
                            <th>Primary Inputs</th>
                            <th>Main Process</th>
                            <th>Output</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>
                            <td>Church Registration</td>
                            <td>Church profile</td>
                            <td>Validate and manage records</td>
                            <td>Church Directory</td>
                        </tr>

                        <tr>
                            <td>Capability Profile</td>
                            <td>Available services</td>
                            <td>Update capability status</td>
                            <td>Capability Report</td>
                        </tr>

                        <tr>
                            <td>Volunteer Registry</td>
                            <td>Volunteer information</td>
                            <td>Register and update volunteers</td>
                            <td>Volunteer Directory</td>
                        </tr>

                        <tr>
                            <td>Dashboard</td>
                            <td>System records</td>
                            <td>Calculate summary counts</td>
                            <td>Dashboard Summary</td>
                        </tr>

                        <tr>
                            <td>Reports</td>
                            <td>Selected report type</td>
                            <td>Retrieve and format records</td>
                            <td>Printable Report</td>
                        </tr>

                    </tbody>

                </table>

            </div>
        `
    },


    /* =====================================================
       8. DASHBOARD GRAPH
    ====================================================== */

    {
        type: "content",

        title:
            "Dashboard Statistics",

        subtitle:
            "Sample visualization of disaster response resources",

        html: `

            <div class="chart-area">

                <div class="bar-group">

                    <div
                        class="bar"
                        style="height: 70%"
                    >
                        <span class="bar-value">
                            12
                        </span>
                    </div>

                    <span class="bar-label">
                        Churches
                    </span>

                </div>


                <div class="bar-group">

                    <div
                        class="bar"
                        style="height: 100%"
                    >
                        <span class="bar-value">
                            96
                        </span>
                    </div>

                    <span class="bar-label">
                        Volunteers
                    </span>

                </div>


                <div class="bar-group">

                    <div
                        class="bar"
                        style="height: 58%"
                    >
                        <span class="bar-value">
                            10
                        </span>
                    </div>

                    <span class="bar-label">
                        Food Assistance
                    </span>

                </div>


                <div class="bar-group">

                    <div
                        class="bar"
                        style="height: 45%"
                    >
                        <span class="bar-value">
                            8
                        </span>
                    </div>

                    <span class="bar-label">
                        Shelters
                    </span>

                </div>


                <div class="bar-group">

                    <div
                        class="bar"
                        style="height: 65%"
                    >
                        <span class="bar-value">
                            18
                        </span>
                    </div>

                    <span class="bar-label">
                        Medical Volunteers
                    </span>

                </div>


                <div class="bar-group">

                    <div
                        class="bar"
                        style="height: 42%"
                    >
                        <span class="bar-value">
                            7
                        </span>
                    </div>

                    <span class="bar-label">
                        Transportation
                    </span>

                </div>

            </div>
        `
    },


    /* =====================================================
       9. CAPABILITY GRAPH
    ====================================================== */

    {
        type: "content",

        title:
            "Capability Distribution",

        subtitle:
            "Sample distribution of church disaster response capabilities",

        html: `

            <div class="pie-layout">

                <div class="donut"></div>


                <div class="legend-list">

                    <div class="legend-item">

                        <span class="legend-dot dot-green"></span>

                        <span>
                            Food Assistance — 50%
                        </span>

                    </div>


                    <div class="legend-item">

                        <span class="legend-dot dot-yellow"></span>

                        <span>
                            Temporary Shelter — 25%
                        </span>

                    </div>


                    <div class="legend-item">

                        <span class="legend-dot dot-success"></span>

                        <span>
                            Other Capabilities — 25%
                        </span>

                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       10. REQUIREMENTS
    ====================================================== */

    {
        type: "content",

        title:
            "Requirements Specification",

        subtitle:
            "Functional and non-functional requirements",

        html: `

            <div class="two-column">

                <div class="column">

                    <h3 class="slide-title"
                        style="font-size:20px">
                        Functional Requirements
                    </h3>

                    <ul class="content-list">

                        <li>
                            FR-01 — Register participating churches
                        </li>

                        <li>
                            FR-02 — Update and delete church records
                        </li>

                        <li>
                            FR-03 — Record disaster capabilities
                        </li>

                        <li>
                            FR-04 — Maintain volunteer profiles
                        </li>

                        <li>
                            FR-05 — Search church and volunteer information
                        </li>

                        <li>
                            FR-06 — Display dashboard summaries
                        </li>

                        <li>
                            FR-07 — Generate printable and PDF reports
                        </li>

                        <li>
                            FR-08 — Authenticate users
                        </li>

                    </ul>

                </div>


                <div class="column">

                    <h3 class="slide-title"
                        style="font-size:20px">
                        Quality Requirements
                    </h3>

                    <ul class="content-list">

                        <li>
                            Performance
                        </li>

                        <li>
                            Usability
                        </li>

                        <li>
                            Reliability
                        </li>

                        <li>
                            Security
                        </li>

                        <li>
                            Compatibility
                        </li>

                        <li>
                            Maintainability
                        </li>

                        <li>
                            Portability
                        </li>

                    </ul>

                </div>

            </div>
        `
    },


    /* =====================================================
       11. ARCHITECTURE
    ====================================================== */

    {
        type: "content",

        title:
            "System Architecture",

        subtitle:
            "Figure 3.3 — Three-tier web architecture",

        html: `

            <div class="architecture">

                <div class="arch-layer">

                    <strong>
                        PRESENTATION LAYER
                    </strong>

                    <span>
                        Administrator • Church Coordinator • Viewer
                        <br>
                        Web Browser Interface
                    </span>

                </div>

                <div class="arch-arrow">
                    ↓
                </div>

                <div class="arch-layer">

                    <strong>
                        APPLICATION LAYER
                    </strong>

                    <span>
                        Laravel Web Application
                        <br>
                        Authentication • Church Registration
                        • Capabilities • Volunteers • Dashboard • Reports
                    </span>

                </div>

                <div class="arch-arrow">
                    ↓
                </div>

                <div class="arch-layer">

                    <strong>
                        DATABASE LAYER
                    </strong>

                    <span>
                        MySQL Database
                        <br>
                        Users • Churches • Capabilities
                        • Volunteers • Report Logs
                    </span>

                </div>

            </div>
        `
    },


    /* =====================================================
       12. ERD
    ====================================================== */

    {
        type: "content",

        title:
            "Entity Relationship Diagram",

        subtitle:
            "Figure 3.4 — Database entities and relationships",

        html: `

            <div class="erd-container">

                <!-- USERS -->

                <div class="erd-table erd-users">

                    <h3>USERS</h3>

                    <ul>

                        <li>🔑 user_id PK</li>
                        <li>username</li>
                        <li>password</li>
                        <li>role</li>

                    </ul>

                </div>


                <!-- CHURCHES -->

                <div class="erd-table erd-churches">

                    <h3>CHURCHES</h3>

                    <ul>

                        <li>🔑 church_id PK</li>
                        <li>church_name</li>
                        <li>address</li>
                        <li>pastor</li>
                        <li>coordinator</li>
                        <li>contact_number</li>
                        <li>email</li>

                    </ul>

                </div>


                <!-- CAPABILITIES -->

                <div class="erd-table erd-capabilities">

                    <h3>CAPABILITIES</h3>

                    <ul>

                        <li>🔑 capability_id PK</li>
                        <li>🔗 church_id FK</li>
                        <li>food</li>
                        <li>shelter</li>
                        <li>water</li>
                        <li>transportation</li>
                        <li>medical</li>
                        <li>counseling</li>

                    </ul>

                </div>


                <!-- VOLUNTEERS -->

                <div class="erd-table erd-volunteers">

                    <h3>VOLUNTEERS</h3>

                    <ul>

                        <li>🔑 volunteer_id PK</li>
                        <li>🔗 church_id FK</li>
                        <li>volunteer_name</li>
                        <li>contact_number</li>
                        <li>skill</li>
                        <li>availability</li>

                    </ul>

                </div>


                <!-- REPORT LOGS -->

                <div class="erd-table erd-reports">

                    <h3>REPORT LOGS</h3>

                    <ul>

                        <li>🔑 report_id PK</li>
                        <li>🔗 user_id FK</li>
                        <li>report_type</li>
                        <li>generated_at</li>

                    </ul>

                </div>


                <!-- RELATIONSHIP LINES -->

                <div class="erd-line line-users-churches"></div>

                <div class="erd-line line-churches-capabilities"></div>

                <div class="erd-line line-churches-volunteers"></div>

                <div class="erd-line line-users-reports"></div>


                <!-- RELATIONSHIP LABELS -->

                <div class="relationship-label rel-users-churches">
                    1 : many
                </div>

                <div class="relationship-label rel-churches-capabilities">
                    1 : 1
                </div>

                <div class="relationship-label rel-churches-volunteers">
                    1 : many
                </div>

                <div class="relationship-label rel-users-reports">
                    1 : many
                </div>

            </div>
        `
    },


    /* =====================================================
       13. DFD
    ====================================================== */

    {
        type: "content",

        title:
            "Data Flow Diagram",

        subtitle:
            "Figure 3.6 — Context-level information flow",

        html: `

            <div class="dfd">

                <div class="dfd-node">
                    Administrator
                </div>

                <div class="dfd-arrow"></div>

                <div class="dfd-node dfd-process">
                    PROJECT KAF8
                </div>

                <div class="dfd-arrow"></div>

                <div class="dfd-node">
                    Reports / Dashboard
                </div>

                <div class="dfd-arrow"></div>

                <div class="dfd-node">
                    Barangay DRRMO
                </div>

            </div>

            <div
                style="
                    text-align:center;
                    margin-top:20px;
                    font-size:11px;
                    color:#718096;
                "
            >

                Church Coordinators also provide
                and maintain church, capability,
                and volunteer information.

            </div>
        `
    },


    /* =====================================================
       14. DATABASE TABLES
    ====================================================== */

    {
        type: "content",

        title:
            "Database Design",

        subtitle:
            "Relational database structure",

        html: `

            <div class="table-container">

                <table class="data-table">

                    <thead>

                        <tr>
                            <th>Table</th>
                            <th>Purpose</th>
                            <th>Primary Key</th>
                            <th>Relationships</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>
                            <td>Users</td>
                            <td>Stores user accounts and credentials</td>
                            <td>user_id</td>
                            <td>Report Logs</td>
                        </tr>

                        <tr>
                            <td>Churches</td>
                            <td>Stores church profile information</td>
                            <td>church_id</td>
                            <td>Capabilities, Volunteers</td>
                        </tr>

                        <tr>
                            <td>Capabilities</td>
                            <td>Stores disaster response capabilities</td>
                            <td>capability_id</td>
                            <td>Churches</td>
                        </tr>

                        <tr>
                            <td>Volunteers</td>
                            <td>Stores volunteer information and skills</td>
                            <td>volunteer_id</td>
                            <td>Churches</td>
                        </tr>

                        <tr>
                            <td>Report Logs</td>
                            <td>Stores generated report history</td>
                            <td>report_id</td>
                            <td>Users</td>
                        </tr>

                    </tbody>

                </table>

            </div>
        `
    },


    /* =====================================================
       15. APPLICATION LOGIN SCREENSHOT
    ====================================================== */

    {
        type: "content",

        title:
            "Application Screencap: Login Screen",

        subtitle:
            "Project KAF8 authentication interface",

        html: `

            <div class="app-window">

                <div class="login-mock">

                    <div class="login-mock-card">

                        <div class="login-mock-brand">
                            K8
                            <br>
                            <span style="
                                font-size:10px;
                                font-weight:400;
                                color:#718096;
                            ">
                                Project KAF8
                            </span>
                        </div>

                        <div class="mock-input">
                            Username
                        </div>

                        <div class="mock-input">
                            Password
                        </div>

                        <div class="mock-input">
                            Administrator
                        </div>

                        <div class="mock-login-button">
                            SIGN IN
                        </div>

                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       16. DASHBOARD SCREENSHOT
    ====================================================== */

    {
        type: "content",

        title:
            "Application Screencap: Dashboard",

        subtitle:
            "Summary of disaster preparedness resources",

        html: `

            <div class="app-window">

                <aside class="mock-sidebar">

                    <div class="mock-logo">
                        K8 PROJECT
                    </div>

                    <div class="mock-nav active">
                        Dashboard
                    </div>

                    <div class="mock-nav">
                        Church Registration
                    </div>

                    <div class="mock-nav">
                        Capability Profile
                    </div>

                    <div class="mock-nav">
                        Volunteer Registry
                    </div>

                    <div class="mock-nav">
                        Reports
                    </div>

                </aside>


                <div class="mock-main">

                    <div class="mock-topbar">

                        <span class="mock-title">
                            Dashboard
                        </span>

                        <div class="mock-user">
                            A
                        </div>

                    </div>


                    <div class="mock-content">

                        <div class="mock-heading">
                            Project KAF8 Dashboard
                        </div>


                        <div class="mock-stats">

                            <div class="mock-stat">
                                <strong>12</strong>
                                <span>Churches</span>
                            </div>

                            <div class="mock-stat">
                                <strong>96</strong>
                                <span>Volunteers</span>
                            </div>

                            <div class="mock-stat">
                                <strong>8</strong>
                                <span>Shelters</span>
                            </div>

                            <div class="mock-stat">
                                <strong>10</strong>
                                <span>Food Assistance</span>
                            </div>

                        </div>


                        <div class="mock-card">

                            <div class="mock-card-title">
                                Capability Overview
                            </div>

                            <table class="mock-table">

                                <tr>
                                    <th>Capability</th>
                                    <th>Churches</th>
                                    <th>Status</th>
                                </tr>

                                <tr>
                                    <td>Food Assistance</td>
                                    <td>10</td>
                                    <td>Available</td>
                                </tr>

                                <tr>
                                    <td>Temporary Shelter</td>
                                    <td>8</td>
                                    <td>Available</td>
                                </tr>

                                <tr>
                                    <td>Transportation</td>
                                    <td>7</td>
                                    <td>Available</td>
                                </tr>

                            </table>

                        </div>

                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       17. CHURCH REGISTRATION SCREENSHOT
    ====================================================== */

    {
        type: "content",

        title:
            "Application Screencap: Church Registration",

        subtitle:
            "Church profile management interface",

        html: `

            <div class="app-window">

                <aside class="mock-sidebar">

                    <div class="mock-logo">
                        K8 PROJECT
                    </div>

                    <div class="mock-nav">
                        Dashboard
                    </div>

                    <div class="mock-nav active">
                        Church Registration
                    </div>

                    <div class="mock-nav">
                        Capability Profile
                    </div>

                    <div class="mock-nav">
                        Volunteer Registry
                    </div>

                    <div class="mock-nav">
                        Reports
                    </div>

                </aside>


                <div class="mock-main">

                    <div class="mock-topbar">

                        <span class="mock-title">
                            Church Registration
                        </span>

                        <div class="mock-user">
                            A
                        </div>

                    </div>


                    <div class="mock-content">

                        <div class="mock-heading">
                            Register Church
                        </div>


                        <div class="mock-card">

                            <div class="mock-form">

                                <div class="mock-form-field">
                                    <span>Church Name</span>
                                    <strong>Sample Community Church</strong>
                                </div>

                                <div class="mock-form-field">
                                    <span>Pastor</span>
                                    <strong>Juan Dela Cruz</strong>
                                </div>

                                <div class="mock-form-field">
                                    <span>Address</span>
                                    <strong>Barangay Sample</strong>
                                </div>

                                <div class="mock-form-field">
                                    <span>Disaster Coordinator</span>
                                    <strong>Maria Santos</strong>
                                </div>

                                <div class="mock-form-field">
                                    <span>Contact Number</span>
                                    <strong>09123456789</strong>
                                </div>

                                <div class="mock-form-field">
                                    <span>Email Address</span>
                                    <strong>church@example.com</strong>
                                </div>

                            </div>


                            <div class="mock-button-row">

                                <div class="mock-button">
                                    SAVE
                                </div>

                                <div class="mock-button secondary">
                                    UPDATE
                                </div>

                                <div class="mock-button secondary">
                                    DELETE
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       18. CAPABILITY SCREENSHOT
    ====================================================== */

    {
        type: "content",

        title:
            "Application Screencap: Capability Profile",

        subtitle:
            "Disaster response capability management",

        html: `

            <div class="app-window">

                <aside class="mock-sidebar">

                    <div class="mock-logo">
                        K8 PROJECT
                    </div>

                    <div class="mock-nav">
                        Dashboard
                    </div>

                    <div class="mock-nav">
                        Church Registration
                    </div>

                    <div class="mock-nav active">
                        Capability Profile
                    </div>

                    <div class="mock-nav">
                        Volunteer Registry
                    </div>

                    <div class="mock-nav">
                        Reports
                    </div>

                </aside>


                <div class="mock-main">

                    <div class="mock-topbar">

                        <span class="mock-title">
                            Capability Profile
                        </span>

                        <div class="mock-user">
                            A
                        </div>

                    </div>


                    <div class="mock-content">

                        <div class="mock-heading">
                            Available Disaster Response Capabilities
                        </div>


                        <div class="mock-card">

                            <div class="capability-mock">

                                <div class="capability-option checked">
                                    ✓ Food Assistance
                                </div>

                                <div class="capability-option checked">
                                    ✓ Temporary Shelter
                                </div>

                                <div class="capability-option">
                                    □ Drinking Water
                                </div>

                                <div class="capability-option checked">
                                    ✓ Transportation
                                </div>

                                <div class="capability-option">
                                    □ Medical Assistance
                                </div>

                                <div class="capability-option checked">
                                    ✓ Counseling
                                </div>

                            </div>


                            <div
                                class="mock-form-field"
                                style="
                                    margin-top:12px;
                                    height:60px;
                                "
                            >

                                <span>
                                    Remarks
                                </span>

                                <strong>
                                    Available during emergency response.
                                </strong>

                            </div>


                            <div class="mock-button-row">

                                <div class="mock-button">
                                    SAVE CAPABILITY PROFILE
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       19. VOLUNTEER SCREENSHOT
    ====================================================== */

    {
        type: "content",

        title:
            "Application Screencap: Volunteer Registry",

        subtitle:
            "Volunteer information and skill management",

        html: `

            <div class="app-window">

                <aside class="mock-sidebar">

                    <div class="mock-logo">
                        K8 PROJECT
                    </div>

                    <div class="mock-nav">
                        Dashboard
                    </div>

                    <div class="mock-nav">
                        Church Registration
                    </div>

                    <div class="mock-nav">
                        Capability Profile
                    </div>

                    <div class="mock-nav active">
                        Volunteer Registry
                    </div>

                    <div class="mock-nav">
                        Reports
                    </div>

                </aside>


                <div class="mock-main">

                    <div class="mock-topbar">

                        <span class="mock-title">
                            Volunteer Registry
                        </span>

                        <div class="mock-user">
                            A
                        </div>

                    </div>


                    <div class="mock-content">

                        <div class="mock-heading">
                            Registered Volunteers
                        </div>


                        <div class="mock-card">

                            <table class="mock-table">

                                <tr>
                                    <th>Volunteer</th>
                                    <th>Church</th>
                                    <th>Skill</th>
                                    <th>Availability</th>
                                </tr>

                                <tr>
                                    <td>Juan Dela Cruz</td>
                                    <td>Sample Church</td>
                                    <td>Driver</td>
                                    <td>Available</td>
                                </tr>

                                <tr>
                                    <td>Maria Santos</td>
                                    <td>Sample Church</td>
                                    <td>Medical</td>
                                    <td>Available</td>
                                </tr>

                                <tr>
                                    <td>Pedro Reyes</td>
                                    <td>Hope Church</td>
                                    <td>Cook</td>
                                    <td>Not Available</td>
                                </tr>

                                <tr>
                                    <td>Ana Garcia</td>
                                    <td>Faith Church</td>
                                    <td>Counselor</td>
                                    <td>Available</td>
                                </tr>

                            </table>

                        </div>

                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       20. REPORTS SCREENSHOT
    ====================================================== */

    {
        type: "content",

        title:
            "Application Screencap: Reports",

        subtitle:
            "Report generation and export interface",

        html: `

            <div class="app-window">

                <aside class="mock-sidebar">

                    <div class="mock-logo">
                        K8 PROJECT
                    </div>

                    <div class="mock-nav">
                        Dashboard
                    </div>

                    <div class="mock-nav">
                        Church Registration
                    </div>

                    <div class="mock-nav">
                        Capability Profile
                    </div>

                    <div class="mock-nav">
                        Volunteer Registry
                    </div>

                    <div class="mock-nav active">
                        Reports
                    </div>

                </aside>


                <div class="mock-main">

                    <div class="mock-topbar">

                        <span class="mock-title">
                            Reports
                        </span>

                        <div class="mock-user">
                            A
                        </div>

                    </div>


                    <div class="mock-content">

                        <div class="mock-heading">
                            Generate Reports
                        </div>


                        <div class="mock-card">

                            <div class="report-options">

                                <div class="report-option">
                                    □ Church Directory
                                </div>

                                <div class="report-option">
                                    □ Capability Report
                                </div>

                                <div class="report-option">
                                    □ Volunteer Directory
                                </div>

                                <div class="report-option">
                                    □ Contact Directory
                                </div>

                            </div>


                            <div class="report-actions">

                                <div class="report-action">
                                    GENERATE
                                </div>

                                <div class="report-action">
                                    PRINT
                                </div>

                                <div class="report-action">
                                    EXPORT PDF
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        `
    },


    /* =====================================================
       21. USER ROLES
    ====================================================== */

    {
        type: "content",

        title:
            "User Roles and Access Matrix",

        subtitle:
            "Role-based access control",

        html: `

            <div class="table-container">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Module</th>

                            <th>Administrator</th>

                            <th>Church Coordinator</th>

                            <th>Viewer</th>

                        </tr>

                    </thead>


                    <tbody>

                        <tr>
                            <td>Login</td>
                            <td>✓</td>
                            <td>✓</td>
                            <td>✓</td>
                        </tr>

                        <tr>
                            <td>Church Registration</td>
                            <td>✓</td>
                            <td>✓</td>
                            <td>View</td>
                        </tr>

                        <tr>
                            <td>Capability Profile</td>
                            <td>✓</td>
                            <td>✓</td>
                            <td>View</td>
                        </tr>

                        <tr>
                            <td>Volunteer Registry</td>
                            <td>✓</td>
                            <td>✓</td>
                            <td>View</td>
                        </tr>

                        <tr>
                            <td>Dashboard</td>
                            <td>✓</td>
                            <td>✓</td>
                            <td>✓</td>
                        </tr>

                        <tr>
                            <td>Reports</td>
                            <td>✓</td>
                            <td>✓</td>
                            <td>✓</td>
                        </tr>

                        <tr>
                            <td>User Management</td>
                            <td>✓</td>
                            <td>✗</td>
                            <td>✗</td>
                        </tr>

                    </tbody>

                </table>

            </div>
        `
    },


    /* =====================================================
       22. TESTING
    ====================================================== */

    {
        type: "content",

        title:
            "Testing and Evaluation Plan",

        subtitle:
            "System validation and ISO/IEC 25010 evaluation",

        html: `

            <div class="card-grid">

                <div class="info-card">
                    <h3>Unit Testing</h3>
                    <p>
                        Verify that each system module
                        functions independently.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Integration Testing</h3>
                    <p>
                        Ensure that modules work together
                        and exchange information correctly.
                    </p>
                </div>

                <div class="info-card">
                    <h3>System Testing</h3>
                    <p>
                        Validate the complete functionality
                        of the proposed system.
                    </p>
                </div>

                <div class="info-card">
                    <h3>User Acceptance Testing</h3>
                    <p>
                        Confirm that the system meets
                        user expectations and requirements.
                    </p>
                </div>

            </div>


            <div
                style="
                    margin-top:25px;
                    padding:18px;
                    background:#e8f4f0;
                    border-radius:10px;
                "
            >

                <strong style="
                    color:#176b5b;
                ">
                    ISO/IEC 25010 Evaluation Areas
                </strong>

                <p style="
                    margin-top:10px;
                    font-size:12px;
                    color:#718096;
                ">

                    Functional Suitability • Performance Efficiency
                    • Usability • Reliability • Security
                    • Compatibility • Maintainability • Portability

                </p>

            </div>
        `
    },


    /* =====================================================
       23. FUTURE ENHANCEMENTS
    ====================================================== */

    {
        type: "content",

        title:
            "Future Enhancements",

        subtitle:
            "Potential extensions beyond the current project scope",

        html: `

            <div class="card-grid">

                <div class="info-card">
                    <h3>Mobile Application</h3>
                    <p>
                        Extend access to smartphones and tablets.
                    </p>
                </div>

                <div class="info-card">
                    <h3>GIS Mapping</h3>
                    <p>
                        Map participating churches and
                        disaster response resources.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Notifications</h3>
                    <p>
                        Add SMS and email notifications.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Cloud Deployment</h3>
                    <p>
                        Enable multi-barangay access
                        through cloud infrastructure.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Inventory Management</h3>
                    <p>
                        Track relief goods and emergency supplies.
                    </p>
                </div>

                <div class="info-card">
                    <h3>Analytics Dashboard</h3>
                    <p>
                        Add historical trends and
                        advanced disaster response analytics.
                    </p>
                </div>

            </div>
        `
    },


    /* =====================================================
       24. CONCLUSION
    ====================================================== */

    {
        type: "title",

        title:
            "Project KAF8",

        subtitle:
            "A centralized information and coordination system supporting church-based disaster preparedness and barangay coordination.",

        chapter:
            "END OF CHAPTER 3 PRESENTATION"
    }

];


/* =========================================================
   INITIALIZE PRESENTATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializePresentation
);


function initializePresentation() {

    const stage =
        document.getElementById(
            "presentationStage"
        );


    /* Generate slides */

    slideData.forEach(
        (slide, index) => {

            const slideElement =
                document.createElement(
                    "section"
                );

            slideElement.className =
                "slide";


            if (index === 0) {

                slideElement.classList.add(
                    "active"
                );

            }


            if (slide.type === "title") {

                slideElement.classList.add(
                    "title-slide"
                );


                slideElement.innerHTML = `

                    <div class="slide-inner">

                        <h1>
                            ${slide.title}
                        </h1>

                        <div class="green-line"></div>

                        <h2>
                            ${slide.subtitle}
                        </h2>

                        <div class="chapter">
                            ${slide.chapter}
                        </div>

                    </div>

                `;

            }

            else {

                slideElement.innerHTML = `

                    <div class="slide-inner">

                        <h1 class="slide-title">
                            ${slide.title}
                        </h1>

                        <p class="slide-subtitle">
                            ${slide.subtitle}
                        </p>

                        <div class="green-line"></div>

                        ${slide.html}

                    </div>

                `;

            }


            const number =
                document.createElement(
                    "div"
                );

            number.className =
                "slide-number";

            number.textContent =
                `${index + 1}`;


            slideElement.appendChild(
                number
            );


            stage.appendChild(
                slideElement
            );

        }
    );


    slides =
        Array.from(
            document.querySelectorAll(
                ".slide"
            )
        );


    setupControls();

    updatePresentation();

}


/* =========================================================
   CONTROLS
========================================================= */

function setupControls() {

    const previousBtn =
        document.getElementById(
            "previousBtn"
        );


    const nextBtn =
        document.getElementById(
            "nextBtn"
        );


    const range =
        document.getElementById(
            "slideRange"
        );


    const fullscreenBtn =
        document.getElementById(
            "fullscreenBtn"
        );


    const downloadBtn =
        document.getElementById(
            "downloadBtn"
        );

    // ============================================================
// SAVE PRESENTATION AS PDF
// ============================================================

const pdfBtn = document.getElementById("pdfBtn");

if (pdfBtn) {
    pdfBtn.addEventListener("click", function () {

        // Make sure the presentation is at the beginning
        // so all slides are included correctly when printing.
        const currentSlideBeforePrint = currentSlide;

        // Show all slides temporarily for printing
        slides.forEach(slide => {
            slide.classList.add("print-slide");
        });

        // Open browser print dialog
        window.print();

        // Restore the presentation after printing
        setTimeout(() => {
            slides.forEach(slide => {
                slide.classList.remove("print-slide");
            });

            // Restore current slide
            showSlide(currentSlideBeforePrint);

        }, 500);
    });
}


    previousBtn.addEventListener(
        "click",
        previousSlide
    );


    nextBtn.addEventListener(
        "click",
        nextSlide
    );


    range.max =
        slides.length;


    range.addEventListener(
        "input",
        function () {

            currentSlide =
                Number(this.value) - 1;

            updatePresentation();

        }
    );


    fullscreenBtn.addEventListener(
        "click",
        toggleFullscreen
    );


    downloadBtn.addEventListener(
        "click",
        downloadPresentation
    );


    document.addEventListener(
        "keydown",
        handleKeyboard
    );


    document
        .getElementById(
            "presentationStage"
        )
        .addEventListener(
            "click",
            function (event) {

                if (
                    event.target.closest(
                        "button"
                    )
                ) {

                    return;

                }

                const rect =
                    this.getBoundingClientRect();


                const clickPosition =
                    event.clientX -
                    rect.left;


                if (
                    clickPosition <
                    rect.width / 2
                ) {

                    previousSlide();

                }

                else {

                    nextSlide();

                }

            }
        );

}


/* =========================================================
   NEXT SLIDE
========================================================= */

function nextSlide() {

    if (
        currentSlide <
        slides.length - 1
    ) {

        currentSlide++;

        updatePresentation();

    }

}


/* =========================================================
   PREVIOUS SLIDE
========================================================= */

function previousSlide() {

    if (
        currentSlide >
        0
    ) {

        currentSlide--;

        updatePresentation();

    }

}


/* =========================================================
   UPDATE PRESENTATION
========================================================= */

function updatePresentation() {

    slides.forEach(
        (slide, index) => {

            slide.classList.toggle(
                "active",
                index === currentSlide
            );

        }
    );


    document.getElementById(
        "slideCounter"
    ).textContent =

        `${currentSlide + 1} / ${slides.length}`;


    document.getElementById(
        "slideRange"
    ).value =

        currentSlide + 1;


    document.getElementById(
        "previousBtn"
    ).disabled =

        currentSlide === 0;


    document.getElementById(
        "nextBtn"
    ).disabled =

        currentSlide ===
        slides.length - 1;

}


/* =========================================================
   KEYBOARD NAVIGATION
========================================================= */

function handleKeyboard(event) {

    switch (
        event.key
    ) {

        case "ArrowRight":

        case "ArrowDown":

        case " ":

            event.preventDefault();

            nextSlide();

            break;


        case "ArrowLeft":

        case "ArrowUp":

            event.preventDefault();

            previousSlide();

            break;


        case "Home":

            currentSlide = 0;

            updatePresentation();

            break;


        case "End":

            currentSlide =
                slides.length - 1;

            updatePresentation();

            break;


        case "f":

        case "F":

            toggleFullscreen();

            break;

    }

}


/* =========================================================
   FULLSCREEN
========================================================= */

function toggleFullscreen() {

    if (
        !document.fullscreenElement
    ) {

        document
            .documentElement
            .requestFullscreen()
            .catch(
                () => {}
            );

    }

    else {

        document.exitFullscreen();

    }

}


/* =========================================================
   DOWNLOAD PRESENTATION
========================================================= */

function downloadPresentation() {

    const presentationHTML = `

<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
>

<title>
Project KAF8 Presentation
</title>

<style>

${getDownloadStyles()}

</style>

</head>


<body>

<div id="presentationApp">

<header class="presentation-topbar">

<div class="presentation-brand">

<div class="brand-mark">
K8
</div>

<div>

<strong>
Project KAF8
</strong>

<span>
Chapter 3 Presentation
</span>

</div>

</div>

</header>


<main class="presentation-stage">

${slides
    .map(
        slide => slide.outerHTML
    )
    .join("")
}

</main>

</div>


<script>

let currentSlide = 0;

const slides =
    document.querySelectorAll(
        ".slide"
    );

function showSlide(index) {

    if (
        index < 0 ||
        index >= slides.length
    ) {

        return;

    }

    currentSlide = index;

    slides.forEach(
        (slide, i) => {

            slide.classList.toggle(
                "active",
                i === currentSlide
            );

        }
    );

}

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key ===
            "ArrowRight"
        ) {

            showSlide(
                currentSlide + 1
            );

        }

        if (
            event.key ===
            "ArrowLeft"
        ) {

            showSlide(
                currentSlide - 1
            );

        }

    }
);

showSlide(0);

<\/script>

</body>

</html>

    `;


    const blob =
        new Blob(
            [
                presentationHTML
            ],
            {
                type:
                    "text/html"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        "Project-KAF8-Chapter-3-Presentation.html";


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );

}


/* =========================================================
   DOWNLOAD STYLES
========================================================= */

function getDownloadStyles() {

    return `

        * {
            box-sizing:border-box;
            margin:0;
            padding:0;
        }

        body {
            font-family:
                Arial,
                sans-serif;

            background:
                #dfe8e5;

            overflow:hidden;
        }

        .presentation-topbar {
            height:68px;
            background:#123f38;
            color:white;
            display:flex;
            align-items:center;
            padding:0 24px;
        }

        .presentation-brand {
            display:flex;
            align-items:center;
            gap:12px;
        }

        .brand-mark {
            width:40px;
            height:40px;
            border-radius:11px;
            display:flex;
            align-items:center;
            justify-content:center;
            background:
                rgba(255,255,255,0.14);
            font-weight:800;
        }

        .presentation-brand strong {
            display:block;
        }

        .presentation-brand span {
            display:block;
            font-size:10px;
            opacity:.65;
        }

        .presentation-stage {
            height:
                calc(100vh - 68px);

            display:flex;
            align-items:center;
            justify-content:center;
            padding:24px;
        }

        .slide {
            width:94vw;
            aspect-ratio:16/9;
            background:white;
            display:none;
            position:relative;
            overflow:hidden;
        }

        .slide.active {
            display:block;
        }

        .slide-inner {
            width:100%;
            height:100%;
            padding:55px 65px;
            display:flex;
            flex-direction:column;
        }

        .title-slide {
            background:
                linear-gradient(
                    135deg,
                    #123f38,
                    #176b5b
                );

            color:white;
        }

        .title-slide .slide-inner {
            justify-content:center;
        }

        .title-slide h1 {
            font-size:60px;
        }

        .title-slide h2 {
            margin-top:20px;
            font-weight:400;
        }

        .slide-title {
            color:#176b5b;
            font-size:40px;
        }

        .slide-subtitle {
            color:#718096;
            margin-top:8px;
        }

        .green-line {
            width:65px;
            height:4px;
            background:#e3a72f;
            margin:18px 0 25px;
        }

        .slide-number {
            position:absolute;
            right:28px;
            bottom:22px;
            color:#718096;
            font-size:10px;
        }

    `;

}
