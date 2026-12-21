(function () {
  const data = window.LAB_DATA;
  if (!data) return;

  const validPages = ["home", "research", "professor", "members", "publications", "news"];

  // 1. 홈 렌더링
  document.getElementById("heroAffiliation").textContent = data.home.affiliation;
  document.getElementById("heroTitle").textContent = data.home.title;
  document.getElementById("heroSubtitle").textContent = data.home.subtitle;
  document.getElementById("homeIntroText").textContent = data.home.intro;
  document.getElementById("homeNotice").innerHTML = `
    <span class="notice-badge">${data.home.notice.badge}</span>
    <span>${data.home.notice.text}</span>
  `;

  document.getElementById("relatedLinks").innerHTML = data.home.relatedLinks
    .map(
      (l) => `
      <li>
        <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="link-item">
          <span>${l.label}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </li>
    `
    )
    .join("");

  const loc = data.home.location;
  document.getElementById("homeLocation").innerHTML = `
    <h2 class="card-heading">${loc.title}</h2>
    <ul class="info-list">
      <li><span class="info-label">주소</span>${loc.address}</li>
      <li><span class="info-label">이메일</span>${loc.email}</li>
      <li><span class="info-label">전화</span>${loc.phone}</li>
      <li><span class="info-label">운영시간</span>${loc.hours}</li>
    </ul>
  `;

  // 2. 연구분야 & 장비 렌더링
  document.getElementById("researchGrid").innerHTML = data.researchAreas
    .map(
      (item) => `
      <article class="card">
        ${
          item.image
            ? `<img src="${item.image}" alt="${item.title}" class="card-img" loading="lazy" />`
            : `<div class="card-placeholder-img">${item.imageLabel}</div>`
        }
        <h3 class="card-title">${item.title}</h3>
        <p class="card-text">${item.description}</p>
        <div class="tag-row">
          ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");

  document.getElementById("equipmentList").innerHTML = data.equipment
    .map(
      (eq) => `
      <div class="equipment-item">
        <strong>${eq.name}</strong>
        <span>${eq.desc}</span>
      </div>
    `
    )
    .join("");

  // 3-1. 교수님 렌더링
  const pi = data.pi;
  const piMedia = pi.image
    ? `<img src="${pi.image}" alt="${pi.name}" class="pi-photo" />`
    : `<div class="avatar-box">교수님 프로필 사진<br />(images/ 폴더)</div>`;

  document.getElementById("piContainer").innerHTML = `
    <article class="pi-card">
      ${piMedia}
      <div>
        <span class="pi-role">${pi.role}</span>
        <h2 class="pi-name">${pi.name}</h2>
        <ul class="pi-meta">
          <li><strong>소속:</strong> ${pi.affiliation}</li>
          <li><strong>연구실:</strong> ${pi.office}</li>
          <li><strong>이메일:</strong> ${pi.email}</li>
          <li><strong>연락처:</strong> ${pi.phone}</li>
          <li><strong>관심 분야:</strong> ${pi.interests}</li>
        </ul>
      </div>
    </article>
  `;

  // 3-2. 멤버 렌더링
  document.getElementById("membersGrid").innerHTML = data.members
    .map(
      (m) => `
      <article class="card">
        ${
          m.image
            ? `<img src="${m.image}" alt="${m.name}" class="member-photo" loading="lazy" />`
            : `<div class="member-avatar">사진</div>`
        }
        <h3 class="card-title">${m.name}</h3>
        <p class="pub-type">${m.role}</p>
        <p class="card-text">${m.topic}</p>
        <span class="tag">${m.email}</span>
      </article>
    `
    )
    .join("");

  // 4. 논문·과제 렌더링 + 연도 필터
  const pubFiltersEl = document.getElementById("pubFilters");
  const pubListEl = document.getElementById("pubList");
  const years = ["전체", ...new Set(data.publications.map((p) => p.year))].sort((a, b) => {
    if (a === "전체") return -1;
    if (b === "전체") return 1;
    return Number(b) - Number(a);
  });

  function renderPublications(selectedYear) {
    const filtered =
      selectedYear === "전체"
        ? data.publications
        : data.publications.filter((p) => p.year === selectedYear);

    pubListEl.innerHTML = filtered
      .map(
        (pub) => `
        <article class="pub-item">
          <div class="pub-year">${pub.year}</div>
          <div>
            <span class="pub-type">${pub.type}</span>
            <h3 class="pub-title">${pub.title}</h3>
            <p class="pub-meta">${pub.authors} · ${pub.journal}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  pubFiltersEl.innerHTML = years
    .map(
      (year, idx) => `
      <button class="filter-btn ${idx === 0 ? "active" : ""}" data-year="${year}" role="tab">
        ${year}
      </button>
    `
    )
    .join("");

  pubFiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    pubFiltersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPublications(btn.dataset.year);
  });

  renderPublications("전체");

  // 5. 소식·갤러리 렌더링
  document.getElementById("newsGrid").innerHTML = data.news
    .map(
      (n) => `
      <article class="card">
        ${
          n.image
            ? `<img src="${n.image}" alt="${n.title}" class="card-img" loading="lazy" />`
            : `<div class="card-placeholder-img">${n.imageLabel}</div>`
        }
        <div class="news-date">${n.date}</div>
        <h3 class="card-title">${n.title}</h3>
        <p class="card-text">${n.summary}</p>
      </article>
    `
    )
    .join("");

  // 푸터 연도
  document.getElementById("footerCopy").textContent =
    `© ${new Date().getFullYear()} 식물분자생물학 실험실. All rights reserved.`;

  // 탭(페이지) 전환 함수
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const peopleDropdown = document.getElementById("peopleDropdown");
  const peopleTrigger = document.getElementById("peopleTrigger");

  function showPage(pageName) {
    const target = validPages.includes(pageName) ? pageName : "home";

    document.querySelectorAll(".page-view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `page-${target}`);
    });

    document.querySelectorAll("[data-page-link]").forEach((link) => {
      link.classList.toggle("active", link.dataset.pageLink === target);
    });

    peopleTrigger.classList.toggle("active", target === "professor" || target === "members");

    // 메뉴 닫기 & 맨 위로 이동
    mainNav.classList.remove("open");
    peopleDropdown.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    peopleTrigger.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // 해시 변경 감지 (#home, #research, #professor, #members ...)
  window.addEventListener("hashchange", () => {
    showPage(location.hash.replace("#", ""));
  });

  // 모바일 햄버거 메뉴 & 드롭다운 토글
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  peopleTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = peopleDropdown.classList.toggle("open");
    peopleTrigger.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!peopleDropdown.contains(e.target)) {
      peopleDropdown.classList.remove("open");
      peopleTrigger.setAttribute("aria-expanded", "false");
    }
  });

  // 초기 화면 로드
  showPage(location.hash.replace("#", "") || "home");
})();
