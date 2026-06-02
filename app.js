// InternSphere Application Logic

// Global state variables
let userProfile = {};
let appliedJobs = [];
let postedJobs = [];
let allJobs = [];

// Initialize application on DOM load
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    loadLocalStorage();
    initRouting();
    initProfileSkillsUI();
    initSearchAndFilters();
    initForms();
    renderHomeView();
    renderListings();
    renderDashboard();
});

// --- 1. LOCAL STORAGE & DATA LOADING ---
function loadLocalStorage() {
    // 1. User Profile Setup (with realistic defaults)
    const storedProfile = localStorage.getItem("internsphere_user_profile");
    if (storedProfile) {
        userProfile = JSON.parse(storedProfile);
    } else {
        userProfile = {
            name: "Aishwarya R",
            email: "aishwarya.r@engg.edu",
            degree: "Bachelor's",
            gpa: 8.2, // India scale (out of 10)
            gradYear: "2026",
            skills: ["JavaScript", "React", "CSS", "Python", "Figma"],
            resume: "Aishwarya_Resume_CV.pdf"
        };
        localStorage.setItem("internsphere_user_profile", JSON.stringify(userProfile));
    }

    // 2. Applied Jobs
    const storedApplied = localStorage.getItem("internsphere_applied_jobs");
    if (storedApplied) {
        appliedJobs = JSON.parse(storedApplied);
    } else {
        // Pre-populate with one past application for a rich dashboard experience
        appliedJobs = [
            {
                jobId: "int-002",
                appliedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
                status: "Under Review" // Applied -> Under Review -> Interview -> Decision
            }
        ];
        localStorage.setItem("internsphere_applied_jobs", JSON.stringify(appliedJobs));
    }

    // 3. Recruiter Posted Jobs
    const storedPosted = localStorage.getItem("internsphere_posted_jobs");
    if (storedPosted) {
        postedJobs = JSON.parse(storedPosted);
    } else {
        postedJobs = [];
        localStorage.setItem("internsphere_posted_jobs", JSON.stringify(postedJobs));
    }

    // Combine INITIAL_INTERNSHIPS from mockData.js with Recruiter posted jobs
    allJobs = [...postedJobs, ...INITIAL_INTERNSHIPS];
}

function saveUserProfile() {
    localStorage.setItem("internsphere_user_profile", JSON.stringify(userProfile));
    // Refresh calculations across screen
    allJobs = [...postedJobs, ...INITIAL_INTERNSHIPS];
    renderListings();
    renderDashboard();
    renderHomeView();
    showToast("👤 Profile settings updated!");
}

function saveAppliedJobs() {
    localStorage.setItem("internsphere_applied_jobs", JSON.stringify(appliedJobs));
}

// --- 2. ROUTING & VIEWS ---
function initRouting() {
    const navButtons = document.querySelectorAll(".nav-btn, #header-profile-btn");
    
    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            let targetView = btn.getAttribute("data-target");
            
            // Profile icon button handle
            if (btn.id === "header-profile-btn") {
                targetView = "profile-view";
            }
            
            switchView(targetView);
        });
    });
}

function switchView(viewId) {
    // Hide all view panels
    document.querySelectorAll(".view-panel").forEach(panel => {
        panel.classList.remove("active");
    });
    
    // Deactivate all nav buttons
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    // Show target view panel
    const targetPanel = document.getElementById(viewId);
    if (targetPanel) {
        targetPanel.classList.add("active");
    }

    // Highlight corresponding navbar button
    const correspondingBtn = document.querySelector(`.nav-btn[data-target="${viewId}"]`);
    if (correspondingBtn) {
        correspondingBtn.classList.add("active");
    }

    // Pre-populate forms when entering views
    if (viewId === "profile-view") {
        populateProfileForm();
    } else if (viewId === "dashboard-view") {
        renderDashboard();
    } else if (viewId === "browse-view") {
        renderListings();
    } else if (viewId === "home-view") {
        renderHomeView();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 3. THEME MANAGEMENT ---
function initTheme() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    const currentTheme = localStorage.getItem("internsphere_theme") || "dark";
    
    document.documentElement.setAttribute("data-theme", currentTheme);
    themeBtn.textContent = currentTheme === "dark" ? "☀️ Light" : "🌙 Dark";
    
    themeBtn.addEventListener("click", () => {
        const activeTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = activeTheme === "dark" ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("internsphere_theme", newTheme);
        themeBtn.textContent = newTheme === "dark" ? "☀️ Light" : "🌙 Dark";
    });
}

// --- 4. PROFILE & SKILLS MANAGEMENT ---
function initProfileSkillsUI() {
    const skillsInput = document.getElementById("profile-skills-input");
    
    skillsInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const skillVal = skillsInput.value.trim();
            if (skillVal && !userProfile.skills.some(s => s.toLowerCase() === skillVal.toLowerCase())) {
                userProfile.skills.push(skillVal);
                skillsInput.value = "";
                renderProfileSkillsTags();
            }
        }
    });

    // File Upload Simulation
    const uploadZone = document.getElementById("resume-upload-zone");
    uploadZone.addEventListener("click", () => {
        // Create dynamic invisible file input
        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = ".pdf,.docx";
        fileInput.onchange = (e) => {
            if (e.target.files.length > 0) {
                userProfile.resume = e.target.files[0].name;
                document.getElementById("resume-file-name").textContent = userProfile.resume;
                showToast("📄 Resume uploaded: " + userProfile.resume);
            }
        };
        fileInput.click();
    });
}

function populateProfileForm() {
    document.getElementById("profile-name").value = userProfile.name;
    document.getElementById("profile-degree").value = userProfile.degree;
    document.getElementById("profile-gpa").value = userProfile.gpa;
    document.getElementById("profile-grad-year").value = userProfile.gradYear;
    document.getElementById("profile-email").value = userProfile.email;
    document.getElementById("resume-file-name").textContent = userProfile.resume || "Browse resume file...";
    renderProfileSkillsTags();
}

function renderProfileSkillsTags() {
    const container = document.getElementById("profile-skills-container");
    const input = document.getElementById("profile-skills-input");
    
    // Remove old tags (keep only the input element)
    const tags = container.querySelectorAll(".tag-badge");
    tags.forEach(tag => tag.remove());
    
    // Add current skill tags
    userProfile.skills.forEach(skill => {
        const badge = document.createElement("div");
        badge.className = "tag-badge";
        badge.innerHTML = `${skill} <span class="remove-tag" data-skill="${skill}">×</span>`;
        
        badge.querySelector(".remove-tag").addEventListener("click", (e) => {
            const skillToRemove = e.target.getAttribute("data-skill");
            userProfile.skills = userProfile.skills.filter(s => s !== skillToRemove);
            renderProfileSkillsTags();
        });
        
        container.insertBefore(badge, input);
    });
}

// --- 5. SEARCH, FILTER, AND RENDER LOGIC ---
let activeFilters = {
    search: "",
    category: "",
    workMode: "",
    education: "",
    eligibleOnly: false,
    country: "India",
    sort: "latest"
};

function initSearchAndFilters() {
    // Populate select fields dynamically
    populateDropdowns();

    // Home view search bindings
    const heroSearchInput = document.getElementById("hero-search-input");
    const heroSearchBtn = document.getElementById("hero-search-btn");

    heroSearchBtn.addEventListener("click", () => {
        const query = heroSearchInput.value.trim();
        activeFilters.search = query;
        document.getElementById("sidebar-search-input").value = query;
        switchView("browse-view");
        renderListings();
    });

    heroSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            heroSearchBtn.click();
        }
    });

    // Sidebar inputs
    const sidebarSearch = document.getElementById("sidebar-search-input");
    const filterCat = document.getElementById("filter-category");
    const filterMode = document.getElementById("filter-work-mode");
    const filterEdu = document.getElementById("filter-education");
    const filterEligible = document.getElementById("filter-eligible-only");
    const sortSelect = document.getElementById("sort-select");
    const clearBtn = document.getElementById("clear-filters-btn");
    const countryPicker = document.getElementById("global-country-picker");

    // Unified filter event listener
    const updateFiltersAndRender = () => {
        activeFilters.search = sidebarSearch.value.trim();
        activeFilters.category = filterCat.value;
        activeFilters.workMode = filterMode.value;
        activeFilters.education = filterEdu.value;
        activeFilters.eligibleOnly = filterEligible.checked;
        activeFilters.sort = sortSelect.value;
        activeFilters.country = countryPicker.value;
        renderListings();
    };

    sidebarSearch.addEventListener("input", updateFiltersAndRender);
    filterCat.addEventListener("change", updateFiltersAndRender);
    filterMode.addEventListener("change", updateFiltersAndRender);
    filterEdu.addEventListener("change", updateFiltersAndRender);
    filterEligible.addEventListener("change", updateFiltersAndRender);
    sortSelect.addEventListener("change", updateFiltersAndRender);
    
    countryPicker.addEventListener("change", () => {
        activeFilters.country = countryPicker.value;
        // Also sync search
        updateFiltersAndRender();
    });

    clearBtn.addEventListener("click", () => {
        sidebarSearch.value = "";
        filterCat.value = "";
        filterMode.value = "";
        filterEdu.value = "";
        filterEligible.checked = false;
        sortSelect.value = "latest";
        
        activeFilters = {
            search: "",
            category: "",
            workMode: "",
            education: "",
            eligibleOnly: false,
            country: countryPicker.value,
            sort: "latest"
        };
        renderListings();
    });
}

function populateDropdowns() {
    const filterCat = document.getElementById("filter-category");
    const filterMode = document.getElementById("filter-work-mode");
    const filterEdu = document.getElementById("filter-education");
    
    const postCat = document.getElementById("post-category");
    const postMode = document.getElementById("post-mode");
    const postCountry = document.getElementById("post-country");

    // Categories
    PREDEFINED_CATEGORIES.forEach(cat => {
        filterCat.innerHTML += `<option value="${cat}">${cat}</option>`;
        postCat.innerHTML += `<option value="${cat}">${cat}</option>`;
    });

    // Locations
    PREDEFINED_LOCATIONS.forEach(loc => {
        filterMode.innerHTML += `<option value="${loc}">${loc}</option>`;
        postMode.innerHTML += `<option value="${loc}">${loc}</option>`;
    });

    // Educations
    PREDEFINED_EDUCATIONS.forEach(edu => {
        filterEdu.innerHTML += `<option value="${edu}">${edu}</option>`;
    });
    
    // Countries
    PREDEFINED_COUNTRIES.forEach(c => {
        postCountry.innerHTML += `<option value="${c}">${c}</option>`;
    });
}

// Eligibility Engine
function checkEligibility(profile, job) {
    const score = {
        eligible: true,
        reasons: [],
        details: {
            gpa: { pass: true, req: job.eligibility.gpa, val: profile.gpa },
            education: { pass: true, req: job.eligibility.education, val: profile.degree },
            gradYear: { pass: true, req: job.eligibility.gradYear, val: parseInt(profile.gradYear) },
            skills: { pass: true, req: job.eligibility.skills, val: profile.skills, missing: [] }
        }
    };

    // 1. GPA SCALE CONVERSION LOGIC
    // Determine scale types: USA (up to 4.0), UK/India (up to 10.0 or 100%)
    let normalizedProfileGpa = profile.gpa;
    let normalizedJobGpa = job.eligibility.gpa;

    // Smart logic for handling 4.0 vs 10.0 scale conversions:
    if (job.country === "United States") {
        // If job GPA limit is small (e.g. <= 4.0) but student has 10-point GPA (e.g. 8.2)
        if (normalizedProfileGpa > 4.0 && normalizedJobGpa <= 4.0) {
            normalizedProfileGpa = (normalizedProfileGpa / 2.5).toFixed(2); // Convert 10.0 scale to 4.0 scale (8.2 -> 3.28)
        }
    } else {
        // Indian/UK listings generally use 10.0 scale. If student enters 4.0 scale (e.g. 3.4)
        if (normalizedProfileGpa <= 4.0 && normalizedJobGpa > 4.0) {
            normalizedProfileGpa = (normalizedProfileGpa * 2.5).toFixed(2); // Scale to 10.0 (3.4 -> 8.5)
        }
    }

    if (parseFloat(normalizedProfileGpa) < parseFloat(normalizedJobGpa)) {
        score.eligible = false;
        score.reasons.push(`Minimum GPA requirement of ${job.eligibility.gpa} not met (Your converted score: ${normalizedProfileGpa}).`);
        score.details.gpa.pass = false;
        score.details.gpa.val = normalizedProfileGpa;
    }

    // 2. Education Matching
    if (job.eligibility.education !== "Any") {
        if (job.eligibility.education === "Master's" && profile.degree !== "Master's") {
            score.eligible = false;
            score.reasons.push("Requires a Master's degree.");
            score.details.education.pass = false;
        } else if (job.eligibility.education === "Bachelor's" && profile.degree === "Any") {
            score.eligible = false;
            score.reasons.push("Requires a minimum of a Bachelor's degree.");
            score.details.education.pass = false;
        }
    }

    // 3. Graduation Year Check
    const profileGradInt = parseInt(profile.gradYear);
    if (!job.eligibility.gradYear.includes(profileGradInt)) {
        score.eligible = false;
        score.reasons.push(`Graduation year ${profile.gradYear} is not eligible. Accepted years: ${job.eligibility.gradYear.join(", ")}.`);
        score.details.gradYear.pass = false;
    }

    // 4. Skills checklist
    const userSkillsLower = profile.skills.map(s => s.toLowerCase());
    const missingSkills = [];
    job.eligibility.skills.forEach(skill => {
        if (!userSkillsLower.includes(skill.toLowerCase())) {
            missingSkills.push(skill);
        }
    });

    if (missingSkills.length > 0) {
        // Technically, missing critical skills triggers ineligible badge,
        // but we can also display a checklist in detail view.
        score.eligible = false;
        score.reasons.push(`Missing key skill tags: ${missingSkills.join(", ")}.`);
        score.details.skills.pass = false;
        score.details.skills.missing = missingSkills;
    }

    return score;
}

function renderListings() {
    const container = document.getElementById("listings-container");
    const countText = document.getElementById("results-count-text");
    container.innerHTML = "";

    // Apply filtering steps
    let filtered = allJobs.filter(job => {
        // Country filter
        if (job.country !== activeFilters.country) return false;

        // Search text matching
        if (activeFilters.search) {
            const query = activeFilters.search.toLowerCase();
            const matchTitle = job.title.toLowerCase().includes(query);
            const matchCompany = job.company.toLowerCase().includes(query);
            const matchSkills = job.eligibility.skills.some(s => s.toLowerCase().includes(query));
            if (!matchTitle && !matchCompany && !matchSkills) return false;
        }

        // Category filter
        if (activeFilters.category && job.category !== activeFilters.category) return false;

        // Work mode filter
        if (activeFilters.workMode && job.location !== activeFilters.workMode) return false;

        // Education level filter
        if (activeFilters.education && job.eligibility.education !== activeFilters.education) return false;

        // Eligibility matcher
        if (activeFilters.eligibleOnly) {
            const eligResult = checkEligibility(userProfile, job);
            if (!eligResult.eligible) return false;
        }

        return true;
    });

    // Sorting
    if (activeFilters.sort === "stipend-high") {
        filtered.sort((a, b) => {
            const numA = parseInt(a.stipend.replace(/[^0-9]/g, '')) || 0;
            const numB = parseInt(b.stipend.replace(/[^0-9]/g, '')) || 0;
            return numB - numA;
        });
    } // default is "latest" matching mock array sequence

    countText.textContent = `Showing ${filtered.length} internships in ${activeFilters.country}`;

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding: 40px; background:var(--bg-card); border-radius:var(--border-radius-md); border: 1px dashed var(--border-color);">
                <div style="font-size:36px; margin-bottom:12px;">🔍</div>
                <div style="font-weight:600; color:var(--text-primary);">No internships found</div>
                <div style="font-size:14px; color:var(--text-muted); margin-top:4px;">Try loosening up search filters or changing the target country!</div>
            </div>
        `;
        return;
    }

    filtered.forEach(job => {
        const hasApplied = appliedJobs.some(app => app.jobId === job.id);
        const eligResult = checkEligibility(userProfile, job);
        
        const card = document.createElement("div");
        card.className = "internship-card";
        card.setAttribute("data-job-id", job.id);
        
        let eligibilityBadgeHtml = "";
        if (hasApplied) {
            eligibilityBadgeHtml = `<span class="badge-eligibility badge-eligible">✓ Applied</span>`;
        } else if (eligResult.eligible) {
            eligibilityBadgeHtml = `<span class="badge-eligibility badge-eligible">✓ Eligible</span>`;
        } else {
            eligibilityBadgeHtml = `<span class="badge-eligibility badge-ineligible">⚠ Ineligible</span>`;
        }

        let skillsHtml = job.eligibility.skills.map(s => `<span class="skill-tag">${s}</span>`).join("");

        card.innerHTML = `
            <div class="internship-logo">${job.logo}</div>
            <div class="internship-details">
                <div class="card-top-row">
                    <div class="company-title-wrapper">
                        <span class="internship-company">${job.company}</span>
                        <span class="internship-title">${job.title}</span>
                    </div>
                </div>
                ${eligibilityBadgeHtml}
                <div class="badge-group">
                    <span class="badge badge-location">📍 ${job.city}, ${job.location}</span>
                    <span class="badge badge-duration">⏱ ${job.duration}</span>
                    <span class="badge badge-stipend">💰 ${job.stipend}</span>
                </div>
                <p class="card-summary-desc">${job.description}</p>
                <div class="card-footer">
                    <div class="skills-tags">${skillsHtml}</div>
                    <span class="posted-date">${job.postedDate}</span>
                </div>
            </div>
        `;

        card.addEventListener("click", () => openDrawer(job.id));
        container.appendChild(card);
    });
}

// --- 6. DRAWER MODAL INTERACTIVE POPUPS ---
function openDrawer(jobId) {
    const job = allJobs.find(j => j.id === jobId);
    if (!job) return;

    const overlay = document.getElementById("drawer-overlay");
    const drawer = document.getElementById("detail-drawer");
    const bodyContent = document.getElementById("drawer-body-content");
    const actionContainer = document.getElementById("drawer-actions-container");

    const eligResult = checkEligibility(userProfile, job);
    const hasApplied = appliedJobs.some(app => app.jobId === job.id);

    // Build eligibility list markup
    const buildCheckRow = (fieldData, label) => {
        const icon = fieldData.pass ? `<span class="score-pass">✓ Match</span>` : `<span class="score-fail">✗ No Match</span>`;
        return `
            <div class="scorecard-item">
                <span class="scorecard-criteria-name">${label}</span>
                <span class="scorecard-requirement-val">Req: ${fieldData.req} (You: ${fieldData.val})</span>
                <span class="scorecard-check-icon">${icon}</span>
            </div>
        `;
    };

    // Specific build for skills
    const buildSkillsCheckRow = (skillsData) => {
        const pass = skillsData.pass;
        const icon = pass ? `<span class="score-pass">✓ Match</span>` : `<span class="score-fail">✗ Missing ${skillsData.missing.length}</span>`;
        
        let detailsText = "Matched all skills";
        if (!pass) {
            detailsText = `Missing: ${skillsData.missing.join(", ")}`;
        }

        return `
            <div class="scorecard-item" style="flex-direction:column; align-items:stretch; gap:6px;">
                <div style="display:flex; justify-content:between; width:100%; align-items:center;">
                    <span class="scorecard-criteria-name" style="font-weight:600;">Required Skills Match</span>
                    <span class="scorecard-check-icon">${icon}</span>
                </div>
                <div style="font-size:12px; color:var(--text-muted)">
                    ${detailsText}
                </div>
            </div>
        `;
    };

    let reasonsHtml = "";
    if (!eligResult.eligible) {
        reasonsHtml = `
            <div class="apply-warning-banner" style="margin-top:16px;">
                <strong>Eligibility Warning:</strong> You don't fully meet this position's parameters:
                <ul style="margin-left: 16px; margin-top:6px;">
                    ${eligResult.reasons.map(r => `<li>${r}</li>`).join("")}
                </ul>
            </div>
        `;
    }

    bodyContent.innerHTML = `
        <div class="drawer-company-info">
            <div class="drawer-company-logo">${job.logo}</div>
            <div class="drawer-title-company">
                <span class="drawer-job-title">${job.title}</span>
                <span class="drawer-company-name">${job.company}</span>
            </div>
        </div>

        <div class="badge-group" style="margin-bottom: 24px;">
            <span class="badge badge-location">📍 ${job.city}, ${job.location}</span>
            <span class="badge badge-duration">⏱ ${job.duration}</span>
            <span class="badge badge-stipend">💰 ${job.stipend}</span>
            <span class="badge" style="background:var(--primary-light); color:var(--primary)">🏷 ${job.category}</span>
        </div>

        <!-- Real-time Eligibility Scorecard -->
        <div class="eligibility-scorecard">
            <div class="scorecard-header">
                <span class="scorecard-title">Eligibility Scorecard</span>
                <span class="scorecard-status ${eligResult.eligible ? 'badge-eligible' : 'badge-ineligible'}">
                    ${eligResult.eligible ? 'Fully Eligible' : 'Ineligible'}
                </span>
            </div>
            ${buildCheckRow(eligResult.details.education, "Education Level")}
            ${buildCheckRow(eligResult.details.gpa, "GPA score")}
            ${buildCheckRow(eligResult.details.gradYear, "Graduation Year")}
            ${buildSkillsCheckRow(eligResult.details.skills)}
        </div>

        ${reasonsHtml}

        <div class="drawer-section">
            <h4 class="drawer-section-title">About the Role</h4>
            <p style="font-size:14px; line-height:1.6; color:var(--text-secondary);">${job.description}</p>
        </div>

        <div class="drawer-section">
            <h4 class="drawer-section-title">Key Responsibilities</h4>
            <ul class="drawer-checklist">
                ${job.responsibilities.map(resp => `<li>${resp}</li>`).join("")}
            </ul>
        </div>
    `;

    // Action button render
    if (hasApplied) {
        actionContainer.innerHTML = `
            <button class="apply-btn apply-btn-success" disabled>✓ Application Submitted</button>
        `;
    } else if (eligResult.eligible) {
        actionContainer.innerHTML = `
            <button class="apply-btn apply-btn-primary" id="drawer-apply-now-btn">Apply Now (1-Click Match)</button>
        `;
    } else {
        actionContainer.innerHTML = `
            <button class="apply-btn apply-btn-primary" style="background:var(--warning)" id="drawer-apply-now-btn">Apply Anyway (Request Waiver)</button>
            <span style="font-size:11px; color:var(--text-muted); text-align:center;">Recruiter will be notified of eligibility discrepancy.</span>
        `;
    }

    // Bind apply event
    const applyBtn = actionContainer.querySelector("#drawer-apply-now-btn");
    if (applyBtn) {
        applyBtn.addEventListener("click", () => {
            if (!eligResult.eligible) {
                const proceed = confirm("You do not meet all eligibility rules. Would you still like to apply? (Your resume will be flagged for review).");
                if (!proceed) return;
            }
            
            // Submit application
            applyToJob(job.id);
            closeDrawer();
        });
    }

    overlay.classList.add("active");
    drawer.classList.add("active");

    // Close bindings
    const closeBtn = document.getElementById("close-drawer-btn");
    closeBtn.onclick = closeDrawer;
    overlay.onclick = closeDrawer;
}

function closeDrawer() {
    const overlay = document.getElementById("drawer-overlay");
    const drawer = document.getElementById("detail-drawer");
    overlay.classList.remove("active");
    drawer.classList.remove("active");
}

function applyToJob(jobId) {
    const newApp = {
        jobId: jobId,
        appliedDate: new Date().toISOString(),
        status: "Applied"
    };

    appliedJobs.push(newApp);
    saveAppliedJobs();
    renderListings();
    renderDashboard();
    renderHomeView();
    showToast("✨ Applied successfully! Track status in your Dashboard.");
}

// --- 7. DASHBOARD & TRACKER BOARD ---
function renderDashboard() {
    // 1. Update Profile Sidebar Info
    document.getElementById("sidebar-username").textContent = userProfile.name;
    document.getElementById("sidebar-degree").textContent = `${userProfile.degree} - ${userProfile.skills.slice(0,2).join('/') || 'General'}`;
    document.getElementById("sidebar-stat-applied").textContent = appliedJobs.length;

    // Calculate eligible percentage
    let totalEligCount = 0;
    allJobs.forEach(job => {
        if (checkEligibility(userProfile, job).eligible) totalEligCount++;
    });
    const eligiblePct = allJobs.length > 0 ? Math.round((totalEligCount / allJobs.length) * 100) : 100;
    document.getElementById("sidebar-stat-eligible-pct").textContent = `${eligiblePct}%`;

    // 2. Render application tracker list
    const board = document.getElementById("applications-board");
    board.innerHTML = "";

    if (appliedJobs.length === 0) {
        board.innerHTML = `
            <div class="empty-applications">
                <div class="empty-app-icon">📁</div>
                <div class="empty-app-text">No active applications</div>
                <div class="empty-app-subtext">You haven't applied to any internships yet. Check out the Browse section.</div>
                <button class="dashboard-browse-btn" onclick="switchView('browse-view')">Browse Openings</button>
            </div>
        `;
        return;
    }

    // Sort by applied date (latest first)
    const sortedApps = [...appliedJobs].sort((a,b) => new Date(b.appliedDate) - new Date(a.appliedDate));

    sortedApps.forEach(app => {
        const job = allJobs.find(j => j.id === app.jobId);
        if (!job) return; // job might have been deleted or missing

        const card = document.createElement("div");
        card.className = "tracker-card";
        
        // Formulate relative dates
        const dateObj = new Date(app.appliedDate);
        const dateStr = dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

        // Map statuses to timeline steps: Applied -> Under Review -> Test/Interview -> Offered/Rejected
        const timelineSteps = ["Applied", "Under Review", "Interview", "Decision"];
        let currentStepIndex = 0;

        // Dynamic statuses based on mock or date
        let finalStatus = app.status;
        
        // Mock progression for Demo: if applied 3 days ago (like pre-populated), it's "Under Review"
        if (app.status === "Applied") {
            currentStepIndex = 0;
        } else if (app.status === "Under Review") {
            currentStepIndex = 1;
        } else if (app.status === "Interview") {
            currentStepIndex = 2;
        } else if (app.status === "Accepted") {
            currentStepIndex = 3;
            finalStatus = "Offered";
        } else if (app.status === "Rejected") {
            currentStepIndex = 3;
            finalStatus = "Declined";
        }

        let timelineHtml = "";
        timelineSteps.forEach((step, index) => {
            let stepClass = "";
            if (index < currentStepIndex) {
                stepClass = "completed";
            } else if (index === currentStepIndex) {
                if (finalStatus === "Declined" && step === "Decision") {
                    stepClass = "rejected";
                } else {
                    stepClass = "active";
                }
            }
            
            let label = step;
            if (step === "Decision") {
                if (finalStatus === "Offered") label = "Offered 🎂";
                else if (finalStatus === "Declined") label = "Declined ✖";
                else label = "Decision";
            }

            timelineHtml += `
                <div class="timeline-step ${stepClass}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-label">${label}</div>
                    <div class="timeline-connector"></div>
                </div>
            `;
        });

        // Pill styling for quick display
        let pillClass = "status-applied";
        if (finalStatus === "Under Review") pillClass = "status-review";
        if (finalStatus === "Offered") pillClass = "status-accepted";
        if (finalStatus === "Declined") pillClass = "status-rejected";

        card.innerHTML = `
            <div class="tracker-info-left">
                <div class="tracker-company-logo">${job.logo}</div>
                <div class="tracker-meta">
                    <span class="tracker-title">${job.title}</span>
                    <span class="tracker-company">${job.company}</span>
                    <span class="tracker-applied-on">Applied on: ${dateStr}</span>
                </div>
            </div>
            
            <div class="tracker-timeline">
                ${timelineHtml}
            </div>

            <div>
                <span class="status-pill ${pillClass}">${finalStatus}</span>
            </div>
        `;

        board.appendChild(card);
    });
}

// --- 8. HOME RENDER & SUMMARY STATS ---
function renderHomeView() {
    const totalJobsEl = document.getElementById("stat-total-jobs");
    const matchingJobsEl = document.getElementById("stat-matching-jobs");
    const catGrid = document.getElementById("home-category-grid");

    // Total active jobs count
    totalJobsEl.textContent = `${allJobs.length}`;

    // Matching user's profile eligibility
    let matchingCount = 0;
    allJobs.forEach(job => {
        if (checkEligibility(userProfile, job).eligible) matchingCount++;
    });
    matchingJobsEl.textContent = `${matchingCount}`;

    // Render 5 categories on Home View
    catGrid.innerHTML = "";
    const categoryIcons = {
        "Tech": "🧠",
        "Design": "🎨",
        "Marketing": "🚀",
        "Finance": "📊",
        "HR": "👥"
    };

    PREDEFINED_CATEGORIES.forEach(cat => {
        const count = allJobs.filter(j => j.category === cat).length;
        const icon = categoryIcons[cat] || "💼";
        
        const card = document.createElement("div");
        card.className = "category-card";
        card.innerHTML = `
            <span class="category-icon">${icon}</span>
            <div class="category-name">${cat}</div>
            <div style="font-size:12px; color:var(--text-muted); margin-top:4px;">${count} Openings</div>
        `;
        
        card.addEventListener("click", () => {
            // Pre-select category filter
            document.getElementById("filter-category").value = cat;
            activeFilters.category = cat;
            switchView("browse-view");
            renderListings();
        });

        catGrid.appendChild(card);
    });
}

// --- 9. FORM SUBMISSIONS ---
function initForms() {
    // 1. Student Profile Form Submission
    const profileForm = document.getElementById("profile-form");
    profileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        userProfile.name = document.getElementById("profile-name").value.trim();
        userProfile.degree = document.getElementById("profile-degree").value;
        userProfile.gpa = parseFloat(document.getElementById("profile-gpa").value);
        userProfile.gradYear = document.getElementById("profile-grad-year").value;
        userProfile.email = document.getElementById("profile-email").value.trim();
        
        saveUserProfile();
        switchView("dashboard-view");
    });

    // 2. Recruiter Internship Form Submission
    const postForm = document.getElementById("recruiter-post-form");
    postForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("post-title").value.trim();
        const company = document.getElementById("post-company").value.trim();
        const category = document.getElementById("post-category").value;
        const location = document.getElementById("post-mode").value;
        const city = document.getElementById("post-city").value.trim();
        const country = document.getElementById("post-country").value;
        const duration = document.getElementById("post-duration").value.trim();
        const stipend = document.getElementById("post-stipend").value.trim();
        const description = document.getElementById("post-desc").value.trim();
        
        // Responsibilities parser (split by newlines)
        const respText = document.getElementById("post-responsibilities").value;
        const responsibilities = respText.split('\n').map(r => r.trim()).filter(r => r.length > 0);

        // Eligibility criteria
        const education = document.getElementById("post-elig-edu").value;
        const gpa = parseFloat(document.getElementById("post-elig-gpa").value);
        
        // Skill tags parser (split by commas)
        const skillsText = document.getElementById("post-elig-skills").value;
        const skills = skillsText.split(',').map(s => s.trim()).filter(s => s.length > 0);

        // Checked grad years
        const yearCheckboxes = document.querySelectorAll('input[name="post-elig-years"]:checked');
        const gradYear = Array.from(yearCheckboxes).map(cb => parseInt(cb.value));

        if (gradYear.length === 0) {
            alert("Please select at least one eligible graduation year!");
            return;
        }

        const newJob = {
            id: "int-" + Date.now(),
            title: title,
            company: company,
            logo: "🏢",
            category: category,
            location: location,
            city: city,
            country: country,
            duration: duration,
            stipend: stipend,
            description: description,
            responsibilities: responsibilities,
            eligibility: {
                education: education,
                gpa: gpa,
                skills: skills,
                gradYear: gradYear
            },
            postedDate: "Just now"
        };

        postedJobs.push(newJob);
        localStorage.setItem("internsphere_posted_jobs", JSON.stringify(postedJobs));
        
        // Reload combined database
        allJobs = [...postedJobs, ...INITIAL_INTERNSHIPS];
        
        // Reset form
        postForm.reset();
        
        showToast("💼 Internship posted successfully!");
        
        // Go to Browse view to see the new post!
        activeFilters.country = country;
        document.getElementById("global-country-picker").value = country;
        switchView("browse-view");
        renderListings();
    });
}

// Helper: Toast Notifications
function showToast(message) {
    const toast = document.getElementById("toast-notification");
    const msgSpan = document.getElementById("toast-msg");
    
    msgSpan.textContent = message;
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);
}
