/* =========================================================
   PROJECT KAPIT
   FRONTEND-ONLY JAVASCRIPT PROTOTYPE

   No backend required.
   Data is persisted in localStorage.
========================================================= */


/* =========================================================
   INITIAL DATA
========================================================= */

const defaultData = {

    churches: [

        {
            id: 1,
            name: "Grace Community Church",
            address: "Quezon City, Metro Manila",
            pastor: "Rev. Daniel Santos",
            coordinator: "Maria Reyes",
            contact: "09171234567",
            email: "grace@example.com",
            status: "Active",
            capabilities: {
                food: true,
                shelter: true,
                water: true,
                transportation: false,
                medical: true,
                counseling: true
            },
            remarks:
                "Can accommodate families during emergencies."
        },

        {
            id: 2,
            name: "Hope Fellowship Church",
            address: "Marikina City, Metro Manila",
            pastor: "Rev. Jonathan Cruz",
            coordinator: "Anna Garcia",
            contact: "09181234567",
            email: "hope@example.com",
            status: "Active",
            capabilities: {
                food: true,
                shelter: false,
                water: true,
                transportation: true,
                medical: false,
                counseling: true
            },
            remarks:
                "Has volunteer drivers and food distribution team."
        },

        {
            id: 3,
            name: "Faith Baptist Church",
            address: "Pasig City, Metro Manila",
            pastor: "Rev. Michael Lim",
            coordinator: "John Dela Cruz",
            contact: "09191234567",
            email: "faith@example.com",
            status: "Active",
            capabilities: {
                food: true,
                shelter: true,
                water: false,
                transportation: true,
                medical: true,
                counseling: false
            },
            remarks:
                "Medical volunteers available."
        }

    ],


    volunteers: [

        {
            id: 1,
            churchId: 1,
            name: "Carlos Mendoza",
            contact: "09201234567",
            skill: "First Aid",
            availability: "Available"
        },

        {
            id: 2,
            churchId: 1,
            name: "Angela Torres",
            contact: "09211234567",
            skill: "Food Distribution",
            availability: "Available"
        },

        {
            id: 3,
            churchId: 2,
            name: "Robert Garcia",
            contact: "09221234567",
            skill: "Driving",
            availability: "On Call"
        },

        {
            id: 4,
            churchId: 3,
            name: "Sophia Tan",
            contact: "09231234567",
            skill: "Nursing",
            availability: "Available"
        }

    ],


    users: [

        {
            id: 1,
            name: "System Administrator",
            username: "admin",
            role: "Administrator",
            status: "Active"
        },

        {
            id: 2,
            name: "Maria Reyes",
            username: "mreyes",
            role: "Church Coordinator",
            status: "Active"
        },

        {
            id: 3,
            name: "Public Viewer",
            username: "viewer",
            role: "Viewer",
            status: "Active"
        }

    ]

};


let data = loadData();


let currentUser = null;


let currentPage = "dashboard";


/* =========================================================
   LOCAL STORAGE
========================================================= */

function loadData() {

    const saved =
        localStorage.getItem("kapitData");

    if (!saved) {

        return structuredClone(defaultData);

    }

    try {

        return JSON.parse(saved);

    } catch (error) {

        return structuredClone(defaultData);

    }

}


function saveData() {

    localStorage.setItem(
        "kapitData",
        JSON.stringify(data)
    );

}


/* =========================================================
   DOM REFERENCES
========================================================= */

const loginScreen =
    document.getElementById(
        "loginScreen"
    );


const appShell =
    document.getElementById(
        "appShell"
    );


const pageContent =
    document.getElementById(
        "pageContent"
    );


const pageTitle =
    document.getElementById(
        "pageTitle"
    );


const pageSubtitle =
    document.getElementById(
        "pageSubtitle"
    );


const modalOverlay =
    document.getElementById(
        "modalOverlay"
    );


const modalTitle =
    document.getElementById(
        "modalTitle"
    );


const modalSubtitle =
    document.getElementById(
        "modalSubtitle"
    );


const modalBody =
    document.getElementById(
        "modalBody"
    );


/* =========================================================
   LOGIN
========================================================= */

document
    .getElementById("loginForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const username =
                document
                    .getElementById(
                        "loginUsername"
                    )
                    .value
                    .trim();

            const role =
                document
                    .getElementById(
                        "loginRole"
                    )
                    .value;

            if (!username) {

                showToast(
                    "Please enter a username.",
                    "error"
                );

                return;

            }


            currentUser = {

                name:
                    username
                        .charAt(0)
                        .toUpperCase()
                    +
                    username
                        .slice(1),

                username,

                role

            };


            loginScreen
                .classList
                .add("hidden");


            appShell
                .classList
                .remove("hidden");


            updateUserInterface();


            navigateTo("dashboard");


            showToast(
                `Welcome, ${currentUser.name}.`,
                "success"
            );

        }

    );


/* =========================================================
   LOGOUT
========================================================= */

document
    .getElementById("logoutButton")
    .addEventListener(
        "click",
        function() {

            currentUser = null;

            appShell
                .classList
                .add("hidden");

            loginScreen
                .classList
                .remove("hidden");

            document
                .getElementById(
                    "loginForm"
                )
                .reset();

        }
    );


/* =========================================================
   NAVIGATION
========================================================= */

document
    .querySelectorAll(".nav-item")
    .forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    const page =
                        this.dataset.page;

                    navigateTo(page);

                }
            );

        }
    );


function navigateTo(page) {

    if (!currentUser) {

        return;

    }


    if (
        page === "users"
        &&
        currentUser.role !==
            "Administrator"
    ) {

        showToast(
            "Only Administrators can access User Management.",
            "error"
        );

        return;

    }


    currentPage = page;


    document
        .querySelectorAll(
            ".nav-item"
        )
        .forEach(
            item => {

                item.classList.toggle(
                    "active",
                    item.dataset.page === page
                );

            }
        );


    const pageConfig = {

        dashboard: [

            "Dashboard",

            "Overview of community disaster response resources"

        ],

        churches: [

            "Church Registration",

            "Manage participating churches and contact information"

        ],

        capabilities: [

            "Capability Profile",

            "Track disaster response resources available through churches"

        ],

        volunteers: [

            "Volunteer Registry",

            "Manage volunteers, skills, and availability"

        ],

        reports: [

            "Reports",

            "Generate and preview community response directories"

        ],

        users: [

            "User Management",

            "Manage system accounts and role-based access"

        ]

    };


    pageTitle.textContent =
        pageConfig[page][0];


    pageSubtitle.textContent =
        pageConfig[page][1];


    const renderers = {

        dashboard:
            renderDashboard,

        churches:
            renderChurches,

        capabilities:
            renderCapabilities,

        volunteers:
            renderVolunteers,

        reports:
            renderReports,

        users:
            renderUsers

    };


    renderers[page]();


    closeSidebar();

}


/* =========================================================
   USER INTERFACE
========================================================= */

function updateUserInterface() {

    document
        .getElementById(
            "currentUserName"
        )
        .textContent =
        currentUser.name;


    document
        .getElementById(
            "currentUserRole"
        )
        .textContent =
        currentUser.role;


    document
        .getElementById(
            "userAvatar"
        )
        .textContent =
        currentUser.name
            .charAt(0)
            .toUpperCase();


    const adminSection =
        document
            .getElementById(
                "adminNavSection"
            );


    adminSection.classList.toggle(
        "hidden",
        currentUser.role !==
            "Administrator"
    );

}


/* =========================================================
   PERMISSIONS
========================================================= */

function canEdit() {

    return (

        currentUser.role ===
            "Administrator"

        ||

        currentUser.role ===
            "Church Coordinator"

    );

}


function canManageUsers() {

    return (

        currentUser.role ===
            "Administrator"

    );

}


/* =========================================================
   DASHBOARD
========================================================= */

function renderDashboard() {

    const churches =
        data.churches
            .filter(
                church =>
                    church.status === "Active"
            );


    const volunteers =
        data.volunteers;


    const capabilities =
        getCapabilityCounts();


    pageContent.innerHTML = `

        <div class="page-header">

            <div>

                <h2>Response Coordination Overview</h2>

                <p>
                    Monitor participating churches,
                    available capabilities, and volunteers.
                </p>

            </div>

            <div class="action-group">

                ${
                    canEdit()

                    ?

                    `

                    <button
                        class="btn btn-primary"
                        onclick="openChurchModal()"
                    >
                        + Register Church
                    </button>

                    `

                    :

                    ""

                }

            </div>

        </div>


        <div class="stats-grid">

            <div class="stat-card">

                <div class="stat-top">

                    <div>

                        <div class="stat-label">
                            Registered Churches
                        </div>

                        <div class="stat-value">
                            ${churches.length}
                        </div>

                    </div>

                    <div class="stat-icon">
                        ▣
                    </div>

                </div>

                <span class="stat-change">
                    Active participating churches
                </span>

            </div>


            <div class="stat-card">

                <div class="stat-top">

                    <div>

                        <div class="stat-label">
                            Registered Volunteers
                        </div>

                        <div class="stat-value">
                            ${volunteers.length}
                        </div>

                    </div>

                    <div class="stat-icon">
                        ♟
                    </div>

                </div>

                <span class="stat-change">
                    Community response volunteers
                </span>

            </div>


            <div class="stat-card">

                <div class="stat-top">

                    <div>

                        <div class="stat-label">
                            Available Capabilities
                        </div>

                        <div class="stat-value">
                            ${capabilities.total}
                        </div>

                    </div>

                    <div class="stat-icon">
                        ◆
                    </div>

                </div>

                <span class="stat-change">
                    Active capability resources
                </span>

            </div>


            <div class="stat-card">

                <div class="stat-top">

                    <div>

                        <div class="stat-label">
                            Available Volunteers
                        </div>

                        <div class="stat-value">
                            ${
                                volunteers.filter(
                                    v =>
                                        v.availability ===
                                        "Available"
                                ).length
                            }
                        </div>

                    </div>

                    <div class="stat-icon">
                        ✓
                    </div>

                </div>

                <span class="stat-change">
                    Ready for deployment
                </span>

            </div>

        </div>


        <div class="dashboard-grid">

            <div class="card">

                <div class="card-header">

                    <div>

                        <h3>Capability Overview</h3>

                        <p>
                            Current response resources
                            across participating churches
                        </p>

                    </div>

                    <button
                        class="btn btn-secondary"
                        onclick="navigateTo('capabilities')"
                    >
                        View Details
                    </button>

                </div>


                <div class="card-body">

                    <div class="capability-overview">

                        ${capabilityBox(
                            "Food Assistance",
                            capabilities.food
                        )}

                        ${capabilityBox(
                            "Shelter",
                            capabilities.shelter
                        )}

                        ${capabilityBox(
                            "Drinking Water",
                            capabilities.water
                        )}

                        ${capabilityBox(
                            "Transportation",
                            capabilities.transportation
                        )}

                        ${capabilityBox(
                            "Medical Assistance",
                            capabilities.medical
                        )}

                        ${capabilityBox(
                            "Counseling",
                            capabilities.counseling
                        )}

                    </div>

                </div>

            </div>


            <div class="card">

                <div class="card-header">

                    <div>

                        <h3>Quick Actions</h3>

                        <p>
                            Common system operations
                        </p>

                    </div>

                </div>


                <div class="card-body">

                    <div class="action-group">

                        ${
                            canEdit()

                            ?

                            `

                            <button
                                class="btn btn-primary btn-full"
                                onclick="openChurchModal()"
                            >
                                Register New Church
                            </button>

                            <button
                                class="btn btn-outline btn-full"
                                onclick="navigateTo('volunteers')"
                            >
                                Manage Volunteers
                            </button>

                            `

                            :

                            ""

                        }


                        <button
                            class="btn btn-secondary btn-full"
                            onclick="navigateTo('reports')"
                        >
                            View Reports
                        </button>

                    </div>

                </div>

            </div>

        </div>


        <br>


        <div class="card">

            <div class="card-header">

                <div>

                    <h3>Recent Registered Churches</h3>

                    <p>
                        Latest participating organizations
                    </p>

                </div>

                <button
                    class="btn btn-secondary"
                    onclick="navigateTo('churches')"
                >
                    View All
                </button>

            </div>


            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Church</th>

                            <th>Pastor</th>

                            <th>Coordinator</th>

                            <th>Contact</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        ${churches
                            .slice(0, 5)
                            .map(
                                church => `

                                <tr>

                                    <td>
                                        <strong>
                                            ${escapeHTML(
                                                church.name
                                            )}
                                        </strong>
                                    </td>

                                    <td>
                                        ${escapeHTML(
                                            church.pastor
                                        )}
                                    </td>

                                    <td>
                                        ${escapeHTML(
                                            church.coordinator
                                        )}
                                    </td>

                                    <td>
                                        ${escapeHTML(
                                            church.contact
                                        )}
                                    </td>

                                    <td>
                                        <span class="badge badge-success">
                                            Active
                                        </span>
                                    </td>

                                </tr>

                            `
                            )
                            .join("")}

                    </tbody>

                </table>

            </div>

        </div>

    `;

}


function capabilityBox(
    label,
    count
) {

    return `

        <div class="capability-box">

            <strong>
                ${count}
            </strong>

            <span>
                ${label}
            </span>

        </div>

    `;

}


function getCapabilityCounts() {

    const result = {

        food: 0,

        shelter: 0,

        water: 0,

        transportation: 0,

        medical: 0,

        counseling: 0,

        total: 0

    };


    data.churches
        .filter(
            church =>
                church.status === "Active"
        )
        .forEach(
            church => {

                Object.keys(result)
                    .filter(
                        key =>
                            key !== "total"
                    )
                    .forEach(
                        key => {

                            if (
                                church.capabilities
                                &&
                                church.capabilities[key]
                            ) {

                                result[key]++;

                                result.total++;

                            }

                        }
                    );

            }
        );


    return result;

}


/* =========================================================
   CHURCHES
========================================================= */

function renderChurches() {

    pageContent.innerHTML = `

        <div class="page-header">

            <div>

                <h2>Church Directory</h2>

                <p>
                    Register and manage participating churches.
                </p>

            </div>

            <div class="action-group">

                ${
                    canEdit()

                    ?

                    `

                    <button
                        class="btn btn-primary"
                        onclick="openChurchModal()"
                    >
                        + Register Church
                    </button>

                    `

                    :

                    ""

                }

            </div>

        </div>


        <div class="card">

            <div class="card-body">

                <div class="toolbar">

                    <div class="search-box">

                        <span class="search-icon">
                            ⌕
                        </span>

                        <input
                            id="churchSearch"
                            type="text"
                            placeholder="Search church, pastor, coordinator..."
                            oninput="filterChurches()"
                        />

                    </div>

                </div>


                <div class="table-wrapper">

                    <table class="data-table">

                        <thead>

                            <tr>

                                <th>Church</th>

                                <th>Address</th>

                                <th>Pastor</th>

                                <th>Coordinator</th>

                                <th>Contact</th>

                                <th>Status</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody id="churchTableBody">

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;


    renderChurchTable();

}


function filterChurches() {

    renderChurchTable(
        document
            .getElementById(
                "churchSearch"
            )
            .value
            .toLowerCase()
    );

}


function renderChurchTable(
    search = ""
) {

    const tbody =
        document
            .getElementById(
                "churchTableBody"
            );


    if (!tbody) {

        return;

    }


    const churches =
        data.churches
            .filter(
                church => {

                    const text = `

                        ${church.name}

                        ${church.address}

                        ${church.pastor}

                        ${church.coordinator}

                    `.toLowerCase();


                    return text.includes(
                        search
                    );

                }
            );


    if (!churches.length) {

        tbody.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    class="empty-state"
                >

                    <div class="empty-icon">
                        ▣
                    </div>

                    <strong>
                        No churches found
                    </strong>

                    Try a different search term.

                </td>

            </tr>

        `;

        return;

    }


    tbody.innerHTML = churches
        .map(
            church => `

            <tr>

                <td>

                    <strong>
                        ${escapeHTML(
                            church.name
                        )}
                    </strong>

                    <br>

                    <small>
                        ${escapeHTML(
                            church.email
                        )}
                    </small>

                </td>

                <td>
                    ${escapeHTML(
                        church.address
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        church.pastor
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        church.coordinator
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        church.contact
                    )}
                </td>

                <td>

                    <span class="badge badge-success">
                        ${church.status}
                    </span>

                </td>

                <td>

                    <div class="table-actions">

                        <button
                            class="action-btn"
                            onclick="viewChurch(${church.id})"
                            title="View"
                        >
                            👁
                        </button>

                        ${
                            canEdit()

                            ?

                            `

                            <button
                                class="action-btn"
                                onclick="openChurchModal(${church.id})"
                                title="Edit"
                            >
                                ✎
                            </button>

                            <button
                                class="action-btn delete"
                                onclick="deleteChurch(${church.id})"
                                title="Delete"
                            >
                                ×
                            </button>

                            `

                            :

                            ""

                        }

                    </div>

                </td>

            </tr>

        `
        )
        .join("");

}


/* =========================================================
   CHURCH MODAL
========================================================= */

function openChurchModal(
    churchId = null
) {

    if (!canEdit()) {

        return;

    }


    const church =
        churchId
        ?
        data.churches.find(
            c =>
                c.id === churchId
        )
        :
        null;


    showModal(

        church
            ?
            "Edit Church"
            :
            "Register Church",

        "Enter the church's basic information.",

        `

        <form
            id="churchForm"
            onsubmit="saveChurch(event, ${churchId || "null"})"
        >

            <div class="form-grid">

                <div class="form-group">

                    <label>
                        Church Name *
                    </label>

                    <input
                        name="name"
                        value="${church ? escapeAttribute(church.name) : ""}"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Address *
                    </label>

                    <input
                        name="address"
                        value="${church ? escapeAttribute(church.address) : ""}"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Pastor *
                    </label>

                    <input
                        name="pastor"
                        value="${church ? escapeAttribute(church.pastor) : ""}"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Disaster Coordinator *
                    </label>

                    <input
                        name="coordinator"
                        value="${church ? escapeAttribute(church.coordinator) : ""}"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Contact Number *
                    </label>

                    <input
                        name="contact"
                        inputmode="numeric"
                        pattern="[0-9]{11}"
                        maxlength="11"
                        placeholder="09XXXXXXXXX"
                        value="${church ? escapeAttribute(church.contact) : ""}"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Email Address *
                    </label>

                    <input
                        type="email"
                        name="email"
                        value="${church ? escapeAttribute(church.email) : ""}"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Status
                    </label>

                    <select name="status">

                        <option
                            ${!church || church.status === "Active" ? "selected" : ""}
                        >
                            Active
                        </option>

                        <option
                            ${church && church.status === "Inactive" ? "selected" : ""}
                        >
                            Inactive
                        </option>

                    </select>

                </div>

            </div>


            <div class="modal-footer">

                <button
                    type="button"
                    class="btn btn-secondary"
                    onclick="closeModal()"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-primary"
                >
                    ${church ? "Save Changes" : "Register Church"}
                </button>

            </div>

        </form>

        `

    );

}


function saveChurch(
    event,
    churchId
) {

    event.preventDefault();


    const form =
        event.target;


    const formData =
        new FormData(form);


    const record = {

        name:
            formData.get("name")
                .trim(),

        address:
            formData.get("address")
                .trim(),

        pastor:
            formData.get("pastor")
                .trim(),

        coordinator:
            formData.get("coordinator")
                .trim(),

        contact:
            formData.get("contact")
                .trim(),

        email:
            formData.get("email")
                .trim(),

        status:
            formData.get("status")

    };


    if (
        !/^[0-9]{11}$/
            .test(record.contact)
    ) {

        showToast(
            "Contact number must contain exactly 11 digits.",
            "error"
        );

        return;

    }


    if (churchId) {

        const church =
            data.churches.find(
                c =>
                    c.id === churchId
            );


        Object.assign(
            church,
            record
        );


        showToast(
            "Church record updated successfully.",
            "success"
        );

    } else {

        data.churches.push({

            id:
                Date.now(),

            ...record,

            capabilities: {

                food: false,

                shelter: false,

                water: false,

                transportation: false,

                medical: false,

                counseling: false

            },

            remarks: ""

        });


        showToast(
            "Church registered successfully.",
            "success"
        );

    }


    saveData();

    closeModal();

    renderChurches();

}


function deleteChurch(
    churchId
) {

    if (!canEdit()) {

        return;

    }


    const church =
        data.churches.find(
            c =>
                c.id === churchId
        );


    if (!church) {

        return;

    }


    if (
        !confirm(
            `Delete "${church.name}"? This will also remove its volunteer records.`
        )
    ) {

        return;

    }


    data.churches =
        data.churches.filter(
            c =>
                c.id !== churchId
        );


    data.volunteers =
        data.volunteers.filter(
            v =>
                v.churchId !== churchId
        );


    saveData();


    showToast(
        "Church record deleted.",
        "success"
    );


    renderChurches();

}


function viewChurch(
    churchId
) {

    const church =
        data.churches.find(
            c =>
                c.id === churchId
        );


    if (!church) {

        return;

    }


    showModal(

        church.name,

        "Church profile",

        `

        <div class="form-grid">

            <div>

                <strong>
                    Address
                </strong>

                <p>
                    ${escapeHTML(
                        church.address
                    )}
                </p>

            </div>

            <div>

                <strong>
                    Pastor
                </strong>

                <p>
                    ${escapeHTML(
                        church.pastor
                    )}
                </p>

            </div>

            <div>

                <strong>
                    Coordinator
                </strong>

                <p>
                    ${escapeHTML(
                        church.coordinator
                    )}
                </p>

            </div>

            <div>

                <strong>
                    Contact
                </strong>

                <p>
                    ${escapeHTML(
                        church.contact
                    )}
                </p>

            </div>

            <div>

                <strong>
                    Email
                </strong>

                <p>
                    ${escapeHTML(
                        church.email
                    )}
                </p>

            </div>

            <div>

                <strong>
                    Status
                </strong>

                <p>
                    <span class="badge badge-success">
                        ${church.status}
                    </span>
                </p>

            </div>

        </div>

        <br>

        <strong>
            Remarks
        </strong>

        <p>
            ${escapeHTML(
                church.remarks ||
                "No remarks."
            )}
        </p>

        `

    );

}


/* =========================================================
   CAPABILITIES
========================================================= */

function renderCapabilities() {

    pageContent.innerHTML = `

        <div class="page-header">

            <div>

                <h2>Capability Profiles</h2>

                <p>
                    Record disaster response resources
                    available from each participating church.
                </p>

            </div>

        </div>


        <div class="card">

            <div class="card-body">

                <div class="toolbar">

                    <div class="search-box">

                        <span class="search-icon">
                            ⌕
                        </span>

                        <input
                            id="capabilitySearch"
                            placeholder="Search church..."
                            oninput="filterCapabilities()"
                        />

                    </div>

                </div>


                <div class="table-wrapper">

                    <table class="data-table">

                        <thead>

                            <tr>

                                <th>Church</th>

                                <th>Food</th>

                                <th>Shelter</th>

                                <th>Water</th>

                                <th>Transport</th>

                                <th>Medical</th>

                                <th>Counseling</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody id="capabilityTableBody">

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;


    renderCapabilityTable();

}


function filterCapabilities() {

    renderCapabilityTable(

        document
            .getElementById(
                "capabilitySearch"
            )
            .value
            .toLowerCase()

    );

}


function renderCapabilityTable(
    search = ""
) {

    const tbody =
        document
            .getElementById(
                "capabilityTableBody"
            );


    if (!tbody) {

        return;

    }


    const churches =
        data.churches
            .filter(
                church =>
                    church.name
                        .toLowerCase()
                        .includes(search)
            );


    tbody.innerHTML =
        churches
            .map(
                church => `

                <tr>

                    <td>
                        <strong>
                            ${escapeHTML(
                                church.name
                            )}
                        </strong>
                    </td>

                    ${capabilityCell(
                        church.capabilities.food
                    )}

                    ${capabilityCell(
                        church.capabilities.shelter
                    )}

                    ${capabilityCell(
                        church.capabilities.water
                    )}

                    ${capabilityCell(
                        church.capabilities.transportation
                    )}

                    ${capabilityCell(
                        church.capabilities.medical
                    )}

                    ${capabilityCell(
                        church.capabilities.counseling
                    )}

                    <td>

                        ${
                            canEdit()

                            ?

                            `

                            <button
                                class="btn btn-outline"
                                onclick="openCapabilityModal(${church.id})"
                            >
                                Edit
                            </button>

                            `

                            :

                            `<span class="badge badge-muted">View Only</span>`

                        }

                    </td>

                </tr>

            `
            )
            .join("");

}


function capabilityCell(
    value
) {

    return `

        <td>

            ${
                value

                ?

                `<span class="badge badge-success">
                    Yes
                </span>`

                :

                `<span class="badge badge-muted">
                    No
                </span>`

            }

        </td>

    `;

}


function openCapabilityModal(
    churchId
) {

    if (!canEdit()) {

        return;

    }


    const church =
        data.churches.find(
            c =>
                c.id === churchId
        );


    if (!church) {

        return;

    }


    showModal(

        "Capability Profile",

        church.name,

        `

        <form
            onsubmit="saveCapabilities(event, ${churchId})"
        >

            <div class="checkbox-grid">

                ${capabilityCheckbox(
                    "food",
                    "Food Assistance",
                    church.capabilities.food
                )}

                ${capabilityCheckbox(
                    "shelter",
                    "Shelter",
                    church.capabilities.shelter
                )}

                ${capabilityCheckbox(
                    "water",
                    "Drinking Water",
                    church.capabilities.water
                )}

                ${capabilityCheckbox(
                    "transportation",
                    "Transportation",
                    church.capabilities.transportation
                )}

                ${capabilityCheckbox(
                    "medical",
                    "Medical Assistance",
                    church.capabilities.medical
                )}

                ${capabilityCheckbox(
                    "counseling",
                    "Counseling",
                    church.capabilities.counseling
                )}

            </div>


            <br>


            <div class="form-group">

                <label>
                    Remarks
                </label>

                <textarea
                    name="remarks"
                    placeholder="Additional capability information..."
                >${escapeHTML(
                    church.remarks || ""
                )}</textarea>

            </div>


            <div class="modal-footer">

                <button
                    type="button"
                    class="btn btn-secondary"
                    onclick="closeModal()"
                >
                    Cancel
                </button>

                <button
                    class="btn btn-primary"
                    type="submit"
                >
                    Save Capability Profile
                </button>

            </div>

        </form>

        `

    );

}


function capabilityCheckbox(
    key,
    label,
    checked
) {

    return `

        <label class="checkbox-item">

            <input
                type="checkbox"
                name="${key}"
                ${checked ? "checked" : ""}
            />

            <span>
                ${label}
            </span>

        </label>

    `;

}


function saveCapabilities(
    event,
    churchId
) {

    event.preventDefault();


    const church =
        data.churches.find(
            c =>
                c.id === churchId
        );


    const form =
        event.target;


    [
        "food",
        "shelter",
        "water",
        "transportation",
        "medical",
        "counseling"

    ].forEach(
        key => {

            church.capabilities[key] =
                form
                    .querySelector(
                        `[name="${key}"]`
                    )
                    .checked;

        }
    );


    church.remarks =
        form
            .querySelector(
                "[name='remarks']"
            )
            .value
            .trim();


    saveData();


    closeModal();


    showToast(
        "Capability profile updated.",
        "success"
    );


    renderCapabilities();

}


/* =========================================================
   VOLUNTEERS
========================================================= */

function renderVolunteers() {

    pageContent.innerHTML = `

        <div class="page-header">

            <div>

                <h2>Volunteer Registry</h2>

                <p>
                    Manage volunteer skills,
                    contacts, and availability.
                </p>

            </div>

            ${
                canEdit()

                ?

                `

                <button
                    class="btn btn-primary"
                    onclick="openVolunteerModal()"
                >
                    + Register Volunteer
                </button>

                `

                :

                ""

            }

        </div>


        <div class="card">

            <div class="card-body">

                <div class="toolbar">

                    <div class="search-box">

                        <span class="search-icon">
                            ⌕
                        </span>

                        <input
                            id="volunteerSearch"
                            placeholder="Search volunteer, church, skill..."
                            oninput="filterVolunteers()"
                        />

                    </div>


                    <select
                        id="availabilityFilter"
                        onchange="filterVolunteers()"
                        style="
                            padding: 10px;
                            border: 1px solid var(--border);
                            border-radius: 8px;
                        "
                    >

                        <option value="">
                            All Availability
                        </option>

                        <option>
                            Available
                        </option>

                        <option>
                            On Call
                        </option>

                        <option>
                            Unavailable
                        </option>

                    </select>

                </div>


                <div class="table-wrapper">

                    <table class="data-table">

                        <thead>

                            <tr>

                                <th>Volunteer</th>

                                <th>Church</th>

                                <th>Skill</th>

                                <th>Contact</th>

                                <th>Availability</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody id="volunteerTableBody">

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;


    renderVolunteerTable();

}


function filterVolunteers() {

    const search =
        document
            .getElementById(
                "volunteerSearch"
            )
            .value
            .toLowerCase();


    const availability =
        document
            .getElementById(
                "availabilityFilter"
            )
            .value;


    renderVolunteerTable(
        search,
        availability
    );

}


function renderVolunteerTable(
    search = "",
    availability = ""
) {

    const tbody =
        document
            .getElementById(
                "volunteerTableBody"
            );


    if (!tbody) {

        return;

    }


    const volunteers =
        data.volunteers
            .filter(
                volunteer => {

                    const church =
                        getChurch(
                            volunteer.churchId
                        );


                    const text = `

                        ${volunteer.name}

                        ${church?.name || ""}

                        ${volunteer.skill}

                        ${volunteer.contact}

                    `.toLowerCase();


                    return (

                        text.includes(
                            search
                        )

                        &&

                        (
                            !availability

                            ||

                            volunteer.availability
                                ===
                            availability
                        )

                    );

                }
            );


    if (!volunteers.length) {

        tbody.innerHTML = `

            <tr>

                <td
                    colspan="6"
                    class="empty-state"
                >

                    <div class="empty-icon">
                        ♟
                    </div>

                    <strong>
                        No volunteers found
                    </strong>

                    Try changing your filters.

                </td>

            </tr>

        `;

        return;

    }


    tbody.innerHTML =
        volunteers
            .map(
                volunteer => {

                    const church =
                        getChurch(
                            volunteer.churchId
                        );


                    return `

                    <tr>

                        <td>
                            <strong>
                                ${escapeHTML(
                                    volunteer.name
                                )}
                            </strong>
                        </td>

                        <td>
                            ${escapeHTML(
                                church?.name ||
                                "Unknown"
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                volunteer.skill
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                volunteer.contact
                            )}
                        </td>

                        <td>

                            <span class="badge ${
                                volunteer.availability
                                === "Available"

                                ?

                                "badge-success"

                                :

                                volunteer.availability
                                === "On Call"

                                ?

                                "badge-warning"

                                :

                                "badge-muted"

                            }">

                                ${volunteer.availability}

                            </span>

                        </td>

                        <td>

                            <div class="table-actions">

                                ${
                                    canEdit()

                                    ?

                                    `

                                    <button
                                        class="action-btn"
                                        onclick="openVolunteerModal(${volunteer.id})"
                                    >
                                        ✎
                                    </button>

                                    <button
                                        class="action-btn delete"
                                        onclick="deleteVolunteer(${volunteer.id})"
                                    >
                                        ×
                                    </button>

                                    `

                                    :

                                    ""

                                }

                            </div>

                        </td>

                    </tr>

                    `;

                }
            )
            .join("");

}


function openVolunteerModal(
    volunteerId = null
) {

    if (!canEdit()) {

        return;

    }


    const volunteer =
        volunteerId
        ?
        data.volunteers.find(
            v =>
                v.id === volunteerId
        )
        :
        null;


    showModal(

        volunteer
            ?
            "Edit Volunteer"
            :
            "Register Volunteer",

        "Volunteer information and availability.",

        `

        <form
            onsubmit="saveVolunteer(event, ${volunteerId || "null"})"
        >

            <div class="form-grid">

                <div class="form-group">

                    <label>
                        Volunteer Name *
                    </label>

                    <input
                        name="name"
                        required
                        value="${volunteer ? escapeAttribute(volunteer.name) : ""}"
                    />

                </div>


                <div class="form-group">

                    <label>
                        Church *
                    </label>

                    <select
                        name="churchId"
                        required
                    >

                        <option value="">
                            Select Church
                        </option>

                        ${data.churches
                            .filter(
                                c =>
                                    c.status ===
                                    "Active"
                            )
                            .map(
                                church => `

                                <option
                                    value="${church.id}"
                                    ${
                                        volunteer
                                        &&
                                        volunteer.churchId
                                        ===
                                        church.id
                                        ?
                                        "selected"
                                        :
                                        ""
                                    }
                                >
                                    ${escapeHTML(
                                        church.name
                                    )}
                                </option>

                            `
                            )
                            .join("")}

                    </select>

                </div>


                <div class="form-group">

                    <label>
                        Contact Number *
                    </label>

                    <input
                        name="contact"
                        pattern="[0-9]{11}"
                        maxlength="11"
                        inputmode="numeric"
                        required
                        value="${volunteer ? escapeAttribute(volunteer.contact) : ""}"
                    />

                </div>


                <div class="form-group">

                    <label>
                        Skill *
                    </label>

                    <input
                        name="skill"
                        required
                        placeholder="e.g. First Aid, Driving, Cooking"
                        value="${volunteer ? escapeAttribute(volunteer.skill) : ""}"
                    />

                </div>


                <div class="form-group">

                    <label>
                        Availability *
                    </label>

                    <select
                        name="availability"
                        required
                    >

                        ${[
                            "Available",
                            "On Call",
                            "Unavailable"
                        ]
                            .map(
                                status => `

                                <option
                                    ${
                                        volunteer
                                        &&
                                        volunteer.availability
                                        ===
                                        status
                                        ?
                                        "selected"
                                        :
                                        ""
                                    }
                                >
                                    ${status}
                                </option>

                            `
                            )
                            .join("")}

                    </select>

                </div>

            </div>


            <div class="modal-footer">

                <button
                    type="button"
                    class="btn btn-secondary"
                    onclick="closeModal()"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-primary"
                >
                    ${volunteer ? "Save Changes" : "Register Volunteer"}
                </button>

            </div>

        </form>

        `

    );

}


function saveVolunteer(
    event,
    volunteerId
) {

    event.preventDefault();


    const formData =
        new FormData(
            event.target
        );


    const contact =
        formData
            .get("contact")
            .trim();


    if (
        !/^[0-9]{11}$/
            .test(contact)
    ) {

        showToast(
            "Contact number must contain exactly 11 digits.",
            "error"
        );

        return;

    }


    const record = {

        name:
            formData
                .get("name")
                .trim(),

        churchId:
            Number(
                formData
                    .get("churchId")
            ),

        contact,

        skill:
            formData
                .get("skill")
                .trim(),

        availability:
            formData
                .get("availability")

    };


    if (volunteerId) {

        const volunteer =
            data.volunteers.find(
                v =>
                    v.id ===
                    volunteerId
            );


        Object.assign(
            volunteer,
            record
        );


        showToast(
            "Volunteer updated successfully.",
            "success"
        );

    } else {

        data.volunteers.push({

            id:
                Date.now(),

            ...record

        });


        showToast(
            "Volunteer registered successfully.",
            "success"
        );

    }


    saveData();

    closeModal();

    renderVolunteers();

}


function deleteVolunteer(
    volunteerId
) {

    if (!canEdit()) {

        return;

    }


    const volunteer =
        data.volunteers.find(
            v =>
                v.id ===
                volunteerId
        );


    if (
        !confirm(
            `Delete volunteer "${volunteer.name}"?`
        )
    ) {

        return;

    }


    data.volunteers =
        data.volunteers.filter(
            v =>
                v.id !==
                volunteerId
        );


    saveData();


    showToast(
        "Volunteer record deleted.",
        "success"
    );


    renderVolunteers();

}


/* =========================================================
   REPORTS
========================================================= */

function renderReports() {

    pageContent.innerHTML = `

        <div class="page-header">

            <div>

                <h2>Reports</h2>

                <p>
                    Generate directories and capability reports.
                </p>

            </div>

        </div>


        <div class="report-grid">

            <div
                class="report-card"
                onclick="generateReport('church')"
            >

                <div class="report-icon">
                    ▣
                </div>

                <h3>
                    Church Directory
                </h3>

                <p>
                    List participating churches,
                    pastors, coordinators, and contact information.
                </p>

            </div>


            <div
                class="report-card"
                onclick="generateReport('capability')"
            >

                <div class="report-icon">
                    ◆
                </div>

                <h3>
                    Capability Report
                </h3>

                <p>
                    View available food, shelter,
                    water, medical, transportation,
                    and counseling resources.
                </p>

            </div>


            <div
                class="report-card"
                onclick="generateReport('volunteer')"
            >

                <div class="report-icon">
                    ♟
                </div>

                <h3>
                    Volunteer Directory
                </h3>

                <p>
                    List volunteers, affiliated churches,
                    skills, contact numbers, and availability.
                </p>

            </div>


            <div
                class="report-card"
                onclick="generateReport('contact')"
            >

                <div class="report-icon">
                    ☎
                </div>

                <h3>
                    Contact Directory
                </h3>

                <p>
                    Quickly access church coordinators
                    and their mobile numbers.
                </p>

            </div>

        </div>


        <br>


        <div class="card">

            <div class="card-header">

                <div>

                    <h3>
                        Reporting Workflow
                    </h3>

                    <p>
                        Select a report above to preview
                        and print the current data.
                    </p>

                </div>

            </div>

            <div class="card-body">

                <div class="capability-overview">

                    <div class="capability-box">

                        <strong>
                            1
                        </strong>

                        <span>
                            Select Report
                        </span>

                    </div>

                    <div class="capability-box">

                        <strong>
                            2
                        </strong>

                        <span>
                            Retrieve Records
                        </span>

                    </div>

                    <div class="capability-box">

                        <strong>
                            3
                        </strong>

                        <span>
                            Preview Report
                        </span>

                    </div>

                    <div class="capability-box">

                        <strong>
                            4
                        </strong>

                        <span>
                            Print / Save as PDF
                        </span>

                    </div>

                </div>

            </div>

        </div>

    `;

}


function generateReport(
    type
) {

    let title = "";

    let headers = [];

    let rows = [];


    if (type === "church") {

        title =
            "Church Directory";

        headers = [

            "Church",

            "Pastor",

            "Coordinator",

            "Contact"

        ];


        rows =
            data.churches

                .filter(
                    c =>
                        c.status ===
                        "Active"
                )

                .map(
                    c => [

                        c.name,

                        c.pastor,

                        c.coordinator,

                        c.contact

                    ]
                );

    }


    if (type === "capability") {

        title =
            "Capability Report";

        headers = [

            "Church",

            "Food",

            "Shelter",

            "Water",

            "Medical",

            "Transport",

            "Counseling"

        ];


        rows =
            data.churches

                .filter(
                    c =>
                        c.status ===
                        "Active"
                )

                .map(
                    c => [

                        c.name,

                        yesNo(
                            c.capabilities.food
                        ),

                        yesNo(
                            c.capabilities.shelter
                        ),

                        yesNo(
                            c.capabilities.water
                        ),

                        yesNo(
                            c.capabilities.medical
                        ),

                        yesNo(
                            c.capabilities.transportation
                        ),

                        yesNo(
                            c.capabilities.counseling
                        )

                    ]
                );

    }


    if (type === "volunteer") {

        title =
            "Volunteer Directory";

        headers = [

            "Volunteer",

            "Church",

            "Skill",

            "Contact",

            "Availability"

        ];


        rows =
            data.volunteers
                .map(
                    v => [

                        v.name,

                        getChurch(
                            v.churchId
                        )?.name ||
                            "Unknown",

                        v.skill,

                        v.contact,

                        v.availability

                    ]
                );

    }


    if (type === "contact") {

        title =
            "Contact Directory";

        headers = [

            "Church",

            "Contact Person",

            "Mobile Number"

        ];


        rows =
            data.churches

                .filter(
                    c =>
                        c.status ===
                        "Active"
                )

                .map(
                    c => [

                        c.name,

                        c.coordinator,

                        c.contact

                    ]
                );

    }


    showModal(

        title,

        "Generated report preview",

        `

        <div
            id="printableReport"
            class="report-preview"
        >

            <div class="report-preview-header">

                <h2>
                    Project KAPIT
                </h2>

                <h3>
                    ${title}
                </h3>

                <p>
                    Community Disaster Response Coordination
                </p>

            </div>


            <div class="report-meta">

                <span>
                    Generated by:
                    ${escapeHTML(
                        currentUser.name
                    )}
                </span>

                <span>
                    ${new Date()
                        .toLocaleString()}
                </span>

            </div>


            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            ${headers
                                .map(
                                    header => `

                                    <th>
                                        ${header}
                                    </th>

                                `
                                )
                                .join("")}

                        </tr>

                    </thead>


                    <tbody>

                        ${
                            rows.length

                            ?

                            rows
                                .map(
                                    row => `

                                    <tr>

                                        ${row
                                            .map(
                                                cell => `

                                                <td>
                                                    ${escapeHTML(
                                                        String(
                                                            cell
                                                        )
                                                    )}
                                                </td>

                                            `
                                            )
                                            .join("")}

                                    </tr>

                                `
                                )
                                .join("")

                            :

                            `

                            <tr>

                                <td
                                    colspan="${headers.length}"
                                    class="empty-state"
                                >
                                    No records available.
                                </td>

                            </tr>

                            `

                        }

                    </tbody>

                </table>

            </div>

        </div>


        <div class="modal-footer">

            <button
                class="btn btn-secondary"
                onclick="closeModal()"
            >
                Close
            </button>

            <button
                class="btn btn-primary"
                onclick="printReport()"
            >
                Print / Save as PDF
            </button>

        </div>

        `

    );

}


function printReport() {

    window.print();

}


/* =========================================================
   USER MANAGEMENT
========================================================= */

function renderUsers() {

    if (!canManageUsers()) {

        pageContent.innerHTML = `

            <div class="card">

                <div class="empty-state">

                    <div class="empty-icon">
                        🔒
                    </div>

                    <strong>
                        Access Restricted
                    </strong>

                    Only Administrators can manage users.

                </div>

            </div>

        `;

        return;

    }


    pageContent.innerHTML = `

        <div class="page-header">

            <div>

                <h2>User Management</h2>

                <p>
                    Manage system users and access roles.
                </p>

            </div>

            <button
                class="btn btn-primary"
                onclick="openUserModal()"
            >
                + Add User
            </button>

        </div>


        <div class="card">

            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Username</th>

                            <th>Role</th>

                            <th>Status</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        ${data.users
                            .map(
                                user => `

                                <tr>

                                    <td>
                                        <strong>
                                            ${escapeHTML(
                                                user.name
                                            )}
                                        </strong>
                                    </td>

                                    <td>
                                        ${escapeHTML(
                                            user.username
                                        )}
                                    </td>

                                    <td>
                                        <span class="badge badge-info">
                                            ${user.role}
                                        </span>
                                    </td>

                                    <td>
                                        <span class="badge badge-success">
                                            ${user.status}
                                        </span>
                                    </td>

                                    <td>

                                        <button
                                            class="action-btn delete"
                                            onclick="deleteUser(${user.id})"
                                        >
                                            ×
                                        </button>

                                    </td>

                                </tr>

                            `
                            )
                            .join("")}

                    </tbody>

                </table>

            </div>

        </div>

    `;

}


function openUserModal() {

    if (!canManageUsers()) {

        return;

    }


    showModal(

        "Add User",

        "Create a new system account.",

        `

        <form
            onsubmit="saveUser(event)"
        >

            <div class="form-grid">

                <div class="form-group">

                    <label>
                        Full Name *
                    </label>

                    <input
                        name="name"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Username *
                    </label>

                    <input
                        name="username"
                        required
                    />

                </div>


                <div class="form-group">

                    <label>
                        Role *
                    </label>

                    <select
                        name="role"
                        required
                    >

                        <option>
                            Administrator
                        </option>

                        <option>
                            Church Coordinator
                        </option>

                        <option>
                            Viewer
                        </option>

                    </select>

                </div>

            </div>


            <div class="modal-footer">

                <button
                    type="button"
                    class="btn btn-secondary"
                    onclick="closeModal()"
                >
                    Cancel
                </button>

                <button
                    class="btn btn-primary"
                >
                    Create User
                </button>

            </div>

        </form>

        `

    );

}


function saveUser(
    event
) {

    event.preventDefault();


    const formData =
        new FormData(
            event.target
        );


    data.users.push({

        id:
            Date.now(),

        name:
            formData
                .get("name")
                .trim(),

        username:
            formData
                .get("username")
                .trim(),

        role:
            formData
                .get("role"),

        status:
            "Active"

    });


    saveData();


    closeModal();


    showToast(
        "User account created.",
        "success"
    );


    renderUsers();

}


function deleteUser(
    userId
) {

    if (!canManageUsers()) {

        return;

    }


    if (
        !confirm(
            "Delete this user account?"
        )
    ) {

        return;

    }


    data.users =
        data.users.filter(
            u =>
                u.id !==
                userId
        );


    saveData();


    showToast(
        "User account deleted.",
        "success"
    );


    renderUsers();

}


/* =========================================================
   MODAL HELPERS
========================================================= */

function showModal(
    title,
    subtitle,
    body
) {

    modalTitle.textContent =
        title;


    modalSubtitle.textContent =
        subtitle;


    modalBody.innerHTML =
        body;


    modalOverlay
        .classList
        .remove("hidden");

}


function closeModal() {

    modalOverlay
        .classList
        .add("hidden");

}


document
    .getElementById(
        "modalClose"
    )
    .addEventListener(
        "click",
        closeModal
    );


modalOverlay
    .addEventListener(
        "click",
        function(event) {

            if (
                event.target ===
                modalOverlay
            ) {

                closeModal();

            }

        }
    );


/* =========================================================
   MOBILE SIDEBAR
========================================================= */

document
    .getElementById(
        "menuToggle"
    )
    .addEventListener(
        "click",
        function() {

            document
                .getElementById(
                    "sidebar"
                )
                .classList
                .add("open");

        }
    );


document
    .getElementById(
        "sidebarClose"
    )
    .addEventListener(
        "click",
        closeSidebar
    );


function closeSidebar() {

    document
        .getElementById(
            "sidebar"
        )
        .classList
        .remove("open");

}


/* =========================================================
   REFRESH
========================================================= */

document
    .getElementById(
        "refreshButton"
    )
    .addEventListener(
        "click",
        function() {

            data =
                loadData();

            navigateTo(
                currentPage
            );


            showToast(
                "Data refreshed.",
                "success"
            );

        }
    );


/* =========================================================
   UTILITIES
========================================================= */

function getChurch(
    churchId
) {

    return data.churches.find(
        church =>
            church.id ===
            churchId
    );

}


function yesNo(
    value
) {

    return value
        ?
        "Yes"
        :
        "No";

}


function showToast(
    message,
    type = "success"
) {

    const container =
        document
            .getElementById(
                "toastContainer"
            );


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        `toast ${type}`;


    toast.innerHTML = `

        <strong>
            ${
                type === "error"
                ?
                "Action Required"
                :
                "Success"
            }
        </strong>

        <span>
            ${escapeHTML(
                message
            )}
        </span>

    `;


    container.appendChild(
        toast
    );


    setTimeout(
        () => {

            toast.remove();

        },
        3500
    );

}


function escapeHTML(
    value
) {

    if (
        value === null
        ||
        value === undefined
    ) {

        return "";

    }


    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


function escapeAttribute(
    value
) {

    return escapeHTML(
        value
    );

}


/* =========================================================
   INITIAL STATE
========================================================= */

window.addEventListener(
    "load",
    function() {

        /*
         * The application starts on the login screen.
         *
         * To bypass login during development,
         * uncomment the following lines:
         *
         * currentUser = {
         *     name: "Administrator",
         *     username: "admin",
         *     role: "Administrator"
         * };
         *
         * loginScreen.classList.add("hidden");
         * appShell.classList.remove("hidden");
         * updateUserInterface();
         * navigateTo("dashboard");
         */

    }
);