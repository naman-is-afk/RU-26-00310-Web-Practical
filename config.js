(function (global) {
  "use strict";

  const SITE_CONFIG = {
    "rollNumber": "RU-26-00310",
    "githubUsername": "naman-is-afk",
    "studentName": "Naman Mahore",
    "profileBio": "I am Naman Mahore, a motivated B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I am interested in programming, Python, artificial intelligence, machine learning, and web development. I enjoy learning new technologies, improving my problem-solving abilities, and building practical projects that address real-world challenges.",
    "qualifications": [
      "B.Tech in Computer Science and Engineering (AI/ML), Rungta International Skills University (Session 2026 - 2027, 2026 - 2030)",
      "Class 12, Government Higher Secondary School, Chandan Gaon, Chhindwara (Madhya Pradesh State Open School Education Board, Bhopal) (2025)",
      "Class 10, Sanskar Bhumi English Medium School, Aamgaon(Tap), Chhindwara (Board of Secondary Education, Madhya Pradesh, Bhopal) (2023)"
    ],
    "courseName": "B.Tech in Computer Science and Engineering (AI/ML)",
    "semester": "1st",
    "academicSession": "2026 - 2027",
    "universityName": "Rungta International Skills University",
    "city": "Bhilai, Chhattisgarh",
    "email": "naman.mahore.naman@rungta.org",
    "phone": "+91 91315 76013",
    "studentPhotoPath": "C:/Users/asus/OneDrive/Pictures/naman/naman/assets/naman.jpeg",
    "studentPhotoAlt": "Portrait of Naman Mahore",
    "eventName": "College Technical and Innovation Activities",
    "eventDescription": "Explore technical events, coding competitions, hackathons, workshops, seminars, cultural activities, sports events, and innovation exhibitions.",
    "eventCategories": [
      "Technical Events",
      "Coding Competitions and Hackathons",
      "Innovation and Project Exhibitions"
    ],
    "skills": [
      "Python Programming",
      "HTML & CSS",
      "Basic JavaScript",
      "Problem Solving"
    ],
    "githubUrl": "https://github.com/naman-is-afk",
    "linkedinUrl": null
  };

  function getConfigValue(path) {
    return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), SITE_CONFIG);
  }

  function isBlank(val) {
    return val === undefined || val === null || String(val).trim() === "";
  }

  function applySiteConfig(doc) {
    const root = doc || (typeof document !== "undefined" ? document : null);
    if (!root) return;

    // Remove optional fields completely when null or empty.
    root.querySelectorAll("[data-cfg-field]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-field"));
      if (isBlank(val)) el.remove();
    });

    root.querySelectorAll("[data-cfg]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg"));
      if (!isBlank(val)) el.textContent = String(val);
    });

    root.querySelectorAll("[data-cfg-src]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-src"));
      if (!isBlank(val) && !/^TODO_CHANGE_/i.test(String(val))) {
        el.setAttribute("src", String(val));
      }
    });

    root.querySelectorAll("[data-cfg-alt]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-alt"));
      if (!isBlank(val)) el.setAttribute("alt", String(val));
    });

    root.querySelectorAll("[data-cfg-href]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-href"));
      if (!isBlank(val) && /^https?:\/\//i.test(String(val))) {
        el.setAttribute("href", String(val));
      } else {
        el.removeAttribute("href");
      }
    });
  }

  global.SITE_CONFIG = SITE_CONFIG;
  global.applySiteConfig = applySiteConfig;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => applySiteConfig(document));
    } else {
      applySiteConfig(document);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SITE_CONFIG, getConfigValue, applySiteConfig };
  }
})(typeof window !== "undefined" ? window : globalThis);
