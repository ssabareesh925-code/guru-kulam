
/* =========================================================
   GURUKULAM — குருகுலம்
   Homepage Interaction & Learning Progress Engine
   Designed & Developed by Sabarish P
   ========================================================= */

"use strict";

/* -------------------- CONFIGURATION -------------------- */

const GURUKULAM = {
    storageKey: "gurukulam_student_progress",

    totalUnits: 10,

    unitNames: [
        "மொழி மற்றும் இலக்கியம்",
        "பாறை ஓவியங்கள், ஓவியக்கலை மற்றும் சிற்பக்கலை",
        "நாட்டுப்புறக் கலைகள் மற்றும் வீரக்கலைகள்",
        "தமிழர்களின் திணைக் கோட்பாடு",
        "தமிழர்களின் விடுதலைப் போராட்டப் பங்களிப்பு",
        "தமிழரும் தொழில்நுட்பமும்",
        "வேளாண்மை மற்றும் நீர்ப்பாசனத் தொழில்நுட்பம்",
        "சங்ககால வரலாறு மற்றும் வணிகம்",
        "மருத்துவம் மற்றும் பாரம்பரிய அறிவியல்",
        "அறிவியல் தமிழ் மற்றும் கணினித் தமிழ்"
    ]
};

/* -------------------- STORAGE ENGINE -------------------- */

function getDefaultProgress() {
    return {
        completedLessons: [],
        completedQuizzes: [],
        completedAssessments: [],
        achievements: [],
        totalXP: 0,
        lastVisited: null,
        startedAt: new Date().toISOString()
    };
}

function loadProgress() {
    try {
        const saved = localStorage.getItem(GURUKULAM.storageKey);

        if (!saved) {
            return getDefaultProgress();
        }

        const parsed = JSON.parse(saved);
        const defaults = getDefaultProgress();

        return {
            ...defaults,
            ...parsed,
            completedLessons: Array.isArray(parsed.completedLessons)
                ? parsed.completedLessons : [],
            completedQuizzes: Array.isArray(parsed.completedQuizzes)
                ? parsed.completedQuizzes : [],
            completedAssessments: Array.isArray(parsed.completedAssessments)
                ? parsed.completedAssessments : [],
            achievements: Array.isArray(parsed.achievements)
                ? parsed.achievements : []
        };

    } catch (error) {
        console.error("கற்றல் முன்னேற்றத்தைப் படிக்க முடியவில்லை:", error);
        return getDefaultProgress();
    }
}

let studentProgress = loadProgress();

function saveProgress() {
    try {
        studentProgress.lastVisited = new Date().toISOString();

        localStorage.setItem(
            GURUKULAM.storageKey,
            JSON.stringify(studentProgress)
        );

        return true;

    } catch (error) {
        console.error("கற்றல் முன்னேற்றத்தைச் சேமிக்க முடியவில்லை:", error);
        return false;
    }
}

/* -------------------- PROGRESS API -------------------- */

const LearningProgress = {

    getData() {
        return structuredClone(studentProgress);
    },

    completeLesson(lessonId) {
        if (!lessonId || typeof lessonId !== "string") {
            return false;
        }

        if (studentProgress.completedLessons.includes(lessonId)) {
            return false;
        }

        studentProgress.completedLessons.push(lessonId);
        studentProgress.totalXP += 20;

        saveProgress();
        updateHomepage();

        return true;
    },

    completeQuiz(quizId, score) {
        if (!quizId || typeof quizId !== "string") {
            return false;
        }

        if (studentProgress.completedQuizzes.includes(quizId)) {
            return false;
        }

        studentProgress.completedQuizzes.push(quizId);

        const points = Math.max(
            0,
            Math.min(100, Number(score) || 0)
        );

        studentProgress.totalXP += points;

        saveProgress();
        updateHomepage();

        return true;
    },

    completeAssessment(assessmentId, score) {
        if (!assessmentId || typeof assessmentId !== "string") {
            return false;
        }

        if (studentProgress.completedAssessments.includes(assessmentId)) {
            return false;
        }

        studentProgress.completedAssessments.push(assessmentId);

        studentProgress.totalXP += Math.max(
            0,
            Number(score) || 0
        );

        saveProgress();
        updateHomepage();

        return true;
    },

    getLessonCount() {
        return studentProgress.completedLessons.length;
    },

    getQuizCount() {
        return studentProgress.completedQuizzes.length;
    },

    getXP() {
        return studentProgress.totalXP;
    },

    reset() {
        studentProgress = getDefaultProgress();
        saveProgress();
        updateHomepage();
    }
};

window.GurukulamProgress = LearningProgress;

/* -------------------- ACHIEVEMENT ENGINE -------------------- */

const achievementDefinitions = [
    {
        id: "first_lesson",
        name: "முதல் அடியெடுத்து வைத்தவர்",
        description: "முதல் பாடத்தை நிறைவு செய்தல்",
        condition: () => studentProgress.completedLessons.length >= 1
    },
    {
        id: "five_lessons",
        name: "அறிவுப் பயணி",
        description: "ஐந்து பாடங்களை நிறைவு செய்தல்",
        condition: () => studentProgress.completedLessons.length >= 5
    },
    {
        id: "ten_lessons",
        name: "அறிவின் ஆர்வலர்",
        description: "பத்து பாடங்களை நிறைவு செய்தல்",
        condition: () => studentProgress.completedLessons.length >= 10
    },
    {
        id: "first_quiz",
        name: "வினா வென்றவர்",
        description: "முதல் வினாடி வினாவை நிறைவு செய்தல்",
        condition: () => studentProgress.completedQuizzes.length >= 1
    },
    {
        id: "five_quizzes",
        name: "திறன் வளர்ப்பவர்",
        description: "ஐந்து வினாடி வினாக்களை நிறைவு செய்தல்",
        condition: () => studentProgress.completedQuizzes.length >= 5
    },
    {
        id: "first_assessment",
        name: "தேர்வாளர்",
        description: "முதல் மதிப்பீட்டை நிறைவு செய்தல்",
        condition: () => studentProgress.completedAssessments.length >= 1
    },
    {
        id: "knowledge_master",
        name: "அறிவுக் களஞ்சியம்",
        description: "ஐம்பது பாடங்களை நிறைவு செய்தல்",
        condition: () => studentProgress.completedLessons.length >= 50
    }
];

function checkAchievements() {
    let changed = false;

    achievementDefinitions.forEach(achievement => {

        const alreadyEarned = studentProgress.achievements.some(
            item => item.id === achievement.id
        );

        if (!alreadyEarned && achievement.condition()) {

            studentProgress.achievements.push({
                id: achievement.id,
                name: achievement.name,
                unlockedAt: new Date().toISOString()
            });

            changed = true;

            showAchievementNotification(achievement.name);
        }
    });

    if (changed) {
        saveProgress();
    }
}

/* -------------------- LEARNING LEVEL -------------------- */

function getLearningLevel() {

    const lessons = studentProgress.completedLessons.length;
    const quizzes = studentProgress.completedQuizzes.length;
    const assessments = studentProgress.completedAssessments.length;

    const activity = lessons + quizzes + assessments;

    if (activity >= 50) return "அறிவின் வல்லுநர்";
    if (activity >= 30) return "அறிவுச் செல்வர்";
    if (activity >= 20) return "முன்னேறியவர்";
    if (activity >= 10) return "ஆர்வமிக்கவர்";
    if (activity >= 1) return "கற்றல் பயணி";

    return "தொடக்கம்";
}

/* -------------------- HOMEPAGE UPDATE -------------------- */

function updateHomepage() {

    checkAchievements();

    const completedLessons = document.getElementById(
        "completedLessons"
    );

    const earnedBadges = document.getElementById(
        "earnedBadges"
    );

    const learningLevel = document.getElementById(
        "learningLevel"
    );

    if (completedLessons) {
        completedLessons.textContent =
            studentProgress.completedLessons.length;
    }

    if (earnedBadges) {
        earnedBadges.textContent =
            studentProgress.achievements.length;
    }

    if (learningLevel) {
        learningLevel.textContent = getLearningLevel();
    }

}

/* -------------------- NOTIFICATION -------------------- */

function showAchievementNotification(name) {

    const existing = document.querySelector(
        ".achievement-notification"
    );

    if (existing) {
        existing.remove();
    }

    const notification = document.createElement("div");

    notification.className = "achievement-notification";

    notification.innerHTML = `
        <span class="achievement-icon">✦</span>
        <div>
            <strong>புதிய சாதனை!</strong>
            <p>${escapeHTML(name)}</p>
        </div>
    `;

    Object.assign(notification.style, {
        position: "fixed",
        bottom: "25px",
        right: "25px",
        zIndex: "9999",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "17px 23px",
        maxWidth: "330px",
        color: "#f1e5cd",
        background: "#291b10",
        border: "1px solid #d9ad57",
        boxShadow: "0 12px 40px rgba(0,0,0,.45)",
        animation: "contentReveal .5s ease"
    });

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 4500);
}

/* -------------------- SAFE TEXT -------------------- */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

/* -------------------- MOBILE NAVIGATION -------------------- */

function initializeNavigation() {

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (!menuToggle || !mainNav) {
        return;
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("click", event => {

        if (
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            mainNav.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });
}

/* -------------------- SMOOTH SCROLL -------------------- */

function initializeSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });
}

/* -------------------- CURRENT YEAR -------------------- */

function initializeFooter() {

    const footerYear = document.querySelector(
        "[data-current-year]"
    );

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
}

/* -------------------- INITIALIZATION -------------------- */

function initializeGurukulam() {

    initializeNavigation();
    initializeSmoothScroll();
    initializeFooter();

    updateHomepage();
    saveProgress();

    console.log(
        "குருகுலம் — கற்றல் தளம் வெற்றிகரமாகத் தொடங்கப்பட்டது."
    );

}

/* -------------------- START APPLICATION -------------------- */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeGurukulam
    );

} else {

    initializeGurukulam();

}
