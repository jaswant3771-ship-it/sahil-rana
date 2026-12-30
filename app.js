const GBP_TO_INR = 106; // Approximate conversion rate for display

const UNIVERSITIES = [
  {
    id: "uwl",
    code: "UWL",
    featured: true,
    name: "University of West London",
    city: "London (Ealing & Brentford)",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 17250,
    ieltsWaiver: true,
    entryNote: "Approx. UG £16,250–£17,285/yr, PG £17,250–£19,785/yr. Typically 55–60% in Indian degree / 60% in 12th; flexible English options.",
    courses: ["MSc Digital Marketing", "MBA", "MSc Computer Science", "MSc Health & Social Care"],
    highlight: "Career-focused West London university with strong industry links and easy access to central London."
  },
  {
    id: "leicester",
    code: "Leicester",
    featured: true,
    name: "University of Leicester",
    city: "Leicester",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January"],
    tuitionGBP: 22200,
    ieltsWaiver: false,
    entryNote: "Approx. UG £22,200–£26,550/yr, PG £21,400–£24,250/yr. Typically 60%+ in Indian Bachelor's / 75%+ in 12th; IELTS 6.5 typical.",
    courses: ["MSc Data Analysis for Business Intelligence", "MSc Engineering", "MSc Finance", "LLM International Commercial Law"],
    highlight: "Research-led UK university in a vibrant, student-friendly city with competitive living costs."
  },
  {
    id: "aru",
    code: "ARU",
    featured: true,
    name: "Anglia Ruskin University (ARU)",
    city: "Cambridge, Chelmsford & London",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 17500,
    ieltsWaiver: true,
    entryNote: "Approx. from £17,500/yr UG and £17,500–£21,200/yr PG. Accessible entry criteria with scholarships & waiver pathways.",
    courses: ["MSc International Business", "MBA", "MSc Computer Science", "MSc Public Health"],
    highlight: "Multiple UK campus options including Cambridge and London, with 3 intakes and practical courses."
  },
  {
    id: "hsu",
    code: "HSU",
    featured: true,
    name: "Health Sciences University (HSU)",
    city: "Bournemouth & Central London",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Health", "Business"],
    intakes: ["September", "January"],
    tuitionGBP: 16500,
    ieltsWaiver: true,
    entryNote: "Approx. UG £14,000–£17,500/yr, PG £15,000–£18,500/yr. Formerly AECC University College; installment options available.",
    courses: ["MSc Healthcare Management", "MSc Physiotherapy", "MSc Sport & Exercise Psychology", "BSc Radiography / Health Sciences"],
    highlight: "Specialist UK health sciences university with dedicated clinical facilities in Bournemouth and Central London."
  },
  {
    id: "hertfordshire",
    name: "University of Hertfordshire",
    city: "Hatfield (Near London)",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 15900,
    ieltsWaiver: true,
    entryNote: "55–60% in Indian Bachelor's / 60% in 12th; IELTS 6.0–6.5 or waiver options.",
    courses: ["MSc Data Science & Analytics", "MSc International Business", "BEng Mechanical Engineering", "MSc Cyber Security"],
    highlight: "Very popular with Indian students for affordability and 25-minute train link to London."
  },
  {
    id: "coventry",
    name: "Coventry University",
    city: "Coventry & London",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 18600,
    ieltsWaiver: true,
    entryNote: "60%+ in Bachelor's / 60–65% in 12th; strong career-focused programs & waiver pathways.",
    courses: ["MBA Global Business", "MSc Engineering Project Management", "MSc Computer Science", "MSc Public Health"],
    highlight: "Hands-on teaching, multiple intakes per year, and a dedicated London campus option."
  },
  {
    id: "greenwich",
    name: "University of Greenwich",
    city: "London",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January"],
    tuitionGBP: 17500,
    ieltsWaiver: true,
    entryNote: "55–60% in Bachelor's (varies by program); IELTS waiver possible with 70%+ in Class 12 English.",
    courses: ["MSc Data Science", "MSc Construction Project Management", "MA International Business", "BSc Computer Science"],
    highlight: "Iconic London campus with competitive tuition fees compared to central London universities."
  },
  {
    id: "birmingham",
    name: "University of Birmingham",
    city: "Birmingham",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 26500,
    ieltsWaiver: false,
    entryNote: "60–75%+ in recognized Indian degree / 80%+ in 12th; IELTS 6.5–7.0 typically required.",
    courses: ["MSc Computer Science", "MSc International Business", "MSc Electrical & Electronic Engineering", "LLM International Law"],
    highlight: "Top-tier Russell Group university with strong global reputation and graduate employability."
  },
  {
    id: "leeds",
    name: "University of Leeds",
    city: "Leeds",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 27000,
    ieltsWaiver: false,
    entryNote: "60–70%+ in Indian Bachelor's depending on institution tier; IELTS 6.5 (no band under 6.0).",
    courses: ["MSc Data Science & Analytics", "MSc Embedded Systems Engineering", "MSc Management", "MSc Public Health"],
    highlight: "Vibrant student city in northern England with lower living costs than London."
  },
  {
    id: "manchester",
    name: "University of Manchester",
    city: "Manchester",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 31000,
    ieltsWaiver: false,
    entryNote: "Strong academic profile (typically 65–75%+); competitive selection for STEM & Business.",
    courses: ["MSc Electrical Power Systems", "MSc Business Analytics", "MSc Artificial Intelligence", "MSc Biotechnology"],
    highlight: "World-renowned Russell Group university with a large Indian student community."
  },
  {
    id: "sheffield",
    name: "University of Sheffield",
    city: "Sheffield",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 25500,
    ieltsWaiver: false,
    entryNote: "60–65%+ in Indian Bachelor's / 75–80%+ in 12th; IELTS 6.5 overall typically required.",
    courses: ["MSc Control & Systems Engineering", "MSc Data Science", "MSc Finance", "BEng Electrical Engineering"],
    highlight: "One of the most affordable major UK cities paired with a top-ranked Engineering faculty."
  },
  {
    id: "portsmouth",
    name: "University of Portsmouth",
    city: "Portsmouth",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Law"],
    intakes: ["September", "January"],
    tuitionGBP: 17200,
    ieltsWaiver: true,
    entryNote: "55–60% in Indian Bachelor's; flexible entry for Engineering & Computing applicants.",
    courses: ["MSc Electronic & Electrical Engineering", "MSc Project Management", "MSc Cyber Security", "BA Business & Management"],
    highlight: "Coastal university town with manageable living costs and strong practical labs."
  },
  {
    id: "teesside",
    name: "Teesside University",
    city: "Middlesbrough",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 15000,
    ieltsWaiver: true,
    entryNote: "50–55%+ in Indian Bachelor's; wide range of affordable Master's with placement-year options.",
    courses: ["MSc Electrical Power & Energy Systems", "MSc Applied Data Science", "MBA", "MSc Health Sciences"],
    highlight: "Budget-friendly tuition and one of the lowest student living costs in the UK."
  },
  {
    id: "uel",
    name: "University of East London",
    city: "London",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 15560,
    ieltsWaiver: true,
    entryNote: "50–55%+ in Bachelor's / 55–60% in 12th; multiple intakes and scholarship awards.",
    courses: ["MSc Computer Science", "MSc Finance & Risk", "MSc Engineering Management", "MSc Public Health"],
    highlight: "Accessible East London location with budget-friendly fees and career support."
  },
  {
    id: "northumbria",
    name: "Northumbria University",
    city: "Newcastle upon Tyne",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 19350,
    ieltsWaiver: true,
    entryNote: "55–60% in Indian Bachelor's; offers 2-year Advanced Practice Master's tracks.",
    courses: ["MSc Electrical Power Engineering", "MSc Business with Financial Management", "MSc Data Science", "LLM Commercial Law"],
    highlight: "Great balance of affordability, Newcastle student life, and advanced practice options."
  },
  {
    id: "aston",
    name: "Aston University",
    city: "Birmingham",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health"],
    intakes: ["September", "January"],
    tuitionGBP: 21500,
    ieltsWaiver: true,
    entryNote: "55–60% in Bachelor's; strong focus on placements and graduate employment.",
    courses: ["MSc Supply Chain Management", "MSc Smart Electrical Networks", "MSc Business Analytics", "MSc Data Science"],
    highlight: "Central Birmingham campus known for industry links and career-ready degrees."
  }
];

const SHORTLIST_KEY = "sahilrana_uk_shortlist_v1";

const state = {
  search: "",
  level: "all",
  subject: "all",
  intake: "all",
  budget: "all",
  featuredOnly: false,
  russellOnly: false,
  waiverOnly: false,
  shortlist: loadShortlist()
};

function loadShortlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(SHORTLIST_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveShortlist() {
  localStorage.setItem(SHORTLIST_KEY, JSON.stringify(state.shortlist));
}

function formatGBP(amount) {
  return `£${amount.toLocaleString("en-GB")}`;
}

function formatINRLakhs(gbp) {
  const lakhs = (gbp * GBP_TO_INR) / 100000;
  return `~₹${lakhs.toFixed(1)}L`;
}

function matchesBudget(tuition, budget) {
  if (budget === "low") return tuition < 16000;
  if (budget === "mid") return tuition >= 16000 && tuition <= 24000;
  if (budget === "high") return tuition > 24000;
  return true;
}

function getFilteredUniversities() {
  const q = state.search.trim().toLowerCase();
  return UNIVERSITIES.filter((u) => {
    if (state.level !== "all" && !u.levels.includes(state.level)) return false;
    if (state.subject !== "all" && !u.subjects.includes(state.subject)) return false;
    if (state.intake !== "all" && !u.intakes.includes(state.intake)) return false;
    if (!matchesBudget(u.tuitionGBP, state.budget)) return false;
    if (state.featuredOnly && !u.featured) return false;
    if (state.russellOnly && !u.russell) return false;
    if (state.waiverOnly && !u.ieltsWaiver) return false;

    if (q) {
      const haystack = [
        u.name,
        u.code || "",
        u.city,
        u.highlight,
        ...u.courses,
        ...u.subjects
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

// DOM refs
const featuredGrid = document.getElementById("featuredGrid");
const uniGrid = document.getElementById("uniGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const shortlistCount = document.getElementById("shortlistCount");
const drawerCount = document.getElementById("drawerCount");
const shortlistBody = document.getElementById("shortlistBody");

const searchInput = document.getElementById("searchInput");
const levelFilter = document.getElementById("levelFilter");
const subjectFilter = document.getElementById("subjectFilter");
const intakeFilter = document.getElementById("intakeFilter");
const budgetFilter = document.getElementById("budgetFilter");
const featuredOnly = document.getElementById("featuredOnly");
const russellOnly = document.getElementById("russellOnly");
const waiverOnly = document.getElementById("waiverOnly");

function renderFeatured() {
  const featured = UNIVERSITIES.filter((u) => u.featured);
  featuredGrid.innerHTML = featured.map((u) => {
    const saved = state.shortlist.includes(u.id);
    return `
      <article class="featured-card">
        <span class="uni-code">&#9733; ${u.code}</span>
        <h3>${u.name}</h3>
        <p class="uni-city">${u.city}</p>
        <p class="uni-fee">From ~${formatGBP(u.tuitionGBP)}/yr (${formatINRLakhs(u.tuitionGBP)})</p>
        <p class="uni-highlight">${u.highlight}</p>
        <div class="uni-actions">
          <button type="button" class="btn btn-outline btn-sm" data-details="${u.id}">Details</button>
          <button type="button" class="btn btn-sm ${saved ? "btn-saved" : "btn-primary"}" data-shortlist="${u.id}">
            ${saved ? "&#10003; Saved" : "+ Shortlist"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function renderUniversities() {
  const list = getFilteredUniversities();
  resultCount.textContent = `Showing ${list.length} ${list.length === 1 ? "university" : "universities"}`;

  if (list.length === 0) {
    uniGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  uniGrid.innerHTML = list.map((u) => {
    const saved = state.shortlist.includes(u.id);
    return `
      <article class="uni-card ${u.featured ? "is-featured" : ""}">
        <div class="card-tags">
          ${u.featured ? '<span class="tag tag-featured">&#9733; Top Pick</span>' : ""}
          ${u.russell ? '<span class="tag tag-russell">Russell Group</span>' : (!u.featured ? '<span class="tag">Modern UK</span>' : "")}
          ${u.ieltsWaiver ? '<span class="tag tag-waiver">IELTS Waiver*</span>' : ""}
        </div>
        <h3>${u.name}</h3>
        <p class="uni-city">${u.city}</p>
        <div class="uni-meta">
          <div>
            <span>Approx. Tuition / yr</span>
            <strong>${formatGBP(u.tuitionGBP)} (${formatINRLakhs(u.tuitionGBP)})</strong>
          </div>
          <div>
            <span>Intakes</span>
            <strong>${u.intakes.join(", ")}</strong>
          </div>
        </div>
        <p class="uni-courses"><strong>Popular:</strong> ${u.courses.slice(0, 3).join(", ")}</p>
        <div class="uni-actions">
          <button type="button" class="btn btn-outline btn-sm" data-details="${u.id}">View Details</button>
          <button type="button" class="btn btn-sm ${saved ? "btn-saved" : "btn-primary"}" data-shortlist="${u.id}">
            ${saved ? "&#10003; Shortlisted" : "+ Shortlist"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function updateShortlistUI() {
  const count = state.shortlist.length;
  shortlistCount.textContent = count;
  drawerCount.textContent = count;

  if (count === 0) {
    shortlistBody.innerHTML = `<p class="card-muted">Your shortlist is empty. Click <strong>+ Shortlist</strong> on any university card to save it here.</p>`;
    return;
  }

  shortlistBody.innerHTML = state.shortlist.map((id) => {
    const u = UNIVERSITIES.find((item) => item.id === id);
    if (!u) return "";
    return `
      <div class="shortlist-item">
        <div>
          <h4>${u.name}</h4>
          <p>${u.city} &middot; ${formatGBP(u.tuitionGBP)}/yr</p>
        </div>
        <button type="button" class="remove-btn" data-remove="${u.id}">Remove</button>
      </div>
    `;
  }).join("");
}

function toggleShortlist(id) {
  if (state.shortlist.includes(id)) {
    state.shortlist = state.shortlist.filter((item) => item !== id);
  } else {
    state.shortlist.push(id);
  }
  saveShortlist();
  updateShortlistUI();
  renderFeatured();
  renderUniversities();
}

function resetFilters() {
  state.search = "";
  state.level = "all";
  state.subject = "all";
  state.intake = "all";
  state.budget = "all";
  state.featuredOnly = false;
  state.russellOnly = false;
  state.waiverOnly = false;

  searchInput.value = "";
  levelFilter.value = "all";
  subjectFilter.value = "all";
  intakeFilter.value = "all";
  budgetFilter.value = "all";
  featuredOnly.checked = false;
  russellOnly.checked = false;
  waiverOnly.checked = false;

  renderUniversities();
}

// Modal
const uniModal = document.getElementById("uniModal");
const modalBody = document.getElementById("modalBody");

function openModal(id) {
  const u = UNIVERSITIES.find((item) => item.id === id);
  if (!u) return;
  const saved = state.shortlist.includes(u.id);
  modalBody.innerHTML = `
    <div class="card-tags">
      ${u.featured ? '<span class="tag tag-featured">&#9733; Sahil Rana Top Pick</span>' : ""}
      ${u.russell ? '<span class="tag tag-russell">Russell Group</span>' : (!u.featured ? '<span class="tag">Modern UK</span>' : "")}
      ${u.ieltsWaiver ? '<span class="tag tag-waiver">IELTS Waiver Options*</span>' : ""}
    </div>
    <h2 id="modalTitle">${u.name}</h2>
    <p class="uni-city">${u.city}</p>
    <p style="font-size:0.94rem; color:#334155;">${u.highlight}</p>
    <div class="modal-grid">
      <div class="modal-stat">
        <span>Indicative Annual Tuition</span>
        <strong>${formatGBP(u.tuitionGBP)} (${formatINRLakhs(u.tuitionGBP)})</strong>
      </div>
      <div class="modal-stat">
        <span>Available Intakes</span>
        <strong>${u.intakes.join(", ")}</strong>
      </div>
      <div class="modal-stat">
        <span>Study Levels</span>
        <strong>${u.levels.join(", ")}</strong>
      </div>
      <div class="modal-stat">
        <span>Subject Areas</span>
        <strong>${u.subjects.join(", ")}</strong>
      </div>
    </div>
    <p style="font-size:0.9rem; margin-bottom:10px;"><strong>Typical Entry Criteria (India):</strong> ${u.entryNote}</p>
    <p style="font-size:0.9rem; margin-bottom:6px;"><strong>Popular Courses:</strong></p>
    <ul style="padding-left:18px; font-size:0.9rem; color:#475569; margin-bottom:18px;">
      ${u.courses.map((c) => `<li>${c}</li>`).join("")}
    </ul>
    <button type="button" class="btn btn-full ${saved ? "btn-saved" : "btn-primary"}" id="modalShortlistBtn">
      ${saved ? "&#10003; Shortlisted (Click to Remove)" : "+ Add to Shortlist"}
    </button>
  `;
  uniModal.classList.remove("hidden");

  document.getElementById("modalShortlistBtn").addEventListener("click", () => {
    toggleShortlist(u.id);
    openModal(u.id);
  });
}

function closeModal() {
  uniModal.classList.add("hidden");
}

// Drawer
const shortlistDrawer = document.getElementById("shortlistDrawer");

function openDrawer() {
  shortlistDrawer.classList.remove("hidden");
}

function closeDrawer() {
  shortlistDrawer.classList.add("hidden");
}

// Event Listeners
searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderUniversities();
});

levelFilter.addEventListener("change", (e) => {
  state.level = e.target.value;
  renderUniversities();
});

subjectFilter.addEventListener("change", (e) => {
  state.subject = e.target.value;
  renderUniversities();
});

intakeFilter.addEventListener("change", (e) => {
  state.intake = e.target.value;
  renderUniversities();
});

budgetFilter.addEventListener("change", (e) => {
  state.budget = e.target.value;
  renderUniversities();
});

featuredOnly.addEventListener("change", (e) => {
  state.featuredOnly = e.target.checked;
  renderUniversities();
});

russellOnly.addEventListener("change", (e) => {
  state.russellOnly = e.target.checked;
  renderUniversities();
});

waiverOnly.addEventListener("change", (e) => {
  state.waiverOnly = e.target.checked;
  renderUniversities();
});

document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);
document.getElementById("emptyResetBtn").addEventListener("click", resetFilters);

function handleCardClick(e) {
  const detailsBtn = e.target.closest("[data-details]");
  if (detailsBtn) {
    openModal(detailsBtn.dataset.details);
    return;
  }
  const shortlistBtn = e.target.closest("[data-shortlist]");
  if (shortlistBtn) {
    toggleShortlist(shortlistBtn.dataset.shortlist);
  }
}

featuredGrid.addEventListener("click", handleCardClick);
uniGrid.addEventListener("click", handleCardClick);

shortlistBody.addEventListener("click", (e) => {
  const removeBtn = e.target.closest("[data-remove]");
  if (removeBtn) {
    toggleShortlist(removeBtn.dataset.remove);
  }
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
uniModal.addEventListener("click", (e) => {
  if (e.target === uniModal) closeModal();
});

document.getElementById("openShortlistBtn").addEventListener("click", openDrawer);
document.getElementById("closeShortlistBtn").addEventListener("click", closeDrawer);
shortlistDrawer.addEventListener("click", (e) => {
  if (e.target === shortlistDrawer) closeDrawer();
});

document.getElementById("clearShortlistBtn").addEventListener("click", () => {
  state.shortlist = [];
  saveShortlist();
  updateShortlistUI();
  renderFeatured();
  renderUniversities();
});

document.getElementById("sendShortlistBtn").addEventListener("click", () => {
  const names = state.shortlist
    .map((id) => UNIVERSITIES.find((u) => u.id === id)?.name)
    .filter(Boolean);

  if (names.length > 0) {
    document.getElementById("stuShortlist").value = `Shortlisted universities: ${names.join(", ")}`;
  }
  closeDrawer();
  document.getElementById("counseling").scrollIntoView({ behavior: "smooth" });
});

// Quick Match Form
document.getElementById("quickMatchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.level = document.getElementById("quickLevel").value;
  state.subject = document.getElementById("quickSubject").value;
  state.budget = document.getElementById("quickBudget").value;

  levelFilter.value = state.level;
  subjectFilter.value = state.subject;
  budgetFilter.value = state.budget;

  renderUniversities();
  document.getElementById("finder").scrollIntoView({ behavior: "smooth" });
});

// Eligibility Checker
document.getElementById("eligibilityForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const qual = document.getElementById("eligQual").value;
  const pct = Number(document.getElementById("eligPercent").value);
  const ielts = document.getElementById("eligIelts").value;
  const resultBox = document.getElementById("eligResult");

  if (!pct || pct < 35 || pct > 100) {
    resultBox.innerHTML = `<p style="color:#b91c1c;">Please enter a valid percentage between 35 and 100.</p>`;
    return;
  }

  let heading = "";
  let message = "";
  let presetBudget = "all";
  let presetWaiver = false;

  if (pct >= 70 && (ielts === "7.0" || ielts === "6.5")) {
    heading = "Strong Match: Russell Group & Top Modern UK Universities";
    message = "Your profile is competitive for leading UK institutions including Birmingham, Leeds, Manchester, and Sheffield, as well as merit scholarships.";
  } else if (pct >= 58) {
    heading = "Great Match: Modern UK Universities & Select Russell Group Courses";
    message = "You are well positioned for Greenwich, Coventry, Northumbria, Aston, Hertfordshire, and Portsmouth. With IELTS 6.5+, select Russell Group courses may also be open.";
    presetWaiver = ielts === "none";
  } else {
    heading = "Recommended Match: Pathway / Foundation & Flexible-Entry Universities";
    message = qual === "diploma"
      ? "With a diploma, you can explore top-up Bachelor's degrees or Foundation pathways at universities like Teesside, UEL, and Hertfordshire."
      : "Consider Foundation/Pre-Master's pathways or flexible-entry modern universities like Teesside, UEL, and Hertfordshire—especially with strong work experience or SOP.";
    presetBudget = "low";
    presetWaiver = ielts === "none";
  }

  const waiverTip = ielts === "none"
    ? " Since you don't have IELTS yet, we highlighted waiver-friendly universities—your Class 12th English marks or an online test may qualify."
    : "";

  resultBox.innerHTML = `
    <h3>${heading}</h3>
    <p>${message}${waiverTip}</p>
    <button type="button" class="btn btn-primary btn-sm" id="applyEligFilterBtn">View Matching Universities</button>
  `;

  document.getElementById("applyEligFilterBtn").addEventListener("click", () => {
    resetFilters();
    state.budget = presetBudget;
    state.waiverOnly = presetWaiver;
    budgetFilter.value = presetBudget;
    waiverOnly.checked = presetWaiver;
    renderUniversities();
    document.getElementById("finder").scrollIntoView({ behavior: "smooth" });
  });
});

// Counseling Inquiry Form
document.getElementById("inquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("stuName").value.trim();
  const phone = document.getElementById("stuPhone").value.trim();
  const email = document.getElementById("stuEmail").value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !phone || !email) {
    status.className = "form-note error";
    status.textContent = "Please fill in your name, phone/WhatsApp number, and email address.";
    return;
  }

  status.className = "form-note success";
  status.textContent = `Thanks, ${name}! Your UK counseling inquiry is ready. Connect this form to Formspree, Google Sheets, or WhatsApp to receive live student leads.`;
  e.target.reset();
});

// Mobile menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  mobileMenuBtn.setAttribute("aria-expanded", "false");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeDrawer();
  }
});

// Init
document.getElementById("currentYear").textContent = new Date().getFullYear();
updateShortlistUI();
renderFeatured();
renderUniversities();
