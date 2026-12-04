const STORAGE_KEYS = {
    proposals: "ecms_proposals",
    reviews: "ecms_reviews",
    workOrders: "ecms_workOrders",
    notifications: "ecms_notifications",
    settings: "ecms_settings",
    loggedIn: "ecms_loggedIn"
};

let proposals = [];
let committeeReviews = [];
let workOrders = [];
let notifications = [];
let userSettings = {
    username: "Admin",
    role: "Admin",
    empId: "EMP001",
    department: "Information Technology",
    email: "admin@example.com",
    password: ""
};
let activeReportType = "approval";
let pendingConfirmAction = null;

function storageGet(key) {
    try {
        return localStorage.getItem(key);
    } catch (e) {
        return null;
    }
}

function storageSet(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {
        // Ignore storage quota or sandbox errors
    }
}

function storageRemove(key) {
    try {
        localStorage.removeItem(key);
    } catch (e) {
        // Ignore
    }
}

function sessionGet(key) {
    try {
        return sessionStorage.getItem(key);
    } catch (e) {
        return null;
    }
}

function sessionSet(key, value) {
    try {
        sessionStorage.setItem(key, value);
    } catch (e) {
        // Ignore
    }
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatCurrency(amount) {
    const num = Number(amount) || 0;
    return "₹" + num.toLocaleString("en-IN");
}

function getStatusBadge(status) {
    const map = {
        "Approved": "badge-approved",
        "Recommended": "badge-recommended",
        "Pending": "badge-pending",
        "Under Review": "badge-review",
        "Need More Information": "badge-review",
        "Rejected": "badge-rejected",
        "Not Recommended": "badge-rejected"
    };
    const cls = map[status] || "badge-pending";
    return `<span class="badge ${cls}">${escapeHtml(status)}</span>`;
}

function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 3500);
}

function showConfirm(title, message, onConfirm, okLabel = "Confirm", okClass = "btn-danger") {
    const modal = document.getElementById("confirmModal");
    const titleEl = document.getElementById("confirmModalTitle");
    const msgEl = document.getElementById("confirmModalMessage");
    const okBtn = document.getElementById("confirmModalOk");

    if (!modal || !okBtn) {
        if (typeof onConfirm === "function") onConfirm();
        return;
    }

    titleEl.textContent = title;
    msgEl.textContent = message;
    okBtn.textContent = okLabel;
    okBtn.className = okClass;
    pendingConfirmAction = onConfirm;
    modal.style.display = "flex";
}

function closeConfirmModal() {
    const modal = document.getElementById("confirmModal");
    if (modal) modal.style.display = "none";
    pendingConfirmAction = null;
}

function getDefaultData() {
    const today = new Date().toISOString().slice(0, 10);
    return {
        proposals: [
            {
                id: "101",
                title: "ERP Implementation",
                department: "Information Technology",
                budget: 1200000,
                duration: "12 Months",
                description: "Organization-wide ERP rollout and integration.",
                status: "Approved",
                createdAt: today
            },
            {
                id: "102",
                title: "Automation System",
                department: "Electrical Engineering",
                budget: 1850000,
                duration: "9 Months",
                description: "Automated power monitoring and control panel upgrade.",
                status: "Under Review",
                createdAt: today
            },
            {
                id: "103",
                title: "Safety Monitoring",
                department: "Mechanical Engineering",
                budget: 975000,
                duration: "6 Months",
                description: "Industrial sensor network for shop-floor safety alerts.",
                status: "Pending",
                createdAt: today
            }
        ],
        reviews: [
            {
                id: "REV-1",
                proposalId: "101",
                member: "Committee Member 1",
                remarks: "Technically Feasible",
                status: "Recommended"
            },
            {
                id: "REV-2",
                proposalId: "102",
                member: "Committee Member 2",
                remarks: "Need More Information",
                status: "Under Review"
            }
        ],
        workOrders: [
            {
                id: "WO-1001",
                proposalId: "101",
                vendor: "TechSolutions India Pvt Ltd",
                description: "Phase 1 ERP module deployment and training.",
                cost: 1200000,
                date: today
            }
        ],
        notifications: [
            { message: "Work Order WO-1001 generated for Proposal #101", time: "09:30 AM" },
            { message: "Proposal #102 sent to Expert Committee for review", time: "09:15 AM" },
            { message: "Proposal #101 approved by HOD", time: "09:00 AM" }
        ]
    };
}

function saveData() {
    storageSet(STORAGE_KEYS.proposals, JSON.stringify(proposals));
    storageSet(STORAGE_KEYS.reviews, JSON.stringify(committeeReviews));
    storageSet(STORAGE_KEYS.workOrders, JSON.stringify(workOrders));
    storageSet(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    storageSet(STORAGE_KEYS.settings, JSON.stringify(userSettings));
}

function loadData() {
    const storedProposals = storageGet(STORAGE_KEYS.proposals);
    const storedReviews = storageGet(STORAGE_KEYS.reviews);
    const storedWorkOrders = storageGet(STORAGE_KEYS.workOrders);
    const storedNotifications = storageGet(STORAGE_KEYS.notifications);
    const storedSettings = storageGet(STORAGE_KEYS.settings);

    const defaults = getDefaultData();

    proposals = storedProposals ? JSON.parse(storedProposals) : defaults.proposals;
    committeeReviews = storedReviews ? JSON.parse(storedReviews) : defaults.reviews;
    workOrders = storedWorkOrders ? JSON.parse(storedWorkOrders) : defaults.workOrders;
    notifications = storedNotifications ? JSON.parse(storedNotifications) : defaults.notifications;

    if (storedSettings) {
        userSettings = { ...userSettings, ...JSON.parse(storedSettings) };
    }

    if (!storedProposals) {
        saveData();
    }
}

function showDashboardView() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

function showLoginView() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}

function login(event) {
    if (event) event.preventDefault();

    const usernameEl = document.getElementById("loginUsername");
    const passwordEl = document.getElementById("loginPassword");
    const roleEl = document.getElementById("loginRole");
    const errorEl = document.getElementById("loginError");

    const username = usernameEl ? usernameEl.value.trim() : "";
    const password = passwordEl ? passwordEl.value : "";
    const role = roleEl ? roleEl.value : "Admin";

    if (!username || !password) {
        if (errorEl) errorEl.textContent = "Please enter both username and password.";
        return;
    }

    if (userSettings.password && password !== userSettings.password) {
        if (errorEl) errorEl.textContent = "Incorrect password. Use the password saved in Settings.";
        return;
    }

    if (errorEl) errorEl.textContent = "";

    userSettings.username = username;
    userSettings.role = role;
    sessionSet(STORAGE_KEYS.loggedIn, "true");
    saveData();

    showDashboardView();
    addNotification(`User ${username} (${role}) logged into ECMS`);
    refreshDashboard();
    showToast(`Logged in as ${username} (${role})`, "success");
}

function logout(event) {
    if (event) event.preventDefault();

    showConfirm(
        "Confirm Logout",
        "Are you sure you want to log out of ECMS?",
        () => {
            sessionSet(STORAGE_KEYS.loggedIn, "false");
            showLoginView();
            const errorEl = document.getElementById("loginError");
            if (errorEl) errorEl.textContent = "";
            showToast("Logged out successfully.", "info");
        },
        "Logout",
        "btn-danger"
    );
}

function navigateTo(event, sectionId, linkEl) {
    if (event) event.preventDefault();

    document.querySelectorAll(".sidebar .nav-link").forEach(link => {
        link.classList.remove("active");
    });
    if (linkEl) {
        linkEl.classList.add("active");
    }

    const target = document.getElementById(sectionId);
    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.classList.add("section-highlight");
        setTimeout(() => target.classList.remove("section-highlight"), 900);
    }
}

function updateClock() {
    const clock = document.getElementById("clock");
    if (clock) {
        clock.textContent = new Date().toLocaleString();
    }
}

function updateProfileUI() {
    const welcomeEl = document.getElementById("welcomeUser");
    if (welcomeEl) {
        welcomeEl.textContent = `Welcome, ${userSettings.username} (${userSettings.role})`;
    }

    const nameEl = document.getElementById("profileName");
    const empEl = document.getElementById("profileEmpId");
    const deptEl = document.getElementById("profileDept");
    const emailEl = document.getElementById("profileEmail");
    const roleEl = document.getElementById("profileRole");

    if (nameEl) nameEl.textContent = userSettings.username;
    if (empEl) empEl.textContent = userSettings.empId;
    if (deptEl) deptEl.textContent = userSettings.department;
    if (emailEl) emailEl.textContent = userSettings.email;
    if (roleEl) roleEl.textContent = userSettings.role;

    const settingsName = document.getElementById("settingsName");
    const settingsEmpId = document.getElementById("settingsEmpId");
    const settingsEmail = document.getElementById("settingsEmail");
    const settingsDept = document.getElementById("settingsDept");
    const proposalDept = document.getElementById("proposalDepartment");

    if (settingsName && document.activeElement !== settingsName) settingsName.value = userSettings.username;
    if (settingsEmpId && document.activeElement !== settingsEmpId) settingsEmpId.value = userSettings.empId;
    if (settingsEmail && document.activeElement !== settingsEmail) settingsEmail.value = userSettings.email;
    if (settingsDept && document.activeElement !== settingsDept) settingsDept.value = userSettings.department;
    if (proposalDept && !proposalDept.dataset.userChanged) {
        proposalDept.value = userSettings.department;
    }
}

function updateDashboard() {
    const total = proposals.length;
    const approved = proposals.filter(p => p.status === "Approved").length;
    const pending = proposals.filter(p => p.status === "Pending").length;
    const rejected = proposals.filter(p => p.status === "Rejected").length;
    const underReview = proposals.filter(p => p.status === "Under Review").length;
    const woCount = workOrders.length;

    const setStat = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    setStat("statTotal", total);
    setStat("statApproved", approved);
    setStat("statPending", pending);
    setStat("statRejected", rejected);
    setStat("statWorkOrders", woCount);
    setStat("statUnderReview", underReview);
}

function submitProposal(event) {
    if (event) event.preventDefault();

    const idInput = document.getElementById("proposalIdInput");
    const titleEl = document.getElementById("proposalTitle");
    const deptEl = document.getElementById("proposalDepartment");
    const budgetEl = document.getElementById("proposalBudget");
    const durationEl = document.getElementById("proposalDuration");
    const descEl = document.getElementById("proposalDescription");

    const title = titleEl.value.trim();
    const department = deptEl.value;
    const budget = Number(budgetEl.value);
    const duration = durationEl.value.trim();
    const description = descEl.value.trim();

    if (!title || !budget || budget <= 0 || !duration || !description) {
        showToast("Please fill in all required proposal fields with valid values.", "error");
        return;
    }

    let id = idInput.value.trim();
    if (!id) {
        const numericIds = proposals
            .map(p => parseInt(p.id, 10))
            .filter(n => !isNaN(n));
        const maxId = numericIds.length ? Math.max(...numericIds) : 100;
        id = String(maxId + 1);
    } else if (proposals.some(p => String(p.id) === id)) {
        showToast(`Proposal ID "${id}" already exists. Choose a unique ID.`, "error");
        return;
    }

    const proposal = {
        id,
        title,
        department,
        budget,
        duration,
        description,
        status: "Pending",
        createdAt: new Date().toISOString().slice(0, 10)
    };

    proposals.push(proposal);
    addNotification(`New Proposal #${proposal.id} ("${proposal.title}") submitted for ${proposal.department}`);
    saveData();
    resetForm();
    refreshDashboard();
    showToast(`Proposal #${proposal.id} submitted successfully!`, "success");
}

function resetForm() {
    const form = document.getElementById("proposalForm");
    if (form) {
        form.reset();
        const proposalDept = document.getElementById("proposalDepartment");
        if (proposalDept) {
            delete proposalDept.dataset.userChanged;
            proposalDept.value = userSettings.department;
        }
    }
}

function displayProposals() {
    const tbody = document.querySelector("#proposalTable tbody");
    if (!tbody) return;

    const searchInput = document.getElementById("proposalSearch");
    const statusFilterEl = document.getElementById("proposalStatusFilter");
    const filterText = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const statusFilter = statusFilterEl && statusFilterEl.value ? statusFilterEl.value : "All";

    const filtered = proposals.filter(p => {
        const matchesStatus = statusFilter === "All" || p.status === statusFilter;
        const text = `${p.id} ${p.title} ${p.department} ${p.duration} ${p.status}`.toLowerCase();
        const matchesText = !filterText || text.includes(filterText);
        return matchesStatus && matchesText;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty-state">No proposals match the current filter.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(proposal => `
        <tr>
            <td>${escapeHtml(proposal.id)}</td>
            <td>${escapeHtml(proposal.title)}</td>
            <td>${escapeHtml(proposal.department)}</td>
            <td>${formatCurrency(proposal.budget)}</td>
            <td>${escapeHtml(proposal.duration || "N/A")}</td>
            <td>${getStatusBadge(proposal.status)}</td>
            <td>
                <div class="action-group">
                    <button type="button" class="btn-sm btn-success" onclick="approveProposal('${escapeHtml(proposal.id)}')">Approve</button>
                    <button type="button" class="btn-sm btn-danger" onclick="rejectProposal('${escapeHtml(proposal.id)}')">Reject</button>
                    <button type="button" class="btn-sm btn-warning" onclick="editProposal('${escapeHtml(proposal.id)}')">Edit</button>
                    <button type="button" class="btn-sm btn-secondary" onclick="deleteProposal('${escapeHtml(proposal.id)}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join("");
}

function searchProposal() {
    displayProposals();
}

function clearProposalFilters() {
    const searchInput = document.getElementById("proposalSearch");
    const statusFilterEl = document.getElementById("proposalStatusFilter");
    if (searchInput) searchInput.value = "";
    if (statusFilterEl) statusFilterEl.value = "All";
    displayProposals();
}

function approveProposal(id) {
    const proposal = proposals.find(p => String(p.id) === String(id));
    if (!proposal) return;

    proposal.status = "Approved";
    addNotification(`Proposal #${proposal.id} ("${proposal.title}") approved by HOD`);
    saveData();
    refreshDashboard();
    showToast(`Proposal #${proposal.id} approved.`, "success");
}

function rejectProposal(id) {
    const proposal = proposals.find(p => String(p.id) === String(id));
    if (!proposal) return;

    proposal.status = "Rejected";
    addNotification(`Proposal #${proposal.id} ("${proposal.title}") rejected`);
    saveData();
    refreshDashboard();
    showToast(`Proposal #${proposal.id} rejected.`, "warning");
}

function sendToCommittee(id) {
    const proposal = proposals.find(p => String(p.id) === String(id));
    if (!proposal) return;

    proposal.status = "Under Review";
    addNotification(`Proposal #${proposal.id} ("${proposal.title}") forwarded to Expert Committee`);
    saveData();
    refreshDashboard();
    showToast(`Proposal #${proposal.id} sent to Expert Committee.`, "info");
}

function editProposal(id) {
    const proposal = proposals.find(p => String(p.id) === String(id));
    if (!proposal) return;

    const modal = document.getElementById("editModal");
    if (!modal) return;

    document.getElementById("editProposalId").value = proposal.id;
    document.getElementById("editProposalTitle").value = proposal.title;
    document.getElementById("editProposalDepartment").value = proposal.department;
    document.getElementById("editProposalBudget").value = proposal.budget;
    document.getElementById("editProposalDuration").value = proposal.duration || "";
    document.getElementById("editProposalDescription").value = proposal.description || "";
    modal.style.display = "flex";
}

function closeEditModal() {
    const modal = document.getElementById("editModal");
    if (modal) modal.style.display = "none";
}

function saveEditedProposal(event) {
    if (event) event.preventDefault();

    const id = document.getElementById("editProposalId").value;
    const proposal = proposals.find(p => String(p.id) === String(id));
    if (!proposal) return;

    const title = document.getElementById("editProposalTitle").value.trim();
    const department = document.getElementById("editProposalDepartment").value;
    const budget = Number(document.getElementById("editProposalBudget").value);
    const duration = document.getElementById("editProposalDuration").value.trim();
    const description = document.getElementById("editProposalDescription").value.trim();

    if (!title || !budget || budget <= 0 || !duration || !description) {
        showToast("Please fill in all fields with valid values.", "error");
        return;
    }

    proposal.title = title;
    proposal.department = department;
    proposal.budget = budget;
    proposal.duration = duration;
    proposal.description = description;

    addNotification(`Proposal #${proposal.id} updated ("${proposal.title}")`);
    saveData();
    closeEditModal();
    refreshDashboard();
    showToast(`Proposal #${proposal.id} updated.`, "success");
}

function deleteProposal(id) {
    showConfirm(
        "Delete Proposal",
        `Are you sure you want to delete Proposal #${id}? This will also remove its committee reviews.`,
        () => {
            proposals = proposals.filter(p => String(p.id) !== String(id));
            committeeReviews = committeeReviews.filter(r => String(r.proposalId) !== String(id));
            addNotification(`Proposal #${id} deleted`);
            saveData();
            refreshDashboard();
            showToast(`Proposal #${id} deleted.`, "info");
        },
        "Delete",
        "btn-danger"
    );
}

function displayApprovals() {
    const tbody = document.querySelector("#approvalTable tbody");
    const summaryEl = document.getElementById("approvalSummary");
    if (!tbody) return;

    const pendingCount = proposals.filter(p => p.status === "Pending").length;
    const reviewCount = proposals.filter(p => p.status === "Under Review").length;
    if (summaryEl) {
        summaryEl.textContent = `Pending: ${pendingCount} | Under Review: ${reviewCount} | Total: ${proposals.length}`;
    }

    if (proposals.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No proposals available for HOD review.</td></tr>`;
        return;
    }

    const order = { "Pending": 0, "Under Review": 1, "Approved": 2, "Rejected": 3 };
    const sorted = [...proposals].sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9));

    tbody.innerHTML = sorted.map(p => `
        <tr>
            <td>${escapeHtml(p.id)}</td>
            <td>${escapeHtml(p.title)}</td>
            <td>${escapeHtml(p.department)}</td>
            <td>${formatCurrency(p.budget)}</td>
            <td>${getStatusBadge(p.status)}</td>
            <td>
                <div class="action-group">
                    <button type="button" class="btn-sm btn-success" ${p.status === "Approved" ? "disabled" : ""} onclick="approveProposal('${escapeHtml(p.id)}')">Approve</button>
                    <button type="button" class="btn-sm" ${p.status === "Under Review" ? "disabled" : ""} onclick="sendToCommittee('${escapeHtml(p.id)}')">To Committee</button>
                    <button type="button" class="btn-sm btn-danger" ${p.status === "Rejected" ? "disabled" : ""} onclick="rejectProposal('${escapeHtml(p.id)}')">Reject</button>
                </div>
            </td>
        </tr>
    `).join("");
}

function populateProposalSelects() {
    const reviewSelect = document.getElementById("reviewProposalId");
    const woSelect = document.getElementById("woProposalId");

    if (reviewSelect) {
        const prev = reviewSelect.value;
        reviewSelect.innerHTML = proposals.length
            ? proposals.map(p => `<option value="${escapeHtml(p.id)}">#${escapeHtml(p.id)} - ${escapeHtml(p.title)} (${escapeHtml(p.status)})</option>`).join("")
            : `<option value="">No proposals available</option>`;
        if (prev && proposals.some(p => String(p.id) === String(prev))) {
            reviewSelect.value = prev;
        }
    }

    if (woSelect) {
        const prev = woSelect.value;
        const sorted = [...proposals].sort((a, b) => (a.status === "Approved" ? -1 : 1) - (b.status === "Approved" ? -1 : 1));
        woSelect.innerHTML = sorted.length
            ? sorted.map(p => `<option value="${escapeHtml(p.id)}">#${escapeHtml(p.id)} - ${escapeHtml(p.title)} (${escapeHtml(p.status)})</option>`).join("")
            : `<option value="">No proposals available</option>`;
        if (prev && proposals.some(p => String(p.id) === String(prev))) {
            woSelect.value = prev;
        }
        const woCost = document.getElementById("woCost");
        const woDate = document.getElementById("woDate");
        if (woDate && !woDate.value) {
            woDate.value = new Date().toISOString().slice(0, 10);
        }
        if (woCost && !woCost.value) {
            prefillWorkOrderCost();
        }
    }
}

function committeeApprove(event) {
    if (event) event.preventDefault();

    const proposalId = document.getElementById("reviewProposalId").value;
    const member = document.getElementById("reviewMember").value.trim();
    const remarks = document.getElementById("reviewRemarks").value.trim();
    const status = document.getElementById("reviewStatus").value;

    if (!proposalId || !member || !remarks) {
        showToast("Please select a proposal and enter committee member and remarks.", "error");
        return;
    }

    const proposal = proposals.find(p => String(p.id) === String(proposalId));
    if (!proposal) {
        showToast("Selected proposal was not found.", "error");
        return;
    }

    const review = {
        id: "REV-" + Date.now(),
        proposalId,
        member,
        remarks,
        status
    };

    committeeReviews.unshift(review);

    if (status === "Recommended") {
        proposal.status = "Approved";
    } else if (status === "Not Recommended") {
        proposal.status = "Rejected";
    } else {
        proposal.status = "Under Review";
    }

    addNotification(`Expert Committee (${member}) marked Proposal #${proposalId} as "${status}"`);
    saveData();
    document.getElementById("committeeForm").reset();
    refreshDashboard();
    showToast(`Committee review submitted for Proposal #${proposalId}.`, "success");
}

function displayCommitteeReviews() {
    const tbody = document.querySelector("#committeeTable tbody");
    if (!tbody) return;

    if (committeeReviews.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No Expert Committee reviews recorded yet.</td></tr>`;
        return;
    }

    tbody.innerHTML = committeeReviews.map(rev => {
        const proposal = proposals.find(p => String(p.id) === String(rev.proposalId));
        const projectTitle = proposal ? proposal.title : "Unknown Proposal";
        return `
            <tr>
                <td>${escapeHtml(rev.proposalId)}</td>
                <td>${escapeHtml(projectTitle)}</td>
                <td>${escapeHtml(rev.member)}</td>
                <td>${escapeHtml(rev.remarks)}</td>
                <td>${getStatusBadge(rev.status)}</td>
                <td>
                    <button type="button" class="btn-sm btn-secondary" onclick="deleteReview('${escapeHtml(rev.id)}')">Remove</button>
                </td>
            </tr>
        `;
    }).join("");
}

function deleteReview(reviewId) {
    committeeReviews = committeeReviews.filter(r => r.id !== reviewId);
    addNotification("Expert Committee review entry removed");
    saveData();
    refreshDashboard();
    showToast("Committee review removed.", "info");
}

function prefillWorkOrderCost() {
    const woSelect = document.getElementById("woProposalId");
    const woCost = document.getElementById("woCost");
    const woDate = document.getElementById("woDate");
    if (woDate && !woDate.value) {
        woDate.value = new Date().toISOString().slice(0, 10);
    }
    if (!woSelect || !woCost) return;
    const proposal = proposals.find(p => String(p.id) === String(woSelect.value));
    if (proposal) {
        woCost.value = proposal.budget;
    }
}

function generateWorkOrder(event) {
    if (event) event.preventDefault();

    const proposalId = document.getElementById("woProposalId").value;
    const vendor = document.getElementById("woVendor").value.trim();
    const cost = Number(document.getElementById("woCost").value);
    const date = document.getElementById("woDate").value || new Date().toISOString().slice(0, 10);
    const description = document.getElementById("woDescription").value.trim();

    if (!proposalId || !vendor || !cost || cost <= 0 || !description) {
        showToast("Please complete all Work Order fields with valid values.", "error");
        return;
    }

    const maxWo = workOrders.reduce((max, w) => {
        const num = parseInt(String(w.id).replace(/\D/g, ""), 10);
        return !isNaN(num) && num > max ? num : max;
    }, 1000);

    const workOrder = {
        id: `WO-${maxWo + 1}`,
        proposalId,
        vendor,
        description,
        cost,
        date
    };

    workOrders.unshift(workOrder);
    addNotification(`Work Order ${workOrder.id} generated for Proposal #${proposalId} (${vendor})`);
    saveData();
    document.getElementById("workOrderForm").reset();
    document.getElementById("woDate").value = new Date().toISOString().slice(0, 10);
    refreshDashboard();
    prefillWorkOrderCost();
    showToast(`Work Order ${workOrder.id} generated successfully!`, "success");
}

function displayWorkOrders() {
    const tbody = document.querySelector("#workOrderTable tbody");
    if (!tbody) return;

    if (workOrders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="empty-state">No work orders generated yet.</td></tr>`;
        return;
    }

    tbody.innerHTML = workOrders.map(wo => {
        const proposal = proposals.find(p => String(p.id) === String(wo.proposalId));
        const projectTitle = proposal ? proposal.title : "Unknown Proposal";
        return `
            <tr>
                <td>${escapeHtml(wo.id)}</td>
                <td>${escapeHtml(wo.proposalId)}</td>
                <td>${escapeHtml(projectTitle)}</td>
                <td>${escapeHtml(wo.vendor)}</td>
                <td>${escapeHtml(wo.description)}</td>
                <td>${formatCurrency(wo.cost)}</td>
                <td>${escapeHtml(wo.date)}</td>
                <td>
                    <button type="button" class="btn-sm btn-danger" onclick="deleteWorkOrder('${escapeHtml(wo.id)}')">Delete</button>
                </td>
            </tr>
        `;
    }).join("");
}

function deleteWorkOrder(woId) {
    showConfirm(
        "Delete Work Order",
        `Are you sure you want to delete Work Order ${woId}?`,
        () => {
            workOrders = workOrders.filter(w => w.id !== woId);
            addNotification(`Work Order ${woId} removed`);
            saveData();
            refreshDashboard();
            showToast(`Work Order ${woId} removed.`, "info");
        },
        "Delete",
        "btn-danger"
    );
}

function buildDepartmentStats() {
    const deptMap = {};
    proposals.forEach(p => {
        if (!deptMap[p.department]) {
            deptMap[p.department] = { count: 0, approved: 0, pending: 0, rejected: 0, budget: 0 };
        }
        deptMap[p.department].count += 1;
        if (p.status === "Approved") deptMap[p.department].approved += 1;
        else if (p.status === "Rejected") deptMap[p.department].rejected += 1;
        else deptMap[p.department].pending += 1;
        deptMap[p.department].budget += Number(p.budget) || 0;
    });
    return deptMap;
}

function generateReport(type, notifyUser = false) {
    activeReportType = type || activeReportType;
    const container = document.getElementById("reportOutput");
    if (!container) return;

    let title = "";
    let tableHtml = "";

    if (activeReportType === "monthly") {
        title = "Monthly Proposal & Work Order Report";
        const totalBudget = proposals.reduce((sum, p) => sum + (Number(p.budget) || 0), 0);
        const totalWoCost = workOrders.reduce((sum, w) => sum + (Number(w.cost) || 0), 0);
        tableHtml = `
            <p><strong>Total Proposals:</strong> ${proposals.length} | <strong>Proposed Budget:</strong> ${formatCurrency(totalBudget)} | <strong>Work Orders Value:</strong> ${formatCurrency(totalWoCost)}</p>
            <table>
                <thead>
                    <tr><th>ID</th><th>Project</th><th>Department</th><th>Budget</th><th>Status</th><th>Date</th></tr>
                </thead>
                <tbody>
                    ${proposals.map(p => `
                        <tr>
                            <td>${escapeHtml(p.id)}</td>
                            <td>${escapeHtml(p.title)}</td>
                            <td>${escapeHtml(p.department)}</td>
                            <td>${formatCurrency(p.budget)}</td>
                            <td>${getStatusBadge(p.status)}</td>
                            <td>${escapeHtml(p.createdAt || "N/A")}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        `;
    } else if (activeReportType === "department") {
        title = "Department-Wise Proposal Statistics";
        const deptMap = buildDepartmentStats();
        const rows = Object.entries(deptMap).map(([dept, stats]) => `
            <tr>
                <td>${escapeHtml(dept)}</td>
                <td>${stats.count}</td>
                <td>${stats.approved}</td>
                <td>${stats.pending}</td>
                <td>${stats.rejected}</td>
                <td>${formatCurrency(stats.budget)}</td>
            </tr>
        `).join("");

        tableHtml = `
            <table>
                <thead>
                    <tr><th>Department</th><th>Total Proposals</th><th>Approved</th><th>Pending / Review</th><th>Rejected</th><th>Total Budget</th></tr>
                </thead>
                <tbody>${rows || `<tr><td colspan="6" class="empty-state">No department data available.</td></tr>`}</tbody>
            </table>
        `;
    } else {
        title = "Approval & Rejection Summary";
        const statuses = ["Approved", "Pending", "Under Review", "Rejected"];
        const rows = statuses.map(st => {
            const list = proposals.filter(p => p.status === st);
            const sum = list.reduce((acc, p) => acc + (Number(p.budget) || 0), 0);
            return `
                <tr>
                    <td>${getStatusBadge(st)}</td>
                    <td>${list.length}</td>
                    <td>${formatCurrency(sum)}</td>
                </tr>
            `;
        }).join("");

        tableHtml = `
            <table>
                <thead>
                    <tr><th>Status</th><th>Proposal Count</th><th>Total Budget</th></tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        `;
    }

    container.innerHTML = `
        <div class="report-output-header">
            <h3>${title}</h3>
            <div class="action-group">
                <button type="button" class="btn-sm btn-success" onclick="exportReport()">Export CSV</button>
                <button type="button" class="btn-sm btn-secondary" onclick="printReport()">Print</button>
            </div>
        </div>
        ${tableHtml}
    `;

    if (notifyUser) {
        showToast(`${title} generated.`, "info");
    }
}

function printReport() {
    if (typeof window.print === "function") {
        window.print();
    }
}

function exportReport() {
    let csvLines = [];

    if (activeReportType === "department") {
        csvLines.push("Department,Total Proposals,Approved,Pending / Review,Rejected,Total Budget");
        Object.entries(buildDepartmentStats()).forEach(([dept, stats]) => {
            csvLines.push(`"${dept.replace(/"/g, '""')}",${stats.count},${stats.approved},${stats.pending},${stats.rejected},${stats.budget}`);
        });
    } else if (activeReportType === "approval") {
        csvLines.push("Status,Proposal Count,Total Budget");
        ["Approved", "Pending", "Under Review", "Rejected"].forEach(st => {
            const list = proposals.filter(p => p.status === st);
            const sum = list.reduce((acc, p) => acc + (Number(p.budget) || 0), 0);
            csvLines.push(`${st},${list.length},${sum}`);
        });
    } else {
        csvLines.push("ID,Project,Department,Budget,Duration,Status,Created Date");
        proposals.forEach(p => {
            csvLines.push([
                p.id,
                `"${String(p.title).replace(/"/g, '""')}"`,
                `"${String(p.department).replace(/"/g, '""')}"`,
                p.budget,
                `"${String(p.duration || "").replace(/"/g, '""')}"`,
                p.status,
                p.createdAt || ""
            ].join(","));
        });
    }

    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ecms-${activeReportType}-report.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    addNotification(`Exported ${activeReportType} report as CSV`);
    saveData();
    displayNotifications();
    showToast(`Exported ${activeReportType} report CSV.`, "success");
}

function addNotification(message) {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    notifications.unshift({ message, time });
    if (notifications.length > 20) {
        notifications = notifications.slice(0, 20);
    }
}

function displayNotifications() {
    const list = document.getElementById("notificationList");
    if (!list) return;

    if (notifications.length === 0) {
        list.innerHTML = `<li class="empty-state">No recent notifications.</li>`;
        return;
    }

    list.innerHTML = notifications.map(n => `
        <li>
            <span>${escapeHtml(n.message)}</span>
            <span class="notification-time">${escapeHtml(n.time)}</span>
        </li>
    `).join("");
}

function clearNotifications() {
    notifications = [];
    saveData();
    displayNotifications();
    showToast("Notifications cleared.", "info");
}

function saveSettings(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("settingsName").value.trim();
    const empId = document.getElementById("settingsEmpId").value.trim();
    const email = document.getElementById("settingsEmail").value.trim();
    const dept = document.getElementById("settingsDept").value;
    const newPass = document.getElementById("newPassword").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (newPass || confirmPass) {
        if (newPass.length < 4) {
            showToast("New password must be at least 4 characters long.", "error");
            return;
        }
        if (newPass !== confirmPass) {
            showToast("New Password and Confirm Password do not match.", "error");
            return;
        }
        userSettings.password = newPass;
    }

    if (name) userSettings.username = name;
    if (empId) userSettings.empId = empId;
    if (email) userSettings.email = email;
    if (dept) userSettings.department = dept;

    addNotification("User settings updated successfully");
    saveData();
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";
    refreshDashboard();
    showToast("Settings saved successfully!", "success");
}

function resetDemoData() {
    showConfirm(
        "Reset Demo Data",
        "Reset all proposals, committee reviews, work orders, and settings back to demo defaults?",
        () => {
            Object.values(STORAGE_KEYS).forEach(key => storageRemove(key));
            userSettings = {
                username: "Admin",
                role: userSettings.role || "Admin",
                empId: "EMP001",
                department: "Information Technology",
                email: "admin@example.com",
                password: ""
            };
            loadData();
            refreshDashboard();
            showToast("Demo data restored.", "info");
        },
        "Reset",
        "btn-danger"
    );
}

function refreshDashboard() {
    updateProfileUI();
    updateDashboard();
    displayProposals();
    displayApprovals();
    populateProposalSelects();
    displayCommitteeReviews();
    displayWorkOrders();
    generateReport(activeReportType, false);
    displayNotifications();
}

document.addEventListener("DOMContentLoaded", () => {
    loadData();

    const confirmOkBtn = document.getElementById("confirmModalOk");
    if (confirmOkBtn) {
        confirmOkBtn.addEventListener("click", () => {
            const action = pendingConfirmAction;
            closeConfirmModal();
            if (typeof action === "function") action();
        });
    }

    const proposalDept = document.getElementById("proposalDepartment");
    if (proposalDept) {
        proposalDept.addEventListener("change", () => {
            proposalDept.dataset.userChanged = "true";
        });
    }

    if (sessionGet(STORAGE_KEYS.loggedIn) === "true") {
        showDashboardView();
    }

    updateClock();
    setInterval(updateClock, 1000);
    setInterval(saveData, 30000);
    refreshDashboard();
});
