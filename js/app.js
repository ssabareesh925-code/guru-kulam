
/* ============================================================
   GURUKULAM — குருகுலம்
   Unified Learning & Academic Progress Engine
   Version 2.0 | 2026

   Designed & Developed by Sabarish P
   B.Tech Information Technology

   FEATURES
   01. Unified progress database
   02. Lesson completion tracking
   03. Quiz and assessment tracking
   04. XP and learning levels
   05. Achievement and milestone system
   06. Homepage dashboard synchronization
   07. Cross-page and cross-tab synchronization
   08. Premium gold notification system
   09. Responsive navigation
   10. Safe LocalStorage management
   ============================================================ */

"use strict";

/* ============================================================
   01. APPLICATION CONFIGURATION
   ============================================================ */

const GURUKULAM = Object.freeze({
    storageKey: "gurukulam_student_progress",
    eventName: "gurukulam:progress-updated",

    totalUnits: 10,
    totalLessons: 30,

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
    ],

    rewards: {
        lesson: 20,
        quizMaximum: 100
    }
});


/* ============================================================
   02. DEFAULT PROGRESS DATABASE
   ============================================================ */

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


/* ============================================================
   03. DATA VALIDATION & STORAGE
   ============================================================ */

function normalizeProgress(data) {
    const defaults = getDefaultProgress();

    if (!data || typeof data !== "object") {
        return defaults;
    }

    return {
        ...defaults,
        ...data,

        completedLessons: Array.isArray(data.completedLessons)
            ? [...new Set(data.completedLessons.filter(
                item => typeof item === "string"
            ))]
            : [],

        completedQuizzes: Array.isArray(data.completedQuizzes)
            ? [...new Set(data.completedQuizzes.filter(
                item => typeof item === "string"
            ))]
            : [],

        completedAssessments: Array.isArray(data.completedAssessments)
            ? [...new Set(data.completedAssessments.filter(
                item => typeof item === "string"
            ))]
            : [],

        achievements: Array.isArray(data.achievements)
            ? data.achievements.filter(
                item => item && typeof item === "object" &&
                    typeof item.id === "string"
            )
            : [],

        totalXP: Math.max(0, Number(data.totalXP) || 0),

        startedAt:
            typeof data.startedAt === "string"
                ? data.startedAt
                : defaults.startedAt,

        lastVisited:
            typeof data.lastVisited === "string"
                ? data.lastVisited
                : null
    };
}


function loadProgress() {
    try {
        const saved = localStorage.getItem(GURUKULAM.storageKey);

        if (!saved) {
            return getDefaultProgress();
        }

        return normalizeProgress(JSON.parse(saved));

    } catch (error) {
        console.error(
            "GURUKULAM: Unable to load progress.",
            error
        );

        return getDefaultProgress();
    }
}


let studentProgress = loadProgress();


function cloneProgress(data) {
    return JSON.parse(JSON.stringify(data));
}


function saveProgress() {
    try {
        studentProgress.lastVisited = new Date().toISOString();

        localStorage.setItem(
            GURUKULAM.storageKey,
            JSON.stringify(studentProgress)
        );

        return true;

    } catch (error) {
        console.error(
            "GURUKULAM: Unable to save progress.",
            error
        );

        return false;
    }
}


/* ============================================================
   04. LEARNING LEVEL ENGINE
   ============================================================ */

function getLearningLevel() {
    const activity =
        studentProgress.completedLessons.length +
        studentProgress.completedQuizzes.length +
        studentProgress.completedAssessments.length;

    if (activity >= 50) return "அறிவின் வல்லுநர்";
    if (activity >= 30) return "அறிவுச் செல்வர்";
    if (activity >= 20) return "முன்னேறியவர்";
    if (activity >= 10) return "ஆர்வமிக்கவர்";
    if (activity >= 1) return "கற்றல் பயணி";

    return "தொடக்கம்";
}


function getLevelDetails() {
    const activity =
        studentProgress.completedLessons.length +
        studentProgress.completedQuizzes.length +
        studentProgress.completedAssessments.length;

    let level = 1;
    let title = "தொடக்கம்";

    if (activity >= 50) {
        level = 6;
        title = "அறிவின் வல்லுநர்";
    } else if (activity >= 30) {
        level = 5;
        title = "அறிவுச் செல்வர்";
    } else if (activity >= 20) {
        level = 4;
        title = "முன்னேறியவர்";
    } else if (activity >= 10) {
        level = 3;
        title = "ஆர்வமிக்கவர்";
    } else if (activity >= 1) {
        level = 2;
        title = "கற்றல் பயணி";
    }

    return {
        level,
        title,
        activity
    };
}


/* ============================================================
   05. ACHIEVEMENT DEFINITIONS
   ============================================================ */

const achievementDefinitions = [
    {
        id: "first_lesson",
        name: "முதல் அடியெடுத்து வைத்தவர்",
        description: "முதல் பாடத்தை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedLessons.length >= 1
    },

    {
        id: "five_lessons",
        name: "அறிவுப் பயணி",
        description: "ஐந்து பாடங்களை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedLessons.length >= 5
    },

    {
        id: "ten_lessons",
        name: "அறிவின் ஆர்வலர்",
        description: "பத்து பாடங்களை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedLessons.length >= 10
    },

    {
        id: "twenty_lessons",
        name: "தமிழறிவின் தேடலாளர்",
        description: "இருபது பாடங்களை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedLessons.length >= 20
    },

    {
        id: "thirty_lessons",
        name: "தமிழறிவின் சாதனையாளர்",
        description: "முப்பது பாடங்களையும் நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedLessons.length >=
            GURUKULAM.totalLessons
    },

    {
        id: "first_quiz",
        name: "வினா வென்றவர்",
        description: "முதல் வினாடி வினாவை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedQuizzes.length >= 1
    },

    {
        id: "five_quizzes",
        name: "திறன் வளர்ப்பவர்",
        description: "ஐந்து வினாடி வினாக்களை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedQuizzes.length >= 5
    },

    {
        id: "first_assessment",
        name: "தேர்வாளர்",
        description: "முதல் மதிப்பீட்டை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedAssessments.length >= 1
    },

    {
        id: "five_assessments",
        name: "மதிப்பீட்டுச் சாதனையாளர்",
        description: "ஐந்து மதிப்பீடுகளை நிறைவு செய்தல்",
        condition: () =>
            studentProgress.completedAssessments.length >= 5
    }
];


/* ============================================================
   06. ACHIEVEMENT NOTIFICATION STYLING
   ============================================================ */

function injectGurukulamStyles() {
    if (document.getElementById("gurukulam-runtime-styles")) {
        return;
    }

    const style = document.createElement("style");

    style.id = "gurukulam-runtime-styles";

    style.textContent = `
        .achievement-notification {
            position: fixed;
            right: 26px;
            bottom: 26px;
            z-index: 99999;

            display: flex;
            align-items: center;
            gap: 16px;

            width: min(360px, calc(100vw - 36px));
            padding: 19px 21px;

            color: #f5ead4;
            background:
                linear-gradient(
                    135deg,
                    rgba(38, 29, 18, .98),
                    rgba(17, 20, 22, .98)
                );

            border: 1px solid rgba(211, 171, 91, .75);
            border-radius: 15px;

            box-shadow:
                0 15px 50px rgba(0, 0, 0, .42),
                inset 0 1px 0 rgba(255, 255, 255, .06);

            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);

            animation: gurukulamNotificationIn .45s ease both;
        }

        .achievement-notification .achievement-icon {
            display: grid;
            place-items: center;

            flex-shrink: 0;
            width: 45px;
            height: 45px;

            color: #241a0d;
            background: linear-gradient(
                145deg,
                #f3d38d,
                #c69a45
            );

            border-radius: 50%;
            font-size: 23px;

            box-shadow: 0 0 22px rgba(218, 174, 91, .22);
        }

        .achievement-notification strong {
            display: block;
            margin-bottom: 5px;

            color: #e9c77e;
            font-size: 13px;
            letter-spacing: 1.1px;
        }

        .achievement-notification p {
            margin: 0;
            color: #f4eadb;
            font-size: 14px;
            line-height: 1.6;
        }

        .achievement-notification .notification-close {
            margin-left: auto;
            align-self: flex-start;

            border: 0;
            background: transparent;
            color: #c9bda8;

            font-size: 19px;
            cursor: pointer;
        }

        @keyframes gurukulamNotificationIn {
            from {
                opacity: 0;
                transform: translateY(18px) scale(.97);
            }

            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @keyframes gurukulamNotificationOut {
            to {
                opacity: 0;
                transform: translateY(12px);
            }
        }

        @media (max-width: 600px) {
            .achievement-notification {
                right: 14px;
                bottom: 14px;
                width: calc(100vw - 28px);
            }
        }
    `;

    document.head.appendChild(style);
}


let notificationTimer = null;


function showAchievementNotification(name) {
    injectGurukulamStyles();

    const existing = document.querySelector(
        ".achievement-notification"
    );

    if (existing) {
        existing.remove();
    }

    if (notificationTimer) {
        clearTimeout(notificationTimer);
    }

    const notification = document.createElement("div");

    notification.className = "achievement-notification";

    const icon = document.createElement("span");
    icon.className = "achievement-icon";
    icon.textContent = "✦";

    const content = document.createElement("div");

    const heading = document.createElement("strong");
    heading.textContent = "புதிய சாதனை திறக்கப்பட்டது!";

    const description = document.createElement("p");
    description.textContent = name;

    content.append(heading, description);

    const closeButton = document.createElement("button");
    closeButton.className = "notification-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close notification");
    closeButton.textContent = "×";

    closeButton.addEventListener("click", () => {
        notification.remove();
    });

    notification.append(icon, content, closeButton);

    document.body.appendChild(notification);

    notificationTimer = setTimeout(() => {
        if (notification.isConnected) {
            notification.style.animation =
                "gurukulamNotificationOut .3s ease forwards";

            setTimeout(() => notification.remove(), 300);
        }
    }, 4500);
}


/* ============================================================
   07. ACHIEVEMENT CHECKING ENGINE
   ============================================================ */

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
                description: achievement.description,
                unlockedAt: new Date().toISOString()
            });

            changed = true;

            showAchievementNotification(achievement.name);
        }
    });

    return changed;
}


/* ============================================================
   08. PROGRESS EVENT SYSTEM
   ============================================================ */

function dispatchProgressUpdate(action) {
    const details = {
        action,
        progress: cloneProgress(studentProgress),
        stats: getStats()
    };

    try {
        window.dispatchEvent(
            new CustomEvent(GURUKULAM.eventName, {
                detail: details
            })
        );
    } catch (error) {
        console.warn(
            "GURUKULAM: Progress event could not be dispatched.",
            error
        );
    }
}


function commitProgress(action) {
    checkAchievements();

    const saved = saveProgress();

    updateHomepage();

    dispatchProgressUpdate(action);

    return saved;
}


/* ============================================================
   09. STATISTICS ENGINE
   ============================================================ */

function getStats() {
    const lessons = studentProgress.completedLessons.length;
    const quizzes = studentProgress.completedQuizzes.length;
    const assessments = studentProgress.completedAssessments.length;

    const activity = lessons + quizzes + assessments;

    const percentage = Math.min(
        100,
        Math.round((lessons / GURUKULAM.totalLessons) * 100)
    );

    return {
        lessons,
        quizzes,
        assessments,

        achievements: studentProgress.achievements.length,

        totalXP: studentProgress.totalXP,

        activity,

        percentage,

        learningLevel: getLearningLevel(),

        level: getLevelDetails()
    };
}


/* ============================================================
   10. UNIFIED LEARNING PROGRESS API
   ============================================================ */

const LearningProgress = {

    /* Return a safe copy of the saved database */

    getData() {
        return cloneProgress(studentProgress);
    },


    /* Return all dashboard statistics */

    getStats() {
        return getStats();
    },


    /* Return the current learning level */

    getLevel() {
        return getLevelDetails();
    },


    /* Complete a lesson */

    completeLesson(lessonId) {
        if (
            typeof lessonId !== "string" ||
            !lessonId.trim()
        ) {
            return false;
        }

        lessonId = lessonId.trim();

        if (studentProgress.completedLessons.includes(lessonId)) {
            return false;
        }

        studentProgress.completedLessons.push(lessonId);

        studentProgress.totalXP += GURUKULAM.rewards.lesson;

        commitProgress("lesson_completed");

        return true;
    },


    /* Record a quiz completion */

    completeQuiz(quizId, score = 0) {
        if (
            typeof quizId !== "string" ||
            !quizId.trim()
        ) {
            return false;
        }

        quizId = quizId.trim();

        if (studentProgress.completedQuizzes.includes(quizId)) {
            return false;
        }

        const points = Math.max(
            0,
            Math.min(
                GURUKULAM.rewards.quizMaximum,
                Number(score) || 0
            )
        );

        studentProgress.completedQuizzes.push(quizId);

        studentProgress.totalXP += points;

        commitProgress("quiz_completed");

        return true;
    },


    /* Record an assessment completion */

    completeAssessment(assessmentId, score = 0) {
        if (
            typeof assessmentId !== "string" ||
            !assessmentId.trim()
        ) {
            return false;
        }

        assessmentId = assessmentId.trim();

        if (
            studentProgress.completedAssessments.includes(
                assessmentId
            )
        ) {
            return false;
        }

        const points = Math.max(
            0,
            Number(score) || 0
        );

        studentProgress.completedAssessments.push(assessmentId);

        studentProgress.totalXP += points;

        commitProgress("assessment_completed");

        return true;
    },


    /* Convenient backward-compatible aliases */

    markLessonComplete(lessonId) {
        return this.completeLesson(lessonId);
    },

    recordQuiz(quizId, score) {
        return this.completeQuiz(quizId, score);
    },

    recordAssessment(assessmentId, score) {
        return this.completeAssessment(assessmentId, score);
    },


    /* Individual progress counts */

    getLessonCount() {
        return studentProgress.completedLessons.length;
    },

    getQuizCount() {
        return studentProgress.completedQuizzes.length;
    },

    getAssessmentCount() {
        return studentProgress.completedAssessments.length;
    },

    getAchievementCount() {
        return studentProgress.achievements.length;
    },


    /* XP */

    getXP() {
        return studentProgress.totalXP;
    },


    /* Check completion status */

    isLessonCompleted(lessonId) {
        return studentProgress.completedLessons.includes(lessonId);
    },

    isQuizCompleted(quizId) {
        return studentProgress.completedQuizzes.includes(quizId);
    },

    isAssessmentCompleted(assessmentId) {
        return studentProgress.completedAssessments.includes(
            assessmentId
        );
    },


    /* Refresh dashboard manually */

    refresh() {
        updateHomepage();
        return getStats();
    },


    /* Reset all progress */

    reset() {
        studentProgress = getDefaultProgress();

        commitProgress("progress_reset");

        return true;
    }
};


/* Expose the shared API */

window.GurukulamProgress = LearningProgress;


/* ============================================================
   11. HOMEPAGE DASHBOARD SYNCHRONIZATION
   ============================================================ */

function setTextContent(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = String(value);
    }
}


function updateProgressBar(percentage) {
    const progressElements = document.querySelectorAll(
        "#overallProgress, [data-progress-bar]"
    );

    progressElements.forEach(element => {
        if (
            element instanceof HTMLProgressElement
        ) {
            element.value = percentage;
            return;
        }

        if (
            element.tagName === "INPUT" ||
            element.tagName === "OUTPUT"
        ) {
            element.value = percentage;
            return;
        }

        element.style.width = percentage + "%";
        element.setAttribute("aria-valuenow", percentage);
    });

    document.querySelectorAll("[data-progress-percent]")
        .forEach(element => {
            element.textContent = percentage + "%";
        });
}


function updateHomepage() {
    const stats = getStats();

    setTextContent(
        "completedLessons",
        stats.lessons
    );

    setTextContent(
        "completedQuizzes",
        stats.quizzes
    );

    setTextContent(
        "completedAssessments",
        stats.assessments
    );

    setTextContent(
        "earnedBadges",
        stats.achievements
    );

    setTextContent(
        "learningLevel",
        stats.learningLevel
    );

    setTextContent(
        "totalXP",
        stats.totalXP
    );

    setTextContent(
        "overallProgress",
        stats.percentage
    );

    setTextContent(
        "progressCaption",
        `${stats.lessons} / ${GURUKULAM.totalLessons} பாடங்கள் நிறைவு`
    );

    updateProgressBar(stats.percentage);

    /* Generic data-attribute support */

    document.querySelectorAll("[data-gurukulam-stat]")
        .forEach(element => {
            const key = element.dataset.gurukulamStat;

            if (Object.prototype.hasOwnProperty.call(stats, key)) {
                element.textContent = String(stats[key]);
            }
        });

    /* Achievement count and learning-level support */

    document.querySelectorAll("[data-learning-level]")
        .forEach(element => {
            element.textContent = stats.learningLevel;
        });

    document.querySelectorAll("[data-total-xp]")
        .forEach(element => {
            element.textContent = stats.totalXP;
        });

    document.querySelectorAll("[data-completed-lessons]")
        .forEach(element => {
            element.textContent = stats.lessons;
        });

    document.querySelectorAll("[data-achievement-count]")
        .forEach(element => {
            element.textContent = stats.achievements;
        });
}


/* ============================================================
   12. CROSS-TAB SYNCHRONIZATION
   ============================================================ */

window.addEventListener("storage", event => {
    if (event.key !== GURUKULAM.storageKey) {
        return;
    }

    if (!event.newValue) {
        studentProgress = getDefaultProgress();
    } else {
        try {
            studentProgress = normalizeProgress(
                JSON.parse(event.newValue)
            );
        } catch (error) {
            console.error(
                "GURUKULAM: External progress update was invalid.",
                error
            );

            return;
        }
    }

    updateHomepage();

    dispatchProgressUpdate("external_update");
});


/* ============================================================
   13. RESPONSIVE NAVIGATION
   ============================================================ */

function initializeNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (!menuToggle || !mainNav) {
        return;
    }

    if (menuToggle.dataset.gurukulamInitialized === "true") {
        return;
    }

    menuToggle.dataset.gurukulamInitialized = "true";

    function closeMenu() {
        mainNav.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.addEventListener("click", event => {
        event.stopPropagation();

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}


/* ============================================================
   14. SMOOTH SCROLL
   ============================================================ */

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        if (link.dataset.gurukulamScrollInitialized === "true") {
            return;
        }

        link.dataset.gurukulamScrollInitialized = "true";

        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            let target;

            try {
                target = document.querySelector(targetId);
            } catch (error) {
                return;
            }

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });
}


/* ============================================================
   15. FOOTER YEAR
   ============================================================ */

function initializeFooter() {
    document.querySelectorAll("[data-current-year]")
        .forEach(element => {
            element.textContent = new Date().getFullYear();
        });
}


/* ============================================================
   16. VISIT TRACKING
   ============================================================ */

function initializeVisitTracking() {
    if (!studentProgress.startedAt) {
        studentProgress.startedAt = new Date().toISOString();
    }

    studentProgress.lastVisited = new Date().toISOString();

    try {
        localStorage.setItem(
            GURUKULAM.storageKey,
            JSON.stringify(studentProgress)
        );
    } catch (error) {
        console.warn(
            "GURUKULAM: Visit timestamp could not be saved.",
            error
        );
    }
}


/* ============================================================
   17. APPLICATION INITIALIZATION
   ============================================================ */

let gurukulamInitialized = false;


function initializeGurukulam() {
    if (gurukulamInitialized) {
        return;
    }

    gurukulamInitialized = true;

    injectGurukulamStyles();

    initializeNavigation();

    initializeSmoothScroll();

    initializeFooter();

    initializeVisitTracking();

    updateHomepage();

    console.log(
        "GURUKULAM — குருகுலம் successfully initialized."
    );

    console.log(
        "Learning Progress API:",
        window.GurukulamProgress
    );
}


/* ============================================================
   18. START APPLICATION
   ============================================================ */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeGurukulam,
        { once: true }
    );
} else {
    initializeGurukulam();
}

/* ============================================================
   END OF GURUKULAM APPLICATION ENGINE
   ============================================================ */
