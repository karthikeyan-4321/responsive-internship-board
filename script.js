// Fictional sample data for the InternshipHub demo.
const internships = [
  {id:1,title:"Frontend Developer Intern",company:"PixelCraft Studio",domain:"Development",mode:"Remote",duration:"3 months",type:"Paid",initials:"P",tone:"",description:"Build responsive interfaces and learn modern web fundamentals."},
  {id:2,title:"Data Analyst Intern",company:"InsightLoop",domain:"Data & AI",mode:"Hybrid · Bengaluru",duration:"2 months",type:"Paid",initials:"I",tone:"blue",description:"Explore datasets, create dashboards and communicate insights."},
  {id:3,title:"UI/UX Design Intern",company:"Northstar Design",domain:"Design",mode:"Remote",duration:"3 months",type:"Unpaid",initials:"N",tone:"purple",description:"Support user research, wireframes and thoughtful product design."},
  {id:4,title:"Java Developer Intern",company:"CodeSpring Labs",domain:"Development",mode:"Hybrid · Chennai",duration:"6 weeks",type:"Paid",initials:"C",tone:"orange",description:"Practice Java, debugging and collaborative software development."},
  {id:5,title:"AI Research Intern",company:"NeuralNest",domain:"Data & AI",mode:"Remote",duration:"3 months",type:"Unpaid",initials:"N",tone:"blue",description:"Assist with research tasks and introductory machine learning experiments."},
  {id:6,title:"Digital Marketing Intern",company:"BrightSide Media",domain:"Marketing",mode:"Remote",duration:"2 months",type:"Paid",initials:"B",tone:"orange",description:"Help plan campaigns, research audiences and review performance."},
  {id:7,title:"Business Operations Intern",company:"Elevate Works",domain:"Business",mode:"On-site · Coimbatore",duration:"2 months",type:"Paid",initials:"E",tone:"",description:"Learn process improvement, reporting and day-to-day operations."},
  {id:8,title:"Cybersecurity Intern",company:"SafeStack",domain:"Cybersecurity",mode:"Remote",duration:"8 weeks",type:"Unpaid",initials:"S",tone:"purple",description:"Learn security fundamentals, risk awareness and safe practices."},
  {id:9,title:"Backend Developer Intern",company:"CloudHarbor",domain:"Development",mode:"Remote",duration:"3 months",type:"Paid",initials:"C",tone:"blue",description:"Work with APIs, databases and server-side application concepts."},
  {id:10,title:"Content & SEO Intern",company:"WordMint",domain:"Marketing",mode:"Hybrid · Kochi",duration:"2 months",type:"Unpaid",initials:"W",tone:"orange",description:"Create useful content and learn the basics of search optimisation."},
  {id:11,title:"Product Design Intern",company:"Form & Function",domain:"Design",mode:"Remote",duration:"10 weeks",type:"Paid",initials:"F",tone:"purple",description:"Contribute ideas and visual solutions to digital product experiences."},
  {id:12,title:"Business Research Intern",company:"MarketMosaic",domain:"Business",mode:"Hybrid · Hyderabad",duration:"6 weeks",type:"Unpaid",initials:"M",tone:"",description:"Research markets, organise findings and prepare concise reports."}
];

const grid = document.querySelector("#internship-grid");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const resultCount = document.querySelector("#result-count");
const totalCount = document.querySelector("#total-count");
const emptyState = document.querySelector("#empty-state");
const errorState = document.querySelector("#error-state");
const filterForm = document.querySelector("#filter-form");

function createCard(item) {
  const article = document.createElement("article");
  article.className = "internship-card";
  article.innerHTML = `
    <div class="card-top">
      <div class="company-logo ${item.tone}" aria-hidden="true">${item.initials}</div>
      <span class="type-pill">${item.type} opportunity</span>
    </div>
    <div class="card-domain">${item.domain.toUpperCase()}</div>
    <h3>${item.title}</h3>
    <div class="company-name">${item.company}</div>
    <div class="card-footer">
      <div class="card-detail"><span aria-hidden="true">⌖</span>${item.mode}<br><span aria-hidden="true">◷</span>${item.duration}</div>
      <a class="apply-link" href="mailto:careers@example.com?subject=${encodeURIComponent("Internship enquiry: " + item.title)}" aria-label="Enquire about ${item.title} at ${item.company}">Enquire <span aria-hidden="true">↗</span></a>
    </div>`;
  return article;
}

function renderInternships() {
  const query = searchInput.value.trim().toLowerCase();
  const domain = domainFilter.value;
  const filtered = internships.filter(item => {
    const matchesText = [item.title, item.company, item.domain, item.description].some(value => value.toLowerCase().includes(query));
    const matchesDomain = domain === "all" || item.domain === domain;
    return matchesText && matchesDomain;
  });

  grid.replaceChildren(...filtered.map(createCard));
  resultCount.textContent = filtered.length;
  totalCount.textContent = internships.length;
  emptyState.hidden = filtered.length !== 0;
  errorState.hidden = true;
  grid.hidden = filtered.length === 0;
  grid.setAttribute("aria-busy", "false");
}

searchInput.addEventListener("input", renderInternships);
domainFilter.addEventListener("change", renderInternships);
filterForm.addEventListener("reset", () => requestAnimationFrame(renderInternships));
document.querySelector("#reset-empty").addEventListener("click", () => {
  searchInput.value = "";
  domainFilter.value = "all";
  renderInternships();
});
document.querySelector("#retry-btn").addEventListener("click", renderInternships);

// Initial render. The error state is available for future API integration.
try {
  renderInternships();
} catch (error) {
  grid.hidden = true;
  errorState.hidden = false;
  console.error("Unable to render internship listings:", error);
}
