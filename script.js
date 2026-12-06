
// =====================================
// PASSWORD VISIBILITY
// =====================================

function togglePassword() {

    const passwordInput = document.getElementById("password");
    const eyeButton = document.querySelector(".eye-button");

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        eyeButton.textContent = "Hide";

    } else {

        passwordInput.type = "password";
        eyeButton.textContent = "Show";

    }

}


// =====================================
// PASSWORD DFA SIMULATION
// =====================================

function validatePassword() {

    const password = document.getElementById("password").value;
    const message = document.getElementById("passwordMessage");

    // Password must contain at least 8 characters

    if (password.length >= 8) {

        message.style.color = "#16a36a";
        message.textContent = "Password Accepted!";

        // Hide password section

        document.getElementById("passwordSection")
            .classList.add("hidden");

        // Show OTP section

        document.getElementById("otpSection")
            .classList.remove("hidden");

        // Update progress

        document.getElementById("step1")
            .classList.add("completed");

        document.getElementById("step2")
            .classList.add("active");

        document.getElementById("progressLine")
            .style.background = "#635bdb";

    } else {

        message.style.color = "#dc2626";

        message.textContent =
            "Password Rejected! Minimum 8 characters required.";

    }

}


// =====================================
// OTP DFA SIMULATION
// =====================================

function verifyOTP() {

    const otp = document.getElementById("otp").value;
    const message = document.getElementById("otpMessage");

    // Accept any exactly 4 numeric digits

    if (/^[0-9]{4}$/.test(otp)) {

        message.style.color = "#16a36a";
        message.textContent = "OTP Accepted!";

        // Complete OTP progress

        document.getElementById("step2")
            .classList.add("completed");

        // Hide authentication page

        document.getElementById("authApp")
            .classList.add("hidden");

        // Display dashboard

        document.getElementById("successSection")
            .classList.remove("hidden");

        // Always open dashboard first

        resetDashboardNavigation();

        // Scroll to top

        window.scrollTo(0, 0);

    } else {

        message.style.color = "#dc2626";

        message.textContent =
            "OTP Rejected! Enter exactly 4 digits.";

    }

}


// =====================================
// GO BACK TO PASSWORD
// =====================================

function goBack() {

    document.getElementById("otpSection")
        .classList.add("hidden");

    document.getElementById("passwordSection")
        .classList.remove("hidden");

    // Clear OTP

    document.getElementById("otp").value = "";

    document.getElementById("otpMessage").textContent = "";

    // Reset OTP progress

    document.getElementById("step2")
        .classList.remove("active");

    document.getElementById("progressLine")
        .style.background = "#e8eaf1";

}


// =====================================
// DASHBOARD NAVIGATION
// =====================================

function showDashboardView(view, clickedItem) {

    const dashboardView =
        document.getElementById("dashboardView");

    const securityView =
        document.getElementById("securityView");

    const activityView =
        document.getElementById("activityView");

    const pageTitle =
        document.getElementById("pageTitle");

    const pageDescription =
        document.getElementById("pageDescription");


    // Hide every page first

    dashboardView.classList.add("hidden");
    securityView.classList.add("hidden");
    activityView.classList.add("hidden");


    // Display only the selected page

    if (view === "dashboard") {

        dashboardView.classList.remove("hidden");

        pageTitle.textContent = "Dashboard";

        pageDescription.textContent =
            "Welcome! Your identity has been successfully verified.";

    }

    else if (view === "security") {

        securityView.classList.remove("hidden");

        pageTitle.textContent = "Security Overview";

        pageDescription.textContent =
            "Manage and review your authentication security status.";

    }

    else if (view === "activity") {

        activityView.classList.remove("hidden");

        pageTitle.textContent = "Recent Activity";

        pageDescription.textContent =
            "Review your authentication activity and session history.";

    }


    // Update active sidebar item

    document.querySelectorAll(".nav-item").forEach(item => {

        item.classList.remove("active");

    });

    clickedItem.classList.add("active");


    // Scroll to top

    window.scrollTo(0, 0);

}


// =====================================
// RESET DASHBOARD NAVIGATION
// =====================================

function resetDashboardNavigation() {

    const dashboardView =
        document.getElementById("dashboardView");

    const securityView =
        document.getElementById("securityView");

    const activityView =
        document.getElementById("activityView");


    // Show only dashboard

    dashboardView.classList.remove("hidden");

    securityView.classList.add("hidden");

    activityView.classList.add("hidden");


    // Reset sidebar highlighting

    document.querySelectorAll(".nav-item").forEach(item => {

        item.classList.remove("active");

    });

    document.querySelector(
        ".sidebar-nav .nav-item"
    ).classList.add("active");


    // Reset heading

    document.getElementById("pageTitle").textContent =
        "Dashboard";

    document.getElementById("pageDescription").textContent =
        "Welcome! Your identity has been successfully verified.";

}


// =====================================
// LOGOUT AND RESTART
// =====================================

function restart() {

    // Hide dashboard

    document.getElementById("successSection")
        .classList.add("hidden");

    // Show authentication page

    document.getElementById("authApp")
        .classList.remove("hidden");


    // Reset authentication sections

    document.getElementById("passwordSection")
        .classList.remove("hidden");

    document.getElementById("otpSection")
        .classList.add("hidden");


    // Clear inputs

    document.getElementById("password").value = "";

    document.getElementById("otp").value = "";


    // Clear messages

    document.getElementById("passwordMessage").textContent = "";

    document.getElementById("otpMessage").textContent = "";


    // Reset password visibility

    document.getElementById("password").type = "password";

    document.querySelector(".eye-button").textContent = "Show";


    // Reset progress

    document.getElementById("step1")
        .classList.remove("completed");

    document.getElementById("step2")
        .classList.remove("active", "completed");

    document.getElementById("progressLine")
        .style.background = "#e8eaf1";


    // Reset dashboard navigation

    resetDashboardNavigation();


    // Scroll to top

    window.scrollTo(0, 0);

}
