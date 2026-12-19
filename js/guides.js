/**
 * MAMC-LNH Intern Portal — Guides & Documents Module
 * File: js/guides.js
 */

// Selected category state with localStorage persistence
let selectedGuideCategory = localStorage.getItem("mamc_guide_category") || "All";
let editingGuideId = null;

/**
 * Normalizes old or legacy category strings into the 5 standard categories
 */
function normalizeGuideCategory(cat) {
  if (!cat) return "Others";
  const lower = cat.toLowerCase();
  if (lower.includes("referral") || lower.includes("consult") || lower.includes("memo")) return "Referral";
  if (lower.includes("consent")) return "Consent";
  if (lower.includes("form") || lower.includes("requisition") || lower.includes("logbook")) return "Form / Requisition";
  if (lower.includes("protocol") || lower.includes("ordering") || lower.includes("essential") || lower.includes("joining") || lower.includes("duty")) return "Internship Essentials";
  if (["referral", "consent", "form / requisition", "internship essentials", "others"].includes(lower)) {
    return cat;
  }
  return "Others";
}

/**
 * Generates badge HTML with subtle category colors
 */
function getCategoryBadgeHtml(cat) {
  const normalized = normalizeGuideCategory(cat);
  let bg = "#f3f4f6", color = "#374151", border = "#d1d5db";

  switch (normalized) {
    case "Referral":
      bg = "rgba(59, 130, 246, 0.12)"; color = "#1d4ed8"; border = "rgba(59, 130, 246, 0.35)";
      break;
    case "Consent":
      bg = "rgba(245, 158, 11, 0.14)"; color = "#b45309"; border = "rgba(245, 158, 11, 0.35)";
      break;
    case "Form / Requisition":
      bg = "rgba(139, 92, 246, 0.12)"; color = "#6d28d9"; border = "rgba(139, 92, 246, 0.35)";
      break;
    case "Internship Essentials":
      bg = "rgba(34, 197, 94, 0.12)"; color = "#15803d"; border = "rgba(34, 197, 94, 0.35)";
      break;
    case "Others":
    default:
      bg = "rgba(100, 116, 139, 0.12)"; color = "#475569"; border = "rgba(100, 116, 139, 0.35)";
      break;
  }

  return `<span class="badge" style="background:${bg}; color:${color}; border:1px solid ${border}; font-size:11px; font-weight:800;">${normalized}</span>`;
}

/**
 * Category Chip Selection Handler
 */
function selectGuideCategoryFilter(cat, btnEl) {
  selectedGuideCategory = cat;
  localStorage.setItem("mamc_guide_category", cat);

  document.querySelectorAll("#categoryChipsContainer .cat-chip").forEach(btn => btn.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  renderClinicalGuides();
}

/**
 * Synchronizes category chips UI with current state
 */
function syncCategoryChipsUI() {
  const chips = document.querySelectorAll("#categoryChipsContainer .cat-chip");
  chips.forEach(chip => {
    if (chip.textContent.trim().toLowerCase() === selectedGuideCategory.toLowerCase()) {
      chip.classList.add("active");
    } else {
      chip.classList.remove("active");
    }
  });
}

/**
 * Fetches clinical guides data from backend Apps Script
 */
async function fetchClinicalGuides() {
  const container = document.getElementById("guidesResultsGrid");
  // The Apps Script call takes a couple of seconds. Without a flag the first
  // render shows "No matching guides found", which reads as an empty library
  // rather than one still loading.
  guidesLoading = true;
  if (container) {
    container.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);font-weight:600">Loading documents…</p>`;
  }
  try {
    const res = await fetch(APPS_SCRIPT_URL);
    const data = await res.json();
    if (data.status === "success") {
      clinicalGuidesData = data.guides || [];
      await mergeMultiPageGuides();
      guidesLoading = false;
      renderClinicalGuides();
    } else {
      guidesLoading = false;
      if (container) container.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);font-size:13px">Could not load documents. Pull down to retry.</p>`;
    }
  } catch (err) {
    guidesLoading = false;
    if (container) container.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);font-size:13px">Could not load documents. Check your connection and try again.</p>`;
  }
}

/**
 * Multi-page guides live in Firestore, not the Apps Script: that script stores
 * one Drive file per guide and has no notion of pages, so a four-photo document
 * cannot be expressed there. These are folded into the same list so the grid,
 * filters and search treat them like any other guide.
 */
async function mergeMultiPageGuides() {
  try {
    const snap = await db.collection('guidePages').orderBy('createdAt', 'desc').limit(60).get();
    const extra = [];
    for (const doc of snap.docs) {
      const d = doc.data();
      const pages = Array.isArray(d.pages) ? [...d.pages] : [];
      if (d.hasOverflowPages) {
        const sub = await doc.ref.collection('pages').orderBy('index', 'asc').get();
        sub.forEach(p => pages.push(p.data().dataUrl));
      }
      if (!pages.length) continue;
      extra.push({
        id: 'fg_' + doc.id,
        title: d.title || 'Untitled',
        dept: d.dept || 'All Departments',
        category: d.category || 'Others',
        templateText: d.templateText || '',
        imageUrl: pages[0],
        fileUrl: '',
        fileName: `${pages.length} pages`,
        isImage: true,
        isMultiPage: true,
        pageCount: pages.length,
        _pages: pages,
        date: d.createdAt && d.createdAt.toDate ? d.createdAt.toDate().toLocaleDateString('en-GB') : ''
      });
    }
    clinicalGuidesData = clinicalGuidesData.concat(extra);
  } catch (e) {
    // No guidePages collection yet, or rules not published — carry on with the
    // Apps Script guides alone rather than emptying the tab.
    console.warn('Multi-page guides unavailable:', e.message);
  }
}

/**
 * Opens a multi-page guide in the gallery viewer the roster uploads already use.
 */
function openGuideGallery(id) {
  const g = clinicalGuidesData.find(x => String(x.id) === String(id));
  if (!g || !g._pages || !g._pages.length) return;
  const title = document.getElementById('menuGalleryTitle');
  if (title) title.textContent = `📄 ${g.title} (${g._pages.length} Page${g._pages.length > 1 ? 's' : ''})`;
  const container = document.getElementById('menuGalleryContent');
  if (!container) return;
  container.innerHTML = g._pages.map((src, i) => `
    <div style="width:100%;flex-shrink:0;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,0.25);background:#0f172a">
      <img src="${src}" onclick="openLightbox('${src}')" style="width:100%;height:auto;display:block;cursor:zoom-in">
      <div style="padding:8px 12px;background:rgba(0,0,0,0.75);color:white;font-size:12px;font-weight:700;display:flex;justify-content:space-between">
        <span>Page ${i + 1} of ${g._pages.length}</span>
        <span style="color:#38bdf8;cursor:pointer" onclick="openLightbox('${src}')">🔍 Tap image to Zoom</span>
      </div>
    </div>`).join('');
  document.getElementById('menuGalleryModal')?.classList.remove('hidden');
}

/**
 * Toggles vertical Quick Jump popup
 */
function toggleGuideIndexPopup() {
  const popup = document.getElementById("guideIndexPopup");
  if (!popup) return;
  popup.classList.toggle("hidden");
}

/**
 * Jumps to specific guide card & closes Quick Jump popup
 */
function jumpToGuide(cardId) {
  document.getElementById("guideIndexPopup")?.classList.add("hidden");
  const card = document.getElementById(cardId);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.remove("card-highlighted");
  void card.offsetWidth;
  card.classList.add("card-highlighted");
}

/**
 * Main Render Function for Guides & Documents Tab
 */
function renderClinicalGuides() {
  syncCategoryChipsUI();

  const query = document.getElementById("guideSearchInput")?.value.toLowerCase().trim() || "";
  const deptFilter = document.getElementById("guideDeptSelect")?.value || "all";
  const mainContainer = document.getElementById("guidesResultsGrid");
  const pinnedSection = document.getElementById("pinnedGuidesSection");
  const pinnedGrid = document.getElementById("pinnedGuidesGrid");
  const indexBar = document.getElementById("guideIndexBar");

  if (!mainContainer) return;

  // Filter documents based on Dept, Category & Search
  let filtered = clinicalGuidesData.filter(g => {
    const docDept = g.dept || "All Departments";
    const normalizedCat = normalizeGuideCategory(g.category);

    const matchesDept = (deptFilter === "all") ||
                        (docDept.toLowerCase() === "all departments") ||
                        (docDept.toLowerCase() === deptFilter.toLowerCase());

    const matchesCat = (selectedGuideCategory === "All") ||
                       (normalizedCat.toLowerCase() === selectedGuideCategory.toLowerCase());

    const matchesQuery = !query ||
                         g.title.toLowerCase().includes(query) ||
                         (g.templateText || "").toLowerCase().includes(query) ||
                         normalizedCat.toLowerCase().includes(query) ||
                         docDept.toLowerCase().includes(query);

    return matchesDept && matchesCat && matchesQuery;
  });

  // Separate Pinned / Critical Documents
  const pinnedKeywords = ["needle stick", "uncontrolled sugar", "sugar referral", "consent", "pac", "bedside pac", "joining letter", "pdo letter"];
  
  let pinnedDocs = [];
  let normalDocs = [];

  filtered.forEach(g => {
    const titleLower = (g.title || "").toLowerCase();
    const isPinned = pinnedKeywords.some(kw => titleLower.includes(kw)) || g.isPinned === true;
    // While a search is active the Pinned section is hidden, so routing a
    // match into pinnedDocs made it disappear completely. Send every match to
    // the main grid instead.
    if (isPinned && !query && pinnedDocs.length < 8) {
      pinnedDocs.push(g);
    } else {
      normalDocs.push(g);
    }
  });

  // Render Vertical Quick Jump Index Items
  if (indexBar) {
    if (filtered.length === 0) {
      indexBar.innerHTML = `<span style="font-size:12px;color:var(--text-muted)">No documents match.</span>`;
    } else {
      indexBar.innerHTML = filtered.map((g, idx) => {
        const cardDomId = `guide-card-${g.id}`;
        const isLatest = idx === 0 && !query && deptFilter === "all";
        return `
        <button class="index-pill" style="text-align:left;padding:6px 10px;border-radius:8px;border:1px solid var(--border);background:var(--box-bg);color:var(--text);font-size:12px;font-weight:700;cursor:pointer;width:100%" onclick="jumpToGuide('${cardDomId}')">
          ${isLatest ? '✨ ' : '📄 '}<strong>${g.title}</strong>
        </button>`;
      }).join('');
    }
  }

  // Render Pinned Section
  if (pinnedDocs.length > 0 && !query) {
    pinnedSection.style.display = "block";
    pinnedGrid.innerHTML = pinnedDocs.map(g => createGuideCardHtml(g, true)).join('');
  } else {
    pinnedSection.style.display = "none";
  }

  // Render Main Grid
  if (normalDocs.length === 0 && pinnedDocs.length === 0) {
    if (guidesLoading) {
      mainContainer.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);font-weight:600">Loading documents…</p>`;
      if (pinnedSection) pinnedSection.style.display = "none";
      return;
    }
    mainContainer.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);font-weight:600">No matching guides found.</p>`;
    return;
  }

  mainContainer.innerHTML = normalDocs.map(g => createGuideCardHtml(g, false)).join('');
}

/**
 * Renders individual document card HTML
 */
let guidesLoading = true;

function createGuideCardHtml(g, isPinned = false) {
  const isImage = g.isImage || (g.imageUrl && g.imageUrl.includes("lh3.googleusercontent"));
  const fileLink = g.fileUrl || g.imageUrl || "";
  const safeId = String(g.id).replace(/'/g, "\\'");
  const cardDomId = `guide-card-${g.id}`;
  const deptText = g.dept || "All Departments";
  const categoryBadge = getCategoryBadgeHtml(g.category);

  // One shared button style: these cards are read in a long list, so the
  // controls should not out-weigh the document they belong to.
  const btn = 'flex:1;min-width:74px;padding:5px 4px;border:1px solid var(--border);background:var(--card);color:var(--text);font-weight:800;font-size:10.5px;border-radius:7px;cursor:pointer';
  const iconBtn = 'padding:5px 7px;border:1px solid var(--border);background:var(--box-bg);color:var(--text);font-weight:800;font-size:10.5px;border-radius:7px;cursor:pointer';

  return `
  <div id="${cardDomId}" class="result-card guide-card" style="padding:10px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:var(--shadow-sm);border:1.5px solid var(--border);position:relative">
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px">
        <span class="badge badge-sub" style="font-size:10px;font-weight:700">🏥 ${deptText}</span>
        ${categoryBadge}
      </div>

      <h4 style="margin:0 0 6px 0;font-size:13px;font-weight:800;color:var(--text);line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${g.title}</h4>

      ${isImage && g.imageUrl ? `
        <div style="border-radius:8px;overflow:hidden;height:74px;margin-bottom:6px;background:var(--box-bg);cursor:pointer;border:1px solid var(--border)" onclick="openLightbox('${g.imageUrl}')">
          <img src="${g.imageUrl}" style="width:100%;height:100%;object-fit:cover" loading="lazy" alt="${g.title}">
        </div>
      ` : fileLink ? `
        <div style="padding:7px;background:var(--box-bg);border-radius:8px;margin-bottom:6px;border:1px dashed var(--border);text-align:center">
          <div style="font-size:17px;margin-bottom:1px">📄</div>
          <div style="font-size:10.5px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${g.fileName || "Document File"}</div>
        </div>
      ` : ''}

      ${g.templateText ? `
        <div style="background:var(--box-bg);padding:6px 8px;border-radius:7px;font-size:10.5px;color:var(--text);border:1px dashed var(--border);max-height:44px;overflow-y:auto;white-space:pre-wrap;line-height:1.4">${g.templateText}</div>
      ` : ''}
    </div>

    <div style="display:flex;gap:5px;margin-top:6px;flex-wrap:wrap">
      ${g.templateText ? `<button onclick="copyTemplateText('${encodeURIComponent(g.templateText)}',this)" style="${btn}">📋 Copy</button>` : ''}

      ${g.isMultiPage ? `<button onclick="openGuideGallery('${safeId}')" style="${btn}">📄 ${g.pageCount} Pages</button>` : ''}
      ${!g.isMultiPage && isImage && g.imageUrl ? `<button onclick="openLightbox('${g.imageUrl}')" style="${btn}">🔍 View Photo</button>` : ''}

      ${!isImage && fileLink ? `<a href="${fileLink}" target="_blank" style="flex:1;min-width:74px;padding:5px 4px;border:1px solid var(--border);background:var(--card);color:var(--primary);font-weight:800;font-size:10.5px;border-radius:7px;cursor:pointer;text-align:center;text-decoration:none">📄 Open File</a>` : ''}

      ${window.isAdmin ? `
        ${!g.isMultiPage ? `<button onclick="openEditGuide('${safeId}')" style="${iconBtn}" title="Edit Document">✏️</button>` : ''}
        <button onclick="promptDeleteGuide('${safeId}')" style="${iconBtn};border:none;background:rgba(239,68,68,0.15);color:#ef4444" title="Delete Document">🗑️</button>
      ` : ''}
    </div>
  </div>`;
}

/**
 * Copies template text to clipboard
 */
function copyTemplateText(encodedText, btn) {
  const text = decodeURIComponent(encodedText);
  navigator.clipboard.writeText(text);
  const old = btn.textContent;
  btn.textContent = "✅ Copied!";
  setTimeout(() => btn.textContent = old, 1500);
}

/**
 * Lightbox modal control
 */
let lightboxZoomStep = 0;   // 0 = fit, then 1.6x, then 2.4x

function applyLightboxZoom() {
  const stage = document.getElementById("lightboxStage");
  const img = document.getElementById("lightboxImg");
  if (!stage || !img) return;
  const widths = ["100%", "160%", "240%"];
  img.style.width = widths[lightboxZoomStep] || "100%";
  img.style.maxHeight = lightboxZoomStep === 0 ? "82vh" : "none";
  stage.scrollTop = 0;
  stage.scrollLeft = 0;
}

function toggleLightboxZoom() {
  lightboxZoomStep = (lightboxZoomStep + 1) % 3;
  applyLightboxZoom();
}

function openLightbox(url) {
  const modal = document.getElementById("imageLightboxModal");
  const img = document.getElementById("lightboxImg");
  const dload = document.getElementById("lightboxDownloadBtn");
  if (modal && img) {
    img.src = url;
    if (dload) dload.href = url;
    lightboxZoomStep = 0;
    applyLightboxZoom();
    modal.classList.remove("hidden");
  }
}

function closeLightbox() {
  document.getElementById("imageLightboxModal")?.classList.add("hidden");
  lightboxZoomStep = 0;
}

/**
 * Admin Upload Modal Controls
 */
function openAdminModal() {
  editingGuideId = null;
  const idField = document.getElementById("editingGuideId");
  if (idField) idField.value = "";
  document.getElementById("guideModalTitle").textContent = "📤 Upload Format or Referral Guide";
  document.getElementById("uploadSubmitBtn").textContent = "Publish Live";
  document.getElementById("guideUploadForm").reset();
  document.getElementById("guideDeptFormSelect").value = "All Departments";
  document.getElementById("guideCategorySelect").value = "Referral";
  document.getElementById("currentFileHint").style.display = "none";
  const fileInput = document.getElementById("guideFileInput");
  if (fileInput) fileInput.multiple = true;
  renderGuideFilePreview();
  document.getElementById("adminGuideModal")?.classList.remove("hidden");
}

function openEditGuide(id) {
  const guide = clinicalGuidesData.find(g => String(g.id) === String(id));
  if (!guide) return alert("Guide not found");

  editingGuideId = id;
  document.getElementById("editingGuideId").value = id;
  document.getElementById("guideModalTitle").textContent = "✏️ Edit Guide";
  document.getElementById("uploadSubmitBtn").textContent = "Save Changes";

  document.getElementById("guideTitleInput").value = guide.title || "";
  document.getElementById("guideDeptFormSelect").value = guide.dept || "All Departments";
  document.getElementById("guideCategorySelect").value = normalizeGuideCategory(guide.category) || "Referral";
  document.getElementById("guideTemplateInput").value = guide.templateText || "";
  document.getElementById("adminPinInput").value = "";

  const hint = document.getElementById("currentFileHint");
  if (guide.fileName || guide.imageUrl) {
    hint.style.display = "block";
    hint.innerHTML = `Current file: <strong>${guide.fileName || "Image"}</strong><br><span style="font-size:11px">Leave empty to keep the existing file</span>`;
  } else {
    hint.style.display = "none";
  }

  document.getElementById("guideFileInput").value = "";
  const fi = document.getElementById("guideFileInput");
  if (fi) fi.multiple = false;   // editing replaces one file
  renderGuideFilePreview();
  document.getElementById("adminGuideModal")?.classList.remove("hidden");
}

function closeAdminModal() {
  document.getElementById("adminGuideModal")?.classList.add("hidden");
  editingGuideId = null;
}

/**
 * Admin Form Submission Handler
 */
async function submitGuideUpload(e) {
  e.preventDefault();
  const btn = document.getElementById("uploadSubmitBtn");
  const fileInput = document.getElementById("guideFileInput");
  const isEdit = !!document.getElementById("editingGuideId").value;
  const files = Array.from(fileInput.files || []);

  // Editing touches one existing entry, so it only ever takes one file.
  const queue = isEdit ? files.slice(0, 1) : files;
  const baseTitle = document.getElementById("guideTitleInput").value.trim();
  if (!queue.length && !baseTitle) return;

  // Several files make ONE document with pages, stored in Firestore. The Apps
  // Script has no concept of pages, so this is the only way to do it without
  // changing the backend.
  if (!isEdit && files.length > 1) {
    return await submitMultiPageGuide(files, baseTitle);
  }

  const readAsDataUrl = (file) => new Promise((res) => {
    const reader = new FileReader();
    reader.onload = (evt) => res(evt.target.result);
    reader.readAsDataURL(file);
  });

  const shared = {
    action: isEdit ? "update" : "upload",
    pin: document.getElementById("adminPinInput").value,
    dept: document.getElementById("guideDeptFormSelect").value,
    category: document.getElementById("guideCategorySelect").value,
    templateText: document.getElementById("guideTemplateInput").value
  };
  if (isEdit) shared.id = document.getElementById("editingGuideId").value;

  // One POST per file. Nothing on the Apps Script side changes: each call is
  // the same single-document upload it has always been.
  const entries = queue.length
    ? queue.map((file, i) => ({
        ...shared,
        // several files under one title would collide, so number them
        title: queue.length > 1 ? `${baseTitle} (${i + 1})` : baseTitle,
        fileName: file.name,
        mimeType: file.type,
        file
      }))
    : [{ ...shared, title: baseTitle, fileName: "", mimeType: "", file: null }];

  btn.disabled = true;
  const original = isEdit ? "Save Changes" : "Publish Live";
  const failures = [];
  let done = 0;

  try {
    for (const entry of entries) {
      btn.textContent = entries.length > 1
        ? `Uploading ${done + 1} of ${entries.length}...`
        : "Saving...";
      try {
        const imageBytes = entry.file ? await readAsDataUrl(entry.file) : "";
        const payload = {
          ...shared,
          title: entry.title,
          imageBytes,
          fileName: entry.fileName,
          mimeType: entry.mimeType
        };
        const res = await fetch(APPS_SCRIPT_URL, { method: "POST", body: JSON.stringify(payload) });
        const result = await res.json();
        if (result.status !== "success") failures.push(`${entry.title}: ${result.message || "rejected"}`);
      } catch (err) {
        failures.push(`${entry.title}: ${err.message || "network error"}`);
      }
      done++;
    }
  } finally {
    btn.textContent = original;
    btn.disabled = false;
  }

  if (!failures.length) {
    alert(entries.length > 1
      ? `${entries.length} guides published.`
      : (isEdit ? "Guide updated successfully!" : "Guide published!"));
    closeAdminModal();
    document.getElementById("guideUploadForm").reset();
    renderGuideFilePreview();
    fetchClinicalGuides();
  } else {
    const ok = entries.length - failures.length;
    alert(`${ok} of ${entries.length} saved.\n\nNot saved:\n` + failures.join("\n"));
    if (ok > 0) {
      closeAdminModal();
      document.getElementById("guideUploadForm").reset();
      renderGuideFilePreview();
      fetchClinicalGuides();
    }
  }
}

/**
 * Saves several photos as one guide with pages, in Firestore.
 * Mirrors the roster upload: pages inline up to ~750 KB, the rest in a
 * subcollection, because a Firestore document cannot exceed 1 MiB.
 */
async function submitMultiPageGuide(files, baseTitle) {
  const btn = document.getElementById("uploadSubmitBtn");
  const original = btn.textContent;
  btn.disabled = true;
  try {
    const processed = [];
    for (let i = 0; i < files.length; i++) {
      btn.textContent = `Compressing ${i + 1} of ${files.length}...`;
      const f = files[i];
      const isPdf = f.type.includes("pdf");
      const dataUrl = isPdf ? await readFileAsBase64(f) : await compressImage(f, 1200, 0.72);
      if (dataUrl.length > 900000) {
        throw new Error(`"${f.name}" is too large (${Math.round(dataUrl.length / 1024)} KB). Try a smaller photo.`);
      }
      processed.push(dataUrl);
    }

    const inlinePages = [];
    const overflowPages = [];
    let bytes = 0;
    processed.forEach(url => {
      if (bytes + url.length <= 750000) { inlinePages.push(url); bytes += url.length; }
      else overflowPages.push(url);
    });

    btn.textContent = "Saving...";
    const docRef = await db.collection('guidePages').add({
      title: baseTitle,
      dept: document.getElementById("guideDeptFormSelect").value,
      category: document.getElementById("guideCategorySelect").value,
      templateText: document.getElementById("guideTemplateInput").value,
      pages: inlinePages,
      totalPages: processed.length,
      hasOverflowPages: overflowPages.length > 0,
      uploadedBy: currentUser ? (currentUser.displayName || currentUser.email) : '',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    if (overflowPages.length) {
      const batch = db.batch();
      overflowPages.forEach((url, idx) => {
        const ref = docRef.collection('pages').doc(String(inlinePages.length + idx));
        batch.set(ref, { index: inlinePages.length + idx, dataUrl: url });
      });
      await batch.commit();
    }

    alert(`"${baseTitle}" published with ${processed.length} pages.`);
    closeAdminModal();
    document.getElementById("guideUploadForm").reset();
    renderGuideFilePreview();
    fetchClinicalGuides();
  } catch (e) {
    alert('Upload error: ' + e.message);
  } finally {
    btn.textContent = original;
    btn.disabled = false;
  }
}

/**
 * Lists the files picked, so it is obvious how many entries will be created.
 */
function guideEsc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderGuideFilePreview() {
  const box = document.getElementById("guideFilesPreview");
  const input = document.getElementById("guideFileInput");
  if (!box || !input) return;
  const files = Array.from(input.files || []);
  if (!files.length) { box.innerHTML = ""; return; }
  const rows = files.map((f, i) => {
    const kb = f.size > 1048576 ? (f.size / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(f.size / 1024)) + " KB";
    return `<div class="guide-file-row"><span class="gfr-n">${i + 1}</span><span class="gfr-name">${guideEsc(f.name)}</span><span class="gfr-size">${kb}</span></div>`;
  }).join("");
  box.innerHTML = rows + (files.length > 1
    ? `<div style="font-size:11px;color:var(--text-muted);font-weight:700;margin-top:2px">These ${files.length} will be saved as ONE document with ${files.length} pages.</div>`
    : "");
}

/**
 * Admin Document Deletion Handler
 */
async function promptDeleteGuide(id) {
  // Multi-page guides live in Firestore, not the Apps Script, so the PIN flow
  // and the delete endpoint do not apply to them.
  if (String(id).startsWith('fg_')) {
    if (!confirm('Delete this document? Its pages go with it.')) return;
    try {
      await db.collection('guidePages').doc(String(id).slice(3)).delete();
      alert('Deleted.');
      fetchClinicalGuides();
    } catch (e) {
      alert('Delete failed: ' + e.message);
    }
    return;
  }
  const pin = prompt("Enter Admin PIN to delete:");
  if (!pin) return;
  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "delete", id, pin })
    });
    const result = await res.json();
    if (result.status === "success") {
      alert("Deleted.");
      fetchClinicalGuides();
    } else {
      alert("Error: " + result.message);
    }
  } catch (e) {
    alert("Failed to delete.");
  }
}
