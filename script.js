// =========================================
// LOGIN PROTECTION (ADDED)
// =========================================

if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "index.html";
}


// =========================================
// SAFETY SYSTEM SCRIPT (FINAL CLEAN VERSION)
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // CACHE ELEMENTS
    // ===============================
    const sections = document.querySelectorAll(".content-section");
    const links = document.querySelectorAll(".sidebar a");

    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const routeDisplay = document.getElementById("route-display");


    // ===============================
    // SHOW SECTION
    // ===============================
    window.showSection = function (event, sectionId) {
        if (event) event.preventDefault();

        sections.forEach(sec => {
            sec.style.display = "none";
        });

        const target = document.getElementById(sectionId);
        if (target) target.style.display = "block";

        links.forEach(link => link.classList.remove("active"));

        if (event && event.currentTarget) {
            event.currentTarget.classList.add("active");
        }
    };


    // ===============================
    // ROUTE DATA
    // ===============================
    const routes = {
        earthquake: {
            title: "Earthquake Safety",
            text: `
                <p>Drop, Cover, and Hold. Stay away from glass and heavy objects.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSdS62TDt5VqHbFtOoym-S_cvmaETRI6y9oLPBOVfNglycg0wQ/viewform"
                target="_blank"
                class="excel-link">
                📝 Earthquake Emergency Form
                </a>
            `
        },

        volcano: {
            title: "Volcano Safety",
            text: `
                <p>Follow evacuation orders immediately. Wear masks.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSfcsy5925Ucx1F2e31kZXzbdEReOIYhhp0dQj6bkezsSSt15Q/viewform"
                target="_blank"
                class="excel-link">
                📝 Volcano Emergency Form
                </a>
            `
        },

        landslide: {
            title: "Landslide Safety",
            text: `
                <p>Avoid steep slopes during heavy rain.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSensLqAilHhruh2-ETrCpWv-CyT11spfIZrzeJqrgw9NIERzg/viewform"
                target="_blank"
                class="excel-link">
                📝 Landslide Emergency Form
                </a>
            `
        },

        stormsurge: {
            title: "Storm Surge Safety",
            text: `
                <p>Move to higher ground immediately.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSd_QfhQOQ1CPOQFjmnBML0d0n0lnoLPOtZ4MXbia4MSeY6AZA/viewform"
                target="_blank"
                class="excel-link">
                📝 Storm Surge Emergency Form
                </a>
            `
        },

        tsunami: {
            title: "Tsunami Preparedness",
            text: `
                <p>Move to higher ground after strong earthquake.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSfmtlPoCoNXBuC7sUvXVAMH7lcvqAdbk6QwtTq0yK-dXnOJ0A/viewform"
                target="_blank"
                class="excel-link">
                📝 Tsunami Emergency Form
                </a>
            `
        },

        dengue: {
            title: "Dengue Prevention",
            text: `
                <p>Remove stagnant water and prevent mosquito breeding.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSeb4yuf1TfWdGjkWOW_u1gdO5yA7-MJqvbLVC7DYDVhZl64Ow/viewform"
                target="_blank"
                class="excel-link">
                📝 Dengue Monitoring Form
                </a>
            `
        },

        heat: {
            title: "Severe Heat Safety",
            text: `
                <p>Stay hydrated and avoid direct sunlight.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSd-irrofsPBgdFq7hEoDA2THkbTsGePdkB5KzKwOZYWoj5m_w/viewform"
                target="_blank"
                class="excel-link">
                📝 Heat Emergency Form
                </a>
            `
        },

        "5s": {
            title: "5S Workplace Safety",
            text: `
                <p>Sort, Set, Shine, Standardize, Sustain.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSc8TrxrYbjdS8EnGdFso382EyBS8LgktDrUNPWpGIa8Msi70w/viewform"
                target="_blank"
                class="excel-link">
                📝 5S Inspection Form
                </a>
            `
        },

        electrical: {
            title: "Electrical Safety",
            text: `
                <p>Avoid overloaded outlets.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSf3l9kw3xGDt8VjP_VHSTmyG9-Gsvouy7bAISHwZ_17apRJOQ/viewform"
                target="_blank"
                class="excel-link">
                📝 Electrical Safety Form
                </a>
            `
        },

        motorcycle: {
            title: "Motorcycle Safety",
            text: `
                <p>Always wear helmets.</p>

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSdq_7Bsd1FOXpGoTTfeAO5Ss0274vxpeAom8r2-_NdiE3mRKw/viewform"
                target="_blank"
                class="excel-link">
                📝 Motorcycle Safety Form
                </a>
            `
        },

        fire: {
            title: "Fire Safety",
            text: `<p>Use exits, avoid elevators.</p>`
        },

        flood: {
            title: "Flood Safety",
            text: `<p>Move to higher ground.</p>`
        },

        typhoon: {
            title: "Typhoon Preparedness",
            text: `<p>Prepare emergency kits.</p>`
        },

        pandemic: {
            title: "Pandemic Safety",
            text: `<p>Wear protection and maintain distance.</p>`
        }
    };


    // ===============================
    // SHOW ROUTE
    // ===============================
    window.showRoute = function (routeId) {

        const data = routes[routeId];

        routeDisplay.innerHTML = data
            ? `<h3>${data.title}</h3>${data.text}`
            : `<h3>Select a Topic</h3><p>Click a button.</p>`;
    };


    // ===============================
    // MODAL
    // ===============================
    window.openModal = function (src) {
        modal.style.display = "flex";
        modalImg.src = src;
    };

    window.closeModal = function () {
        modal.style.display = "none";
        modalImg.src = "";
    };

});


// =========================================
// IMAGE PREVIEW
// =========================================
window.previewImage = function(event){

    const preview = document.getElementById("preview");

    preview.src = URL.createObjectURL(event.target.files[0]);

    preview.style.display = "block";
};


// =========================================
// LOGOUT (ADDED)
// =========================================
function logout(){
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("role");
    window.location.href = "index.html";
}
function login(){

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error-message");

    // ADMIN ACCOUNT
    if(username === "admin" && password === "admin123"){

        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("role", "admin");

        window.location.href = "home.html"; // CHANGE to your main page filename

    }

    // VIEWER ACCOUNT
    else if(username === "viewer" && password === "viewer123"){

        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("role", "viewer");

        window.location.href = "home.html"; // CHANGE to your main page filename

    }

    else{
        error.innerText = "Invalid username or password";
    }
}