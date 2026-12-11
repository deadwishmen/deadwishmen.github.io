(() => {
  "use strict";

  /* ==========================================================================
     1. CONSTANTS & VERIFIED ACADEMIC DATA
     ========================================================================== */

  const SVG_NS = "http://www.w3.org/2000/svg";
  const EMAIL_ADDRESS = "nguyendatminhvn@gmail.com";
  const THEME_STORAGE_KEY = "mn_sketchbook_theme";
  const BASELINE_TOTAL_CITATIONS = 46;

  const TERM_NOTES = Object.freeze({
    mcfa: {
      title: "mCFA (Multi-modal Cross-Fusion Attention)",
      body: "A two-level context-aware emotion recognition framework combining cross-attention and adaptive modality fusion across facial, bodily, and contextual cues."
    },
    gat: {
      title: "Social Context GAT (v₀ Query Node)",
      body: "A Graph Attention Network modeling classroom peer interactions around the target learner's body representation as the central query node v₀."
    },
    cbm: {
      title: "Concept Bottleneck Models (CBM)",
      body: "A two-stage interpretable architecture that maps visual and temporal cues to human-understandable concepts (pose, act, obj, int, emo) before predicting engagement."
    }
  });

  const BASELINE_PUBLICATIONS = Object.freeze([
    {
      id: "pub-2026-mcfa",
      year: 2026,
      quartile: "Q2",
      stampTone: "gold",
      indexing: "Scopus · WoS (ESCI)",
      publisher: "Springer",
      metrics: "IF 1.5 · SJR 0.432",
      rankScope: "Computer Networks & Communications (Q2) · AI & HCI",
      issn: "2524-521X",
      citations: 5,
      source: "Google Scholar",
      title: "Attention mechanisms for context-aware emotion recognition",
      authors: "Hung Nguyen, Nha Tran, Minh Nguyen, Phi Ta, Hien D. Nguyen",
      venue: "CCF Transactions on Pervasive Computing and Interaction, Vol. 8(2), pp. 253–269 (Springer)",
      doi: "10.1007/s42486-025-00216-w",
      url: "https://www.semanticscholar.org/paper/Attention-mechanisms-for-context-aware-emotion-Nguyen-Tran/4dfc1753bf9290b847d661f42b0d9504fddb29d3",
      tags: ["Affective Computing", "Multimodal", "Cross-Attention"],
      abstract:
        "Proposes mCFA, a context-aware emotion recognition model integrating facial, body, and contextual cues via a two-level attention mechanism: cross-attention modules learn inter-modality interactions while adaptive fusion weights each modality dynamically, demonstrating robustness under occlusion or missing visual cues.",
      bibtex: `@article{nguyen2026attention,
  title     = {Attention mechanisms for context-aware emotion recognition},
  author    = {Nguyen, Hung and Tran, Nha and Nguyen, Minh and Ta, Phi and Nguyen, Hien D.},
  journal   = {CCF Transactions on Pervasive Computing and Interaction},
  volume    = {8},
  number    = {2},
  pages     = {253--269},
  year      = {2026},
  publisher = {Springer},
  issn      = {2524-521X},
  doi       = {10.1007/s42486-025-00216-w}
}`
    },
    {
      id: "pub-2025-appint",
      year: 2025,
      quartile: "Q2",
      stampTone: "gold",
      indexing: "SCIE · Scopus",
      publisher: "Springer",
      metrics: "IF 3.5 · SJR 0.889",
      rankScope: "Artificial Intelligence (Q2 · #120/434 SJR)",
      issn: "0924-669X",
      citations: 11,
      source: "Google Scholar",
      title: "Empowering classroom behavior recognition through hybrid spatial-temporal feature fusion",
      authors: "Hung Nguyen, Nha Tran, Minh Nguyen, Hien D. Nguyen",
      venue: "Applied Intelligence, Vol. 55(12), Article 863 (Springer)",
      doi: "",
      url: "https://www.researchgate.net/publication/393614282_Empowering_classroom_behavior_recognition_through_hybrid_spatial-temporal_feature_fusion",
      tags: ["Computer Vision", "Swin Transformer", "Skeleton LSTM"],
      abstract:
        "Presents a hybrid approach combining Swin Transformer for RGB video frames and skeleton-based LSTM networks to capture spatial-temporal features for recognizing classroom behaviors (reading, writing, sleeping, raising hands), supported by a multimodal RGB and skeleton dataset.",
      bibtex: `@article{nguyen2025empowering,
  title     = {Empowering classroom behavior recognition through hybrid spatial-temporal feature fusion},
  author    = {Nguyen, Hung and Tran, Nha and Nguyen, Minh and Nguyen, Hien D.},
  journal   = {Applied Intelligence},
  volume    = {55},
  number    = {12},
  pages     = {863},
  year      = {2025},
  publisher = {Springer},
  issn      = {0924-669X}
}`
    },
    {
      id: "pub-2023-iaeng",
      year: 2023,
      quartile: "Q3",
      stampTone: "blue",
      indexing: "Scopus · EI Compendex",
      publisher: "IAENG",
      metrics: "SJR Q3 · h-index 32",
      rankScope: "Computer Science (Q3)",
      issn: "1819-9224",
      citations: 19,
      source: "Google Scholar",
      title: "Recognition of student behavior through actions in the classroom",
      authors: "Nha Tran, Hung Nguyen, H. Luong, Minh Nguyen, K. Luong, H. Tran",
      venue: "IAENG International Journal of Computer Science, Vol. 50(3), pp. 1031–1041",
      doi: "",
      url: "https://scholar.google.com/citations?user=SxsRYQQAAAAJ&hl=vi",
      tags: ["Computer Vision", "Action Recognition", "Classroom AI"],
      abstract:
        "Investigates automated recognition of student behaviors through classroom action analysis, providing a practical foundation for monitoring learner engagement and supporting data-informed teaching adjustments.",
      bibtex: `@article{tran2023recognition,
  title     = {Recognition of student behavior through actions in the classroom},
  author    = {Tran, Nha and Nguyen, Hung and Luong, H. and Nguyen, Minh and Luong, K. and Tran, H.},
  journal   = {IAENG International Journal of Computer Science},
  volume    = {50},
  number    = {3},
  pages     = {1031--1041},
  year      = {2023},
  publisher = {IAENG},
  issn      = {1819-9224}
}`
    },
    {
      id: "pub-2023-cheating",
      year: 2023,
      quartile: "Q3",
      stampTone: "blue",
      indexing: "Scopus (2023)",
      publisher: "IAES",
      metrics: "SJR Q3 (2023) · h-index 50",
      rankScope: "Electrical Engineering & Computer Science",
      issn: "2502-4760",
      citations: 5,
      source: "Google Scholar",
      title: "Exploring the potential of skeleton and machine learning in classroom cheating detection",
      authors: "Nha Tran, Minh Nguyen, Tri Le, Tuong Huynh, Tinh Nguyen, Tuan Nguyen",
      venue: "Indonesian Journal of Electrical Engineering and Computer Science, Vol. 32(3), pp. 1533–1544",
      doi: "10.11591/ijeecs.v32.i3.pp1533-1544",
      url: "https://www.researchgate.net/publication/376124953_Exploring_the_potential_of_skeleton_and_machine_learning_in_classroom_cheating_detection",
      tags: ["YOLO-Pose", "Skeleton", "Ac-LSTM"],
      abstract:
        "Applies YOLO-Pose multi-person 2D skeletal keypoint extraction alongside classical ML classifiers (SVM, DT, RF, XGBoost) and Ac-LSTM for real-time exam cheating detection on a multi-angle simulated paper-based exam dataset.",
      bibtex: `@article{tran2023exploring,
  title     = {Exploring the potential of skeleton and machine learning in classroom cheating detection},
  author    = {Tran, Nha and Nguyen, Minh and Le, Tri and Huynh, Tuong and Nguyen, Tinh and Nguyen, Tuan},
  journal   = {Indonesian Journal of Electrical Engineering and Computer Science},
  volume    = {32},
  number    = {3},
  pages     = {1533--1544},
  year      = {2023},
  publisher = {IAES},
  issn      = {2502-4760},
  doi       = {10.11591/ijeecs.v32.i3.pp1533-1544}
}`
    }
  ]);

  const RESEARCH_TABS = Object.freeze({
    multimodal: {
      badge: "Direction 01 · Active Focus",
      title: "Multimodal Student Engagement Recognition",
      desc: "Designing context-aware deep learning architectures that combine facial affective signals, body posture, classroom study objects, and peer interaction graphs for reliable engagement estimation in unconstrained classrooms.",
      workstreams: [
        {
          index: "01",
          title: "Cross-Attention & Adaptive Fusion",
          desc: "Extending mCFA two-level cross-fusion attention to weigh facial, skeletal, and environmental cues dynamically under severe occlusion."
        },
        {
          index: "02",
          title: "Social Context GAT (v₀ Query Node)",
          desc: "Modeling peer-to-peer spatial and behavioral cues around each target learner's body representation as the central query node v₀."
        },
        {
          index: "03",
          title: "Spatial-Temporal Backbone Fusion",
          desc: "Pairing RGB vision transformers (Swin/ViT) with multi-person 2D/3D skeleton kinematics to capture fine-grained classroom actions."
        }
      ],
      pills: ["mCFA", "Social Context GAT", "Swin Transformer", "YOLO-Pose", "RGB + Skeleton"]
    },
    cbm: {
      badge: "Direction 02 · Explainable AI",
      title: "Interpretable Concept Bottleneck Models (CBMs)",
      desc: "Building transparent two-stage classroom AI models that first ground visual-temporal signals into human-readable concepts before inferring student engagement, supporting educator trust and test-time intervention.",
      workstreams: [
        {
          index: "01",
          title: "Five-Group Concept Taxonomy",
          desc: "Mapping visual cues into five semantically coherent concept groups: posture (pose), action (act), study object (obj), interaction (int), and emotion (emo)."
        },
        {
          index: "02",
          title: "Human-in-the-Loop Intervention",
          desc: "Allowing teachers and researchers to audit intermediate concept predictions and correct misdetected cues without retraining the backbone."
        },
        {
          index: "03",
          title: "Concept Faithfulness & Leakage",
          desc: "Measuring intervention efficiency, concept calibration, and cross-classroom generalization to ensure explanations reflect true decision logic."
        }
      ],
      pills: ["Concept Bottleneck", "pose · act · obj · int · emo", "Test-Time Intervention", "Explainable Vision", "Faithfulness"]
    },
    survey: {
      badge: "Direction 03 · Synthesis & Benchmarks",
      title: "Classroom Engagement & Affective AI Survey",
      desc: "Synthesizing datasets, multimodal fusion paradigms, evaluation protocols, and privacy-preserving practices for real-world classroom behavior and engagement analysis.",
      workstreams: [
        {
          index: "01",
          title: "Multimodal Benchmark Audit",
          desc: "Comparing RGB, skeleton, gaze, and multi-angle classroom corpora across annotation granularity, occlusion stress, and class balance."
        },
        {
          index: "02",
          title: "Architecture & Paradigm Taxonomy",
          desc: "Organizing classical pose ML, spatial-temporal transformers, graph neural networks, and emerging vision-language models into a unified map."
        },
        {
          index: "03",
          title: "Responsible & Edge Classroom AI",
          desc: "Reviewing de-identified skeleton representations, on-device inference, and ethical safeguards for educational deployments."
        }
      ],
      pills: ["Systematic Survey", "Classroom Datasets", "Privacy-Preserving AI", "Edge Vision", "Affective Computing"]
    }
  });

  const COAUTHORS = Object.freeze([
    {
      name: "Tran Thanh Nha",
      initials: "TN",
      affiliation: "HCMUE · VITA Lab",
      tone: "blue"
    },
    {
      name: "Nguyen Viet Hung",
      initials: "NH",
      affiliation: "Dean of Faculty of IT · HCMUE",
      tone: "ochre"
    },
    {
      name: "Hien D. Nguyen",
      initials: "HN",
      affiliation: "Assoc. Prof. · UIT — VNU-HCM",
      tone: "red"
    },
    {
      name: "Phi Ta",
      initials: "PT",
      affiliation: "HCMUE · VITA Lab",
      tone: "blue"
    },
    {
      name: "Lê Công Trí",
      initials: "LT",
      affiliation: "UIT — VNU-HCM",
      tone: "ochre"
    },
    {
      name: "Đoàn Minh Trí",
      initials: "DT",
      affiliation: "HCMUTE",
      tone: "red"
    },
    {
      name: "Nguyen Hong Thao Nguyen",
      initials: "NN",
      affiliation: "HCMUE",
      tone: "blue"
    }
  ]);

  const CITATION_SERIES = Object.freeze([
    { year: "2024", count: 8, tone: "ochre" },
    { year: "2025", count: 13, tone: "blue" },
    { year: "2026", count: 25, tone: "red" }
  ]);

  const DESK_ORDER = Object.freeze(["read", "annotate", "type", "sip"]);

  const DESK_STATES = Object.freeze({
    read: {
      badge: "READING",
      tone: "blue",
      sceneClass: "is-reading",
      thought: "studying mCFA & GAT...",
      screenTitle: "paper_notes.md",
      highlights: [true, false, false],
      lines: [
        "# Context-Aware Affect",
        "- Face + Body + Scene",
        "- Cross-attn fusion",
        "- v0: target student",
        "> Mark CBM concepts"
      ],
      status: "READING — Studying multimodal attention cues and classroom context formulation on the open manuscript."
    },
    annotate: {
      badge: "ANNOTATING",
      tone: "ochre",
      sceneClass: "is-reading",
      thought: "highlighting CBM cues...",
      screenTitle: "cbm_concepts.yaml",
      highlights: [true, true, true],
      lines: [
        "cbm_concepts:",
        "  pose: [up, lean, down]",
        "  act:  [write, hand_up]",
        "  obj:  [book, laptop]",
        "  int:  [peer_gat, emo]"
      ],
      status: "ANNOTATING — Highlighting interpretable CBM concept families (pose, act, obj, int, emo) in the margin."
    },
    type: {
      badge: "TYPING",
      tone: "blue",
      sceneClass: "is-typing",
      thought: "coding Social GAT...",
      screenTitle: "social_gat.py",
      highlights: [true, true, false],
      lines: [
        "class SocialGAT(Module):",
        "  def forward(v0, G):",
        "    h = self.gat(v0, G)",
        "    z = self.mcfa(v0, h)",
        "    return cbm_head(z)"
      ],
      status: "TYPING — Implementing Social Context GAT (v₀ query node) in PyTorch and drafting LaTeX ablations."
    },
    sip: {
      badge: "SAVED",
      tone: "sage",
      sceneClass: "",
      thought: "checkpoint saved ✓",
      screenTitle: "train_log.txt",
      highlights: [true, true, true],
      lines: [
        "[ep 48] val_f1 = 0.874",
        "cbm_acc        = 0.912",
        "saved -> mcfa_best.pt",
        "main.tex -> 0 errors",
        "# Coffee break at VITA"
      ],
      status: "SAVED — Experiment checkpoint and LaTeX manuscript saved; taking a warm coffee break."
    }
  });

  /* ==========================================================================
     2. SHARED UTILITIES (DOM, SECURITY, MOTION, CLIPBOARD, TOAST)
     ========================================================================== */

  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function isSafeHttpUrl(value) {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(trimmed);
  }

  function buildSafeDoiUrl(doi) {
    if (typeof doi !== "string") return "";
    const cleaned = doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
    if (!/^10\.\d{4,9}\/[^\s"'<>]+$/.test(cleaned)) return "";
    return `https://doi.org/${cleaned}`;
  }

  function createSvgIcon(iconId, className = "icon") {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", `#${iconId}`);
    svg.appendChild(use);
    return svg;
  }

  function debounce(fn, delayMs) {
    let timerId = null;
    return function debounced(...args) {
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
      timerId = window.setTimeout(() => {
        timerId = null;
        fn.apply(this, args);
      }, delayMs);
    };
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // Ignore storage errors in private browsing or restricted contexts.
    }
  }

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    const msgEl = document.getElementById("toast-message");
    if (msgEl) {
      msgEl.textContent = message;
    } else {
      toast.textContent = message;
    }
    toast.classList.add("is-visible");
    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      toastTimer = null;
    }, 2600);
  }

  async function copyText(text) {
    if (typeof text !== "string" || !text) return false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_err) {
      // Fall through to legacy textarea copy fallback.
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.className = "sr-only";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return Boolean(ok);
    } catch (_err) {
      return false;
    }
  }

  /* ==========================================================================
     3. AVATAR FALLBACK HANDLER
     ========================================================================== */

  function initAvatarFallbacks() {
    const avatars = document.querySelectorAll(".avatar-img");
    avatars.forEach((img) => {
      const showFallback = () => {
        img.hidden = true;
        const parent = img.parentElement;
        if (!parent) return;
        const fallback = parent.querySelector(".avatar-fallback");
        if (fallback) {
          fallback.classList.add("is-visible");
        }
      };

      img.addEventListener("error", showFallback);

      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      }
    });
  }

  /* ==========================================================================
     4. THEME MANAGER
     ========================================================================== */

  let onThemeChangeCallback = null;

  function applyTheme(theme, { persist = false } = {}) {
    const normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = normalized;

    if (persist) {
      storageSet(THEME_STORAGE_KEY, normalized);
    }

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", normalized === "dark" ? "true" : "false");
      toggleBtn.setAttribute(
        "aria-label",
        normalized === "dark" ? "Switch to warm paper light theme" : "Switch to midnight blueprint dark theme"
      );
    }

    const iconUse = document.getElementById("theme-icon-use");
    if (iconUse) {
      iconUse.setAttribute("href", normalized === "dark" ? "#icon-sun" : "#icon-moon");
    }

    if (typeof onThemeChangeCallback === "function") {
      onThemeChangeCallback(normalized);
    }
  }

  function initThemeManager() {
    const saved = storageGet(THEME_STORAGE_KEY);
    const darkMedia =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;
    const initialTheme =
      saved === "light" || saved === "dark"
        ? saved
        : darkMedia && darkMedia.matches
          ? "dark"
          : "light";

    applyTheme(initialTheme, { persist: false });

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next, { persist: true });
        showToast(next === "dark" ? "Midnight Blueprint mode enabled" : "Warm Paper mode enabled");
      });
    }

    if (darkMedia && typeof darkMedia.addEventListener === "function") {
      darkMedia.addEventListener("change", (event) => {
        const stored = storageGet(THEME_STORAGE_KEY);
        if (stored !== "light" && stored !== "dark") {
          applyTheme(event.matches ? "dark" : "light", { persist: false });
        }
      });
    }
  }

  /* ==========================================================================
     5. INTERACTIVE RESEARCH DESK STATECHART & TYPEWRITER
     ========================================================================== */

  function initDeskStatechart() {
    const svg = document.getElementById("research-desk-svg");
    if (!svg) return;

    const thoughtEl = document.getElementById("desk-thought-text");
    const screenTitleEl = document.getElementById("desk-screen-title");
    const cursorRect = document.getElementById("desk-cursor-rect");
    const codeLineEls = [1, 2, 3, 4, 5].map((n) => document.getElementById(`desk-code-${n}`));
    const highlightEls = [1, 2, 3].map((n) => document.getElementById(`hl-${n}`));

    const eventBtns = Array.from(document.querySelectorAll(".sc-event-btn"));
    const playAllBtn = document.getElementById("sc-play-all");
    const playIconUse = document.getElementById("sc-play-icon-use");
    const playLabel = document.getElementById("sc-play-label");
    const resetBtn = document.getElementById("sc-reset");
    const statusDot = document.getElementById("sc-status-dot");
    const statusText = document.getElementById("sc-status-text");
    const toggleLogicBtn = document.getElementById("sc-toggle-logic");
    const logicPanel = document.getElementById("sc-logic-panel");
    const logicStateBadge = document.getElementById("sc-logic-state-badge");

    const baseCursorX = cursorRect ? Number.parseFloat(cursorRect.getAttribute("x") || "0") : 0;
    const baseCursorY = cursorRect ? Number.parseFloat(cursorRect.getAttribute("y") || "0") : 0;
    const lineBaselineOffset = (() => {
      if (!cursorRect || Number.isNaN(baseCursorY)) return -9;
      let closestDiff = -9;
      let minDist = Infinity;
      codeLineEls.forEach((lineEl) => {
        if (!lineEl) return;
        const ly = Number.parseFloat(lineEl.getAttribute("y") || "NaN");
        if (Number.isNaN(ly)) return;
        const diff = baseCursorY - ly;
        if (Math.abs(diff) < minDist) {
          minDist = Math.abs(diff);
          closestDiff = diff;
        }
      });
      return minDist <= 18 ? closestDiff : -9;
    })();

    let currentState = "type";
    let autoPlay = !prefersReducedMotion();
    let autoTimer = null;
    let typeTimer = null;

    function clearTimers() {
      if (autoTimer !== null) {
        window.clearTimeout(autoTimer);
        autoTimer = null;
      }
      if (typeTimer !== null) {
        window.clearTimeout(typeTimer);
        typeTimer = null;
      }
    }

    function updateCursorForLine(lineIndex, text) {
      if (!cursorRect) return;
      const lineEl = codeLineEls[lineIndex];
      if (!lineEl) return;

      const lineX = Number.parseFloat(lineEl.getAttribute("x") || String(baseCursorX));
      const lineY = Number.parseFloat(lineEl.getAttribute("y") || String(baseCursorY));
      let textWidth = text.length * 5.2;

      try {
        if (typeof lineEl.getComputedTextLength === "function") {
          const measured = lineEl.getComputedTextLength();
          if (Number.isFinite(measured) && measured >= 0) {
            textWidth = measured;
          }
        }
      } catch (_err) {
        // Fallback width already computed.
      }

      const maxCursorX = lineX + 162;
      const nextX = Math.min(lineX + textWidth + 3, maxCursorX);
      const nextY = lineY + lineBaselineOffset;
      cursorRect.setAttribute("x", nextX.toFixed(1));
      cursorRect.setAttribute("y", nextY.toFixed(1));
    }

    function updatePlayButtonUI() {
      if (playIconUse) {
        playIconUse.setAttribute("href", autoPlay ? "#icon-pause" : "#icon-play");
      }
      if (playLabel) {
        playLabel.textContent = autoPlay ? "Auto: ON" : "Auto: OFF";
      }
      if (playAllBtn) {
        playAllBtn.setAttribute("aria-pressed", autoPlay ? "true" : "false");
        playAllBtn.classList.toggle("is-active", autoPlay);
      }
    }

    function renderLinesImmediate(lines) {
      codeLineEls.forEach((el, idx) => {
        if (!el) return;
        el.textContent = lines[idx] || "";
      });
      const lastIdx = Math.max(0, lines.length - 1);
      updateCursorForLine(lastIdx, lines[lastIdx] || "");
    }

    function startTypewriter(lines) {
      if (typeTimer !== null) {
        window.clearTimeout(typeTimer);
        typeTimer = null;
      }

      if (prefersReducedMotion()) {
        renderLinesImmediate(lines);
        return;
      }

      codeLineEls.forEach((el) => {
        if (el) el.textContent = "";
      });

      let lineIdx = 0;
      let charIdx = 0;

      const step = () => {
        if (lineIdx >= lines.length || lineIdx >= codeLineEls.length) {
          typeTimer = null;
          return;
        }

        const fullLine = lines[lineIdx] || "";
        const lineEl = codeLineEls[lineIdx];
        if (!lineEl) {
          lineIdx += 1;
          charIdx = 0;
          typeTimer = window.setTimeout(step, 30);
          return;
        }

        charIdx += 2;
        const partial = fullLine.slice(0, charIdx);
        lineEl.textContent = partial;
        updateCursorForLine(lineIdx, partial);

        if (charIdx >= fullLine.length) {
          lineIdx += 1;
          charIdx = 0;
          typeTimer = window.setTimeout(step, 140);
        } else {
          typeTimer = window.setTimeout(step, 26);
        }
      };

      step();
    }

    function scheduleNextAuto() {
      if (autoTimer !== null) {
        window.clearTimeout(autoTimer);
        autoTimer = null;
      }
      if (!autoPlay || prefersReducedMotion()) return;

      autoTimer = window.setTimeout(() => {
        const idx = DESK_ORDER.indexOf(currentState);
        const nextKey = DESK_ORDER[(idx + 1) % DESK_ORDER.length];
        transitionTo(nextKey, { fromUser: false });
      }, 5200);
    }

    function transitionTo(stateKey, { fromUser = false } = {}) {
      const cfg = DESK_STATES[stateKey];
      if (!cfg) return;

      currentState = stateKey;

      if (fromUser && autoPlay) {
        autoPlay = false;
        updatePlayButtonUI();
      }

      clearTimers();

      svg.classList.remove("is-typing", "is-reading");
      if (cfg.sceneClass) {
        svg.classList.add(cfg.sceneClass);
      }

      if (thoughtEl) thoughtEl.textContent = cfg.thought;
      if (screenTitleEl) screenTitleEl.textContent = cfg.screenTitle;

      highlightEls.forEach((el, idx) => {
        if (!el) return;
        el.classList.toggle("is-lit", Boolean(cfg.highlights[idx]));
      });

      eventBtns.forEach((btn) => {
        const isCurrent = btn.dataset.event === stateKey;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });

      if (statusDot) {
        statusDot.dataset.tone = cfg.tone;
      }
      if (statusText) {
        statusText.textContent = cfg.status;
      }
      if (logicStateBadge) {
        logicStateBadge.textContent = cfg.badge;
      }

      startTypewriter(cfg.lines);
      scheduleNextAuto();
    }

    eventBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const eventKey = btn.dataset.event;
        if (eventKey) {
          transitionTo(eventKey, { fromUser: true });
        }
      });
    });

    const clickableGroups = svg.querySelectorAll(".desk-clickable");
    clickableGroups.forEach((group) => {
      const activate = () => {
        const action = group.dataset.action;
        if (action && DESK_STATES[action]) {
          transitionTo(action, { fromUser: true });
        }
      };

      group.addEventListener("click", activate);
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      });
    });

    if (playAllBtn) {
      playAllBtn.addEventListener("click", () => {
        if (prefersReducedMotion()) {
          autoPlay = false;
          updatePlayButtonUI();
          showToast("Auto-loop paused because reduced motion is enabled");
          return;
        }
        autoPlay = !autoPlay;
        updatePlayButtonUI();
        if (autoPlay) {
          scheduleNextAuto();
        } else if (autoTimer !== null) {
          window.clearTimeout(autoTimer);
          autoTimer = null;
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        autoPlay = !prefersReducedMotion();
        updatePlayButtonUI();
        transitionTo("type", { fromUser: false });
      });
    }

    if (toggleLogicBtn && logicPanel) {
      toggleLogicBtn.addEventListener("click", () => {
        const isOpen = logicPanel.classList.toggle("is-open");
        toggleLogicBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", (event) => {
        if (event.matches) {
          autoPlay = false;
          clearTimers();
          updatePlayButtonUI();
          const cfg = DESK_STATES[currentState];
          if (cfg) renderLinesImmediate(cfg.lines);
        }
      });
    }

    updatePlayButtonUI();
    transitionTo("type", { fromUser: false });
  }

  /* ==========================================================================
     6. TERM MARGIN NOTES POPOVER
     ========================================================================== */

  function initTermNotes() {
    const tooltip = document.getElementById("term-tooltip");
    const triggers = Array.from(document.querySelectorAll(".term-note[data-term]"));
    if (!tooltip || triggers.length === 0) return;

    let activeTrigger = null;
    let isPinned = false;

    function hideTooltip() {
      tooltip.classList.remove("is-visible");
      tooltip.setAttribute("aria-hidden", "true");
      if (activeTrigger) {
        activeTrigger.setAttribute("aria-expanded", "false");
      }
      activeTrigger = null;
      isPinned = false;
    }

    function positionTooltip(trigger) {
      const rect = trigger.getBoundingClientRect();
      const pad = 12;

      tooltip.style.left = `${pad}px`;
      tooltip.style.top = `${pad}px`;

      const tipRect = tooltip.getBoundingClientRect();
      const maxLeft = Math.max(pad, window.innerWidth - tipRect.width - pad);
      const preferredLeft = rect.left + rect.width / 2 - tipRect.width / 2;
      const clampedLeft = Math.min(Math.max(preferredLeft, pad), maxLeft);

      const spaceAbove = rect.top - pad;
      let top = rect.top - tipRect.height - 10;
      if (spaceAbove < tipRect.height + 10) {
        top = Math.min(rect.bottom + 10, window.innerHeight - tipRect.height - pad);
      }

      tooltip.style.left = `${Math.round(clampedLeft)}px`;
      tooltip.style.top = `${Math.round(Math.max(pad, top))}px`;
    }

    function showTooltip(trigger, { pin = false } = {}) {
      const key = trigger.dataset.term;
      const note = key ? TERM_NOTES[key] : null;
      if (!note) return;

      if (activeTrigger && activeTrigger !== trigger) {
        activeTrigger.setAttribute("aria-expanded", "false");
      }

      const titleEl = document.createElement("strong");
      titleEl.className = "term-tooltip-title";
      titleEl.textContent = note.title;

      const bodyEl = document.createElement("p");
      bodyEl.className = "term-tooltip-body";
      bodyEl.textContent = note.body;

      tooltip.replaceChildren(titleEl, bodyEl);
      tooltip.classList.add("is-visible");
      tooltip.setAttribute("aria-hidden", "false");
      trigger.setAttribute("aria-expanded", "true");

      activeTrigger = trigger;
      isPinned = pin;
      positionTooltip(trigger);
    }

    triggers.forEach((trigger) => {
      trigger.setAttribute("aria-expanded", "false");

      trigger.addEventListener("mouseenter", () => {
        if (!isPinned) showTooltip(trigger, { pin: false });
      });

      trigger.addEventListener("mouseleave", () => {
        if (!isPinned && activeTrigger === trigger) {
          hideTooltip();
        }
      });

      trigger.addEventListener("focus", () => {
        showTooltip(trigger, { pin: false });
      });

      trigger.addEventListener("blur", () => {
        if (!isPinned && activeTrigger === trigger) {
          hideTooltip();
        }
      });

      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        if (isPinned && activeTrigger === trigger) {
          hideTooltip();
        } else {
          showTooltip(trigger, { pin: true });
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (!activeTrigger) return;
      if (!tooltip.contains(event.target) && !activeTrigger.contains(event.target)) {
        hideTooltip();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && activeTrigger) {
        const triggerToFocus = activeTrigger;
        hideTooltip();
        triggerToFocus.focus();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (activeTrigger) hideTooltip();
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      if (activeTrigger) positionTooltip(activeTrigger);
    });
  }

  /* ==========================================================================
     7. RESEARCH TABS (WAI-ARIA TABS WITH KEYBOARD NAVIGATION)
     ========================================================================== */

  function initResearchTabs() {
    const tabs = Array.from(document.querySelectorAll(".research-tab[data-tab]"));
    const panel = document.getElementById("research-panel");
    if (tabs.length === 0 || !panel) return;

    function renderPanel(tabKey, activeTabEl) {
      const data = RESEARCH_TABS[tabKey];
      if (!data) return;

      const frag = document.createDocumentFragment();

      const wrapper = document.createElement("div");
      wrapper.className = "stack-md";

      const headerStack = document.createElement("div");
      headerStack.className = "stack-sm";

      const badge = document.createElement("span");
      badge.className = "tag tag--blue font-mono";
      badge.textContent = data.badge;

      const heading = document.createElement("h3");
      heading.textContent = data.title;

      const desc = document.createElement("p");
      desc.textContent = data.desc;

      headerStack.append(badge, heading, desc);
      wrapper.appendChild(headerStack);

      const grid = document.createElement("div");
      grid.className = "grid-workstreams";

      data.workstreams.forEach((ws) => {
        const card = document.createElement("article");
        card.className = "workstream-card";

        const idxEl = document.createElement("span");
        idxEl.className = "font-mono tag tag--ochre";
        idxEl.textContent = ws.index;

        const wsTitle = document.createElement("h4");
        wsTitle.textContent = ws.title;

        const wsDesc = document.createElement("p");
        wsDesc.textContent = ws.desc;

        card.append(idxEl, wsTitle, wsDesc);
        grid.appendChild(card);
      });

      wrapper.appendChild(grid);

      const pillRow = document.createElement("div");
      pillRow.className = "cluster";
      data.pills.forEach((pillText) => {
        const pill = document.createElement("span");
        pill.className = "tag font-mono";
        pill.textContent = pillText;
        pillRow.appendChild(pill);
      });
      wrapper.appendChild(pillRow);
      frag.appendChild(wrapper);

      panel.replaceChildren(frag);

      if (activeTabEl && activeTabEl.id) {
        panel.setAttribute("aria-labelledby", activeTabEl.id);
      }
    }

    function selectTab(targetTab, { moveFocus = false } = {}) {
      const tabKey = targetTab.dataset.tab;
      if (!tabKey || !RESEARCH_TABS[tabKey]) return;

      tabs.forEach((tab) => {
        const isSelected = tab === targetTab;
        tab.classList.toggle("is-active", isSelected);
        tab.setAttribute("aria-selected", isSelected ? "true" : "false");
        tab.setAttribute("tabindex", isSelected ? "0" : "-1");
      });

      renderPanel(tabKey, targetTab);

      if (moveFocus) {
        targetTab.focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        selectTab(tab, { moveFocus: false });
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          selectTab(tabs[nextIndex], { moveFocus: true });
        }
      });
    });

    const initialTab = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];
    selectTab(initialTab, { moveFocus: false });
  }

  /* ==========================================================================
     8. BIBTEX MODAL DIALOG (FOCUS TRAP + ESCAPE + COPY)
     ========================================================================== */

  let openBibtexModalFn = null;

  function initBibtexModal() {
    const modal = document.getElementById("bibtex-modal");
    const titleEl = document.getElementById("bibtex-modal-title");
    const contentEl = document.getElementById("bibtex-content");
    const closeBtn = document.getElementById("bibtex-close");
    const copyBtn = document.getElementById("bibtex-copy");

    if (!modal || !contentEl) return;

    let lastFocused = null;

    function getFocusable(container) {
      return Array.from(
        container.querySelectorAll(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hidden && el.offsetParent !== null);
    }

    function closeModal() {
      if (modal.hidden && !modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.hidden = true;
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
      lastFocused = null;
    }

    function openModal(pub, openerEl) {
      lastFocused = openerEl || document.activeElement;
      if (titleEl) {
        titleEl.textContent = `BibTeX Citation · ${pub.year || ""}`.trim();
      }
      contentEl.textContent = pub.bibtex || "";
      modal.hidden = false;
      modal.classList.add("is-open");

      window.requestAnimationFrame(() => {
        if (copyBtn) {
          copyBtn.focus();
        } else if (closeBtn) {
          closeBtn.focus();
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    modal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusables = getFocusable(modal);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const copied = await copyText(contentEl.textContent || "");
        showToast(copied ? "BibTeX citation copied to clipboard" : "Unable to copy automatically — please copy manually");
      });
    }

    openBibtexModalFn = openModal;
  }

  /* ==========================================================================
     9. PUBLICATIONS LIST, FILTERING & OPENALEX LIVE SYNC
     ========================================================================== */

  function appendHighlightedAuthors(parentEl, authorsText) {
    const pattern = /(Minh Nguyen|Nguyễn Đạt Minh|Dat Minh Nguyen)/gi;
    let lastIndex = 0;
    let match = pattern.exec(authorsText);

    while (match !== null) {
      if (match.index > lastIndex) {
        parentEl.appendChild(document.createTextNode(authorsText.slice(lastIndex, match.index)));
      }
      const strong = document.createElement("strong");
      strong.textContent = match[0];
      parentEl.appendChild(strong);
      lastIndex = pattern.lastIndex;
      match = pattern.exec(authorsText);
    }

    if (lastIndex < authorsText.length) {
      parentEl.appendChild(document.createTextNode(authorsText.slice(lastIndex)));
    }
  }

  function reconstructOpenAlexAbstract(invertedIndex) {
    if (!invertedIndex || typeof invertedIndex !== "object") return "";
    const words = [];
    Object.keys(invertedIndex).forEach((word) => {
      const positions = invertedIndex[word];
      if (!Array.isArray(positions)) return;
      positions.forEach((pos) => {
        if (Number.isInteger(pos) && pos >= 0 && pos < 1200) {
          words[pos] = word;
        }
      });
    });
    return words.filter(Boolean).join(" ").trim();
  }

  function buildGeneratedBibtex(pub) {
    const firstAuthorLast = (pub.authors.split(",")[0] || "nguyen")
      .trim()
      .split(/\s+/)
      .pop()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "nguyen";
    const titleSlug = (pub.title.split(/\s+/)[0] || "paper")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "paper";
    const citeKey = `${firstAuthorLast}${pub.year || "2026"}${titleSlug}`;

    const lines = [
      `@article{${citeKey},`,
      `  title   = {${pub.title}},`,
      `  author  = {${pub.authors}},`,
      `  journal = {${pub.venue}},`,
      `  year    = {${pub.year || ""}}`
    ];
    if (pub.doi) {
      lines[lines.length - 1] += ",";
      lines.push(`  doi     = {${pub.doi}}`);
    }
    lines.push("}");
    return lines.join("\n");
  }

  function normalizeTitleKey(title) {
    return String(title || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function initPublications() {
    const listEl = document.getElementById("publications-list");
    const yearFiltersEl = document.getElementById("year-filters");
    const searchInput = document.getElementById("pub-search");
    const syncBtn = document.getElementById("sync-live-btn");
    const syncDot = document.getElementById("sync-dot");
    const syncStatusText = document.getElementById("sync-status-text");
    const syncIcon = document.getElementById("sync-icon");
    const totalCitationsEl = document.getElementById("metric-total-citations");

    if (!listEl) return;

    let publications = BASELINE_PUBLICATIONS.map((pub) => ({
      ...pub,
      tags: [...pub.tags]
    }));
    let selectedYear = "all";
    let searchQuery = "";
    let isSyncing = false;

    function setSyncStatus(tone, text, spinning) {
      if (syncDot) syncDot.dataset.tone = tone;
      if (syncStatusText) syncStatusText.textContent = text;
      if (syncIcon) syncIcon.classList.toggle("is-spinning", Boolean(spinning));
      if (syncBtn) syncBtn.disabled = Boolean(spinning);
    }

    function renderYearFilters() {
      if (!yearFiltersEl) return;
      const years = Array.from(new Set(publications.map((p) => String(p.year)))).sort(
        (a, b) => Number(b) - Number(a)
      );

      if (selectedYear !== "all" && !years.includes(selectedYear)) {
        selectedYear = "all";
      }

      const frag = document.createDocumentFragment();
      const options = ["all", ...years];

      options.forEach((yr) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-ink btn-ink--subtle btn-ink--sm pub-filter";
        btn.dataset.year = yr;
        const active = selectedYear === yr;
        if (active) btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", active ? "true" : "false");
        btn.textContent = yr === "all" ? `All (${publications.length})` : yr;
        frag.appendChild(btn);
      });

      yearFiltersEl.replaceChildren(frag);
    }

    function matchesFilters(pub) {
      if (selectedYear !== "all" && String(pub.year) !== selectedYear) {
        return false;
      }
      if (!searchQuery) return true;
      const haystack = [
        pub.title,
        pub.authors,
        pub.venue,
        pub.quartile,
        pub.indexing,
        pub.publisher,
        pub.rankScope,
        pub.doi,
        pub.year,
        pub.abstract,
        ...(pub.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(searchQuery);
    }

    function buildPublicationCard(pub) {
      const article = document.createElement("article");
      article.className = "pub-card";
      article.dataset.pubId = pub.id;

      // Header strip
      const header = document.createElement("div");
      header.className = "pub-header";

      const badges = document.createElement("div");
      badges.className = "pub-badges";

      const yearTag = document.createElement("span");
      yearTag.className = "tag font-mono";
      yearTag.textContent = String(pub.year);
      badges.appendChild(yearTag);

      if (pub.quartile) {
        const stamp = document.createElement("span");
        stamp.className = `ink-stamp ${pub.stampTone === "gold" ? "ink-stamp--gold" : "ink-stamp--blue"}`;
        stamp.textContent = pub.quartile;
        badges.appendChild(stamp);
      }

      if (pub.indexing) {
        const idxTag = document.createElement("span");
        idxTag.className = "tag tag--blue";
        idxTag.textContent = pub.indexing;
        badges.appendChild(idxTag);
      }

      if (pub.publisher) {
        const pubTag = document.createElement("span");
        pubTag.className = "tag";
        pubTag.textContent = pub.publisher;
        badges.appendChild(pubTag);
      }

      if (pub.source) {
        const srcTag = document.createElement("span");
        srcTag.className = "tag tag--sage font-mono";
        srcTag.textContent = pub.source;
        badges.appendChild(srcTag);
      }

      const metrics = document.createElement("div");
      metrics.className = "pub-metrics font-mono";

      if (pub.metrics) {
        const metricSpan = document.createElement("span");
        metricSpan.className = "tag tag--ochre";
        metricSpan.textContent = pub.metrics;
        metrics.appendChild(metricSpan);
      }

      const citeCount = Number.isFinite(Number(pub.citations)) ? Number(pub.citations) : 0;
      const citeSpan = document.createElement("span");
      citeSpan.className = "tag";
      citeSpan.textContent = citeCount === 1 ? "1 citation" : `${citeCount} citations`;
      metrics.appendChild(citeSpan);

      header.append(badges, metrics);
      article.appendChild(header);

      // Body
      const body = document.createElement("div");
      body.className = "pub-body";

      const titleEl = document.createElement("h3");
      titleEl.className = "pub-title";
      if (isSafeHttpUrl(pub.url)) {
        const link = document.createElement("a");
        link.href = pub.url.trim();
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = pub.title;
        titleEl.appendChild(link);
      } else {
        titleEl.textContent = pub.title;
      }
      body.appendChild(titleEl);

      const authorsEl = document.createElement("p");
      authorsEl.className = "pub-authors";
      appendHighlightedAuthors(authorsEl, pub.authors);
      body.appendChild(authorsEl);

      const venueEl = document.createElement("p");
      venueEl.className = "pub-venue";
      venueEl.textContent = pub.venue;
      body.appendChild(venueEl);

      const metaParts = [];
      if (pub.rankScope) metaParts.push(`Scope: ${pub.rankScope}`);
      if (pub.issn) metaParts.push(`ISSN ${pub.issn}`);
      const safeDoiUrl = buildSafeDoiUrl(pub.doi);

      if (metaParts.length > 0 || safeDoiUrl) {
        const metaBox = document.createElement("div");
        metaBox.className = "pub-meta-box";
        if (metaParts.length > 0) {
          metaBox.appendChild(document.createTextNode(metaParts.join(" · ")));
        }
        if (safeDoiUrl) {
          if (metaParts.length > 0) {
            metaBox.appendChild(document.createTextNode(" · DOI: "));
          } else {
            metaBox.appendChild(document.createTextNode("DOI: "));
          }
          const doiLink = document.createElement("a");
          doiLink.href = safeDoiUrl;
          doiLink.target = "_blank";
          doiLink.rel = "noopener noreferrer";
          doiLink.textContent = pub.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
          metaBox.appendChild(doiLink);
        }
        body.appendChild(metaBox);
      }

      article.appendChild(body);

      // Footer
      const footer = document.createElement("div");
      footer.className = "pub-footer";

      const tagCluster = document.createElement("div");
      tagCluster.className = "cluster";
      (pub.tags || []).forEach((t) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = t;
        tagCluster.appendChild(tag);
      });

      const actions = document.createElement("div");
      actions.className = "pub-actions";

      const abstractId = `abstract-${pub.id}`;

      if (pub.abstract) {
        const absBtn = document.createElement("button");
        absBtn.type = "button";
        absBtn.className = "btn-ink btn-ink--subtle btn-ink--sm toggle-abstract";
        absBtn.dataset.pubId = pub.id;
        absBtn.setAttribute("aria-expanded", "false");
        absBtn.setAttribute("aria-controls", abstractId);
        absBtn.appendChild(createSvgIcon("icon-chevron-down"));
        const absLabel = document.createElement("span");
        absLabel.textContent = "Read Abstract";
        absBtn.appendChild(absLabel);
        actions.appendChild(absBtn);
      }

      const bibBtn = document.createElement("button");
      bibBtn.type = "button";
      bibBtn.className = "btn-ink btn-ink--subtle btn-ink--sm open-bibtex";
      bibBtn.dataset.pubId = pub.id;
      bibBtn.appendChild(createSvgIcon("icon-quote"));
      const bibLabel = document.createElement("span");
      bibLabel.textContent = "Cite BibTeX";
      bibBtn.appendChild(bibLabel);
      actions.appendChild(bibBtn);

      const externalHref = isSafeHttpUrl(pub.url) ? pub.url.trim() : safeDoiUrl;
      if (externalHref) {
        const paperLink = document.createElement("a");
        paperLink.className = "btn-ink btn-ink--primary btn-ink--sm";
        paperLink.href = externalHref;
        paperLink.target = "_blank";
        paperLink.rel = "noopener noreferrer";
        const paperLabel = document.createElement("span");
        paperLabel.textContent = "Paper";
        paperLink.appendChild(paperLabel);
        paperLink.appendChild(createSvgIcon("icon-external-link"));
        actions.appendChild(paperLink);
      }

      footer.append(tagCluster, actions);
      body.appendChild(footer);

      if (pub.abstract) {
        const panel = document.createElement("div");
        panel.className = "accordion-panel";
        panel.id = abstractId;

        const inner = document.createElement("div");
        inner.className = "accordion-inner";

        const absBox = document.createElement("div");
        absBox.className = "pub-abstract stack-sm";

        const absHeading = document.createElement("span");
        absHeading.className = "font-mono tag tag--ochre";
        absHeading.textContent = "Abstract";

        const absText = document.createElement("p");
        absText.textContent = pub.abstract;

        absBox.append(absHeading, absText);
        inner.appendChild(absBox);
        panel.appendChild(inner);
        body.appendChild(panel);
      }

      return article;
    }

    function renderPublications() {
      const filtered = publications
        .filter(matchesFilters)
        .sort((a, b) => Number(b.year) - Number(a.year) || Number(b.citations || 0) - Number(a.citations || 0));

      const frag = document.createDocumentFragment();

      if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state stack-sm";

        const msg = document.createElement("p");
        msg.textContent = "No publications matched your current search or year filter.";

        const resetFilterBtn = document.createElement("button");
        resetFilterBtn.type = "button";
        resetFilterBtn.className = "btn-ink btn-ink--subtle btn-ink--sm reset-pub-filters";
        resetFilterBtn.textContent = "Show all publications";

        empty.append(msg, resetFilterBtn);
        frag.appendChild(empty);
      } else {
        filtered.forEach((pub) => {
          frag.appendChild(buildPublicationCard(pub));
        });
      }

      listEl.replaceChildren(frag);
    }

    if (yearFiltersEl) {
      yearFiltersEl.addEventListener("click", (event) => {
        const btn = event.target.closest(".pub-filter");
        if (!btn) return;
        selectedYear = btn.dataset.year || "all";
        renderYearFilters();
        renderPublications();
      });
    }

    if (searchInput) {
      const handleSearch = debounce((value) => {
        searchQuery = value.trim().toLowerCase();
        renderPublications();
      }, 180);

      searchInput.addEventListener("input", (event) => {
        handleSearch(event.target.value || "");
      });
    }

    listEl.addEventListener("click", (event) => {
      const toggleBtn = event.target.closest(".toggle-abstract");
      if (toggleBtn) {
        const targetId = toggleBtn.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;
        const isOpen = panel.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        const label = toggleBtn.querySelector("span");
        if (label) label.textContent = isOpen ? "Hide Abstract" : "Read Abstract";
        const useEl = toggleBtn.querySelector("use");
        if (useEl) useEl.setAttribute("href", isOpen ? "#icon-chevron-up" : "#icon-chevron-down");
        return;
      }

      const bibBtn = event.target.closest(".open-bibtex");
      if (bibBtn) {
        const pubId = bibBtn.dataset.pubId;
        const pub = publications.find((p) => p.id === pubId);
        if (pub && typeof openBibtexModalFn === "function") {
          openBibtexModalFn(pub, bibBtn);
        }
        return;
      }

      const resetFiltersBtn = event.target.closest(".reset-pub-filters");
      if (resetFiltersBtn) {
        selectedYear = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        renderYearFilters();
        renderPublications();
      }
    });

    async function syncLivePapers({ manual = false } = {}) {
      if (isSyncing) return;
      isSyncing = true;
      setSyncStatus("ochre", "Syncing OpenAlex...", true);

      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timeoutId = controller ? window.setTimeout(() => controller.abort(), 7500) : null;

      try {
        const doiFilter = "doi:10.1007/s42486-025-00216-w|10.11591/ijeecs.v32.i3.pp1533-1544";
        const selectFields =
          "id,doi,title,publication_year,cited_by_count,authorships,primary_location,abstract_inverted_index,concepts";
        const urls = [
          `https://api.openalex.org/works?filter=${encodeURIComponent(doiFilter)}&select=${selectFields}&per-page=10`,
          `https://api.openalex.org/works?search=${encodeURIComponent("Minh Nguyen Nha Tran classroom")}&select=${selectFields}&per-page=10`
        ];

        const responses = await Promise.all(
          urls.map((u) =>
            fetch(u, {
              headers: { Accept: "application/json" },
              signal: controller ? controller.signal : undefined
            })
          )
        );

        const okResponses = responses.filter((r) => r.ok);
        if (okResponses.length === 0) {
          throw new Error("OpenAlex returned non-OK status");
        }

        const payloads = await Promise.all(okResponses.map((r) => r.json()));
        const works = payloads.flatMap((p) => (Array.isArray(p.results) ? p.results : []));

        const merged = publications.map((p) => ({ ...p, tags: [...p.tags] }));
        let addedCount = 0;

        works.forEach((work) => {
          if (!work || !work.title) return;

          const workDoi = typeof work.doi === "string"
            ? work.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim().toLowerCase()
            : "";
          const workTitleKey = normalizeTitleKey(work.title);

          const existing = merged.find((p) => {
            const pDoi = (p.doi || "").trim().toLowerCase();
            if (workDoi && pDoi && workDoi === pDoi) return true;
            return normalizeTitleKey(p.title) === workTitleKey;
          });

          if (existing) {
            if (Number.isFinite(work.cited_by_count) && work.cited_by_count > existing.citations) {
              existing.citations = work.cited_by_count;
            }
            return;
          }

          const authorNames = Array.isArray(work.authorships)
            ? work.authorships
                .map((a) => (a && a.author && a.author.display_name ? a.author.display_name.trim() : ""))
                .filter(Boolean)
            : [];
          const authorJoined = authorNames.join(", ");
          const hasMinh = /(minh\s+nguyen|nguyen\s+(dat\s+)?minh|nguyễn\s+đạt\s+minh)/i.test(authorJoined);
          const hasKnownCollaborator =
            /(nha\s+tran|tran\s+thanh\s+nha|hung\s+nguyen|nguyen\s+viet\s+hung|hien\s+d\.?\s+nguyen|phi\s+ta)/i.test(
              authorJoined
            );

          if (!hasMinh || !hasKnownCollaborator) return;

          const landingUrl =
            work.primary_location && isSafeHttpUrl(work.primary_location.landing_page_url)
              ? work.primary_location.landing_page_url
              : buildSafeDoiUrl(workDoi);
          const venueName =
            work.primary_location &&
            work.primary_location.source &&
            work.primary_location.source.display_name
              ? work.primary_location.source.display_name
              : "Peer-Reviewed Publication";

          const conceptTags = Array.isArray(work.concepts)
            ? work.concepts
                .slice(0, 3)
                .map((c) => (c && c.display_name ? c.display_name : ""))
                .filter(Boolean)
            : [];

          const newPub = {
            id: `openalex-${workTitleKey.slice(0, 24).replace(/\s+/g, "-")}-${work.publication_year || "new"}`,
            year: Number(work.publication_year) || new Date().getFullYear(),
            quartile: "",
            stampTone: "blue",
            indexing: "OpenAlex Indexed",
            publisher: "",
            metrics: "",
            rankScope: "",
            issn: "",
            citations: Number.isFinite(work.cited_by_count) ? work.cited_by_count : 0,
            source: "OpenAlex Live",
            title: String(work.title).trim(),
            authors: authorJoined,
            venue: venueName,
            doi: workDoi,
            url: landingUrl,
            tags: conceptTags.length > 0 ? conceptTags : ["Research"],
            abstract: reconstructOpenAlexAbstract(work.abstract_inverted_index),
            bibtex: ""
          };
          newPub.bibtex = buildGeneratedBibtex(newPub);
          merged.push(newPub);
          addedCount += 1;
        });

        publications = merged;

        if (totalCitationsEl) {
          const sumLive = publications.reduce((acc, p) => acc + (Number(p.citations) || 0), 0);
          totalCitationsEl.textContent = String(Math.max(BASELINE_TOTAL_CITATIONS, sumLive));
        }

        renderYearFilters();
        renderPublications();

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        setSyncStatus("sage", `Live synced · ${hh}:${mm}`, false);

        if (manual) {
          showToast(
            addedCount > 0
              ? `Synced OpenAlex (+${addedCount} new paper${addedCount > 1 ? "s" : ""})`
              : "OpenAlex live sync complete — all verified papers up to date"
          );
        }
      } catch (_err) {
        setSyncStatus("sage", "Verified baseline loaded", false);
        if (manual) {
          showToast("Offline or OpenAlex unavailable — showing verified baseline");
        }
      } finally {
        if (timeoutId !== null) window.clearTimeout(timeoutId);
        isSyncing = false;
      }
    }

    if (syncBtn) {
      syncBtn.addEventListener("click", () => {
        syncLivePapers({ manual: true });
      });
    }

    renderYearFilters();
    renderPublications();

    // Non-blocking background sync after initial baseline render
    window.setTimeout(() => {
      syncLivePapers({ manual: false });
    }, 600);
  }

  /* ==========================================================================
     10. HAND-INKED SVG CITATION BAR CHART
     ========================================================================== */

  function renderCitationChart() {
    const container = document.getElementById("citation-chart-container");
    if (!container) return;

    const tooltip = document.getElementById("chart-tooltip");
    const subtitle = document.getElementById("chart-subtitle");

    const existingSvg = container.querySelector("svg.ink-chart");
    if (existingSvg) {
      existingSvg.remove();
    }

    const styles = window.getComputedStyle(document.documentElement);
    const token = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;

    const inkPrimary = token("--ink-primary", "#1E2128");
    const inkMuted = token("--ink-muted", "#5F6675");
    const borderInk = token("--border-ink", "#1E2128");
    const gridStroke = token("--border-hairline", "rgba(30, 33, 40, 0.2)");
    const paperSheet = token("--bg-sheet", "#FFFDF7");

    const toneMap = {
      ochre: {
        stroke: token("--accent-ochre", "#9E6910"),
        wash: token("--accent-ochre-wash", "rgba(233, 180, 76, 0.28)")
      },
      blue: {
        stroke: token("--accent-blue", "#244FA8"),
        wash: token("--accent-blue-wash", "rgba(36, 79, 168, 0.16)")
      },
      red: {
        stroke: token("--accent-red", "#B94429"),
        wash: token("--accent-red-wash", "rgba(185, 68, 41, 0.16)")
      }
    };

    const total = CITATION_SERIES.reduce((acc, d) => acc + d.count, 0);
    if (subtitle) {
      subtitle.textContent = `Total ${total} citations across 2024–2026 · Hover or focus any bar`;
    }

    const width = 460;
    const height = 240;
    const pad = { top: 32, right: 24, bottom: 42, left: 44 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const maxVal = 30;

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "ink-chart");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("role", "img");
    svg.setAttribute(
      "aria-label",
      `Citations per year bar chart: ${CITATION_SERIES.map((d) => `${d.year} has ${d.count} citations`).join(", ")}.`
    );

    // Cross-hatch patterns
    const defs = document.createElementNS(SVG_NS, "defs");
    Object.entries(toneMap).forEach(([toneKey, colors]) => {
      const pattern = document.createElementNS(SVG_NS, "pattern");
      pattern.setAttribute("id", `ink-hatch-${toneKey}`);
      pattern.setAttribute("width", "10");
      pattern.setAttribute("height", "10");
      pattern.setAttribute("patternUnits", "userSpaceOnUse");
      pattern.setAttribute("patternTransform", "rotate(35)");

      const bgRect = document.createElementNS(SVG_NS, "rect");
      bgRect.setAttribute("width", "10");
      bgRect.setAttribute("height", "10");
      bgRect.setAttribute("fill", colors.wash);

      const line1 = document.createElementNS(SVG_NS, "line");
      line1.setAttribute("x1", "0");
      line1.setAttribute("y1", "0");
      line1.setAttribute("x2", "0");
      line1.setAttribute("y2", "10");
      line1.setAttribute("stroke", colors.stroke);
      line1.setAttribute("stroke-width", "1.6");
      line1.setAttribute("stroke-opacity", "0.55");

      const line2 = document.createElementNS(SVG_NS, "line");
      line2.setAttribute("x1", "0");
      line2.setAttribute("y1", "5");
      line2.setAttribute("x2", "10");
      line2.setAttribute("y2", "5");
      line2.setAttribute("stroke", colors.stroke);
      line2.setAttribute("stroke-width", "0.8");
      line2.setAttribute("stroke-opacity", "0.25");

      pattern.append(bgRect, line1, line2);
      defs.appendChild(pattern);
    });
    svg.appendChild(defs);

    // Horizontal dashed gridlines & Y labels
    const ticks = [0, 10, 20, 30];
    ticks.forEach((tickVal) => {
      const y = pad.top + plotH - (tickVal / maxVal) * plotH;

      const gridLine = document.createElementNS(SVG_NS, "line");
      gridLine.setAttribute("x1", String(pad.left));
      gridLine.setAttribute("y1", y.toFixed(1));
      gridLine.setAttribute("x2", String(width - pad.right));
      gridLine.setAttribute("y2", y.toFixed(1));
      gridLine.setAttribute("stroke", tickVal === 0 ? borderInk : gridStroke);
      gridLine.setAttribute("stroke-width", tickVal === 0 ? "1.8" : "1.1");
      if (tickVal > 0) {
        gridLine.setAttribute("stroke-dasharray", "4 4");
      }
      svg.appendChild(gridLine);

      const yLabel = document.createElementNS(SVG_NS, "text");
      yLabel.setAttribute("x", String(pad.left - 10));
      yLabel.setAttribute("y", (y + 4).toFixed(1));
      yLabel.setAttribute("text-anchor", "end");
      yLabel.setAttribute("fill", inkMuted);
      yLabel.setAttribute("font-size", "11");
      yLabel.setAttribute("font-family", "var(--font-mono, monospace)");
      yLabel.textContent = String(tickVal);
      svg.appendChild(yLabel);
    });

    // Left Y-axis ink line
    const yAxis = document.createElementNS(SVG_NS, "line");
    yAxis.setAttribute("x1", String(pad.left));
    yAxis.setAttribute("y1", String(pad.top - 4));
    yAxis.setAttribute("x2", String(pad.left));
    yAxis.setAttribute("y2", String(pad.top + plotH + 2));
    yAxis.setAttribute("stroke", borderInk);
    yAxis.setAttribute("stroke-width", "1.8");
    yAxis.setAttribute("stroke-linecap", "round");
    svg.appendChild(yAxis);

    function hideChartTooltip() {
      if (!tooltip) return;
      tooltip.classList.remove("is-visible");
      tooltip.setAttribute("aria-hidden", "true");
    }

    function showChartTooltip(datum, groupEl) {
      if (!tooltip) return;
      const pct = total > 0 ? Math.round((datum.count / total) * 100) : 0;

      const strong = document.createElement("strong");
      strong.textContent = `${datum.year}: ${datum.count} citations`;

      const sub = document.createElement("span");
      sub.textContent = ` (${pct}% of tracked total)`;

      tooltip.replaceChildren(strong, sub);
      tooltip.style.right = "auto";
      tooltip.classList.add("is-visible");
      tooltip.setAttribute("aria-hidden", "false");

      const containerRect = container.getBoundingClientRect();
      const barRect = groupEl.getBoundingClientRect();
      const tipRect = tooltip.getBoundingClientRect();

      const rawLeft = barRect.left - containerRect.left + barRect.width / 2 - tipRect.width / 2;
      const maxLeft = Math.max(8, containerRect.width - tipRect.width - 8);
      const clampedLeft = Math.min(Math.max(rawLeft, 8), maxLeft);
      const rawTop = barRect.top - containerRect.top - tipRect.height - 8;
      const clampedTop = Math.max(6, rawTop);

      tooltip.style.left = `${Math.round(clampedLeft)}px`;
      tooltip.style.top = `${Math.round(clampedTop)}px`;
    }

    // Bars
    const slotW = plotW / CITATION_SERIES.length;
    const barW = Math.min(72, slotW * 0.56);

    CITATION_SERIES.forEach((datum, idx) => {
      const barH = Math.max(8, (datum.count / maxVal) * plotH);
      const x = pad.left + idx * slotW + (slotW - barW) / 2;
      const y = pad.top + plotH - barH;
      const pct = total > 0 ? Math.round((datum.count / total) * 100) : 0;

      const group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("class", "ink-bar-group");
      group.setAttribute("tabindex", "0");
      group.setAttribute("role", "button");
      group.setAttribute("aria-label", `Year ${datum.year}: ${datum.count} citations, ${pct} percent of total`);

      // Hard ink offset shadow
      const shadow = document.createElementNS(SVG_NS, "rect");
      shadow.setAttribute("x", (x + 4).toFixed(1));
      shadow.setAttribute("y", (y + 4).toFixed(1));
      shadow.setAttribute("width", barW.toFixed(1));
      shadow.setAttribute("height", Math.max(4, barH - 4).toFixed(1));
      shadow.setAttribute("rx", "4");
      shadow.setAttribute("fill", borderInk);
      shadow.setAttribute("fill-opacity", "0.22");

      // White paper backing so hatch looks crisp
      const baseFill = document.createElementNS(SVG_NS, "rect");
      baseFill.setAttribute("x", x.toFixed(1));
      baseFill.setAttribute("y", y.toFixed(1));
      baseFill.setAttribute("width", barW.toFixed(1));
      baseFill.setAttribute("height", barH.toFixed(1));
      baseFill.setAttribute("rx", "4");
      baseFill.setAttribute("fill", paperSheet);

      // Hatched main bar
      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", x.toFixed(1));
      rect.setAttribute("y", y.toFixed(1));
      rect.setAttribute("width", barW.toFixed(1));
      rect.setAttribute("height", barH.toFixed(1));
      rect.setAttribute("rx", "4");
      rect.setAttribute("fill", `url(#ink-hatch-${datum.tone})`);
      rect.setAttribute("stroke", borderInk);
      rect.setAttribute("stroke-width", "1.8");

      // Handwritten value label
      const valText = document.createElementNS(SVG_NS, "text");
      valText.setAttribute("x", (x + barW / 2).toFixed(1));
      valText.setAttribute("y", (y - 9).toFixed(1));
      valText.setAttribute("text-anchor", "middle");
      valText.setAttribute("fill", inkPrimary);
      valText.setAttribute("font-size", "19");
      valText.setAttribute("font-family", "var(--font-hand, cursive)");
      valText.textContent = String(datum.count);

      // Year label below X-axis
      const yearText = document.createElementNS(SVG_NS, "text");
      yearText.setAttribute("x", (x + barW / 2).toFixed(1));
      yearText.setAttribute("y", String(pad.top + plotH + 24));
      yearText.setAttribute("text-anchor", "middle");
      yearText.setAttribute("fill", inkPrimary);
      yearText.setAttribute("font-size", "12");
      yearText.setAttribute("font-weight", "600");
      yearText.setAttribute("font-family", "var(--font-mono, monospace)");
      yearText.textContent = datum.year;

      group.append(shadow, baseFill, rect, valText, yearText);

      group.addEventListener("mouseenter", () => showChartTooltip(datum, group));
      group.addEventListener("mouseleave", hideChartTooltip);
      group.addEventListener("focus", () => showChartTooltip(datum, group));
      group.addEventListener("blur", hideChartTooltip);
      group.addEventListener("click", () => showChartTooltip(datum, group));
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showChartTooltip(datum, group);
        } else if (event.key === "Escape") {
          hideChartTooltip();
        }
      });

      svg.appendChild(group);
    });

    if (tooltip && tooltip.parentElement === container) {
      container.insertBefore(svg, tooltip);
    } else {
      container.appendChild(svg);
    }
  }

  /* ==========================================================================
     11. CO-AUTHORS LEDGER
     ========================================================================== */

  function renderCoauthors() {
    const listEl = document.getElementById("coauthors-list");
    if (!listEl) return;

    const itemTag = listEl.tagName === "UL" || listEl.tagName === "OL" ? "li" : "div";
    const frag = document.createDocumentFragment();

    COAUTHORS.forEach((person) => {
      const item = document.createElement(itemTag);
      item.className = "coauthor-item";

      const badge = document.createElement("span");
      badge.className = `coauthor-badge coauthor-badge--${person.tone}`;
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = person.initials;

      const info = document.createElement("div");

      const nameEl = document.createElement("p");
      nameEl.className = "coauthor-name";
      nameEl.textContent = person.name;

      const affEl = document.createElement("p");
      affEl.className = "coauthor-affiliation";
      affEl.textContent = person.affiliation;

      info.append(nameEl, affEl);
      item.append(badge, info);
      frag.appendChild(item);
    });

    listEl.replaceChildren(frag);
  }

  /* ==========================================================================
     12. NAVIGATION, SCROLL-SPY, PROGRESS LINE & MOBILE DRAWER
     ========================================================================== */

  function initNavigationAndScroll() {
    const progressEl = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("back-to-top");
    const desktopLinks = Array.from(document.querySelectorAll("#desktop-nav .nav-link"));
    const dockLinks = Array.from(document.querySelectorAll("#mobile-dock .mobile-dock-link"));

    const sectionIds = ["hero", "about", "research", "publications", "metrics", "connect"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function setActiveSection(activeId) {
      desktopLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        const isActive = href === `#${activeId}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });

      dockLinks.forEach((link) => {
        const target = link.dataset.section || (link.getAttribute("href") || "").replace(/^#/, "");
        const isActive = target === activeId || (activeId === "metrics" && target === "publications");
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      const visibleMap = new Map();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleMap.set(entry.target.id, entry.intersectionRatio);
            } else {
              visibleMap.delete(entry.target.id);
            }
          });

          if (visibleMap.size > 0) {
            let bestId = null;
            let bestRatio = -1;
            visibleMap.forEach((ratio, id) => {
              if (ratio > bestRatio) {
                bestRatio = ratio;
                bestId = id;
              }
            });
            if (bestId) setActiveSection(bestId);
          }
        },
        {
          rootMargin: "-18% 0px -55% 0px",
          threshold: [0, 0.15, 0.35, 0.6]
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    let rafPending = false;

    function updateScrollUI() {
      rafPending = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressEl) {
        progressEl.style.setProperty("--scroll-progress", ratio.toFixed(4));
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle("is-visible", scrollTop > 420);
      }

      if (scrollTop < 120) {
        setActiveSection("hero");
      } else if (docHeight > 0 && docHeight - scrollTop < 80) {
        setActiveSection("connect");
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(updateScrollUI);
        }
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth"
        });
      });
    }

    // Mobile drawer
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuBtn && mobileMenu) {
      const setDrawerOpen = (open, { restoreFocus = false } = {}) => {
        mobileMenu.hidden = !open;
        mobileMenu.classList.toggle("is-open", open);
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");

        const iconUse = menuBtn.querySelector("use");
        if (iconUse) {
          iconUse.setAttribute("href", open ? "#icon-x" : "#icon-menu");
        }

        if (!open && restoreFocus) {
          menuBtn.focus();
        }
      };

      menuBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        const currentlyOpen = mobileMenu.classList.contains("is-open") && !mobileMenu.hidden;
        setDrawerOpen(!currentlyOpen);
      });

      mobileMenu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener("click", (event) => {
        if (mobileMenu.hidden) return;
        if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target)) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileMenu.hidden) {
          setDrawerOpen(false, { restoreFocus: true });
        }
      });
    }

    updateScrollUI();
  }

  /* ==========================================================================
     13. EMAIL COPY BUTTONS
     ========================================================================== */

  function initEmailCopyButtons() {
    const ids = ["hero-copy-email", "copy-email-btn"];
    ids.forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;

      btn.addEventListener("click", async () => {
        const ok = await copyText(EMAIL_ADDRESS);
        if (ok) {
          showToast(`Copied ${EMAIL_ADDRESS}`);
          const useEl = btn.querySelector("use");
          const prevHref = useEl ? useEl.getAttribute("href") : null;
          if (useEl) useEl.setAttribute("href", "#icon-check");
          window.setTimeout(() => {
            if (useEl && prevHref) useEl.setAttribute("href", prevHref);
          }, 1600);
        } else {
          showToast(`Email: ${EMAIL_ADDRESS}`);
        }
      });
    });
  }

  /* ==========================================================================
     14. BOOTSTRAP
     ========================================================================== */

  function init() {
    initAvatarFallbacks();
    onThemeChangeCallback = () => {
      renderCitationChart();
    };
    initThemeManager();
    initDeskStatechart();
    initTermNotes();
    initResearchTabs();
    initBibtexModal();
    initPublications();
    renderCitationChart();
    renderCoauthors();
    initNavigationAndScroll();
    initEmailCopyButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
