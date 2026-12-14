(() => {
  "use strict";

  const STORAGE_KEY = "skillswap_state_v1";
  const INITIAL_CREDITS = 10;
  const MAX_ACTIVE_BOOKINGS = 3;
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
  const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

  // Helper: create ISO timestamp offset from now
  function offsetFromNow(hours) {
    return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
  }

  function createInitialState() {
    const members = [
      { id: "m1", name: "Aarav Mehta", role: "Full-Stack Mentor & Learner", balance: INITIAL_CREDITS },
      { id: "m2", name: "Priya Nair", role: "UI/UX Designer & Learner", balance: INITIAL_CREDITS },
      { id: "m3", name: "Rohan Kulkarni", role: "Data & ML Mentor", balance: INITIAL_CREDITS },
      { id: "m4", name: "Sneha Iyer", role: "Career & Product Coach", balance: INITIAL_CREDITS }
    ];

    const offers = [
      {
        id: "o1",
        title: "React Hooks & State Patterns",
        mentorId: "m1",
        category: "Programming",
        level: "Intermediate",
        duration: 45,
        cost: 3,
        ratingSum: 14,
        ratingCount: 3,
        slots: [
          { id: "s101", startTime: offsetFromNow(5), bookedBy: null },
          { id: "s102", startTime: offsetFromNow(28), bookedBy: null },
          { id: "s103", startTime: offsetFromNow(54), bookedBy: null }
        ]
      },
      {
        id: "o2",
        title: "Figma Auto-Layout Deep Dive",
        mentorId: "m2",
        category: "Design",
        level: "Beginner",
        duration: 60,
        cost: 2,
        ratingSum: 19,
        ratingCount: 4,
        slots: [
          { id: "s201", startTime: offsetFromNow(8), bookedBy: null },
          { id: "s202", startTime: offsetFromNow(32), bookedBy: null }
        ]
      },
      {
        id: "o3",
        title: "Python Pandas for Data Cleaning",
        mentorId: "m3",
        category: "Data & AI",
        level: "Beginner",
        duration: 45,
        cost: 2,
        ratingSum: 9,
        ratingCount: 2,
        slots: [
          { id: "s301", startTime: offsetFromNow(12), bookedBy: null },
          { id: "s302", startTime: offsetFromNow(40), bookedBy: null },
          { id: "s303", startTime: offsetFromNow(72), bookedBy: null }
        ]
      },
      {
        id: "o4",
        title: "System Design Mock Interview",
        mentorId: "m1",
        category: "Career",
        level: "Advanced",
        duration: 60,
        cost: 5,
        ratingSum: 24,
        ratingCount: 5,
        slots: [
          { id: "s401", startTime: offsetFromNow(18), bookedBy: null },
          { id: "s402", startTime: offsetFromNow(64), bookedBy: null }
        ]
      },
      {
        id: "o5",
        title: "Accessible Color Systems & Contrast",
        mentorId: "m2",
        category: "Design",
        level: "Intermediate",
        duration: 30,
        cost: 1,
        ratingSum: 8,
        ratingCount: 2,
        slots: [
          { id: "s501", startTime: offsetFromNow(1.5), bookedBy: null },
          { id: "s502", startTime: offsetFromNow(25), bookedBy: null }
        ]
      },
      {
        id: "o6",
        title: "Prompt Engineering for Developers",
        mentorId: "m3",
        category: "Data & AI",
        level: "Intermediate",
        duration: 45,
        cost: 3,
        ratingSum: 13,
        ratingCount: 3,
        slots: [
          { id: "s601", startTime: offsetFromNow(10), bookedBy: null },
          { id: "s602", startTime: offsetFromNow(50), bookedBy: null }
        ]
      },
      {
        id: "o7",
        title: "Resume & Portfolio Teardown",
        mentorId: "m4",
        category: "Career",
        level: "Beginner",
        duration: 30,
        cost: 1,
        ratingSum: 18,
        ratingCount: 4,
        slots: [
          { id: "s701", startTime: offsetFromNow(6), bookedBy: null },
          { id: "s702", startTime: offsetFromNow(30), bookedBy: null },
          { id: "s703", startTime: offsetFromNow(80), bookedBy: null }
        ]
      },
      {
        id: "o8",
        title: "Product Sense & PRD Writing",
        mentorId: "m4",
        category: "Productivity",
        level: "Intermediate",
        duration: 60,
        cost: 4,
        ratingSum: 15,
        ratingCount: 3,
        slots: [
          { id: "s801", startTime: offsetFromNow(22), bookedBy: null },
          { id: "s802", startTime: offsetFromNow(90), bookedBy: null }
        ]
      },
      {
        id: "o9",
        title: "SQL Window Functions Mastery",
        mentorId: "m3",
        category: "Data & AI",
        level: "Advanced",
        duration: 60,
        cost: 4,
        ratingSum: 10,
        ratingCount: 2,
        slots: [
          { id: "s901", startTime: offsetFromNow(16), bookedBy: null },
          { id: "s902", startTime: offsetFromNow(70), bookedBy: null }
        ]
      },
      {
        id: "o10",
        title: "Conversational Spanish Basics",
        mentorId: "m4",
        category: "Languages",
        level: "Beginner",
        duration: 45,
        cost: 2,
        ratingSum: 12,
        ratingCount: 3,
        slots: [
          { id: "s1001", startTime: offsetFromNow(14), bookedBy: null },
          { id: "s1002", startTime: offsetFromNow(44), bookedBy: null }
        ]
      },
      {
        id: "o11",
        title: "CSS Grid & Responsive Layouts",
        mentorId: "m2",
        category: "Programming",
        level: "Beginner",
        duration: 45,
        cost: 2,
        ratingSum: 14,
        ratingCount: 3,
        slots: [
          { id: "s1101", startTime: offsetFromNow(20), bookedBy: null },
          { id: "s1102", startTime: offsetFromNow(60), bookedBy: null }
        ]
      },
      {
        id: "o12",
        title: "Advanced TypeScript Type Gymnastics",
        mentorId: "m1",
        category: "Programming",
        level: "Advanced",
        duration: 60,
        cost: 5,
        ratingSum: 19,
        ratingCount: 4,
        slots: [
          { id: "s1201", startTime: offsetFromNow(10), bookedBy: "m2" }
        ]
      }
    ];

    // Seed initial ledger & booking for the pre-booked slot s1201 so wallet balance stays consistent
    const bookings = [
      {
        id: "BK-1001",
        offerId: "o12",
        slotId: "s1201",
        learnerId: "m2",
        mentorId: "m1",
        startTime: offers[11].slots[0].startTime,
        duration: 60,
        credits: 5,
        status: "Booked",
        rating: null,
        createdAt: new Date().toISOString()
      }
    ];

    // Adjust m2 balance to match initial 10 - 5 = 5, or keep m2 starting at 10 with +10 seed entry
    const ledger = [
      ...members.map((m, idx) => ({
        id: `LED-${100 + idx}`,
        memberId: m.id,
        type: "Initial Grant",
        amount: INITIAL_CREDITS,
        date: new Date().toISOString(),
        reference: "Demo Welcome Credits"
      })),
      {
        id: "LED-201",
        memberId: "m2",
        type: "Booking",
        amount: -5,
        date: new Date().toISOString(),
        reference: "BK-1001 · Advanced TypeScript Type Gymnastics"
      }
    ];

    members[1].balance = INITIAL_CREDITS - 5;

    return {
      currentMemberId: "m1",
      members,
      offers,
      bookings,
      ledger,
      nextBookingSeq: 1002,
      nextLedgerSeq: 202,
      nextOfferSeq: 13,
      nextSlotSeq: 1300
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.members) || !Array.isArray(parsed.offers)) {
        return createInitialState();
      }
      return parsed;
    } catch {
      return createInitialState();
    }
  }

  let state = loadState();
  let pendingMentorSlots = [];
  let activeSection = "marketplace";

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // DOM References
  const memberSelect = document.getElementById("memberSelect");
  const headerBalance = document.getElementById("headerBalance");
  const sidebarMemberName = document.getElementById("sidebarMemberName");
  const sidebarMemberRole = document.getElementById("sidebarMemberRole");
  const activeBookingsBadge = document.getElementById("activeBookingsBadge");
  const resetDemoBtn = document.getElementById("resetDemoBtn");
  const toastContainer = document.getElementById("toastContainer");

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const levelFilter = document.getElementById("levelFilter");
  const sortSelect = document.getElementById("sortSelect");
  const marketplaceGrid = document.getElementById("marketplaceGrid");

  const walletBalance = document.getElementById("walletBalance");
  const walletSpent = document.getElementById("walletSpent");
  const walletEarned = document.getElementById("walletEarned");
  const ledgerContainer = document.getElementById("ledgerContainer");

  const sessionsContainer = document.getElementById("sessionsContainer");

  const createOfferForm = document.getElementById("createOfferForm");
  const offerTitle = document.getElementById("offerTitle");
  const offerCategory = document.getElementById("offerCategory");
  const offerLevel = document.getElementById("offerLevel");
  const offerDuration = document.getElementById("offerDuration");
  const offerCost = document.getElementById("offerCost");
  const offerSlotInput = document.getElementById("offerSlotInput");
  const addSlotBtn = document.getElementById("addSlotBtn");
  const pendingSlotsList = document.getElementById("pendingSlotsList");
  const offerFormError = document.getElementById("offerFormError");
  const mentorBookingsContainer = document.getElementById("mentorBookingsContainer");

  const bookingModal = document.getElementById("bookingModal");
  const bookingModalTitle = document.getElementById("bookingModalTitle");
  const bookingModalBody = document.getElementById("bookingModalBody");
  const closeBookingModal = document.getElementById("closeBookingModal");

  // Helpers
  function getCurrentMember() {
    return state.members.find((m) => m.id === state.currentMemberId) || state.members[0];
  }

  function getMemberById(id) {
    return state.members.find((m) => m.id === id);
  }

  function getOfferById(id) {
    return state.offers.find((o) => o.id === id);
  }

  function getOfferAverageRating(offer) {
    if (!offer.ratingCount) return 0;
    return offer.ratingSum / offer.ratingCount;
  }

  function getOpenSlots(offer) {
    const now = Date.now();
    return offer.slots.filter((s) => !s.bookedBy && new Date(s.startTime).getTime() > now);
  }

  function formatDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function showToast(message, type = "success") {
    const el = document.createElement("div");
    el.className = `toast toast-${type}`;
    el.textContent = message;
    toastContainer.prepend(el);
    setTimeout(() => {
      el.remove();
    }, 4500);
  }

  function recordLedger(memberId, type, amount, reference) {
    const member = getMemberById(memberId);
    if (!member) return;
    member.balance += amount;
    state.ledger.unshift({
      id: `LED-${state.nextLedgerSeq++}`,
      memberId,
      type,
      amount,
      date: new Date().toISOString(),
      reference
    });
  }

  // Navigation
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSection = btn.dataset.section;
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".page-section").forEach((sec) => sec.classList.remove("active"));
      document.getElementById(`section-${activeSection}`).classList.add("active");
      renderAll();
    });
  });

  // Member Switcher
  memberSelect.addEventListener("change", () => {
    state.currentMemberId = memberSelect.value;
    saveState();
    renderAll();
    showToast(`Switched to ${getCurrentMember().name}`);
  });

  // Reset Demo
  resetDemoBtn.addEventListener("click", () => {
    state = createInitialState();
    pendingMentorSlots = [];
    saveState();
    renderAll();
    showToast("Demo data reset to initial state.");
  });

  // Populate category filter
  function renderCategoryFilter() {
    const current = categoryFilter.value;
    const categories = Array.from(new Set(state.offers.map((o) => o.category))).sort();
    categoryFilter.innerHTML = `<option value="all">All Categories</option>` +
      categories.map((c) => `<option value="${c}">${c}</option>`).join("");
    if (categories.includes(current)) {
      categoryFilter.value = current;
    }
  }

  // Render Header & Sidebar
  function renderChrome() {
    const member = getCurrentMember();
    memberSelect.innerHTML = state.members
      .map((m) => `<option value="${m.id}" ${m.id === member.id ? "selected" : ""}>${m.name} (${m.balance} cr)</option>`)
      .join("");
    headerBalance.textContent = member.balance;
    sidebarMemberName.textContent = member.name;
    sidebarMemberRole.textContent = member.role;

    const activeCount = state.bookings.filter(
      (b) => b.learnerId === member.id && b.status === "Booked"
    ).length;
    activeBookingsBadge.textContent = activeCount;
  }

  // Marketplace
  function renderMarketplace() {
    renderCategoryFilter();
    const member = getCurrentMember();
    const query = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const lvl = levelFilter.value;
    const sort = sortSelect.value;

    let filtered = state.offers.filter((offer) => {
      const mentor = getMemberById(offer.mentorId);
      const mentorName = mentor ? mentor.name.toLowerCase() : "";
      const matchesQuery =
        !query ||
        offer.title.toLowerCase().includes(query) ||
        mentorName.includes(query);
      const matchesCat = cat === "all" || offer.category === cat;
      const matchesLvl = lvl === "all" || offer.level === lvl;
      return matchesQuery && matchesCat && matchesLvl;
    });

    filtered.sort((a, b) => {
      if (sort === "cost-asc") return a.cost - b.cost;
      if (sort === "cost-desc") return b.cost - a.cost;
      if (sort === "rating-asc") return getOfferAverageRating(a) - getOfferAverageRating(b);
      return getOfferAverageRating(b) - getOfferAverageRating(a);
    });

    if (filtered.length === 0) {
      marketplaceGrid.innerHTML = `
        <div class="card empty-state" style="grid-column: 1 / -1;">
          <strong>No matching skill offers</strong>
          <p>Try clearing your search or changing the category/level filters.</p>
        </div>`;
      return;
    }

    marketplaceGrid.innerHTML = filtered
      .map((offer) => {
        const mentor = getMemberById(offer.mentorId);
        const openSlots = getOpenSlots(offer);
        const isOwner = offer.mentorId === member.id;
        const isFullyBooked = openSlots.length === 0;
        const avg = getOfferAverageRating(offer);
        const ratingLabel = offer.ratingCount ? `${avg.toFixed(1)} ★ (${offer.ratingCount})` : "New";

        let btnText = "Book Slot";
        let disabled = false;
        if (isOwner) {
          btnText = "Your Offer";
          disabled = true;
        } else if (isFullyBooked) {
          btnText = "Fully Booked";
          disabled = true;
        }

        return `
          <article class="card offer-card">
            <div class="offer-top">
              <div>
                <h3 class="offer-title">${offer.title}</h3>
                <p class="offer-mentor">by ${mentor ? mentor.name : "Unknown"}</p>
              </div>
              <span class="tag tag-primary">${offer.cost} cr</span>
            </div>
            <div class="offer-meta">
              <span class="tag">${offer.category}</span>
              <span class="tag">${offer.level}</span>
              <span class="tag">${offer.duration} min</span>
            </div>
            <div class="offer-stats">
              <span>Rating: <strong>${ratingLabel}</strong></span>
              <span class="${isFullyBooked ? "tag tag-danger" : "tag tag-success"}">
                ${isFullyBooked ? "Fully Booked" : `${openSlots.length} slot${openSlots.length > 1 ? "s" : ""} open`}
              </span>
            </div>
            <div class="offer-actions">
              <button
                class="btn btn-primary"
                style="width: 100%;"
                data-book-offer="${offer.id}"
                type="button"
                ${disabled ? "disabled" : ""}
              >
                ${btnText}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    marketplaceGrid.querySelectorAll("[data-book-offer]").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(btn.dataset.bookOffer));
    });
  }

  [searchInput, categoryFilter, levelFilter, sortSelect].forEach((el) => {
    el.addEventListener("input", renderMarketplace);
    el.addEventListener("change", renderMarketplace);
  });

  // Booking Modal & Validation
  function openBookingModal(offerId) {
    const offer = getOfferById(offerId);
    if (!offer) return;
    const mentor = getMemberById(offer.mentorId);
    const openSlots = getOpenSlots(offer);

    bookingModalTitle.textContent = `Book: ${offer.title}`;
    bookingModalBody.innerHTML = `
      <p style="margin-top:0; color: var(--text-muted); font-size:0.9rem;">
        Mentor: <strong>${mentor ? mentor.name : "Unknown"}</strong> ·
        Duration: <strong>${offer.duration} min</strong> ·
        Cost: <strong>${offer.cost} credits</strong>
      </p>
      <div class="slot-list">
        ${
          openSlots.length === 0
            ? `<p class="empty-state">No open slots available.</p>`
            : openSlots
                .map(
                  (slot) => `
                <div class="slot-option">
                  <span>${formatDateTime(slot.startTime)}</span>
                  <button class="btn btn-primary btn-sm" data-confirm-slot="${slot.id}" type="button">
                    Confirm (${offer.cost} cr)
                  </button>
                </div>`
                )
                .join("")
        }
      </div>
    `;

    bookingModalBody.querySelectorAll("[data-confirm-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        attemptBooking(offer.id, btn.dataset.confirmSlot);
      });
    });

    bookingModal.hidden = false;
  }

  closeBookingModal.addEventListener("click", () => {
    bookingModal.hidden = true;
  });

  bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) bookingModal.hidden = true;
  });

  function attemptBooking(offerId, slotId) {
    const member = getCurrentMember();
    const offer = getOfferById(offerId);
    if (!offer) return showToast("Offer not found.", "error");

    const slot = offer.slots.find((s) => s.id === slotId);
    if (!slot) return showToast("Slot not found.", "error");

    // 1. Self-booking check
    if (offer.mentorId === member.id) {
      return showToast("You cannot book your own skill offer.", "error");
    }

    // 2. Past or taken slot check
    const slotStart = new Date(slot.startTime).getTime();
    if (slot.bookedBy || slotStart <= Date.now()) {
      return showToast("This slot is no longer available or is in the past.", "error");
    }

    // 3. Insufficient credits check
    if (member.balance < offer.cost) {
      return showToast(
        `Insufficient credits. You need ${offer.cost} credits but have ${member.balance}.`,
        "error"
      );
    }

    // 4. Max 3 active bookings check
    const activeBookings = state.bookings.filter(
      (b) => b.learnerId === member.id && b.status === "Booked"
    );
    if (activeBookings.length >= MAX_ACTIVE_BOOKINGS) {
      return showToast(
        `Booking limit reached: you can have at most ${MAX_ACTIVE_BOOKINGS} active bookings.`,
        "error"
      );
    }

    // 5. Overlapping session check
    const slotEnd = slotStart + offer.duration * 60 * 1000;
    const hasOverlap = activeBookings.some((b) => {
      const bStart = new Date(b.startTime).getTime();
      const bEnd = bStart + b.duration * 60 * 1000;
      return slotStart < bEnd && bStart < slotEnd;
    });
    if (hasOverlap) {
      return showToast("This slot overlaps with one of your existing active bookings.", "error");
    }

    // All validations passed -> mutate state
    const bookingId = `BK-${state.nextBookingSeq++}`;
    slot.bookedBy = member.id;

    state.bookings.unshift({
      id: bookingId,
      offerId: offer.id,
      slotId: slot.id,
      learnerId: member.id,
      mentorId: offer.mentorId,
      startTime: slot.startTime,
      duration: offer.duration,
      credits: offer.cost,
      status: "Booked",
      rating: null,
      createdAt: new Date().toISOString()
    });

    recordLedger(member.id, "Booking", -offer.cost, `${bookingId} · ${offer.title}`);
    saveState();
    bookingModal.hidden = true;
    renderAll();
    showToast(`Booked "${offer.title}"! Booking ID: ${bookingId}`);
  }

  // Wallet
  function renderWallet() {
    const member = getCurrentMember();
    const entries = state.ledger.filter((l) => l.memberId === member.id);

    const spent = entries
      .filter((e) => e.amount < 0)
      .reduce((sum, e) => sum + Math.abs(e.amount), 0);
    const earned = entries
      .filter((e) => e.type === "Mentor Earning")
      .reduce((sum, e) => sum + e.amount, 0);

    walletBalance.textContent = `${member.balance} Credits`;
    walletSpent.textContent = `${spent} Credits`;
    walletEarned.textContent = `${earned} Credits`;

    if (entries.length === 0) {
      ledgerContainer.innerHTML = `<div class="empty-state"><strong>No transactions yet</strong></div>`;
      return;
    }

    ledgerContainer.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Related Booking / Session</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          ${entries
            .map(
              (e) => `
            <tr>
              <td>${formatDateTime(e.date)}</td>
              <td>${e.type}</td>
              <td>${e.reference}</td>
              <td class="${e.amount >= 0 ? "amount-pos" : "amount-neg"}">
                ${e.amount >= 0 ? `+${e.amount}` : e.amount} cr
              </td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  // My Sessions
  function renderSessions() {
    const member = getCurrentMember();
    const myBookings = state.bookings.filter((b) => b.learnerId === member.id);

    if (myBookings.length === 0) {
      sessionsContainer.innerHTML = `
        <div class="empty-state">
          <strong>No sessions booked yet</strong>
          <p>Visit the Marketplace to book your first skill session.</p>
        </div>`;
      return;
    }

    sessionsContainer.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Skill</th>
            <th>Mentor</th>
            <th>Time</th>
            <th>Credits</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${myBookings
            .map((b) => {
              const offer = getOfferById(b.offerId);
              const mentor = getMemberById(b.mentorId);
              const statusClass =
                b.status === "Booked"
                  ? "tag-primary"
                  : b.status === "Completed"
                  ? "tag-success"
                  : "tag-warning";

              let actionHtml = "—";
              if (b.status === "Booked") {
                actionHtml = `<button class="btn btn-danger btn-sm" data-cancel-booking="${b.id}" type="button">Cancel</button>`;
              } else if (b.status === "Completed") {
                if (b.rating !== null) {
                  actionHtml = `<span class="tag tag-success">Rated ${b.rating} ★</span>`;
                } else {
                  actionHtml = `
                    <div class="rating-group" aria-label="Rate session 1 to 5">
                      ${[1, 2, 3, 4, 5]
                        .map(
                          (star) =>
                            `<button class="star-btn" data-rate-booking="${b.id}" data-stars="${star}" type="button">${star}★</button>`
                        )
                        .join("")}
                    </div>`;
                }
              }

              return `
                <tr>
                  <td><strong>${b.id}</strong></td>
                  <td>${offer ? offer.title : "Skill"}</td>
                  <td>${mentor ? mentor.name : "Mentor"}</td>
                  <td>${formatDateTime(b.startTime)}</td>
                  <td>${b.credits} cr</td>
                  <td><span class="tag ${statusClass}">${b.status}</span></td>
                  <td>${actionHtml}</td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;

    sessionsContainer.querySelectorAll("[data-cancel-booking]").forEach((btn) => {
      btn.addEventListener("click", () => cancelBooking(btn.dataset.cancelBooking));
    });

    sessionsContainer.querySelectorAll("[data-rate-booking]").forEach((btn) => {
      btn.addEventListener("click", () =>
        rateBooking(btn.dataset.rateBooking, Number(btn.dataset.stars))
      );
    });
  }

  function cancelBooking(bookingId) {
    const booking = state.bookings.find((b) => b.id === bookingId);
    if (!booking || booking.status !== "Booked") {
      return showToast("Only active booked sessions can be cancelled.", "error");
    }

    const offer = getOfferById(booking.offerId);
    const msUntilStart = new Date(booking.startTime).getTime() - Date.now();
    const refundAmount =
      msUntilStart >= TWO_HOURS_MS ? booking.credits : Math.floor(booking.credits * 0.5);

    booking.status = "Cancelled";
    if (offer) {
      const slot = offer.slots.find((s) => s.id === booking.slotId);
      if (slot) slot.bookedBy = null;
    }

    if (refundAmount > 0) {
      recordLedger(
        booking.learnerId,
        "Refund",
        refundAmount,
        `${booking.id} · ${offer ? offer.title : "Session"} (${msUntilStart >= TWO_HOURS_MS ? "100%" : "50%"} refund)`
      );
    }

    saveState();
    renderAll();
    showToast(`Booking ${booking.id} cancelled. Refunded ${refundAmount} credit(s).`);
  }

  function rateBooking(bookingId, stars) {
    const booking = state.bookings.find((b) => b.id === bookingId);
    if (!booking || booking.status !== "Completed" || booking.rating !== null) {
      return showToast("You can only rate a completed session once.", "error");
    }

    const offer = getOfferById(booking.offerId);
    booking.rating = stars;
    if (offer) {
      offer.ratingSum += stars;
      offer.ratingCount += 1;
    }

    saveState();
    renderAll();
    showToast(`Thanks for rating ${booking.id} with ${stars} star(s)!`);
  }

  // Mentor Desk
  addSlotBtn.addEventListener("click", () => {
    offerFormError.textContent = "";
    const val = offerSlotInput.value;
    if (!val) {
      offerFormError.textContent = "Please pick a date and time for the slot.";
      return;
    }
    const ts = new Date(val).getTime();
    const now = Date.now();
    if (Number.isNaN(ts) || ts <= now) {
      offerFormError.textContent = "Slot must be in the future.";
      return;
    }
    if (ts > now + SEVEN_DAYS_MS) {
      offerFormError.textContent = "Slot must be within the next 7 days.";
      return;
    }
    const iso = new Date(ts).toISOString();
    if (pendingMentorSlots.includes(iso)) {
      offerFormError.textContent = "This slot is already added.";
      return;
    }
    pendingMentorSlots.push(iso);
    offerSlotInput.value = "";
    renderPendingSlots();
  });

  function renderPendingSlots() {
    pendingSlotsList.innerHTML = pendingMentorSlots
      .map(
        (iso, idx) => `
        <li class="pending-slot-item">
          <span>${formatDateTime(iso)}</span>
          <button type="button" class="btn btn-ghost btn-sm" data-remove-slot="${idx}">Remove</button>
        </li>`
      )
      .join("");

    pendingSlotsList.querySelectorAll("[data-remove-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pendingMentorSlots.splice(Number(btn.dataset.removeSlot), 1);
        renderPendingSlots();
      });
    });
  }

  createOfferForm.addEventListener("submit", (e) => {
    e.preventDefault();
    offerFormError.textContent = "";

    const title = offerTitle.value.trim();
    const category = offerCategory.value;
    const level = offerLevel.value;
    const duration = Number(offerDuration.value);
    const cost = Number(offerCost.value);

    if (title.length < 3) {
      offerFormError.textContent = "Title must be at least 3 characters.";
      return;
    }
    if (!Number.isFinite(duration) || duration < 15 || duration > 180) {
      offerFormError.textContent = "Duration must be between 15 and 180 minutes.";
      return;
    }
    if (!Number.isInteger(cost) || cost < 1 || cost > 5) {
      offerFormError.textContent = "Cost must be a whole number between 1 and 5 credits.";
      return;
    }
    if (pendingMentorSlots.length === 0) {
      offerFormError.textContent = "Please add at least one future slot.";
      return;
    }

    const member = getCurrentMember();
    const newOffer = {
      id: `o${state.nextOfferSeq++}`,
      title,
      mentorId: member.id,
      category,
      level,
      duration,
      cost,
      ratingSum: 0,
      ratingCount: 0,
      slots: pendingMentorSlots.map((iso) => ({
        id: `s${state.nextSlotSeq++}`,
        startTime: iso,
        bookedBy: null
      }))
    };

    state.offers.unshift(newOffer);
    pendingMentorSlots = [];
    createOfferForm.reset();
    offerDuration.value = "45";
    offerCost.value = "2";
    renderPendingSlots();
    saveState();
    renderAll();
    showToast(`Published "${title}" to the Marketplace!`);
  });

  function renderMentorDesk() {
    const member = getCurrentMember();
    const incoming = state.bookings
      .filter((b) => b.mentorId === member.id)
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

    if (incoming.length === 0) {
      mentorBookingsContainer.innerHTML = `
        <div class="empty-state">
          <strong>No bookings on your offers yet</strong>
          <p>Create an offer or wait for learners to book your slots.</p>
        </div>`;
      return;
    }

    mentorBookingsContainer.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Booking</th>
            <th>Skill</th>
            <th>Learner</th>
            <th>Start Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${incoming
            .map((b) => {
              const offer = getOfferById(b.offerId);
              const learner = getMemberById(b.learnerId);
              const hasStarted = new Date(b.startTime).getTime() <= Date.now();
              const statusClass =
                b.status === "Booked"
                  ? "tag-primary"
                  : b.status === "Completed"
                  ? "tag-success"
                  : "tag-warning";

              let actionHtml = "—";
              if (b.status === "Booked") {
                actionHtml = `
                  <button
                    class="btn btn-primary btn-sm"
                    data-complete-booking="${b.id}"
                    type="button"
                    ${hasStarted ? "" : "disabled title='Available after session starts'"}
                  >
                    ${hasStarted ? "Mark Completed" : "Starts Later"}
                  </button>`;
              }

              return `
                <tr>
                  <td><strong>${b.id}</strong></td>
                  <td>${offer ? offer.title : "Skill"}</td>
                  <td>${learner ? learner.name : "Learner"}</td>
                  <td>${formatDateTime(b.startTime)}</td>
                  <td><span class="tag ${statusClass}">${b.status}</span></td>
                  <td>${actionHtml}</td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;

    mentorBookingsContainer.querySelectorAll("[data-complete-booking]").forEach((btn) => {
      btn.addEventListener("click", () => completeBooking(btn.dataset.completeBooking));
    });
  }

  function completeBooking(bookingId) {
    const booking = state.bookings.find((b) => b.id === bookingId);
    if (!booking || booking.status !== "Booked") {
      return showToast("Only active booked sessions can be completed.", "error");
    }
    if (new Date(booking.startTime).getTime() > Date.now()) {
      return showToast("You can only complete a session after it starts.", "error");
    }

    const offer = getOfferById(booking.offerId);
    booking.status = "Completed";
    recordLedger(
      booking.mentorId,
      "Mentor Earning",
      booking.credits,
      `${booking.id} · ${offer ? offer.title : "Session"}`
    );

    saveState();
    renderAll();
    showToast(`Session ${booking.id} marked completed. +${booking.credits} credits earned!`);
  }

  function renderAll() {
    renderChrome();
    renderMarketplace();
    renderWallet();
    renderSessions();
    renderMentorDesk();
  }

  // Initial render
  saveState();
  renderAll();
})();
