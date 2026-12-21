(function () {
  const data = window.LAB_DATA;
  if (!data) return;

  // 1. Hero 렌더링
  document.getElementById("heroAffiliation").textContent = data.hero.affiliation;
  document.getElementById("heroTitle").textContent = data.hero.title;
  document.getElementById("heroSubtitle").textContent = data.hero.subtitle;

  const keywordsEl = document.getElementById("heroKeywords");
  keywordsEl.innerHTML = data.hero.keywords
    .map((k) => `<span class="keyword-chip">${k}</span>`)
    .join("");

  document.getElementById("heroNotice").innerHTML = `
    <span class="notice-badge">${data.hero.notice.badge}</span>
    <span>${data.hero.notice.text}</span>
  `;

  // 2. 연구분야 & 장비 렌더링
  const researchGrid = document.getElementById("researchGrid");
  researchGrid.innerHTML = data.researchAreas
    .map(
      (item) => `
      <article class="card">
        <div class="card-placeholder-img">${item.imageLabel}</div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-text">${item.description}</p>
        <div class="tag-row">
          ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");

  const equipmentList = document.getElementById("equipmentList");
  equipmentList.innerHTML = data.equipment
    .map(
      (eq) => `
      <div class="equipment-item">
        <strong>${eq.name}</strong>
        <span>${eq.desc}</span>
      </div>
    `
    )
    .join("");

  // 3. 구성원 렌더링
  const pi = data.pi;
  document.getElementById("piContainer").innerHTML = `
    <article class="pi-card">
      <div class="avatar-box">교수님 프로필 사진<br />(images/ 폴더)</div>
      <div>
        <span class="pi-role">${pi.role}</span>
        <h3 class="pi-name">${pi.name}</h3>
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

  document.getElementById("membersGrid").innerHTML = data.members
    .map(
      (m) => `
      <article class="card">
        <div class="member-avatar">사진</div>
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
        <div class="card-placeholder-img">${n.imageLabel}</div>
        <div class="news-date">${n.date}</div>
        <h3 class="card-title">${n.title}</h3>
        <p class="card-text">${n.summary}</p>
      </article>
    `
    )
    .join("");

  // 6. Contact & Join Us 렌더링
  const c = data.contact;
  document.getElementById("contactInfo").innerHTML = `
    <h3 class="sub-heading">오시는 길 및 연락처</h3>
    <ul class="info-list">
      <li><span class="info-label">주소</span>${c.address}</li>
      <li><span class="info-label">이메일</span>${c.email}</li>
      <li><span class="info-label">전화</span>${c.phone}</li>
      <li><span class="info-label">운영시간</span>${c.hours}</li>
    </ul>
  `;

  const j = data.joinUs;
  document.getElementById("joinInfo").innerHTML = `
    <h3 class="sub-heading">${j.title}</h3>
    <p class="card-text">${j.description}</p>
    <ul class="info-list">
      ${j.details.map((d) => `<li>${d}</li>`).join("")}
    </ul>
  `;

  // 푸터 연도 자동 표시
  document.getElementById("footerCopy").textContent =
    `© ${new Date().getFullYear()} 식물분자생물학 실험실. All rights reserved.`;

  // 모바일 햄버거 메뉴 토글
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
})();