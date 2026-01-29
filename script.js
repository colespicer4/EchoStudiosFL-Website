/* =========================================
   USER CONFIGURATION (ALREADY FILLED FOR YOU)
   ========================================= */
const LINKS = {
  consult: "https://calendly.com/cole-echostudiosfl/new-meeting",
  tour:    "https://calendly.com/cole-echostudiosfl/new-meeting-1",
  deposit: "https://calendly.com/cole-echostudiosfl/studio-session-deposit" 
};

// YOUR EMAILJS KEYS (ALREADY FILLED)
const EMAIL_CONFIG = {
  serviceID: "service_g7ilun9",        
  templateID: "template_bv2shh7", 
  publicKey: "_6YZqkZ7FfbtMwD4G"     
};

/* =========================================
   APP STATE & DATA
   ========================================= */
let state = {
  hours: 1,
  editingQty: 0,
  hasTrailer: false,
  package: {
    episodes: 4,
    reelsPerEp: 2,
    tier: 25
  },
  currentMode: 'session' // 'session' or 'package'
};

// Portfolio Videos
const videos = [
  { id: "iMRkWi7aWpY", type: "wide" }, // Cinematic Trailer
  { id: "sNzDXRGkW3s", type: "tall" }, // Reel 1
  { id: "sNzDXRGkW3s", type: "tall" }, // Reel 2
  { id: "sNzDXRGkW3s", type: "tall" }  // Reel 3
];

/* =========================================
   INITIALIZATION
   ========================================= */
(function init() {
  emailjs.init(EMAIL_CONFIG.publicKey);
  renderVideos();
  updateCalculations();
})();

/* =========================================
   TAB SWITCHING
   ========================================= */
function switchTab(tabName) {
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  event.currentTarget.classList.add('active');

  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');

  if (tabName === 'session') state.currentMode = 'session';
  else if (tabName === 'packages') state.currentMode = 'package';
}

/* =========================================
   CALCULATOR LOGIC (ONE-TIME)
   ========================================= */
function updateCounter(type, change) {
  if (type === 'hours') {
    state.hours = Math.max(1, state.hours + change);
    document.getElementById('count-hours').innerText = state.hours;

    // Update Hourly Rate Display
    const nextRate = getHourlyRate(state.hours + 1);
    document.getElementById('studio-hourly-price').innerText = `$${getHourlyRate(state.hours)}`;
    document.getElementById('studio-discount-text').innerText = 
      `Next hour is only $${nextRate}!`;
  }

  if (type === 'editing') {
    state.editingQty = Math.max(0, state.editingQty + change);
    document.getElementById('count-editing').innerText = state.editingQty;

    // Show discount badge if applicable
    const badge = document.getElementById('editing-discount-text');
    badge.style.display = state.editingQty >= 2 ? 'block' : 'none';
  }

  updateCalculations();
}

function toggleAddon(addon) {
  if (addon === 'trailer') {
    state.hasTrailer = !state.hasTrailer;
    const el = document.getElementById('check-trailer').parentNode;
    if (state.hasTrailer) el.classList.add('selected');
    else el.classList.remove('selected');
  }
  updateCalculations();
}

// Progressive Pricing Logic
function getHourlyRate(hourNum) {
  if (hourNum === 1) return 195;
  if (hourNum === 2) return 175;
  return 150; // 3rd hour+
}

function getEditingCost(qty) {
  let total = 0;
  for (let i = 1; i <= qty; i++) {
    if (i === 1) total += 50;
    else if (i === 2) total += 42.50; // 15% off
    else total += 35; // 30% off
  }
  return total;
}

function getStudioCost(hours) {
  let total = 0;
  for (let i = 1; i <= hours; i++) {
    total += getHourlyRate(i);
  }
  return total;
}

/* =========================================
   PACKAGE LOGIC
   ========================================= */
function updatePackage() {
  state.package.episodes = parseInt(document.getElementById('pkg-episodes').value);
  state.package.reelsPerEp = parseInt(document.getElementById('pkg-reels').value);
  const tierValue = document.getElementById('pkg-tier').value;
  state.package.tier = tierValue === 'custom' ? 'custom' : parseInt(tierValue);

  document.getElementById('pkg-ep-display').innerText = `${state.package.episodes} Episodes`;
  document.getElementById('pkg-reels-display').innerText = `${state.package.reelsPerEp} Clips per Ep`;

  updateCalculations();
}

/* =========================================
   MASTER CALCULATION
   ========================================= */
function updateCalculations() {
  // 1. Session Mode Calc
  const studioTotal = getStudioCost(state.hours);
  const editingTotal = getEditingCost(state.editingQty);
  const trailerTotal = state.hasTrailer ? 50 : 0;
  const sessionGrandTotal = studioTotal + editingTotal + trailerTotal;

  document.getElementById('session-total').innerText = `$${sessionGrandTotal}`;

  // 2. Package Mode Calc
  const pkgCtaBtn = document.getElementById('pkg-cta-btn');
  if (state.package.tier === 'custom' || isNaN(state.package.tier)) {
    document.getElementById('package-total').innerText = 'Custom Quote';
    document.getElementById('pkg-strike').style.display = 'none';
    document.getElementById('pkg-savings').parentElement.style.display = 'none';
    if (pkgCtaBtn) pkgCtaBtn.innerText = 'BOOK DISCOVERY CALL';
  } else {
    const standardStudioValue = 250 * state.package.episodes; 
    const totalReels = state.package.episodes * state.package.reelsPerEp;
    const reelsValue = totalReels * state.package.tier;

    const packageStandardPrice = standardStudioValue + reelsValue;
    const packageDiscountedPrice = Math.floor(packageStandardPrice * 0.85); // 15% Retainer Discount
    const savings = packageStandardPrice - packageDiscountedPrice;

    document.getElementById('package-total').innerText = `$${packageDiscountedPrice}`;
    document.getElementById('pkg-strike').innerText = `$${packageStandardPrice}`;
    document.getElementById('pkg-strike').style.display = 'inline';
    document.getElementById('pkg-savings').innerText = `$${savings}`;
    document.getElementById('pkg-savings').parentElement.style.display = 'flex';
    if (pkgCtaBtn) pkgCtaBtn.innerText = 'UNLOCK PRICE';
  }
}

/* =========================================
   MODAL & BOOKING FLOW
   ========================================= */
function openBookingModal(mode) {
  const modal = document.getElementById('booking-modal');
  modal.style.display = 'flex';
  state.currentMode = mode;

  const btnText = mode === 'session' ? 'CONFIRM & PAY DEPOSIT' : 'UNLOCK PRICE & INQUIRE';
  document.getElementById('btn-text').innerText = btnText;
}

function closeModal() {
  document.getElementById('booking-modal').style.display = 'none';
}

function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const originalText = btn.innerText;

  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
  btn.disabled = true;

  // Gather Data
  const formData = {
    user_name: document.getElementById('user-name').value,
    user_email: document.getElementById('user-email').value,
    user_phone: document.getElementById('user-phone').value,
    user_social: document.getElementById('user-social').value,
    package_details: buildOrderSummary(),
    total_price: state.currentMode === 'session' 
      ? document.getElementById('session-total').innerText 
      : document.getElementById('package-total').innerText
  };

  // Send Email (Silent Receipt)
  emailjs.send(EMAIL_CONFIG.serviceID, EMAIL_CONFIG.templateID, formData)
    .then(() => {
      if (state.currentMode === 'session') {
        // Redirect to Deposit (Calendly)
        window.location.href = LINKS.deposit; 
      } else {
        alert("Quote Sent! Please check your email for the official proposal.");
        closeModal();
        btn.innerHTML = originalText;
        btn.disabled = false;
      }
    })
    .catch((err) => {
      alert("Error sending request. Please ensure all fields are filled.");
      console.error(err);
      btn.innerHTML = 'TRY AGAIN';
      btn.disabled = false;
    });
}

function buildOrderSummary() {
  if (state.currentMode === 'session') {
    return `
    MODE: One-Time Session
    - Hours: ${state.hours}
    - Editing Qty: ${state.editingQty}
    - Cinematic Trailer: ${state.hasTrailer ? 'Yes' : 'No'}
    `;
  } else {
    const tierDisplay = state.package.tier === 'custom' ? 'Custom Request' : `$${state.package.tier}`;
    return `
    MODE: Monthly Retainer
    - Episodes: ${state.package.episodes}
    - Reels Per Ep: ${state.package.reelsPerEp}
    - Tier Level: ${tierDisplay}
    `;
  }
}

function openLink(url) {
  window.open(url, '_blank');
}

/* =========================================
   RENDER VIDEOS
   ========================================= */
function renderVideos() {
  const grid = document.getElementById('video-grid');
  grid.innerHTML = videos.map(v => `
    <div class="video-thumb ${v.type === 'wide' ? 'wide' : ''}">
      <iframe src="https://www.youtube.com/embed/${v.id}?controls=0&modestbranding=1" 
        title="Client Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen>
      </iframe>
    </div>
  `).join('');
}