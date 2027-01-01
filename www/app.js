const fileInput = document.getElementById('file-input');
const addImageInput = document.getElementById('add-image-input');
const fontInput = document.getElementById('font-input');
const btnOpen = document.getElementById('btn-open');
const btnOpenCenter = document.getElementById('btn-open-center');
const btnLayers = document.getElementById('btn-layers');
const btnExport = document.getElementById('btn-export');
const emptyState = document.getElementById('empty-state');
const canvasInfo = document.getElementById('canvas-info');
const viewport = document.getElementById('viewport');
const canvasWrapper = document.getElementById('canvas-wrapper');
const layersStack = document.getElementById('layers-stack');
const cloneSourceMarker = document.getElementById('clone-source-marker');
const transformBox = document.getElementById('transform-box');
const guideV = document.getElementById('guide-v');
const guideH = document.getElementById('guide-h');
const addTextPopup = document.getElementById('add-text-popup');
const floatingUndoRedo = document.getElementById('floating-undo-redo');
const btnUndoFloat = document.getElementById('btn-undo-float');
const btnRedoFloat = document.getElementById('btn-redo-float');

const measureCanvas = document.createElement('canvas');
const measureCtx = measureCanvas.getContext('2d');

// Elemen Pengaturan Cleaning
const cleanControls = document.getElementById('clean-controls');
const brushSizeRow = document.getElementById('brush-size-row');
const inputBrushSize = document.getElementById('input-brush-size');
const valBrushSize = document.getElementById('val-brush-size');
const btnUndoClean = document.getElementById('btn-undo-clean');

const copypenSizeRow = document.getElementById('copypen-size-row');
const inputCopyPenSize = document.getElementById('input-copypen-size');
const valCopyPenSize = document.getElementById('val-copypen-size');
const inputCopyPenBrushSize = document.getElementById('input-copypen-brush-size');
const valCopyPenBrushSize = document.getElementById('val-copypen-brush-size');
const btnUndoCopyPen = document.getElementById('btn-undo-copypen');

const brushColorRow = document.getElementById('brush-color-row');
const inputBrushColor = document.getElementById('input-brush-color');
const colorSwatches = document.querySelectorAll('.color-swatch');
const copypenRow = document.getElementById('copypen-row');
const shapeRow = document.getElementById('shape-row');
const shapeToolBtns = document.querySelectorAll('.shape-tool-btn');
const btnSetSource = document.getElementById('btn-set-source');
const shapeBtns = document.querySelectorAll('.shape-btn');
const copypenHint = document.getElementById('copypen-hint');

// Elemen Pengaturan Teks & Laci Tarik
const textControls = document.getElementById('text-controls');
const textDrawerHandle = document.getElementById('text-drawer-handle');
const inputSize = document.getElementById('input-size');
const valSize = document.getElementById('val-size');
const inputWord = document.getElementById('input-word');
const valWord = document.getElementById('val-word');
const inputLine = document.getElementById('input-line');
const valLine = document.getElementById('val-line');
const inputStrokeColor = document.getElementById('input-stroke-color');
const inputStrokeWidth = document.getElementById('input-stroke-width');
const valStrokeWidth = document.getElementById('val-stroke-width');
const inputWidthScale = document.getElementById('input-width-scale');
const valWidthScale = document.getElementById('val-width-scale');
const lblResetWidth = document.getElementById('lbl-reset-width');
const inputCurve = document.getElementById('input-curve');
const valCurve = document.getElementById('val-curve');
const lblResetCurve = document.getElementById('lbl-reset-curve');
const inputRotate = document.getElementById('input-rotate');
const valRotate = document.getElementById('val-rotate');
const lblResetRotate = document.getElementById('lbl-reset-rotate');
const btnOpenFontLib = document.getElementById('btn-open-font-lib');
const currentFontLabel = document.getElementById('current-font-label');
const inputColor = document.getElementById('input-color');
const alignBtns = document.querySelectorAll('.align-btn');
const btnEditText = document.getElementById('btn-edit-text');
const btnDeleteText = document.getElementById('btn-delete-text');
const btnDuplicateText = document.getElementById('btn-duplicate-text');

// Elemen Mode Atur Gambar (Transformasi)
const transformControls = document.getElementById('transform-controls');
const inputTfScale = document.getElementById('input-tf-scale');
const valTfScale = document.getElementById('val-tf-scale');
const inputTfRotate = document.getElementById('input-tf-rotate');
const valTfRotate = document.getElementById('val-tf-rotate');
const btnTfCancel = document.getElementById('btn-tf-cancel');
const btnTfApply = document.getElementById('btn-tf-apply');

// Elemen Modal Font
const fontModal = document.getElementById('font-modal');
const btnImportFont = document.getElementById('btn-import-font');
const fontSearchInput = document.getElementById('font-search-input');
const fontFilterTabs = document.querySelectorAll('.font-tab');
const fontModalBody = document.getElementById('font-modal-body');
const btnCancelFont = document.getElementById('btn-cancel-font');
const btnCloseFont = document.getElementById('btn-close-font');

// Elemen Modal Teks
const textModal = document.getElementById('text-modal');
const textEditorInput = document.getElementById('text-editor-input');
const btnCancelText = document.getElementById('btn-cancel-text');
const btnSaveText = document.getElementById('btn-save-text');

// Elemen Modal Layer
const layerModal = document.getElementById('layer-modal');
const layerList = document.getElementById('layer-list');
const btnAddImgLayer = document.getElementById('btn-add-img-layer');
const btnAddCleanLayer = document.getElementById('btn-add-clean-layer');
const btnCloseLayers = document.getElementById('btn-close-layers');
const inputLayerBlend = document.getElementById('input-layer-blend');
const btnLayerInvert = document.getElementById('btn-layer-invert');
const btnLayerFlipH = document.getElementById('btn-layer-fliph');
const btnLayerFlipV = document.getElementById('btn-layer-flipv');
const inputLayerOpacity = document.getElementById('input-layer-opacity');
const valLayerOpacity = document.getElementById('val-layer-opacity');

// Elemen Modal Ekspor
const exportModal = document.getElementById('export-modal');
const exportFilename = document.getElementById('export-filename');
const exportFormat = document.getElementById('export-format');
const btnCancelExport = document.getElementById('btn-cancel-export');
const btnConfirmExport = document.getElementById('btn-confirm-export');
const exportFolderLabel = document.getElementById('export-folder-label');
const exportFolderNote = document.getElementById('export-folder-note');
const btnPickFolder = document.getElementById('btn-pick-folder');

// Toast notifikasi singkat
const toastEl = document.createElement('div');
toastEl.className = 'toast-msg';
document.body.appendChild(toastEl);
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1200);
}

const SNAP_THRESHOLD = 15;

// --- Data Pustaka Font ---
const FONT_CATEGORIES = ['Dialog', 'Teriakan', 'Narasi', 'SFX', 'Bisikan', 'Catatan'];
const CATEGORY_PREVIEWS = {
  Dialog: 'HALO! APA KABAR?',
  Teriakan: 'DIALOG & TERIAKAN',
  Narasi: 'JUDUL & NARASI',
  SFX: 'BOOM! CRASH!',
  Bisikan: 'Bisikan pelan...',
  Catatan: 'Catatan kecil...'
};

const PRESET_FONTS = [
  { id: 'preset_sans', name: 'Sans-serif', cssValue: 'sans-serif', type: 'preset', category: 'Dialog' },
  { id: 'preset_comic', name: 'Comic', cssValue: "'Comic Sans MS', cursive", type: 'preset', category: 'Dialog' },
  { id: 'preset_serif', name: 'Serif', cssValue: 'serif', type: 'preset', category: 'Narasi' },
  { id: 'preset_mono', name: 'Monospace', cssValue: 'monospace', type: 'preset', category: 'Catatan' }
];

const BLEND_LABELS = {
  normal: 'Normal',
  multiply: 'Multiply',
  screen: 'Light',
  lighten: 'Lighten',
  darken: 'Dark',
  overlay: 'Overlay',
  difference: 'Difference'
};

let importedFonts = [];
let recentFontCssList = JSON.parse(localStorage.getItem('tk_recent_fonts') || '[]');
let activeFontTab = 'all';
let fontSearchQuery = '';
let fontBeforeModal = null;
let openFontFolder = null;
let layerCounter = 0;

const state = {
  imageLoaded: false,
  activeTool: 'move',
  scale: 1,
  x: 0,
  y: 0,
  imgWidth: 0,
  imgHeight: 0,
  layers: [],
  activeLayerId: null,
  brushSize: 30,
  brushColor: '#ffffff',
  copyPenSize: 30,
  copyPenBrushSize: 30,
  history: [],
  redoStack: [],
  cloneSource: null,
  cloneShape: 'circle',
    shapeType: 'oval',
  settingCloneSource: true,
  selectedTextId: null,
  editingTextId: null,
  textSnapshotBeforeModal: null,
  pendingTextX: 0,
  pendingTextY: 0,
  lastTextStyle: {
    fontSize: null,
    fontFamily: 'sans-serif',
    color: '#000000',
    textAlign: 'center',
    wordSpacing: 0,
    lineHeight: 1.25,
    strokeColor: '#ffffff',
    strokeWidth: 0,
    widthScale: 100,
    curve: 0,
    rotation: 0
  }
};

// Gaya teks terakhir disimpan agar tidak kembali ke default setelah aplikasi ditutup
const TEXT_STYLE_KEY = 'yumetype_last_text_style';
try {
  const saved = JSON.parse(localStorage.getItem(TEXT_STYLE_KEY));
  if (saved) Object.assign(state.lastTextStyle, saved);
} catch (e) {}

function saveLastTextStyle() {
  try {
    localStorage.setItem(TEXT_STYLE_KEY, JSON.stringify(state.lastTextStyle));
  } catch (e) {}
}

// --- Mode Transformasi Gambar (Geser, Perbesar/Perkecil, Putar) ---
const transformState = {
  active: false,
  layer: null,
  isNewLayer: false,
  sourceCanvas: null,
  backupCanvas: null,
  x: 0,
  y: 0,
  scale: 1,
  rotation: 0
};

// --- Tombol Rotasi di Border Teks & Gambar ---
function createRotHandle() {
  const rot = document.createElement('div');
  rot.className = 'rot-handle';
  rot.innerHTML = '<div class="rot-arc"></div><div class="rot-stem"></div><div class="rot-knob">↻</div><div class="rot-badge">0°</div>';
  return rot;
}

// Angka derajat dibuat tetap tegak walau kotaknya diputar / layernya dibalik
function setRotBadge(root, deg, flipH, flipV) {
  const badge = root.querySelector('.rot-badge');
  if (!badge) return;
  badge.textContent = deg + '°';
  badge.style.transform = `rotate(${-deg}deg) scale(${flipH ? -1 : 1}, ${flipV ? -1 : 1})`;
}

// Sudut dihitung di koordinat layar, jadi hasilnya sama di zoom berapa pun
let rotDrag = null;
function beginRotDrag(el, touch, startDeg) {
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  rotDrag = { cx, cy, startDeg, startAngle: Math.atan2(touch.clientY - cy, touch.clientX - cx) };
}

function rotDragDegrees(touch, dir) {
  const now = Math.atan2(touch.clientY - rotDrag.cy, touch.clientX - rotDrag.cx);
  let deg = rotDrag.startDeg + (now - rotDrag.startAngle) * 180 / Math.PI * dir;
  deg = ((deg + 180) % 360 + 360) % 360 - 180;
  const snap = Math.round(deg / 90) * 90;
  if (Math.abs(deg - snap) <= 4) deg = snap;
  return Math.round(deg);
}

// Skala "pas halaman" bila rasio gambar (hampir) sama dengan halaman, selain itu null
function getPageFitScale(w, h) {
  const ratio = (w / h) / (state.imgWidth / state.imgHeight);
  if (Math.abs(ratio - 1) > 0.03) return null;
  return Math.min(state.imgWidth / w, state.imgHeight / h);
}

// Menempel ke ukuran pas dan ke tengah halaman saat sudah dekat
function snapTransform() {
  const src = transformState.sourceCanvas;
  const fit = src && getPageFitScale(src.width, src.height);
  if (!fit) return;
  if (Math.abs(transformState.scale / fit - 1) < 0.025) transformState.scale = fit;
  const near = 8 / state.scale;
  if (Math.abs(transformState.x - state.imgWidth / 2) < near) transformState.x = state.imgWidth / 2;
  if (Math.abs(transformState.y - state.imgHeight / 2) < near) transformState.y = state.imgHeight / 2;
}

// Pratinjau dipotong di tepi halaman, supaya sama dengan hasil setelah "Selesai"
function clipPreviewToPage(src, w, h) {
  const rad = -transformState.rotation * Math.PI / 180;
  const points = [[0, 0], [state.imgWidth, 0], [state.imgWidth, state.imgHeight], [0, state.imgHeight]].map(([px, py]) => {
    const dx = px - transformState.x;
    const dy = py - transformState.y;
    const lx = dx * Math.cos(rad) - dy * Math.sin(rad) + w / 2 - transformBox.clientLeft;
    const ly = dx * Math.sin(rad) + dy * Math.cos(rad) + h / 2 - transformBox.clientTop;
    return `${lx}px ${ly}px`;
  });
  src.style.clipPath = `polygon(${points.join(', ')})`;
}

function renderTransformPreview() {
  if (!transformState.active || !transformState.sourceCanvas) return;
  const src = transformState.sourceCanvas;
  const w = src.width * transformState.scale;
  const h = src.height * transformState.scale;

  transformBox.style.display = 'block';
  transformBox.style.width = w + 'px';
  transformBox.style.height = h + 'px';
  transformBox.style.left = (transformState.x - w / 2) + 'px';
  transformBox.style.top = (transformState.y - h / 2) + 'px';
  transformBox.style.transform = `rotate(${transformState.rotation}deg)`;
  setRotBadge(transformBox, transformState.rotation);
  clipPreviewToPage(src, w, h);
}

function startTransformMode(layer, sourceCanvas, isNewLayer = false, initScale = 1, initX = null, initY = null) {
  transformState.active = true;
  transformState.layer = layer;
  transformState.isNewLayer = isNewLayer;
  transformState.sourceCanvas = sourceCanvas;

    if (isNewLayer) {
    transformState.backupCanvas = null;
    transformState.backupTiles = null;
  } else if (layer.tiled) {
    transformState.backupTiles = layer.tiled.snapshot();
    transformState.backupCanvas = null;
  } else {
    const bk = document.createElement('canvas');
    bk.width = state.imgWidth;
    bk.height = state.imgHeight;
    bk.getContext('2d').drawImage(layer.canvas, 0, 0);
    transformState.backupCanvas = bk;
    transformState.backupTiles = null;
  }

  transformState.x = initX !== null ? initX : state.imgWidth / 2;
  transformState.y = initY !== null ? initY : state.imgHeight / 2;
  transformState.scale = initScale;
  transformState.rotation = 0;

  if (layer.tiled) layer.tiled.clear();
  else if (layer.canvas) layer.canvas.getContext('2d').clearRect(0, 0, state.imgWidth, state.imgHeight);
  const oldPrev = transformBox.querySelector('.tf-preview-canvas');
  if (oldPrev) oldPrev.remove();
  sourceCanvas.className = 'tf-preview-canvas';
  sourceCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  sourceCanvas.style.opacity = layer.opacity / 100;
  transformBox.prepend(sourceCanvas);

  const pct = Math.round(initScale * 100);
  inputTfScale.value = Math.min(300, Math.max(5, pct));
  valTfScale.textContent = pct;
  inputTfRotate.value = 0;
  valTfRotate.textContent = 0;

  layerModal.style.display = 'none';
  cleanControls.style.display = 'none';
  textControls.style.display = 'none';
  transformControls.style.display = 'flex';
  canvasWrapper.classList.add('transforming');
  renderTransformPreview();
}

function endTransformMode(apply) {
  if (!transformState.active) return;
  const lyr = transformState.layer;
  const src = transformState.sourceCanvas;

  const prevEl = transformBox.querySelector('.tf-preview-canvas');
  if (prevEl) prevEl.remove();

    if (apply && src) {
    const tempOut = document.createElement('canvas');
    tempOut.width = state.imgWidth;
    tempOut.height = state.imgHeight;
    const tCtx = tempOut.getContext('2d');
    tCtx.save();
    tCtx.translate(transformState.x, transformState.y);
    tCtx.rotate((transformState.rotation * Math.PI) / 180);
    tCtx.scale(transformState.scale, transformState.scale);
    tCtx.drawImage(src, -src.width / 2, -src.height / 2);
    tCtx.restore();

    if (lyr.tiled) {
      lyr.tiled.clear();
      lyr.tiled.drawImage(tempOut, 0, 0);
      if (!transformState.isNewLayer && transformState.backupTiles) {
        const patches = new Map();
        lyr.tiled.tiles.forEach((t, i) => patches.set(i, { x: 0, y: t.y, c: transformState.backupTiles[i] }));
        state.history.push({ type: 'canvas', layerId: lyr.id, patches });
      }
    } else if (lyr.canvas) {
      const lCtx = lyr.canvas.getContext('2d');
      lCtx.clearRect(0, 0, state.imgWidth, state.imgHeight);
      lCtx.drawImage(tempOut, 0, 0);
      if (!transformState.isNewLayer && transformState.backupCanvas) {
        state.history.push({ type: 'canvas', layerId: lyr.id, patches: new Map([[0, { x: 0, y: 0, c: transformState.backupCanvas }]]) });
      }
    }
    tempOut.width = 0;
    tempOut.height = 0;
  } else {
    if (transformState.isNewLayer) {
      const idx = state.layers.findIndex(l => l.id === lyr.id);
      if (idx >= 0) {
        if (lyr.tiled) lyr.tiled.destroy();
        state.layers.splice(idx, 1);
        state.activeLayerId = state.layers[Math.max(0, idx - 1)]?.id || null;
      }
      renderLayersDOM();
    } else if (lyr.tiled && transformState.backupTiles) {
      lyr.tiled.restore(transformState.backupTiles);
    } else if (lyr.canvas && transformState.backupCanvas) {
      const lCtx = lyr.canvas.getContext('2d');
      lCtx.clearRect(0, 0, state.imgWidth, state.imgHeight);
      lCtx.drawImage(transformState.backupCanvas, 0, 0);
    }
  }

  if (src) src.style.clipPath = '';
  canvasWrapper.classList.remove('transforming');
  transformState.active = false;
  transformState.layer = null;
  transformState.sourceCanvas = null;
  transformState.backupCanvas = null;
  transformControls.style.display = 'none';
  transformBox.style.display = 'none';
  updateToolPanels();
  scheduleProjectSave();
}

inputTfScale.addEventListener('input', () => {
  transformState.scale = parseInt(inputTfScale.value, 10) / 100;
  snapTransform();
  valTfScale.textContent = inputTfScale.value;
  renderTransformPreview();
});

inputTfRotate.addEventListener('input', () => {
  transformState.rotation = parseInt(inputTfRotate.value, 10);
  valTfRotate.textContent = inputTfRotate.value;
  renderTransformPreview();
});

btnTfApply.addEventListener('click', () => endTransformMode(true));
btnTfCancel.addEventListener('click', () => endTransformMode(false));

// --- Manajemen Layer Dinamis ---
// --- Sistem Tiled Canvas (Pecah kanvas tinggi <= 2048px per ubin, anti-flickering) ---
const TILE_MAX_H = 1024;

class TiledCanvas {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.el = document.createElement('div');
    this.el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    this.tiles = [];

    for (let y = 0; y < height; y += TILE_MAX_H) {
      const h = Math.min(TILE_MAX_H, height - y);
      const c = document.createElement('canvas');
      c.width = width;
      c.height = h;
      c.style.cssText = `position:absolute;left:0;top:${y}px;width:${width}px;height:${h}px;display:block;pointer-events:none;`;
      this.el.appendChild(c);
      this.tiles.push({ canvas: c, y, h });
    }
  }

  drawImage(img, dx = 0, dy = 0, dw = img.naturalWidth || img.width, dh = img.naturalHeight || img.height) {
    this.tiles.forEach(t => {
      if (dy + dh <= t.y || dy >= t.y + t.h) return;
      t.canvas.getContext('2d').drawImage(img, dx, dy - t.y, dw, dh);
    });
  }

  drawToContext(targetCtx) {
    this.tiles.forEach(t => targetCtx.drawImage(t.canvas, 0, t.y));
  }

  strokeBrush(x1, y1, x2, y2, size, color, isEraser) {
    const minY = Math.min(y1, y2) - size;
    const maxY = Math.max(y1, y2) + size;
    this.tiles.forEach(t => {
      if (maxY < t.y || minY > t.y + t.h) return;
      const ctx = t.canvas.getContext('2d');
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = size;
      if (isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = color;
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1 - t.y);
      ctx.lineTo(x2, y2 - t.y);
      ctx.stroke();
      ctx.restore();
    });
  }

  snapshot() {
    return this.tiles.map(t => {
      const snap = document.createElement('canvas');
      snap.width = this.width;
      snap.height = t.h;
      snap.getContext('2d').drawImage(t.canvas, 0, 0);
      return snap;
    });
  }

  restore(snaps) {
    this.tiles.forEach((t, idx) => {
      if (!snaps[idx]) return;
      const ctx = t.canvas.getContext('2d');
      ctx.clearRect(0, 0, this.width, t.h);
      ctx.drawImage(snaps[idx], 0, 0);
    });
  }

  async toBlobs() {
    const blobs = [];
    for (const t of this.tiles) {
      blobs.push(await canvasToBlob(t.canvas));
    }
    return blobs;
  }

  async fromBlobs(blobs) {
    if (!Array.isArray(blobs)) return;
    for (let i = 0; i < this.tiles.length; i++) {
      if (blobs[i]) {
        await drawBlobToCanvas(blobs[i], this.tiles[i].canvas);
        canvasBlobCache.set(this.tiles[i].canvas, Promise.resolve(blobs[i]));
      }
    }
  }
  clear() {
    this.tiles.forEach(t => {
      t.canvas.getContext('2d').clearRect(0, 0, this.width, t.h);
    });
  }

  strokeClone(x1, y1, x2, y2, size, shape, tileCanvas, sx, sy) {
    if (!tileCanvas) return;
    const r = size / 2;
    const minY = Math.min(y1, y2) - size;
    const maxY = Math.max(y1, y2) + size;

    this.tiles.forEach(t => {
      if (maxY < t.y || minY > t.y + t.h) return;
      const ctx = t.canvas.getContext('2d');
            const pattern = ctx.createPattern(tileCanvas, 'no-repeat');
      if (!pattern) return;
      if (typeof DOMMatrix !== 'undefined' && pattern.setTransform) {
        pattern.setTransform(new DOMMatrix().translate(sx, sy - t.y));
      }

      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      if (shape === 'square') {
        ctx.fillStyle = pattern;
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const step = Math.max(2, size / 6);
        const steps = Math.ceil(dist / step);
        for (let i = 0; i <= steps; i++) {
          const prog = steps === 0 ? 0 : i / steps;
          const px = x1 + (x2 - x1) * prog;
          const py = (y1 + (y2 - y1) * prog) - t.y;
          ctx.fillRect(px - r, py - r, size, size);
        }
      } else {
        ctx.strokeStyle = pattern;
        ctx.lineWidth = size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1 - t.y);
        ctx.lineTo(x2, y2 - t.y);
        ctx.stroke();
      }
      ctx.restore();
    });
  }
    fillShape(shapeType, x1, y1, x2, y2, color) {
    const left = Math.min(x1, x2);
    const top = Math.min(y1, y2);
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);
    if (w < 1 || h < 1) return;

    this.tiles.forEach(t => {
      if (top + h < t.y || top > t.y + t.h) return;
      const ctx = t.canvas.getContext('2d');
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = color;
      if (shapeType === 'rect') {
        ctx.fillRect(left, top - t.y, w, h);
      } else {
        ctx.beginPath();
        ctx.ellipse(left + w / 2, (top - t.y) + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }
  destroy() {
    this.tiles.forEach(t => {
      t.canvas.width = 0;
      t.canvas.height = 0;
    });
    this.tiles = [];
    this.el.innerHTML = '';
  }
}

function createLayerObj(type, name) {
  layerCounter++;
  const layer = {
    id: 'lyr_' + Date.now() + '_' + layerCounter,
    type,
    name: name || (type === 'text' ? `Teks ${layerCounter}` : type === 'image' ? `Gambar ${layerCounter}` : `Layer ${layerCounter}`),
    visible: true,
    opacity: 100,
    blendMode: 'normal',
    invert: false,
    flipH: false,
    flipV: false,
    canvas: null,
    texts: []
  };

    if (state.imgHeight > TILE_MAX_H) {
    layer.tiled = new TiledCanvas(state.imgWidth, state.imgHeight);
    layer.canvas = null;
  } else {
    const c = document.createElement('canvas');
    c.width = state.imgWidth;
    c.height = state.imgHeight;
    layer.canvas = c;
    layer.tiled = null;
  }

  return layer;
}

function getActiveLayer() {
  return state.layers.find(l => l.id === state.activeLayerId) || state.layers[state.layers.length - 1] || null;
}

function insertLayerAboveActive(newLayer) {
  const idx = state.layers.findIndex(l => l.id === state.activeLayerId);
  if (idx >= 0) {
    state.layers.splice(idx + 1, 0, newLayer);
  } else {
    state.layers.push(newLayer);
  }
  state.activeLayerId = newLayer.id;
}

function findTextById(textId) {
  for (const lyr of state.layers) {
    if (lyr.type === 'text') {
      const found = lyr.texts.find(t => t.id === textId);
      if (found) return { layer: lyr, item: found };
    }
  }
  return null;
}

function getSelectedText() {
  if (!state.selectedTextId) return null;
  const res = findTextById(state.selectedTextId);
  return res ? res.item : null;
}

function getLayerTransformCSS(lyr) {
  const sx = lyr.flipH ? -1 : 1;
  const sy = lyr.flipV ? -1 : 1;
  if (sx === 1 && sy === 1) return '';
  return `scale(${sx}, ${sy})`;
}

function renderLayersDOM() {
  layersStack.innerHTML = '';
  const isCleanTool = ['brush', 'eraser', 'copypen', 'shape', 'heal'].includes(state.activeTool);

  state.layers.forEach((lyr, zIdx) => {
    const node = document.createElement('div');
    node.className = 'canvas-layer-node';
    node.dataset.layerId = lyr.id;
    node.style.zIndex = zIdx + 1;
    node.style.display = lyr.visible ? 'block' : 'none';
    node.style.opacity = lyr.opacity / 100;
    node.style.mixBlendMode = lyr.blendMode || 'normal';
    node.style.filter = lyr.invert ? 'invert(1)' : 'none';
    node.style.transform = getLayerTransformCSS(lyr);

    if (lyr.type === 'image' || lyr.type === 'clean') {
            node.appendChild(lyr.tiled ? lyr.tiled.el : lyr.canvas);
    } else if (lyr.type === 'text') {
      lyr.texts.forEach(item => {
        const el = createTextDOMElement(item, lyr.id, isCleanTool);
        node.appendChild(el);
      });
      // Coretan kuas berada di atas teks (z-index teks = 3), sama seperti hasil ekspor
      const paint = lyr.tiled ? lyr.tiled.el : lyr.canvas;
      if (paint) {
        paint.style.position = 'absolute';
        paint.style.left = '0';
        paint.style.top = '0';
        paint.style.zIndex = '4';
        paint.style.pointerEvents = 'none';
        node.appendChild(paint);
      }
    }

    layersStack.appendChild(node);
  });
}

function renderTextLayersOnly() {
  const isCleanTool = ['brush', 'eraser', 'copypen', 'shape', 'heal'].includes(state.activeTool);
  state.layers.forEach((lyr) => {
    if (lyr.type !== 'text') return;
    const node = layersStack.querySelector(`.canvas-layer-node[data-layer-id="${lyr.id}"]`);
    if (!node) return;
    node.querySelectorAll('.text-item').forEach(el => el.remove());
    lyr.texts.forEach(item => {
      node.appendChild(createTextDOMElement(item, lyr.id, isCleanTool));
    });
  });
}

// Gradient memakai background-clip, jadi stroke harus digambar di elemen terpisah di belakangnya
function needsSplitStroke(item) {
  return !!(item.gradient && item.gradient.enabled && item.strokeWidth > 0);
}

function createStrokeCopy(el, item, strokeStyle) {
  const back = el.cloneNode(false);
  back.style.color = item.strokeColor || '#ffffff';
  back.style.webkitTextStroke = strokeStyle;
  return back;
}

function setStraightText(wrap, item, text, strokeStyle) {
  wrap.textContent = '';
  if (!needsSplitStroke(item)) {
    wrap.style.webkitTextStroke = strokeStyle;
    applyGradientStyleToElement(wrap, item);
    wrap.textContent = text;
    return;
  }
  const front = document.createElement('span');
  front.style.cssText = 'display:block;position:relative;';
  front.textContent = text;
  const back = createStrokeCopy(front, item, strokeStyle);
  back.textContent = text;
  back.style.position = 'absolute';
  back.style.inset = '0';
  applyGradientStyleToElement(front, item);
  wrap.style.position = 'relative';
  wrap.append(back, front);
}

function createTextDOMElement(item, layerId, isCleanTool) {
  const el = document.createElement('div');
  el.className = 'text-item' + (item.id === state.selectedTextId ? ' selected' : '');
  el.dataset.id = item.id;
  el.dataset.layerId = layerId;
  el.style.left = item.x + 'px';
  el.style.top = item.y + 'px';
  el.style.transform = `translate(-50%, -50%) rotate(${item.rotation || 0}deg)`;
  el.style.fontSize = item.fontSize + 'px';
  el.style.fontFamily = item.fontFamily;
  el.style.color = item.color;
  el.style.textAlign = item.textAlign;
  el.style.wordSpacing = item.wordSpacing + 'px';
  el.style.lineHeight = item.lineHeight;
  el.style.width = item.width ? item.width + 'px' : 'max-content';
  el.style.pointerEvents = isCleanTool ? 'none' : 'auto';

  const scaleX = (item.widthScale || 100) / 100;
  const strokeW = item.strokeWidth || 0;
  const strokeStyle = strokeW > 0 ? `${strokeW * 2}px ${item.strokeColor || '#ffffff'}` : '0px transparent';

  const contentWrap = document.createElement('div');
  contentWrap.className = 'text-content-wrap';
  contentWrap.style.transform = `scaleX(${scaleX})`;

  if (!item.curve || item.curve === 0) {
    let shownText = item.text;
    if (item.width) {
      measureCtx.font = `${item.fontSize}px ${item.fontFamily}`;
      shownText = getWrappedLines(measureCtx, item).join('\n');
    }
    setStraightText(contentWrap, item, shownText, strokeStyle);
  } else {
    measureCtx.font = `${item.fontSize}px ${item.fontFamily}`;
    const lines = getWrappedLines(measureCtx, item);
    const lineHeightPx = item.fontSize * item.lineHeight;
    let maxLineW = 0;
    let maxSagitta = 0;

    const parsedLines = lines.map(line => {
      const res = getCurvedLineChars(measureCtx, line, item.wordSpacing, item.curve, item.fontSize);
      if (res.totalW > maxLineW) maxLineW = res.totalW;
      if (res.sagitta > maxSagitta) maxSagitta = res.sagitta;
      return res;
    });

    const boxW = Math.max(maxLineW, item.fontSize);
    const boxH = lines.length * lineHeightPx + maxSagitta;
    contentWrap.style.position = 'relative';
    contentWrap.style.width = boxW + 'px';
    contentWrap.style.height = boxH + 'px';
    contentWrap.style.margin = '0 auto';

    const baseTop = item.curve > 0 ? (lineHeightPx / 2) : (lineHeightPx / 2 + maxSagitta);

    parsedLines.forEach((pLine, lineIdx) => {
      const lineY = baseTop + lineIdx * lineHeightPx;
      pLine.positions.forEach(p => {
        const chSpan = document.createElement('span');
        chSpan.className = 'curved-char';
        chSpan.textContent = p.ch;
        chSpan.style.left = (boxW / 2 + p.x) + 'px';
        chSpan.style.top = (lineY + p.y) + 'px';
        chSpan.style.transform = `translate(-50%, -50%) rotate(${p.angle}rad)`;
        if (needsSplitStroke(item)) {
          const back = createStrokeCopy(chSpan, item, strokeStyle);
          back.textContent = p.ch;
          contentWrap.appendChild(back);
        } else {
          chSpan.style.webkitTextStroke = strokeStyle;
        }
        applyGradientStyleToElement(chSpan, item);
        contentWrap.appendChild(chSpan);
      });
    });
  }

  const handle = document.createElement('div');
  handle.className = 'resize-handle';
  handle.textContent = '↔';

  const rot = createRotHandle();
  const flipped = state.layers.find(l => l.type === 'text' && l.texts.includes(item));
  setRotBadge(rot, item.rotation || 0, flipped && flipped.flipH, flipped && flipped.flipV);

  el.append(contentWrap, handle, rot);
  return el;
}

// --- Sistem Undo Global (GPU-Friendly Snapshot) ---
function snapshotTextLayers() {
  const map = {};
  state.layers.forEach(l => {
    if (l.type === 'text') {
      map[l.id] = l.texts.map(t => ({ ...t }));
    }
  });
  return { map, selectedTextId: state.selectedTextId };
}

// Undo kanvas disimpan sebagai potongan-potongan kecil, bukan salinan seluruh halaman
const HISTORY_BLOCK = 256;

function readLayerRegion(layer, x, y, w, h) {
  const copy = document.createElement('canvas');
  copy.width = w;
  copy.height = h;
  const ctx = copy.getContext('2d');
  if (layer.tiled) {
    layer.tiled.tiles.forEach(t => {
      if (y + h > t.y && y < t.y + t.h) ctx.drawImage(t.canvas, -x, t.y - y);
    });
  } else {
    ctx.drawImage(layer.canvas, -x, -y);
  }
  return copy;
}

function writeLayerRegion(layer, patch) {
  const { x, y, c } = patch;
  const put = (ctx, top) => {
    ctx.clearRect(x, y - top, c.width, c.height);
    ctx.drawImage(c, x, y - top);
  };
  if (layer.tiled) {
    layer.tiled.tiles.forEach(t => {
      if (y + c.height > t.y && y < t.y + t.h) put(t.canvas.getContext('2d'), t.y);
    });
  } else if (layer.canvas) {
    put(layer.canvas.getContext('2d'), 0);
  }
}

// Simpan isi asli blok yang akan digambari (panggil SEBELUM menggambar)
function touchHistory(entry, layer, x1, y1, x2, y2, pad) {
  if (!entry || !layer) return;
  const B = HISTORY_BLOCK;
  const left = Math.max(0, Math.floor((Math.min(x1, x2) - pad) / B));
  const top = Math.max(0, Math.floor((Math.min(y1, y2) - pad) / B));
  const right = Math.min(Math.ceil(state.imgWidth / B) - 1, Math.floor((Math.max(x1, x2) + pad) / B));
  const bottom = Math.min(Math.ceil(state.imgHeight / B) - 1, Math.floor((Math.max(y1, y2) + pad) / B));

  for (let by = top; by <= bottom; by++) {
    for (let bx = left; bx <= right; bx++) {
      const key = bx + ',' + by;
      if (entry.patches.has(key)) continue;
      const x = bx * B;
      const y = by * B;
      const c = readLayerRegion(layer, x, y, Math.min(B, state.imgWidth - x), Math.min(B, state.imgHeight - y));
      entry.patches.set(key, { x, y, c });
    }
  }
}

function freeHistoryEntry(entry) {
  if (entry && entry.patches) entry.patches.forEach(p => { p.c.width = 0; p.c.height = 0; });
}

function saveCanvasHistory(layer) {
  if (!state.imageLoaded || !layer || (!layer.canvas && !layer.tiled)) return null;
  const entry = { type: 'canvas', layerId: layer.id, patches: new Map() };
  state.history.push(entry);
  if (state.history.length > 25) freeHistoryEntry(state.history.shift());
  state.redoStack = [];
  updateUndoRedoUI();
  return entry;
}

function saveTextHistory(customSnap = null) {
  if (!state.imageLoaded) return;
  const snap = customSnap || snapshotTextLayers();
  state.history.push({
    type: 'text',
    map: snap.map,
    selectedTextId: snap.selectedTextId
  });
  state.redoStack = [];
  updateUndoRedoUI();
}

let sliderSessionActive = false;
let sliderSessionTimer = null;

function saveTextHistoryForSlider() {
  if (!sliderSessionActive) {
    saveTextHistory();
    sliderSessionActive = true;
  }
  clearTimeout(sliderSessionTimer);
  sliderSessionTimer = setTimeout(() => {
    sliderSessionActive = false;
  }, 500);
}

function endSliderSession() {
  clearTimeout(sliderSessionTimer);
  sliderSessionActive = false;
}

function updateUndoRedoUI() {
  if (state.imageLoaded && (state.history.length || state.redoStack.length)) scheduleProjectSave();
  if (floatingUndoRedo) {
    floatingUndoRedo.style.display = state.imageLoaded ? 'flex' : 'none';
  }
  if (btnUndoFloat) {
    btnUndoFloat.disabled = state.history.length === 0;
  }
  if (btnRedoFloat) {
    btnRedoFloat.disabled = state.redoStack.length === 0;
  }
}

function captureStateForEntry(entry) {
  if (entry.type === 'canvas') {
    const lyr = state.layers.find(l => l.id === entry.layerId);
    if (!lyr) return null;
    const patches = new Map();
    entry.patches.forEach((p, key) => {
      patches.set(key, { x: p.x, y: p.y, c: readLayerRegion(lyr, p.x, p.y, p.c.width, p.c.height) });
    });
    return { type: 'canvas', layerId: lyr.id, patches };
  } else if (entry.type === 'text') {
    const snap = snapshotTextLayers();
    return { type: 'text', map: snap.map, selectedTextId: snap.selectedTextId };
  } else if (entry.type === 'delete-layer') {
    return { ...entry, type: 'restore-layer' };
  } else if (entry.type === 'restore-layer') {
    return { ...entry, type: 'delete-layer' };
  }
  return null;
}

function applyHistoryEntry(entry) {
  if (entry.type === 'canvas') {
    const lyr = state.layers.find(l => l.id === entry.layerId);
    if (lyr) entry.patches.forEach(p => writeLayerRegion(lyr, p));
  } else if (entry.type === 'text') {
    state.layers.forEach(l => {
      if (l.type === 'text' && entry.map[l.id]) {
        l.texts = entry.map[l.id].map(t => ({ ...t }));
      }
    });
    state.selectedTextId = entry.selectedTextId;
    renderLayersDOM();
    updateTextControlsUI();
  } else if (entry.type === 'delete-layer') {
    const insertIdx = Math.min(entry.index, state.layers.length);
    state.layers.splice(insertIdx, 0, entry.layer);
    state.activeLayerId = entry.prevActiveLayerId || entry.layer.id;
    state.selectedTextId = entry.prevSelectedTextId || null;
    renderLayersDOM();
    updateTextControlsUI();
    if (layerModal.style.display === 'flex') renderLayerList();
  } else if (entry.type === 'restore-layer') {
    const idx = state.layers.findIndex(l => l.id === entry.layer.id);
    if (idx >= 0 && state.layers.length > 1) {
      state.layers.splice(idx, 1);
      if (state.activeLayerId === entry.layer.id) {
        state.activeLayerId = state.layers[Math.max(0, idx - 1)].id;
      }
      renderLayersDOM();
      updateTextControlsUI();
      if (layerModal.style.display === 'flex') renderLayerList();
    }
  }
}

function undoAction(silent = false) {
  if (state.history.length === 0) return;
  const entry = state.history.pop();
  const reverseEntry = captureStateForEntry(entry);
  if (reverseEntry) state.redoStack.push(reverseEntry);
  applyHistoryEntry(entry);
  updateUndoRedoUI();
  saveActiveProjectToDB();
  if (!silent) showToast('↩️ Undo');
}

function redoAction(silent = false) {
  if (state.redoStack.length === 0) return;
  const entry = state.redoStack.pop();
  const reverseEntry = captureStateForEntry(entry);
  if (reverseEntry) state.history.push(reverseEntry);
  applyHistoryEntry(entry);
  updateUndoRedoUI();
  saveActiveProjectToDB();
  if (!silent) showToast('↪️ Redo');
}

if (floatingUndoRedo) {
  ['touchstart', 'touchmove', 'touchend'].forEach(evt => {
    floatingUndoRedo.addEventListener(evt, (e) => e.stopPropagation(), { passive: false });
  });
}
if (btnUndoFloat) btnUndoFloat.addEventListener('click', () => undoAction(false));
if (btnRedoFloat) btnRedoFloat.addEventListener('click', () => redoAction(false));
if (btnUndoClean) btnUndoClean.addEventListener('click', () => undoAction(false));
if (btnUndoCopyPen) btnUndoCopyPen.addEventListener('click', () => undoAction(false));

// --- Interaksi Laci Tarik Panel Teks ---
let drawerStartY = 0;
let drawerMoved = false;

function setTextDrawerExpanded(expanded) {
  textControls.classList.toggle('expanded', expanded);
}

textDrawerHandle.addEventListener('touchstart', (e) => {
  e.stopPropagation();
  drawerStartY = e.touches[0].clientY;
  drawerMoved = false;
}, { passive: true });

textDrawerHandle.addEventListener('touchmove', (e) => {
  e.stopPropagation();
  const dy = e.touches[0].clientY - drawerStartY;
  if (Math.abs(dy) > 16) {
    drawerMoved = true;
    if (dy < -16) setTextDrawerExpanded(true);
    if (dy > 16) setTextDrawerExpanded(false);
  }
}, { passive: true });

textDrawerHandle.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!drawerMoved) {
    setTextDrawerExpanded(!textControls.classList.contains('expanded'));
  }
  drawerMoved = false;
});

// --- IndexedDB untuk Font Impor ---
const FONT_DB_NAME = 'TypesetKomikFontsDB';
const FONT_STORE = 'fonts';

function openFontDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(FONT_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(FONT_STORE)) {
        db.createObjectStore(FONT_STORE, { keyPath: 'name' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveFontToDB(entry) {
  try {
    const db = await openFontDB();
    const tx = db.transaction(FONT_STORE, 'readwrite');
    tx.objectStore(FONT_STORE).put(entry);
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
    return true;
  } catch (err) {
    console.error('Gagal menyimpan font:', err);
    return false;
  }
}

async function deleteFontFromDB(name) {
  try {
    const db = await openFontDB();
    const tx = db.transaction(FONT_STORE, 'readwrite');
    tx.objectStore(FONT_STORE).delete(name);
  } catch (err) {
    console.error('Gagal menghapus font:', err);
  }
}

async function updateFontCategoryInDB(name, newCategory) {
  try {
    const db = await openFontDB();
    const tx = db.transaction(FONT_STORE, 'readwrite');
    const store = tx.objectStore(FONT_STORE);
    const req = store.get(name);
    req.onsuccess = () => {
      if (req.result) {
        req.result.category = newCategory;
        store.put(req.result);
      }
    };
  } catch (err) {
    console.error('Gagal update kategori font:', err);
  }
}

function getAllFonts() {
  return [...importedFonts, ...PRESET_FONTS];
}

function getFontNameByCss(cssValue) {
  const found = getAllFonts().find(f => f.cssValue === cssValue);
  if (found) return found.name;
  return cssValue.replace(/['"]/g, '').split(',')[0].trim();
}

function recordRecentFont(cssValue) {
  recentFontCssList = [cssValue, ...recentFontCssList.filter(v => v !== cssValue)].slice(0, 8);
  localStorage.setItem('tk_recent_fonts', JSON.stringify(recentFontCssList));
}

function applyFontSelection(cssValue) {
  const item = getSelectedText();
  if (item && item.fontFamily !== cssValue) {
    saveTextHistory();
  }
  state.lastTextStyle.fontFamily = cssValue;
  saveLastTextStyle();
  recordRecentFont(cssValue);
  if (item) {
    item.fontFamily = cssValue;
    renderLayersDOM();
  }
  updateTextControlsUI();
  renderFontModal();
}

async function registerCustomFont(name, fileName, buffer, category = 'Dialog', applyNow = false) {
  try {
    const fontFace = new FontFace(name, buffer);
    await fontFace.load();
    document.fonts.add(fontFace);

    const cssValue = `'${name}', sans-serif`;
    const existingIdx = importedFonts.findIndex(f => f.name === name);
    const fontObj = {
      id: 'imp_' + name,
      name,
      fileName: fileName || (name + '.ttf'),
      cssValue,
      type: 'imported',
      category: category || 'Dialog'
    };

    if (existingIdx >= 0) {
      importedFonts[existingIdx] = fontObj;
    } else {
      importedFonts.unshift(fontObj);
    }

    if (applyNow) {
      applyFontSelection(cssValue);
    }
    return true;
  } catch (err) {
    console.error('Gagal memuat font:', name, err);
    return false;
  }
}

async function loadSavedFonts() {
  try {
    const db = await openFontDB();
    const tx = db.transaction(FONT_STORE, 'readonly');
    const req = tx.objectStore(FONT_STORE).getAll();
    req.onsuccess = async () => {
      const saved = req.result || [];
      for (const f of saved) {
        const buf = f.blob ? await f.blob.arrayBuffer() : f.buffer;
        if (!buf) continue;
        await registerCustomFont(f.name, f.fileName || (f.name + '.ttf'), buf, f.category || 'Dialog', false);
      }
      if (state.imageLoaded) {
        renderTextLayersOnly();
        updateTextControlsUI();
      }
      if (typeof updateHomeUI === 'function') updateHomeUI();
      if (fontModal.style.display === 'flex') renderFontModal();
    };
  } catch (err) {
    console.error('Gagal membaca font tersimpan:', err);
  }
}

loadSavedFonts();

// --- Interaksi Modal Pustaka Font ---
btnOpenFontLib.addEventListener('click', () => {
  hideAddTextPopup();
  const item = getSelectedText();
  fontBeforeModal = item ? item.fontFamily : state.lastTextStyle.fontFamily;
  fontSearchInput.value = '';
  fontSearchQuery = '';
  renderFontModal();
  fontModal.style.display = 'flex';
});

btnCloseFont.addEventListener('click', () => {
  fontModal.style.display = 'none';
});

fontModal.addEventListener('click', (e) => {
  if (e.target === fontModal) {
    fontModal.style.display = 'none';
  }
});

btnCancelFont.addEventListener('click', () => {
  if (fontBeforeModal) {
    state.lastTextStyle.fontFamily = fontBeforeModal;
    const item = getSelectedText();
    if (item) {
      item.fontFamily = fontBeforeModal;
      renderLayersDOM();
    }
    updateTextControlsUI();
  }
  fontModal.style.display = 'none';
});

fontSearchInput.addEventListener('input', () => {
  fontSearchQuery = fontSearchInput.value.trim().toLowerCase();
  renderFontModal();
});

fontFilterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    fontFilterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeFontTab = tab.dataset.tab;
    openFontFolder = null;
    renderFontModal();
  });
});

btnImportFont.addEventListener('click', () => fontInput.click());

fontInput.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  if (files.length === 0) return;

  let loadedCount = 0;
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/['"]/g, '').trim() || ('Font_' + Date.now());
    const buffer = await file.arrayBuffer();
    const isLast = i === files.length - 1;
    const ok = await registerCustomFont(cleanName, file.name, buffer, 'Dialog', isLast);
        if (ok) {
      const fontBlob = new Blob([buffer], { type: file.type || 'font/ttf' });
      await saveFontToDB({ name: cleanName, fileName: file.name, blob: fontBlob, category: 'Dialog' });
      loadedCount++;
    }
  }

  if (loadedCount > 0) {
    showToast(`✅ ${loadedCount} font ditambahkan`);
    renderFontModal();
  } else {
    showToast('❌ Format font tidak didukung');
  }
  fontInput.value = '';
});

function cycleFontCategory(fontObj) {
  const idx = FONT_CATEGORIES.indexOf(fontObj.category);
  const nextCat = FONT_CATEGORIES[(idx + 1) % FONT_CATEGORIES.length];
  fontObj.category = nextCat;
  if (fontObj.type === 'imported') {
    updateFontCategoryInDB(fontObj.name, nextCat);
  }
  renderFontModal();
}

function createFontCard(fontObj, indexNum, activeCss) {
  const isActive = fontObj.cssValue === activeCss;
  const card = document.createElement('div');
  card.className = 'font-card' + (isActive ? ' active' : '');

  const top = document.createElement('div');
  top.className = 'font-card-top';

  const nameEl = document.createElement('span');
  nameEl.className = 'font-card-name';
  nameEl.textContent = fontObj.name;

  if (isActive) {
    const check = document.createElement('span');
    check.className = 'font-check-circle';
    check.textContent = '✓';
    top.append(nameEl, check);
  } else {
    const num = document.createElement('span');
    num.className = 'font-card-badge';
    num.textContent = indexNum;
    top.append(nameEl, num);
  }

  const preview = document.createElement('div');
  preview.className = 'font-card-preview';
  preview.style.fontFamily = fontObj.cssValue;
  preview.textContent = fontObj.name.toUpperCase();

  const catBtn = document.createElement('button');
  catBtn.className = 'font-cat-pill';
  catBtn.textContent = fontObj.category;
  catBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cycleFontCategory(fontObj);
  });

  card.addEventListener('click', () => applyFontSelection(fontObj.cssValue));
  card.append(top, preview, catBtn);
  return card;
}

function renderFontModal() {
  fontModalBody.innerHTML = '';
  const selectedItem = getSelectedText();
  const activeCss = selectedItem ? selectedItem.fontFamily : state.lastTextStyle.fontFamily;
  const allFonts = getAllFonts();

  const matchesSearch = (f) => {
    if (!fontSearchQuery) return true;
    return (
      f.name.toLowerCase().includes(fontSearchQuery) ||
      (f.fileName && f.fileName.toLowerCase().includes(fontSearchQuery)) ||
      f.category.toLowerCase().includes(fontSearchQuery)
    );
  };

  if (activeFontTab === 'all' || activeFontTab === 'recent') {
    const recentFonts = recentFontCssList
      .map(css => allFonts.find(f => f.cssValue === css))
      .filter(f => f && matchesSearch(f));

    if (recentFonts.length > 0 || activeFontTab === 'recent') {
      const sec = document.createElement('div');
      sec.innerHTML = `
        <div class="font-section-header">
          <span class="font-section-title">Terakhir Digunakan (${recentFonts.length})</span>
          <span class="font-section-meta">8 font terakhir</span>
        </div>
      `;

      if (recentFonts.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'font-empty-msg';
        empty.textContent = 'Belum ada riwayat font yang digunakan.';
        sec.appendChild(empty);
      } else {
        const grid = document.createElement('div');
        grid.className = 'font-grid';
        recentFonts.forEach((f, idx) => {
          grid.appendChild(createFontCard(f, idx + 1, activeCss));
        });
        sec.appendChild(grid);
      }
      fontModalBody.appendChild(sec);
    }
  }

  if (activeFontTab === 'all' || activeFontTab === 'imported') {
    const filteredImported = importedFonts.filter(matchesSearch);
    const sec = document.createElement('div');
    sec.innerHTML = `
      <div class="font-section-header">
        <span class="font-section-title">Font Diimpor (.ttf)</span>
        <span class="font-section-meta">${filteredImported.length} font</span>
      </div>
    `;

    if (filteredImported.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'font-empty-msg';
      empty.textContent = importedFonts.length === 0
        ? 'Belum ada font impor. Tekan "+ Impor .ttf" di pojok kanan atas.'
        : 'Font impor tidak ditemukan.';
      sec.appendChild(empty);
    } else {
      const list = document.createElement('div');
      list.className = 'font-import-list';

      filteredImported.forEach(f => {
        const isActive = f.cssValue === activeCss;
        const row = document.createElement('div');
        row.className = 'font-list-row' + (isActive ? ' active' : '');

        const left = document.createElement('div');
        left.className = 'font-list-left';

        const dot = document.createElement('span');
        dot.className = 'font-dot';

        const info = document.createElement('div');
        info.className = 'font-list-info';

        const fname = document.createElement('span');
        fname.className = 'font-file-name';
        fname.textContent = f.fileName;

        const prev = document.createElement('span');
        prev.className = 'font-list-preview';
        prev.style.fontFamily = f.cssValue;
        prev.textContent = CATEGORY_PREVIEWS[f.category] || 'HALO! APA KABAR?';

        info.append(fname, prev);
        left.append(dot, info);

        const right = document.createElement('div');
        right.className = 'font-list-right';

        const catBtn = document.createElement('button');
        catBtn.className = 'font-cat-pill';
        catBtn.textContent = f.category;
        catBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          cycleFontCategory(f);
        });
        right.appendChild(catBtn);

        if (isActive) {
          const chk = document.createElement('span');
          chk.className = 'font-check-mark';
          chk.textContent = '✓';
          right.appendChild(chk);
        }

        const delBtn = document.createElement('button');
        delBtn.className = 'btn-del-font';
        delBtn.textContent = '🗑';
        delBtn.title = 'Hapus Font';
        delBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          importedFonts = importedFonts.filter(item => item.name !== f.name);
          recentFontCssList = recentFontCssList.filter(css => css !== f.cssValue);
          localStorage.setItem('tk_recent_fonts', JSON.stringify(recentFontCssList));
          await deleteFontFromDB(f.name);
          if (state.lastTextStyle.fontFamily === f.cssValue) {
            state.lastTextStyle.fontFamily = 'sans-serif';
          }
          showToast(`🗑 ${f.name} dihapus`);
          updateTextControlsUI();
          renderFontModal();
        });
        right.appendChild(delBtn);

        row.addEventListener('click', () => applyFontSelection(f.cssValue));
        row.append(left, right);
        list.appendChild(row);
      });
      sec.appendChild(list);
    }
    fontModalBody.appendChild(sec);
  }

  if (activeFontTab === 'preset') {
    const filteredAll = allFonts.filter(matchesSearch);

    if (openFontFolder) {
      const groupFonts = filteredAll.filter(f => f.category === openFontFolder);

      if (groupFonts.length === 0) {
        openFontFolder = null;
      } else {
        const bar = document.createElement('div');
        bar.className = 'font-folder-bar';
        bar.innerHTML = `
          <button class="font-folder-back" id="btn-folder-back">← Kembali</button>
          <span class="font-section-title">📁 ${openFontFolder}</span>
          <span class="font-section-meta">${groupFonts.length} font</span>
        `;
        bar.querySelector('#btn-folder-back').addEventListener('click', () => {
          openFontFolder = null;
          renderFontModal();
        });
        fontModalBody.appendChild(bar);

        const grid = document.createElement('div');
        grid.className = 'font-grid';
        groupFonts.forEach((f, idx) => {
          grid.appendChild(createFontCard(f, idx + 1, activeCss));
        });
        fontModalBody.appendChild(grid);
      }
    }

    if (!openFontFolder) {
      const folderGrid = document.createElement('div');
      folderGrid.className = 'font-folder-grid';
      let hasAnyFolder = false;

      FONT_CATEGORIES.forEach(cat => {
        const groupFonts = filteredAll.filter(f => f.category === cat);
        if (groupFonts.length === 0) return;
        hasAnyFolder = true;

        const card = document.createElement('div');
        card.className = 'font-folder-card';
        card.innerHTML = `
          <span class="font-folder-icon">📁</span>
          <div class="font-folder-info">
            <span class="font-folder-name">${cat}</span>
            <span class="font-folder-count">${groupFonts.length} font</span>
          </div>
        `;
        card.addEventListener('click', () => {
          openFontFolder = cat;
          renderFontModal();
        });
        folderGrid.appendChild(card);
      });

      if (hasAnyFolder) {
        fontModalBody.appendChild(folderGrid);
      } else {
        const empty = document.createElement('div');
        empty.className = 'font-empty-msg';
        empty.textContent = 'Tidak ada font pada kategori yang dicari.';
        fontModalBody.appendChild(empty);
      }
    }
  } else if (activeFontTab === 'all') {
    const filteredPresets = PRESET_FONTS.filter(matchesSearch);
    if (filteredPresets.length > 0) {
      const sec = document.createElement('div');
      sec.innerHTML = `
        <div class="font-section-header">
          <span class="font-section-title">Font Preset</span>
          <span class="font-section-meta">${filteredPresets.length} font</span>
        </div>
      `;
      const grid = document.createElement('div');
      grid.className = 'font-grid';
      filteredPresets.forEach((f, idx) => {
        grid.appendChild(createFontCard(f, idx + 1, activeCss));
      });
      sec.appendChild(grid);
      fontModalBody.appendChild(sec);
    }
  }
}

// --- Popup Tambah Teks ---
function showAddTextPopup(viewX, viewY, canvasX, canvasY) {
  state.pendingTextX = canvasX;
  state.pendingTextY = canvasY;

  const clampedX = Math.max(70, Math.min(viewport.clientWidth - 70, viewX));
  const clampedY = Math.max(60, Math.min(viewport.clientHeight - 20, viewY));

  addTextPopup.style.left = clampedX + 'px';
  addTextPopup.style.top = clampedY + 'px';
  addTextPopup.style.display = 'block';
}

function hideAddTextPopup() {
  addTextPopup.style.display = 'none';
}

addTextPopup.addEventListener('click', (e) => {
  e.stopPropagation();
  hideAddTextPopup();
  createTextItem(state.pendingTextX, state.pendingTextY);
});

// --- Buka Gambar Proyek Baru ---
btnOpen.addEventListener('click', () => fileInput.click());
btnOpenCenter.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const objUrl = URL.createObjectURL(file);
  const img = new Image();
  img.onload = async () => {
    URL.revokeObjectURL(objUrl);
    // Setiap gambar yang dibuka menjadi proyek baru; proyek lama disimpan dulu
    isCreatingNewProject = false;
    await prepareNewProject();
    hideHomeScreen();
    state.imgWidth = img.naturalWidth;
    state.imgHeight = img.naturalHeight;
    canvasWrapper.style.width = state.imgWidth + 'px';
    canvasWrapper.style.height = state.imgHeight + 'px';

    layerCounter = 0;
    const baseLayer = createLayerObj('image', 'Gambar Asli');
    if (baseLayer.tiled) {
      baseLayer.tiled.drawImage(img, 0, 0);
    } else {
      baseLayer.canvas.getContext('2d').drawImage(img, 0, 0);
    }
    const cleanLayer = createLayerObj('clean', 'Cleaning');
    state.layers = [baseLayer, cleanLayer];
    state.activeLayerId = cleanLayer.id;

    state.imageLoaded = true;
    state.history = [];
      state.redoStack = [];
  updateUndoRedoUI();
    state.cloneSource = null;
    state.settingCloneSource = true;
    state.selectedTextId = null;
    cloneSourceMarker.style.display = 'none';
    setTextDrawerExpanded(false);
    hideAddTextPopup();

    emptyState.style.display = 'none';
    canvasWrapper.style.display = 'block';
    btnLayers.style.display = 'inline-block';
    btnExport.style.display = 'inline-block';
    canvasInfo.textContent = `${state.imgWidth}×${state.imgHeight}`;

    renderLayersDOM();
    updateToolPanels();
    fitToScreen();
    registerOrUpdateActivePage(file.name);
  };
  img.src = objUrl;
  fileInput.value = '';
});

// --- Tambah Gambar Baru sebagai Layer Baru + Langsung Masuk Mode Atur ---
btnAddImgLayer.addEventListener('click', () => {
  if (!state.imageLoaded) return;
  addImageInput.click();
});

addImageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file || !state.imageLoaded) return;

  const objUrl = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(objUrl);
    const shortName = file.name.replace(/\.[^/.]+$/, '').slice(0, 18) || 'Gambar';
    const imgLayer = createLayerObj('image', shortName);
    insertLayerAboveActive(imgLayer);
    renderLayersDOM();

    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = img.naturalWidth;
    srcCanvas.height = img.naturalHeight;
    srcCanvas.getContext('2d').drawImage(img, 0, 0);

    // Gambar serasio halaman (mis. versi bersih) langsung pas; stiker/logo tetap 80%
    const initScale = getPageFitScale(img.naturalWidth, img.naturalHeight) || Math.min(
      1,
      (state.imgWidth * 0.8) / img.naturalWidth,
      (state.imgHeight * 0.8) / img.naturalHeight
    );
    startTransformMode(imgLayer, srcCanvas, true, initScale);
  };
  img.src = objUrl;
  addImageInput.value = '';
});

btnAddCleanLayer.addEventListener('click', () => {
  if (!state.imageLoaded) return;
  const newLayer = createLayerObj('clean', `Layer ${layerCounter + 1}`);
  insertLayerAboveActive(newLayer);
  renderLayersDOM();
  renderLayerList();
});

function fitToScreen() {
  const vw = viewport.clientWidth;
  const vh = viewport.clientHeight;
  const padding = 24;

  const scaleX = (vw - padding) / state.imgWidth;
  const scaleY = (vh - padding) / state.imgHeight;
  state.scale = Math.min(scaleX, scaleY, 1);

  state.x = (vw - state.imgWidth * state.scale) / 2;
  state.y = (vh - state.imgHeight * state.scale) / 2;
  updateTransform();
}

function updateTransform() {
  canvasWrapper.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;
  canvasWrapper.style.setProperty('--inv-scale', 1 / state.scale);
}

// --- Pilih Alat di Bar Bawah ---
document.querySelectorAll('.tool-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (transformState.active) endTransformMode(true);
    hideAddTextPopup();
    hideBrushCursor();
    setTextDrawerExpanded(false);
    document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeTool = btn.dataset.tool;
    

    if (['brush', 'eraser', 'copypen', 'shape', 'heal'].includes(state.activeTool)) {
      selectText(null);
      if (state.activeTool === 'copypen' && !state.cloneSource) {
        state.settingCloneSource = true;
      }
    }
    updateToolPanels();
  });
});

function updateToolPanels() {
  if (transformState.active) return;
  const isCleanTool = ['brush', 'eraser', 'copypen', 'shape', 'heal'].includes(state.activeTool);
  if (state.imageLoaded && isCleanTool) {
    cleanControls.style.display = 'flex';
    brushSizeRow.style.display = ['brush', 'eraser', 'heal'].includes(state.activeTool) ? 'flex' : 'none';
    copypenSizeRow.style.display = state.activeTool === 'copypen' ? 'flex' : 'none';
        brushColorRow.style.display = (state.activeTool === 'brush' || state.activeTool === 'shape') ? 'flex' : 'none';
    if (shapeRow) shapeRow.style.display = state.activeTool === 'shape' ? 'flex' : 'none';
    copypenRow.style.display = state.activeTool === 'copypen' ? 'flex' : 'none';
    updateCopyPenUI();
  } else {
    cleanControls.style.display = 'none';
    cloneSourceMarker.style.display = 'none';
  }

  document.querySelectorAll('.text-item').forEach(el => {
    el.style.pointerEvents = isCleanTool ? 'none' : 'auto';
  });

  updateTextControlsUI();
}

// --- Kontrol Cleaning ---
inputBrushSize.addEventListener('input', () => {
  state.brushSize = parseInt(inputBrushSize.value, 10);
  valBrushSize.textContent = state.brushSize;
  showBrushSizePreview(state.brushSize, false);
});

inputCopyPenSize.addEventListener('input', () => {
  state.copyPenSize = parseInt(inputCopyPenSize.value, 10);
  valCopyPenSize.textContent = state.copyPenSize;
  updateCopyPenUI();
});

inputCopyPenBrushSize.addEventListener('input', () => {
  state.copyPenBrushSize = parseInt(inputCopyPenBrushSize.value, 10);
  valCopyPenBrushSize.textContent = state.copyPenBrushSize;
  showBrushSizePreview(state.copyPenBrushSize, state.cloneShape === 'square');
});

colorSwatches.forEach(swatch => {
  swatch.addEventListener('click', () => {
    colorSwatches.forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    state.brushColor = swatch.dataset.color;
    inputBrushColor.value = state.brushColor;
  });
});

inputBrushColor.addEventListener('input', () => {
  state.brushColor = inputBrushColor.value;
  colorSwatches.forEach(s => s.classList.remove('active'));
});

btnSetSource.addEventListener('click', () => {
  if (state.settingCloneSource) {
    if (!state.cloneSource) return;
    state.settingCloneSource = false;
  } else {
    state.settingCloneSource = true;
  }
  updateCopyPenUI();
});

shapeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    shapeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.cloneShape = btn.dataset.shape;
    updateCopyPenUI();
  });
});

shapeToolBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    shapeToolBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.shapeType = btn.dataset.shapeTool;
  });
});

function updateCopyPenUI() {
  if (state.activeTool !== 'copypen') {
    cloneSourceMarker.style.display = 'none';
    return;
  }
  if (state.settingCloneSource) {
    btnSetSource.classList.add('btn-primary');
    btnSetSource.textContent = '🎯 Sumber';
    copypenHint.textContent = state.cloneSource ? 'Klik Sumber lagi untuk kunci' : 'Ketuk area bersih';
  } else {
    btnSetSource.classList.remove('btn-primary');
    btnSetSource.textContent = '🔒 Sumber';
    copypenHint.textContent = 'Terkunci — usap teks';
  }

  cloneSourceMarker.style.width = state.copyPenSize + 'px';
  cloneSourceMarker.style.height = state.copyPenSize + 'px';
  cloneSourceMarker.classList.toggle('shape-square', state.cloneShape === 'square');

  if (state.cloneSource) {
    cloneSourceMarker.style.left = state.cloneSource.x + 'px';
    cloneSourceMarker.style.top = state.cloneSource.y + 'px';
    cloneSourceMarker.style.display = 'block';
  } else {
    cloneSourceMarker.style.display = 'none';
  }
}

// --- Helper Ukur, Pemenggalan Kata (-), & Lengkungan Teks ---
function measureLineWidth(c, line, wordSpacing) {
  const words = line.split(' ');
  const spaceW = c.measureText(' ').width + wordSpacing;
  let total = 0;
  words.forEach((w, idx) => {
    total += c.measureText(w).width;
    if (idx < words.length - 1) total += spaceW;
  });
  return total;
}

function breakWordWithHyphen(c, word, maxW) {
  const parts = [];
  const chars = Array.from(word);
  let chunk = '';

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const isLastChar = i === chars.length - 1;
    const suffix = (isLastChar || chunk.endsWith('-')) ? '' : '-';
    const testStr = chunk + ch + suffix;

    if (chunk && c.measureText(testStr).width > maxW) {
      parts.push(chunk.endsWith('-') ? chunk : chunk + '-');
      chunk = ch;
    } else {
      chunk += ch;
    }
  }
  if (chunk) parts.push(chunk);
  return parts;
}

// --- Pemenggalan Suku Kata Bahasa Indonesia ---
function getSyllableBreaks(word) {
  // ng, ny, sy, kh dihitung satu konsonan
  const units = [];
  const re = /ng|ny|sy|kh|./gi;
  let m;
  while ((m = re.exec(word))) {
    const u = m[0].toLowerCase();
    units.push({ u, i: m.index, v: /^[aiueoé]$/.test(u), letter: /^[a-zé]+$/.test(u) });
  }

  const points = [];
  let prevVowel = -1;
  units.forEach((unit, idx) => {
    if (!unit.letter) {
      prevVowel = -1;
      if (unit.u === '-') points.push(unit.i + 1);
      return;
    }
    if (!unit.v) return;
    const gap = idx - prevVowel - 1;
    // Dua vokal berurutan tidak dipisah, agar diftong (ai, au, oi) tetap utuh
    if (prevVowel >= 0 && gap > 0) {
      const pair = gap >= 2 && /^[pbtdkgf]$/.test(units[idx - 2].u) && /^[rl]$/.test(units[idx - 1].u);
      points.push(units[idx - (pair ? 2 : 1)].i);
    }
    prevVowel = idx;
  });

  return points.filter(p => p >= 2 && word.length - p >= 2).sort((a, b) => a - b);
}

// Potongan awal terpanjang (per suku kata) yang masih muat
function splitBySyllable(c, prefix, word, maxW, wordSpacing) {
  const points = getSyllableBreaks(word);
  for (let i = points.length - 1; i >= 0; i--) {
    let head = word.slice(0, points[i]);
    if (!head.endsWith('-')) head += '-';
    if (measureLineWidth(c, prefix + head, wordSpacing) <= maxW) {
      return { line: prefix + head, rest: word.slice(points[i]) };
    }
  }
  return null;
}

function getWrappedLines(c, item) {
  const rawLines = item.text.split('\n');
  const lines = [];
  const scaleX = (item.widthScale || 100) / 100;
  const maxW = item.width ? Math.max(10, (item.width - 22) / scaleX) : Infinity;

  rawLines.forEach(rawLine => {
    if (maxW === Infinity) {
      lines.push(rawLine);
      return;
    }
    const words = rawLine.split(' ');
    let current = '';

    words.forEach(fullWord => {
      let word = fullWord;
      while (true) {
        const test = current ? current + ' ' + word : word;
        if (measureLineWidth(c, test, item.wordSpacing) <= maxW) {
          current = test;
          return;
        }
        // Mode pemenggalan: isi sisa baris dengan suku kata yang muat
        if (item.hyphenate && current) {
          const part = splitBySyllable(c, current + ' ', word, maxW, item.wordSpacing);
          if (part) {
            lines.push(part.line);
            current = '';
            word = part.rest;
            continue;
          }
        }
        if (current) {
          lines.push(current);
          current = '';
          continue;
        }
        // Satu kata lebih lebar dari kotak
        const part = splitBySyllable(c, '', word, maxW, item.wordSpacing);
        if (part) {
          lines.push(part.line);
          word = part.rest;
          continue;
        }
        const broken = breakWordWithHyphen(c, word, maxW);
        for (let i = 0; i < broken.length - 1; i++) lines.push(broken[i]);
        current = broken[broken.length - 1];
        return;
      }
    });
    lines.push(current);
  });
  return lines;
}

function getCurvedLineChars(c, line, wordSpacing, curve, fontSize) {
  const chars = Array.from(line);
  const charWidths = chars.map(ch => c.measureText(ch).width + (ch === ' ' ? wordSpacing : 0));
  const totalW = charWidths.reduce((a, b) => a + b, 0);

  const absCurve = Math.abs(curve);
  const radius = Math.max(totalW, fontSize * 4) / (absCurve * 0.015);
  const totalAngle = totalW / radius;
  const sign = curve > 0 ? 1 : -1;

  const positions = [];
  let accW = 0;
  chars.forEach((ch, idx) => {
    const cw = charWidths[idx];
    const centerDist = accW + cw / 2 - totalW / 2;
    const angle = (centerDist / radius) * sign;
    const x = Math.sin(angle) * radius * sign;
    const y = (radius - Math.cos(angle) * radius) * sign;
    positions.push({ ch, x, y, angle });
    accW += cw;
  });

  const sagitta = radius - Math.cos(totalAngle / 2) * radius;
  return { positions, totalW, sagitta };
}

// --- Sistem Teks ---
function createTextItem(cx, cy) {
  let targetLayer = getActiveLayer();

  if (!targetLayer || targetLayer.type !== 'text') {
    const textLayerCount = state.layers.filter(l => l.type === 'text').length + 1;
    targetLayer = createLayerObj('text', `Teks ${textLayerCount}`);
    insertLayerAboveActive(targetLayer);
  }
  targetLayer.visible = true;

  const beforeSnap = snapshotTextLayers();
  const id = 'txt_' + Date.now();
  const defaultSize = Math.max(24, Math.round(state.imgWidth * 0.04));

  const newText = {
    id,
    text: '',
    x: cx,
    y: cy,
    fontSize: state.lastTextStyle.fontSize || defaultSize,
    fontFamily: state.lastTextStyle.fontFamily,
    color: state.lastTextStyle.color,
    textAlign: state.lastTextStyle.textAlign,
    wordSpacing: state.lastTextStyle.wordSpacing,
    lineHeight: state.lastTextStyle.lineHeight,
    strokeColor: state.lastTextStyle.strokeColor,
    strokeWidth: state.lastTextStyle.strokeWidth,
    widthScale: state.lastTextStyle.widthScale,
    curve: state.lastTextStyle.curve,
    rotation: state.lastTextStyle.rotation || 0,
    width: null
  };

  targetLayer.texts.push(newText);
  state.activeLayerId = targetLayer.id;
  renderLayersDOM();
  selectText(id);
  openTextModal(id, beforeSnap);
}

function selectText(id) {
  state.selectedTextId = id;
  if (id === null) {
    setTextDrawerExpanded(false);
  } else {
    const found = findTextById(id);
    if (found) state.activeLayerId = found.layer.id;
  }
  document.querySelectorAll('.text-item').forEach(el => {
    el.classList.toggle('selected', el.dataset.id === id);
  });
  updateTextControlsUI();
}

function updateTextControlsUI() {
  const found = state.selectedTextId ? findTextById(state.selectedTextId) : null;
  if (!found || !found.layer.visible) {
    textControls.style.display = 'none';
    setTextDrawerExpanded(false);
    return;
  }
  const item = found.item;
  textControls.style.display = 'flex';
  inputSize.value = item.fontSize;
  valSize.textContent = item.fontSize;
  inputWord.value = item.wordSpacing;
  valWord.textContent = item.wordSpacing;
  inputLine.value = item.lineHeight;
  valLine.textContent = item.lineHeight.toFixed(2);
  currentFontLabel.textContent = getFontNameByCss(item.fontFamily);
  currentFontLabel.style.fontFamily = item.fontFamily;
  inputColor.value = item.color;

  inputStrokeColor.value = item.strokeColor || '#ffffff';
  inputStrokeWidth.value = item.strokeWidth || 0;
  valStrokeWidth.textContent = item.strokeWidth || 0;
  inputWidthScale.value = item.widthScale || 100;
  valWidthScale.textContent = item.widthScale || 100;
  inputCurve.value = item.curve || 0;
  valCurve.textContent = item.curve || 0;
  inputRotate.value = item.rotation || 0;
  valRotate.textContent = item.rotation || 0;

  alignBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.align === item.textAlign);
    updateGradientUI();
  });
}

inputSize.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.fontSize = parseInt(inputSize.value, 10);
  state.lastTextStyle.fontSize = item.fontSize;
  valSize.textContent = item.fontSize;
  renderTextLayersOnly();
});
inputSize.addEventListener('change', endSliderSession);

inputWord.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.wordSpacing = parseInt(inputWord.value, 10);
  state.lastTextStyle.wordSpacing = item.wordSpacing;
  valWord.textContent = item.wordSpacing;
  renderTextLayersOnly();
});
inputWord.addEventListener('change', endSliderSession);

inputLine.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.lineHeight = parseFloat(inputLine.value);
  state.lastTextStyle.lineHeight = item.lineHeight;
  valLine.textContent = item.lineHeight.toFixed(2);
  renderTextLayersOnly();
});
inputLine.addEventListener('change', endSliderSession);

inputColor.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.color = inputColor.value;
  state.lastTextStyle.color = item.color;
  renderTextLayersOnly();
});
inputColor.addEventListener('change', endSliderSession);

inputStrokeColor.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.strokeColor = inputStrokeColor.value;
  state.lastTextStyle.strokeColor = item.strokeColor;
  renderTextLayersOnly();
});
inputStrokeColor.addEventListener('change', endSliderSession);

inputStrokeWidth.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.strokeWidth = parseInt(inputStrokeWidth.value, 10);
  state.lastTextStyle.strokeWidth = item.strokeWidth;
  valStrokeWidth.textContent = item.strokeWidth;
  renderTextLayersOnly();
});
inputStrokeWidth.addEventListener('change', endSliderSession);

inputWidthScale.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.widthScale = parseInt(inputWidthScale.value, 10);
  state.lastTextStyle.widthScale = item.widthScale;
  valWidthScale.textContent = item.widthScale;
  renderTextLayersOnly();
});
inputWidthScale.addEventListener('change', endSliderSession);

lblResetWidth.addEventListener('click', () => {
  const item = getSelectedText();
  if (!item || item.widthScale === 100) return;
  saveTextHistory();
  item.widthScale = 100;
  state.lastTextStyle.widthScale = 100;
  inputWidthScale.value = 100;
  renderTextLayersOnly();
  valWidthScale.textContent = 100;
});

inputCurve.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.curve = parseInt(inputCurve.value, 10);
  state.lastTextStyle.curve = item.curve;
  valCurve.textContent = item.curve;
  renderTextLayersOnly();
});
inputCurve.addEventListener('change', endSliderSession);

lblResetCurve.addEventListener('click', () => {
  const item = getSelectedText();
  if (!item || item.curve === 0) return;
  saveTextHistory();
  item.curve = 0;
  state.lastTextStyle.curve = 0;
  inputCurve.value = 0;
  valCurve.textContent = 0;
  renderTextLayersOnly();
});

inputRotate.addEventListener('input', () => {
  const item = getSelectedText();
  if (!item) return;
  saveTextHistoryForSlider();
  item.rotation = parseInt(inputRotate.value, 10);
  state.lastTextStyle.rotation = item.rotation;
  valRotate.textContent = item.rotation;
  renderTextLayersOnly();
});
inputRotate.addEventListener('change', endSliderSession);

lblResetRotate.addEventListener('click', () => {
  const item = getSelectedText();
  if (!item || !item.rotation) return;
  saveTextHistory();
  item.rotation = 0;
  state.lastTextStyle.rotation = 0;
  inputRotate.value = 0;
  valRotate.textContent = 0;
  renderTextLayersOnly();
});

alignBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const item = getSelectedText();
    if (!item || item.textAlign === btn.dataset.align) return;
    saveTextHistory();
    item.textAlign = btn.dataset.align;
    state.lastTextStyle.textAlign = item.textAlign;
    updateTextControlsUI();
    renderLayersDOM();
  });
});

btnEditText.addEventListener('click', () => {
  if (state.selectedTextId) openTextModal(state.selectedTextId);
});

btnDeleteText.addEventListener('click', () => {
  if (!state.selectedTextId) return;
  const found = findTextById(state.selectedTextId);
  if (!found) return;
  saveTextHistory();
  found.layer.texts = found.layer.texts.filter(t => t.id !== state.selectedTextId);
  state.selectedTextId = null;
  renderLayersDOM();
  updateTextControlsUI();
});
if (btnDuplicateText) {
  btnDuplicateText.addEventListener('click', () => {
    if (!state.selectedTextId) return;
    const found = findTextById(state.selectedTextId);
    if (!found) return;

    saveTextHistory();

    const offset = Math.max(20, Math.round((found.item.fontSize || 32) * 0.5));
    const clampedX = Math.min(state.imgWidth - 20, found.item.x + offset);
    const clampedY = Math.min(state.imgHeight - 20, found.item.y + offset);

    const copy = {
      ...found.item,
      id: 'txt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      x: clampedX,
      y: clampedY
    };

    found.layer.texts.push(copy);
    state.activeLayerId = found.layer.id;
    renderLayersDOM();
    selectText(copy.id);
    showToast('⧉ Teks diduplikat');
  });
}

// --- Modal Input Teks (Live Preview) ---
let originalTextBeforeModal = '';

function openTextModal(id, customBeforeSnapshot = null) {
  const found = findTextById(id);
  if (!found) return;
  state.editingTextId = id;
  originalTextBeforeModal = found.item.text;
  state.textSnapshotBeforeModal = customBeforeSnapshot || snapshotTextLayers();
  textEditorInput.value = found.item.text;
  textModal.style.display = 'flex';
  setTimeout(() => textEditorInput.focus(), 50);
}

textEditorInput.addEventListener('input', () => {
  const found = findTextById(state.editingTextId);
  if (!found) return;
  found.item.text = textEditorInput.value;
  renderTextLayersOnly();
});

function closeTextModal(save) {
  const found = findTextById(state.editingTextId);
  if (found) {
    if (save) {
      const finalText = textEditorInput.value.trim();
      found.item.text = finalText;
      if (finalText !== originalTextBeforeModal && state.textSnapshotBeforeModal) {
        saveTextHistory(state.textSnapshotBeforeModal);
      }
    } else {
      found.item.text = originalTextBeforeModal;
    }

    if (!found.item.text) {
      found.layer.texts = found.layer.texts.filter(t => t.id !== found.item.id);
      if (state.selectedTextId === found.item.id) state.selectedTextId = null;
    }
  }
  state.editingTextId = null;
  state.textSnapshotBeforeModal = null;
  textModal.style.display = 'none';
  renderTextLayersOnly();
  updateTextControlsUI();
}

btnSaveText.addEventListener('click', () => closeTextModal(true));
btnCancelText.addEventListener('click', () => closeTextModal(false));

textModal.addEventListener('click', (e) => {
  if (e.target === textModal) {
    e.stopPropagation();
    closeTextModal(true);
  }
});

// --- Panel Daftar Layer (Lapisan) ---
btnLayers.addEventListener('click', () => {
  if (transformState.active) endTransformMode(true);
  hideAddTextPopup();
  renderLayerList();
  layerModal.style.display = 'flex';
});

btnCloseLayers.addEventListener('click', () => {
  layerModal.style.display = 'none';
});

layerModal.addEventListener('click', (e) => {
  if (e.target === layerModal) {
    layerModal.style.display = 'none';
  }
});

function renderLayerList() {
  layerList.innerHTML = '';

  for (let i = state.layers.length - 1; i >= 0; i--) {
    const lyr = state.layers[i];
    const isActive = lyr.id === state.activeLayerId;

    const row = document.createElement('div');
    row.className = 'layer-row' + (isActive ? ' active' : '');

    const icon = lyr.type === 'text' ? '📝' : lyr.type === 'image' ? '🖼️' : '🖌️';
    const extra = lyr.type === 'text' ? ` (${lyr.texts.length})` : '';
    const blendLabel = BLEND_LABELS[lyr.blendMode] || 'Normal';
    const flags = [
      `${lyr.opacity}%`,
      blendLabel,
      lyr.invert ? 'Invert' : '',
      lyr.flipH ? '⇄' : '',
      lyr.flipV ? '⇵' : ''
    ].filter(Boolean).join(' · ');

    const infoWrap = document.createElement('div');
    infoWrap.className = 'layer-info-wrap';
    infoWrap.innerHTML = `
      <span class="layer-name">${i + 1}: ${icon} ${lyr.name}${extra}</span>
      <span class="layer-meta">${flags}</span>
    `;

    const btns = document.createElement('div');
    btns.className = 'layer-row-btns';

    if (lyr.type === 'image' || lyr.type === 'clean') {
      const btnTf = document.createElement('button');
      btnTf.className = 'layer-mini-btn';
      btnTf.textContent = '⤢';
      btnTf.title = 'Atur Ukuran & Posisi';
            btnTf.addEventListener('click', (e) => {
        e.stopPropagation();
        const w = state.imgWidth;
        const h = state.imgHeight;
        let readCanvas = lyr.canvas;
        let isTemp = false;
        if (lyr.tiled) {
          readCanvas = document.createElement('canvas');
          readCanvas.width = w;
          readCanvas.height = h;
          lyr.tiled.drawToContext(readCanvas.getContext('2d'));
          isTemp = true;
        }
        if (!readCanvas) return;
        const data = readCanvas.getContext('2d').getImageData(0, 0, w, h).data;

        let minX = w, minY = h, maxX = -1, maxY = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 0) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX < minX || maxY < minY) {
          showToast('ℹ️ Layer ini masih kosong');
          return;
        }

        const cropW = maxX - minX + 1;
        const cropH = maxY - minY + 1;
        const srcCopy = document.createElement('canvas');
        srcCopy.width = cropW;
        srcCopy.height = cropH;
        srcCopy.getContext('2d').drawImage(readCanvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);
if (isTemp) { readCanvas.width = 0; readCanvas.height = 0; }
        startTransformMode(lyr, srcCopy, false, 1, minX + cropW / 2, minY + cropH / 2);
      });
      btns.appendChild(btnTf);
    }

    const btnVis = document.createElement('button');
    btnVis.className = 'layer-mini-btn';
    btnVis.textContent = lyr.visible ? '👁️' : '🚫';
    btnVis.addEventListener('click', (e) => {
      e.stopPropagation();
      lyr.visible = !lyr.visible;
      renderLayersDOM();
      updateTextControlsUI();
      renderLayerList();
    });

    const btnUp = document.createElement('button');
    btnUp.className = 'layer-mini-btn';
    btnUp.textContent = '▲';
    btnUp.disabled = (i === state.layers.length - 1);
    btnUp.style.opacity = btnUp.disabled ? '0.35' : '1';
    btnUp.addEventListener('click', (e) => {
      e.stopPropagation();
      if (i < state.layers.length - 1) {
        [state.layers[i], state.layers[i + 1]] = [state.layers[i + 1], state.layers[i]];
        renderLayersDOM();
        renderLayerList();
      }
    });

    const btnDown = document.createElement('button');
    btnDown.className = 'layer-mini-btn';
    btnDown.textContent = '▼';
    btnDown.disabled = (i === 0);
    btnDown.style.opacity = btnDown.disabled ? '0.35' : '1';
    btnDown.addEventListener('click', (e) => {
      e.stopPropagation();
      if (i > 0) {
        [state.layers[i], state.layers[i - 1]] = [state.layers[i - 1], state.layers[i]];
        renderLayersDOM();
        renderLayerList();
      }
    });

    const btnDel = document.createElement('button');
    btnDel.className = 'layer-mini-btn danger';
    btnDel.textContent = '🗑';
    btnDel.disabled = (state.layers.length <= 1);
    btnDel.style.opacity = btnDel.disabled ? '0.35' : '1';
    btnDel.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.layers.length <= 1) return;
      state.history.push({
        type: 'delete-layer',
        layer: lyr,
        index: i,
        prevActiveLayerId: state.activeLayerId,
        prevSelectedTextId: state.selectedTextId
      });
      state.layers.splice(i, 1);
      if (state.activeLayerId === lyr.id) {
        state.activeLayerId = state.layers[Math.max(0, i - 1)].id;
      }
      if (state.selectedTextId && !findTextById(state.selectedTextId)) {
        state.selectedTextId = null;
      }
      renderLayersDOM();
      updateTextControlsUI();
      renderLayerList();
    });

    btns.append(btnVis, btnUp, btnDown, btnDel);
    row.append(infoWrap, btns);
    row.addEventListener('click', () => {
      state.activeLayerId = lyr.id;
      renderLayerList();
    });
    layerList.appendChild(row);
  }

  updateLayerPropsUI();
}

function updateLayerPropsUI() {
  const active = getActiveLayer();
  if (!active) return;
  inputLayerBlend.value = active.blendMode || 'normal';
  inputLayerOpacity.value = active.opacity;
  valLayerOpacity.textContent = active.opacity;
  btnLayerInvert.classList.toggle('active', !!active.invert);
  btnLayerFlipH.classList.toggle('active', !!active.flipH);
  btnLayerFlipV.classList.toggle('active', !!active.flipV);
}

inputLayerBlend.addEventListener('change', () => {
  const active = getActiveLayer();
  if (!active) return;
  active.blendMode = inputLayerBlend.value;
  renderLayersDOM();
  renderLayerList();
});

inputLayerOpacity.addEventListener('input', () => {
  const active = getActiveLayer();
  if (!active) return;
  active.opacity = parseInt(inputLayerOpacity.value, 10);
  valLayerOpacity.textContent = active.opacity;
  renderLayersDOM();
  renderLayerList();
});

btnLayerInvert.addEventListener('click', () => {
  const active = getActiveLayer();
  if (!active) return;
  active.invert = !active.invert;
  renderLayersDOM();
  renderLayerList();
});

function flipLayerCanvas(layer, axis) {
  if (!layer || !layer.canvas) return;
  const w = layer.canvas.width;
  const h = layer.canvas.height;
  touchHistory(saveCanvasHistory(layer), layer, 0, 0, w, h, 0);
  const temp = document.createElement('canvas');
  temp.width = w;
  temp.height = h;
  temp.getContext('2d').drawImage(layer.canvas, 0, 0);

  const ctx = layer.canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  if (axis === 'h') {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  } else {
    ctx.translate(0, h);
    ctx.scale(1, -1);
  }
  ctx.drawImage(temp, 0, 0);
  ctx.restore();
}

btnLayerFlipH.addEventListener('click', () => {
  const active = getActiveLayer();
  if (!active) return;
  if ((active.type === 'image' || active.type === 'clean') && active.canvas) {
    flipLayerCanvas(active, 'h');
  } else {
    active.flipH = !active.flipH;
    renderLayersDOM();
  }
  renderLayerList();
});

btnLayerFlipV.addEventListener('click', () => {
  const active = getActiveLayer();
  if (!active) return;
  if ((active.type === 'image' || active.type === 'clean') && active.canvas) {
    flipLayerCanvas(active, 'v');
  } else {
    active.flipV = !active.flipV;
    renderLayersDOM();
  }
  renderLayerList();
});

// --- Helper Gambar Teks & Ekspor Semua Layer ---
function drawLineWithSpacing(c, line, startX, y, wordSpacing, hasStroke) {
  const words = line.split(' ');
  const spaceW = c.measureText(' ').width + wordSpacing;
  let currX = startX;
  words.forEach((w, idx) => {
    if (hasStroke) c.strokeText(w, currX, y);
    c.fillText(w, currX, y);
    currX += c.measureText(w).width + (idx < words.length - 1 ? spaceW : 0);
  });
}

function renderTextLayerToCanvas(targetCtx, texts) {
  texts.forEach(item => {
    if (!item.text) return;
    targetCtx.save();
    targetCtx.translate(item.x, item.y);
    if (item.rotation) {
      targetCtx.rotate((item.rotation * Math.PI) / 180);
    }
    const scaleX = (item.widthScale || 100) / 100;
    targetCtx.scale(scaleX, 1);

    targetCtx.font = `${item.fontSize}px ${item.fontFamily}`;
     const lines = getWrappedLines(targetCtx, item);
 const lineHeightPx = item.fontSize * item.lineHeight;
 const estBoxH = Math.max(lineHeightPx, lines.length * lineHeightPx);

 if (item.gradient && item.gradient.enabled) {
   const gStops = computeProcessedStops(item.gradient, item.color);
   let canvasGrad;
   if (item.gradient.style === 'angle' && typeof targetCtx.createConicGradient === 'function') {
     canvasGrad = targetCtx.createConicGradient(-Math.PI / 2, 0, 0);
   } else {
     canvasGrad = targetCtx.createLinearGradient(0, -estBoxH / 2, 0, estBoxH / 2);
   }
   gStops.forEach(s => canvasGrad.addColorStop(Math.max(0, Math.min(1, s.pos / 100)), s.color));
   targetCtx.fillStyle = canvasGrad;
 } else {
   targetCtx.fillStyle = item.color;
 }
    targetCtx.textBaseline = 'middle';

    const hasStroke = (item.strokeWidth || 0) > 0;
    if (hasStroke) {
      targetCtx.strokeStyle = item.strokeColor || '#ffffff';
      targetCtx.lineWidth = item.strokeWidth * 2;
      targetCtx.lineJoin = 'round';
      targetCtx.miterLimit = 2;
    }

    if (!item.curve || item.curve === 0) {
      targetCtx.textAlign = 'left';
      const lineWidths = lines.map(l => measureLineWidth(targetCtx, l, item.wordSpacing));
      const innerBoxW = item.width ? ((item.width - 24) / scaleX) : Math.max(...lineWidths, 0);
      const totalHeight = lines.length * lineHeightPx;
      const startY = -totalHeight / 2 + lineHeightPx / 2;

      lines.forEach((line, i) => {
        const lw = lineWidths[i];
        let lineStartX = -lw / 2;
        if (item.textAlign === 'left') {
          lineStartX = -innerBoxW / 2;
        } else if (item.textAlign === 'right') {
          lineStartX = innerBoxW / 2 - lw;
        }
        drawLineWithSpacing(targetCtx, line, lineStartX, startY + i * lineHeightPx, item.wordSpacing, hasStroke);
      });
    } else {
      targetCtx.textAlign = 'center';
      let maxSagitta = 0;
      const parsedLines = lines.map(line => {
        const res = getCurvedLineChars(targetCtx, line, item.wordSpacing, item.curve, item.fontSize);
        if (res.sagitta > maxSagitta) maxSagitta = res.sagitta;
        return res;
      });

      const totalH = lines.length * lineHeightPx + maxSagitta;
      const baseTop = item.curve > 0
        ? (-totalH / 2 + lineHeightPx / 2)
        : (-totalH / 2 + lineHeightPx / 2 + maxSagitta);

      parsedLines.forEach((pLine, lineIdx) => {
        const lineY = baseTop + lineIdx * lineHeightPx;
        pLine.positions.forEach(p => {
          targetCtx.save();
          targetCtx.translate(p.x, lineY + p.y);
          targetCtx.rotate(p.angle);
          if (hasStroke) targetCtx.strokeText(p.ch, 0, 0);
          targetCtx.fillText(p.ch, 0, 0);
          targetCtx.restore();
        });
      });
    }

    targetCtx.restore();
  });
}

// Layer gambar/cleaning tanpa balik & invert bisa digambar langsung ke hasil ekspor
function isPlainRasterLayer(lyr) {
  return (lyr.type === 'image' || lyr.type === 'clean') && !lyr.flipH && !lyr.flipV && !lyr.invert;
}

function applyLayerStyle(ctx, lyr) {
  ctx.globalAlpha = lyr.opacity / 100;
  ctx.globalCompositeOperation = lyr.blendMode === 'normal' ? 'source-over' : lyr.blendMode;
}

function compositeLayersToCanvas(targetCanvas, includeText = true) {
  targetCanvas.width = state.imgWidth;
  targetCanvas.height = state.imgHeight;
  const outCtx = targetCanvas.getContext('2d');

  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, state.imgWidth, state.imgHeight);

  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = state.imgWidth;
  tempCanvas.height = state.imgHeight;
  const tCtx = tempCanvas.getContext('2d');

  state.layers.forEach(lyr => {
    if (!lyr.visible) return;
    if (lyr.type === 'text' && !includeText) return;

    if (isPlainRasterLayer(lyr)) {
      outCtx.save();
      applyLayerStyle(outCtx, lyr);
      if (lyr.tiled) lyr.tiled.drawToContext(outCtx);
      else if (lyr.canvas) outCtx.drawImage(lyr.canvas, 0, 0);
      outCtx.restore();
      return;
    }

    tCtx.clearRect(0, 0, state.imgWidth, state.imgHeight);
    tCtx.save();
    if (lyr.flipH || lyr.flipV) {
      tCtx.translate(lyr.flipH ? state.imgWidth : 0, lyr.flipV ? state.imgHeight : 0);
      tCtx.scale(lyr.flipH ? -1 : 1, lyr.flipV ? -1 : 1);
    }

        if (lyr.type === 'image' || lyr.type === 'clean') {
      if (lyr.tiled) lyr.tiled.drawToContext(tCtx);
      else if (lyr.canvas) tCtx.drawImage(lyr.canvas, 0, 0);
    } else if (lyr.type === 'text') {
      renderTextLayerToCanvas(tCtx, lyr.texts);
      if (lyr.tiled) lyr.tiled.drawToContext(tCtx);
      else if (lyr.canvas) tCtx.drawImage(lyr.canvas, 0, 0);
    }
    tCtx.restore();

    if (lyr.invert) {
      const imgData = tCtx.getImageData(0, 0, state.imgWidth, state.imgHeight);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] > 0) {
          d[i] = 255 - d[i];
          d[i + 1] = 255 - d[i + 1];
          d[i + 2] = 255 - d[i + 2];
        }
      }
      tCtx.putImageData(imgData, 0, 0);
    }

    outCtx.save();
    outCtx.globalAlpha = lyr.opacity / 100;
    outCtx.globalCompositeOperation = lyr.blendMode === 'normal' ? 'source-over' : lyr.blendMode;
    outCtx.drawImage(tempCanvas, 0, 0);
    outCtx.restore();
  });
}

// --- Ekspor PNG / JPG + Pilih Folder Tujuan ---
let exportDirHandle = null;
let androidExportFolder = localStorage.getItem('yt_export_folder') || 'YumeType';

if (window.Capacitor?.isNativePlatform?.() && exportFolderLabel) {
  exportFolderLabel.textContent = '📁 ' + androidExportFolder;
  exportFolderLabel.style.color = '#60a5fa';
}

if (btnPickFolder) {
  btnPickFolder.addEventListener('click', async () => {
    // Jika berjalan di dalam APK Android
    if (yumeFolderPlugin()) {
      await pickExportFolder();
      return;
    }
    if (window.Capacitor?.isNativePlatform?.()) {
      const input = prompt('Masukkan nama folder tujuan (misal: YumeType/Ch01):', androidExportFolder);
      if (input !== null) {
        const clean = input.trim().replace(/^\/+|\/+$/g, '') || 'YumeType';
        androidExportFolder = clean;
        localStorage.setItem('yt_export_folder', clean);
        if (exportFolderLabel) {
          exportFolderLabel.textContent = '📁 ' + clean;
          exportFolderLabel.style.color = '#60a5fa';
        }
        showToast(`📁 Folder diatur ke: ${clean}`);
      }
      return;
    }

    // Jika berjalan di browser biasa
    if ('showDirectoryPicker' in window) {
      try {
        const dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        exportDirHandle = dirHandle;
        if (exportFolderLabel) {
          exportFolderLabel.textContent = '📁 ' + dirHandle.name;
          exportFolderLabel.style.color = '#60a5fa';
        }
        if (exportFolderNote) exportFolderNote.style.display = 'none';
        showToast(`📁 Folder dipilih: ${dirHandle.name}`);
      } catch (err) {
        if (err.name !== 'AbortError') showToast('❌ Gagal memilih folder');
      }
    } else {
      if (exportFolderNote) {
        exportFolderNote.textContent = 'Browser HP ini membatasi pilih folder langsung. File akan masuk ke folder Download.';
        exportFolderNote.style.display = 'block';
      }
      showToast('ℹ️ Browser ini belum mendukung pilih folder');
    }
  });
}

btnExport.addEventListener('click', () => {
  if (transformState.active) endTransformMode(true);
  hideAddTextPopup();
  const currPage = pages.find(p => p.id === activePageId);
  if (currPage && currPage.name) {
    exportFilename.value = currPage.name;
  }
  exportModal.style.display = 'flex';
});

const exportProgress = document.getElementById('export-progress');
let isBatchExporting = false;

function drawBlobToContext(blob, ctx, dy = 0) {
  return new Promise((resolve) => {
    if (!blob) return resolve();
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, dy);
      URL.revokeObjectURL(url);
      resolve();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve();
    };
    img.src = url;
  });
}

async function compositePageToCanvas(pageObj, targetCanvas) {
  // Jika halaman sedang aktif, langsung pakai state.layers
  if (!pageObj || pageObj.id === activePageId) {
    compositeLayersToCanvas(targetCanvas, true);
    return;
  }

  // Jika halaman sedang tidur (Sleep Tab), gabungkan langsung dari Blob-nya tanpa mengganggu tampilan
  const w = pageObj.imgWidth;
  const h = pageObj.imgHeight;
  targetCanvas.width = w;
  targetCanvas.height = h;
  const outCtx = targetCanvas.getContext('2d');

  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, w, h);

  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = w;
  tempCanvas.height = h;
  const tCtx = tempCanvas.getContext('2d');

  for (const lyr of pageObj.layers) {
    if (!lyr.visible) continue;

    if (isPlainRasterLayer(lyr)) {
      outCtx.save();
      applyLayerStyle(outCtx, lyr);
      if (lyr.tileBlobs && Array.isArray(lyr.tileBlobs)) {
        for (let ti = 0; ti < lyr.tileBlobs.length; ti++) {
          if (lyr.tileBlobs[ti]) await drawBlobToContext(lyr.tileBlobs[ti], outCtx, ti * TILE_MAX_H);
        }
      } else if (lyr.canvasBlob) {
        await drawBlobToContext(lyr.canvasBlob, outCtx, 0);
      }
      outCtx.restore();
      continue;
    }

    tCtx.clearRect(0, 0, w, h);
    tCtx.save();
    if (lyr.flipH || lyr.flipV) {
      tCtx.translate(lyr.flipH ? w : 0, lyr.flipV ? h : 0);
      tCtx.scale(lyr.flipH ? -1 : 1, lyr.flipV ? -1 : 1);
    }

        if (lyr.type === 'image' || lyr.type === 'clean') {
      if (lyr.tileBlobs && Array.isArray(lyr.tileBlobs)) {
        for (let ti = 0; ti < lyr.tileBlobs.length; ti++) {
          if (lyr.tileBlobs[ti]) await drawBlobToContext(lyr.tileBlobs[ti], tCtx, ti * TILE_MAX_H);
        }
      } else if (lyr.canvasBlob) {
        await drawBlobToContext(lyr.canvasBlob, tCtx, 0);
      }
    } else if (lyr.type === 'text') {
      renderTextLayerToCanvas(tCtx, lyr.texts || []);
      if (lyr.canvasBlob) await drawBlobToContext(lyr.canvasBlob, tCtx, 0);
    }
    tCtx.restore();

    if (lyr.invert) {
      const imgData = tCtx.getImageData(0, 0, w, h);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] > 0) {
          d[i] = 255 - d[i];
          d[i + 1] = 255 - d[i + 1];
          d[i + 2] = 255 - d[i + 2];
        }
      }
      tCtx.putImageData(imgData, 0, 0);
    }

    outCtx.save();
    outCtx.globalAlpha = lyr.opacity / 100;
    outCtx.globalCompositeOperation = lyr.blendMode === 'normal' ? 'source-over' : lyr.blendMode;
    outCtx.drawImage(tempCanvas, 0, 0);
    outCtx.restore();
  }

  tempCanvas.width = 0;
  tempCanvas.height = 0;
}

function canvasExportBlob(canvas, mime) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mime, 0.92);
  });
}

function triggerSequentialDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = fileName;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

btnCancelExport.addEventListener('click', () => {
  if (isBatchExporting) return;
  exportModal.style.display = 'none';
});
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// --- Folder pilihan pengguna (plugin YumeFolder, hanya di APK) ---
let safFolder = null; // { selected, path } bila folder sudah dipilih

function yumeFolderPlugin() {
  if (!window.Capacitor?.isNativePlatform?.()) return null;
  return window.Capacitor.Plugins?.YumeFolder || null;
}

function updateFolderLabel() {
  if (!yumeFolderPlugin() || !exportFolderLabel) return;
  exportFolderLabel.textContent = '📁 ' + (safFolder ? safFolder.path : `Documents/${androidExportFolder}`);
  exportFolderLabel.style.color = '#60a5fa';
}

async function refreshExportFolder() {
  const plugin = yumeFolderPlugin();
  if (!plugin) return;
  try {
    const current = await plugin.getFolder();
    safFolder = current.selected ? current : null;
  } catch (err) {
    console.error('Gagal membaca folder:', err);
    safFolder = null;
  }
  updateFolderLabel();
}

async function pickExportFolder() {
  try {
    const picked = await yumeFolderPlugin().pickFolder();
    if (picked.selected) {
      safFolder = picked;
      showToast(`📁 Folder dipilih: ${picked.path}`);
    }
  } catch (err) {
    console.error('Gagal memilih folder:', err);
    showToast('❌ Gagal memilih folder');
  }
  updateFolderLabel();
}

// Dipanggil sebelum ekspor. Kalau dibatalkan, ekspor tetap ke Documents
async function ensureExportFolder() {
  if (!yumeFolderPlugin()) return;
  await refreshExportFolder();
  if (safFolder) return;
  const ok = confirm('Pilih folder penyimpanan, cukup sekali.\n\nDi layar berikutnya, buat folder "YumeType" di halaman depan penyimpanan, lalu tekan "Gunakan folder ini".\n\nBatal = simpan ke Documents.');
  if (ok) await pickExportFolder();
}

refreshExportFolder();

let androidCheckedPerm = false;
let androidUseExternalOnly = false;

async function saveBlobToAndroid(blob, fileName, subFolder = 'YumeType') {
  const fs = window.Capacitor?.Plugins?.Filesystem;
  if (!fs) return null;

  const base64Data = await blobToBase64(blob);
  const cleanFolder = (subFolder || 'YumeType').replace(/^\/+|\/+$/g, '') || 'YumeType';
  const fullPath = `${cleanFolder}/${fileName}`;

  if (safFolder && yumeFolderPlugin()) {
    try {
      await yumeFolderPlugin().writeFile({ fileName, data: base64Data, mimeType: blob.type || 'image/png' });
      return { ok: true, loc: safFolder.path };
    } catch (err) {
      console.error('Gagal menyimpan ke folder pilihan:', err);
      safFolder = null; // lanjut ke Documents; folder ditanyakan lagi pada ekspor berikutnya
      updateFolderLabel();
    }
  }

  if (!androidCheckedPerm) {
    androidCheckedPerm = true;
    try {
      if (fs.requestPermissions) await fs.requestPermissions();
    } catch (e) {}
  }

  if (!androidUseExternalOnly) {
    try {
      await fs.writeFile({
        path: fullPath,
        data: base64Data,
        directory: 'DOCUMENTS',
        recursive: true
      });
      return { ok: true, loc: `Documents/${cleanFolder}` };
    } catch (err1) {
      androidUseExternalOnly = true;
    }
  }

  try {
    await fs.writeFile({
      path: fullPath,
      data: base64Data,
      directory: 'EXTERNAL',
      recursive: true
    });
    return { ok: true, loc: `Android/data/com.yumetype.app/files/${cleanFolder}` };
  } catch (err2) {
    return { ok: false, error: err2?.message || 'Izin ditolak' };
  }
}

btnConfirmExport.addEventListener('click', async () => {
  if (isBatchExporting) return;

  const rawInput = exportFilename.value.trim();
  const mime = exportFormat.value;
  const ext = mime === 'image/png' ? 'png' : 'jpg';

  // Kode ekspor: ";A 001", ";stop 30", atau gabungan ";A 001 ;stop 30" (;A harus lebih dulu)
  if (/;\s*stop.*;\s*a\s*\d/i.test(rawInput)) {
    showToast('⚠️ Kode ;A harus di depan: ;A 001 ;stop 30');
    return;
  }

  // Pisahkan ";stop N" di bagian akhir, sisanya diperiksa sebagai kode ;A
  const stopMatch = rawInput.match(/;\s*stop\s*(\d+)$/i);
  const stopAt = stopMatch ? Number(stopMatch[1]) : null;
  const nameInput = stopMatch ? rawInput.slice(0, stopMatch.index).trim() : rawInput;

  // Boleh diberi awalan, misal "ch01_;A 001"
  const batchMatch = nameInput.match(/^(.*?);a\s*(\d+)$/i);

  if (/;\s*stop/i.test(nameInput) || stopAt === 0 || (stopMatch && nameInput && !batchMatch)) {
    showToast('⚠️ Format: ;stop 30 atau ;A 001 ;stop 30');
    return;
  }

  // Di APK: pastikan folder tujuan sudah dipilih sebelum mulai menyimpan
  btnConfirmExport.disabled = true;
  await ensureExportFolder();
  btnConfirmExport.disabled = false;

  if (batchMatch || stopAt || !rawInput) {
    const prefix = batchMatch ? batchMatch[1] : '';
    const numStr = batchMatch ? batchMatch[2] : '';
    const startNum = parseInt(numStr, 10);
    const padLen = numStr.length;
    const allPages = pages.length > 0 ? pages : [{ id: activePageId }];
    const targetPages = stopAt ? allPages.slice(0, stopAt) : allPages;
    const usedNames = new Set();

    isBatchExporting = true;
    btnConfirmExport.disabled = true;
    btnCancelExport.disabled = true;
    if (exportProgress) exportProgress.style.display = 'block';

    // Pastikan izin folder sudah diminta 1x sebelum loop dimulai
    let canWriteDir = false;
    if (exportDirHandle) {
      try {
        const perm = await exportDirHandle.requestPermission({ mode: 'readwrite' });
        canWriteDir = (perm === 'granted');
      } catch (err) {
        canWriteDir = false;
      }
    }

    const savedTo = new Set(); // lokasi simpan di APK, untuk notifikasi
    try {
      // Loop ketat dari index 0 (tab paling kiri) ke index terakhir (tab paling kanan)
      for (let i = 0; i < targetPages.length; i++) {
        let baseName;
        if (batchMatch) {
          baseName = prefix + String(startNum + i).padStart(padLen, '0');
        } else {
          baseName = String(targetPages[i].name || '').replace(/[\\/:*?"<>|]/g, '_').trim() || `Hal ${i + 1}`;
          // Nama tab kembar diberi akhiran agar tidak saling menimpa
          const original = baseName;
          for (let n = 2; usedNames.has(baseName.toLowerCase()); n++) baseName = `${original} (${n})`;
          usedNames.add(baseName.toLowerCase());
        }
        const fileName = `${baseName}.${ext}`;

        if (exportProgress) {
          exportProgress.textContent = `⏳ Mengekspor ${i + 1} / ${targetPages.length} (${fileName})...`;
        }

        const outCanvas = document.createElement('canvas');
        await compositePageToCanvas(targetPages[i], outCanvas);
        const blob = await canvasExportBlob(outCanvas, mime);

        // Langsung kosongkan kanvas sementara agar RAM tidak menumpuk
        outCanvas.width = 0;
        outCanvas.height = 0;

        if (!blob) continue;

        if (canWriteDir && exportDirHandle) {
          const fileHandle = await exportDirHandle.getFileHandle(fileName, { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(blob);
          await writable.close();
        } else {
                  const resNative = await saveBlobToAndroid(blob, fileName, androidExportFolder);
        if (resNative) {
          if (!resNative.ok) throw new Error(resNative.error);
          savedTo.add(resNative.loc);
        } else {
          triggerSequentialDownload(blob, fileName);
          // Jeda agar browser memproses antrean unduhan sesuai urutan tab
          await new Promise(r => setTimeout(r, 800));
        }
        }
      }

      showToast(`✅ ${targetPages.length} halaman selesai diekspor${savedTo.size ? ' ke ' + [...savedTo].join(' & ') : ''}`);
      exportModal.style.display = 'none';
    } catch (err) {
      console.error('Batch export error:', err);
      showToast('❌ Gagal saat batch export');
    } finally {
      isBatchExporting = false;
      btnConfirmExport.disabled = false;
      btnCancelExport.disabled = false;
      if (exportProgress) {
        exportProgress.style.display = 'none';
        exportProgress.textContent = '';
      }
    }
    return;
  }

    // --- Mode Ekspor Tunggal (nama file diisi) ---
  isBatchExporting = true;
  btnConfirmExport.disabled = true;
  btnCancelExport.disabled = true;
  if (exportProgress) {
    exportProgress.style.display = 'block';
    exportProgress.textContent = '⏳ Memproses & menyimpan gambar...';
  }

  // Beri jeda 1 frame agar teks loading langsung muncul di layar sebelum kanvas diproses
  await new Promise(r => setTimeout(r, 40));

  try {
    const outCanvas = document.createElement('canvas');
    compositeLayersToCanvas(outCanvas, true);
    const name = rawInput + '.' + ext;
    const blob = await canvasExportBlob(outCanvas, mime);
    outCanvas.width = 0;
    outCanvas.height = 0;
    if (!blob) return;

    const resNative = await saveBlobToAndroid(blob, name, androidExportFolder);
    if (resNative) {
      if (resNative.ok) {
        showToast(`✅ Tersimpan di ${resNative.loc}/${name}`);
        exportModal.style.display = 'none';
      } else {
        showToast(`❌ Gagal simpan: ${resNative.error}`);
      }
      return;
    }

    if (exportDirHandle) {
      try {
        const perm = await exportDirHandle.requestPermission({ mode: 'readwrite' });
        if (perm === 'granted') {
          const fileHandle = await exportDirHandle.getFileHandle(name, { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(blob);
          await writable.close();
          showToast(`✅ Disimpan ke "${exportDirHandle.name}/${name}"`);
          exportModal.style.display = 'none';
          return;
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        console.error('Gagal menyimpan ke folder:', err);
      }
    }

    if ('showSaveFilePicker' in window) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: name,
          types: [{
            description: ext.toUpperCase() + ' Image',
            accept: { [mime]: ['.' + ext] }
          }]
        });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        showToast(`✅ ${name} tersimpan`);
        exportModal.style.display = 'none';
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    const file = new File([blob], name, { type: mime });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: name });
        exportModal.style.display = 'none';
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    triggerSequentialDownload(blob, name);
    exportModal.style.display = 'none';
  } catch (err) {
    console.error('Export error:', err);
    showToast('❌ Gagal mengekspor gambar');
  } finally {
    isBatchExporting = false;
    btnConfirmExport.disabled = false;
    btnCancelExport.disabled = false;
    if (exportProgress) {
      exportProgress.style.display = 'none';
      exportProgress.textContent = '';
    }
  }
});

// --- Pratinjau Bulatan Ukuran Kuas / Eraser / Copy Pen (GPU translate3d) ---
const brushSizePreview = document.createElement('div');
brushSizePreview.id = 'brush-size-preview';
viewport.appendChild(brushSizePreview);
let brushPreviewTimer = null;

function showBrushSizePreview(sizePx, isSquare = false) {
  if (!state.imageLoaded) return;
  const visualSize = Math.max(2, sizePx * state.scale);
  brushSizePreview.style.left = '50%';
  brushSizePreview.style.top = '50%';
  brushSizePreview.style.transform = 'translate(-50%, -50%)';
  brushSizePreview.style.width = visualSize + 'px';
  brushSizePreview.style.height = visualSize + 'px';
  brushSizePreview.classList.toggle('shape-square', isSquare);
  brushSizePreview.style.display = 'block';

  clearTimeout(brushPreviewTimer);
  brushPreviewTimer = setTimeout(() => {
    brushSizePreview.style.display = 'none';
  }, 600);
}

function updateBrushCursorAt(clientX, clientY) {
  if (!state.imageLoaded) return;
  const isCopyPen = state.activeTool === 'copypen';
  const sizePx = isCopyPen ? state.copyPenBrushSize : state.brushSize;
  const isSquare = isCopyPen && state.cloneShape === 'square';
  const visualSize = Math.max(2, sizePx * state.scale);
  const rect = viewport.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  clearTimeout(brushPreviewTimer);
  brushSizePreview.style.left = '0px';
  brushSizePreview.style.top = '0px';
  brushSizePreview.style.width = visualSize + 'px';
  brushSizePreview.style.height = visualSize + 'px';
  brushSizePreview.style.transform = `translate3d(${x - visualSize / 2}px, ${y - visualSize / 2}px, 0)`;
  brushSizePreview.classList.toggle('shape-square', isSquare);
  brushSizePreview.style.display = 'block';
}

function hideBrushCursor() {
  clearTimeout(brushPreviewTimer);
  brushSizePreview.style.display = 'none';
}

// --- Helper Gambar Kuas, Eraser, & Copy Pen ---
let isDrawing = false;
let activeDrawLayer = null;
let pendingDraw = false;
let drawStartTime = 0;
let drawStartPt = null;
let lastDrawX = 0, lastDrawY = 0;
let clonePattern = null;
let cloneFlatCanvas = null;
let cloneOrigin = { x: 0, y: 0 };

function getCanvasCoords(clientX, clientY) {
  const rect = viewport.getBoundingClientRect();
  return {
    x: (clientX - rect.left - state.x) / state.scale,
    y: (clientY - rect.top - state.y) / state.scale
  };
}

function drawBrushSegment(targetCtx, x1, y1, x2, y2, isEraser) {
  targetCtx.save();
  targetCtx.lineCap = 'round';
  targetCtx.lineJoin = 'round';
  targetCtx.lineWidth = state.brushSize;
  if (isEraser) {
    targetCtx.globalCompositeOperation = 'destination-out';
    targetCtx.strokeStyle = 'rgba(0,0,0,1)';
  } else {
    targetCtx.globalCompositeOperation = 'source-over';
    targetCtx.strokeStyle = state.brushColor;
  }
  targetCtx.beginPath();
  targetCtx.moveTo(x1, y1);
  targetCtx.lineTo(x2, y2);
  targetCtx.stroke();
  targetCtx.restore();
}

const shapePreviewEl = document.createElement('div');
shapePreviewEl.id = 'shape-preview';
canvasWrapper.appendChild(shapePreviewEl);

let isDrawingShape = false;
let shapeStartPt = null;
let shapeCurrPt = null;

function updateShapePreview(p1, p2) {
  const left = Math.min(p1.x, p2.x);
  const top = Math.min(p1.y, p2.y);
  const w = Math.abs(p2.x - p1.x);
  const h = Math.abs(p2.y - p1.y);

  shapePreviewEl.style.left = left + 'px';
  shapePreviewEl.style.top = top + 'px';
  shapePreviewEl.style.width = w + 'px';
  shapePreviewEl.style.height = h + 'px';
  shapePreviewEl.style.backgroundColor = state.brushColor;
  shapePreviewEl.style.borderRadius = state.shapeType === 'oval' ? '50%' : '0';
  shapePreviewEl.style.display = 'block';
}

function cancelShapePreview() {
  cancelHeal(); // gestur 2/3 jari juga membatalkan sapuan Spot Heal
  isDrawingShape = false;
  shapeStartPt = null;
  shapeCurrPt = null;
  shapePreviewEl.style.display = 'none';
}

function commitShapeToActiveLayer(p1, p2) {
  const w = Math.abs(p2.x - p1.x);
  const h = Math.abs(p2.y - p1.y);
  if (w < 2 || h < 2) return;

  const active = getActiveLayer();
  if (!active || (!active.canvas && !active.tiled)) return;
  if (!active.visible) {
    active.visible = true;
    renderLayersDOM();
  }

  const entry = saveCanvasHistory(active);
  const c1 = getLayerCoords(active, p1);
  const c2 = getLayerCoords(active, p2);
  touchHistory(entry, active, c1.x, c1.y, c2.x, c2.y, 2);

  if (active.tiled) {
    active.tiled.fillShape(state.shapeType, c1.x, c1.y, c2.x, c2.y, state.brushColor);
  } else if (active.canvas) {
    const ctx = active.canvas.getContext('2d');
    const left = Math.min(c1.x, c2.x);
    const top = Math.min(c1.y, c2.y);
    const rw = Math.abs(c2.x - c1.x);
    const rh = Math.abs(c2.y - c1.y);
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = state.brushColor;
    if (state.shapeType === 'rect') {
      ctx.fillRect(left, top, rw, rh);
    } else {
      ctx.beginPath();
      ctx.ellipse(left + rw / 2, top + rh / 2, rw / 2, rh / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function clearCloneBuffer() {
  clonePattern = null;
  if (cloneFlatCanvas) {
    cloneFlatCanvas.width = 0;
    cloneFlatCanvas.height = 0;
    cloneFlatCanvas = null;
  }
  if (state.cloneSource && state.activeTool === 'copypen') {
    cloneSourceMarker.style.left = state.cloneSource.x + 'px';
    cloneSourceMarker.style.top = state.cloneSource.y + 'px';
  }
}

function prepareCloneSource(offsetX, offsetY) {
  if (!cloneFlatCanvas) {
    cloneFlatCanvas = document.createElement('canvas');
    compositeLayersToCanvas(cloneFlatCanvas, false);
  }
  cloneOrigin = { x: -offsetX, y: -offsetY };
}

function createOffsetClonePattern(targetCtx, sourceCanvas, tx, ty) {
  if (!targetCtx || !sourceCanvas) return null;
  const pattern = targetCtx.createPattern(sourceCanvas, 'no-repeat');
  if (pattern && typeof DOMMatrix !== 'undefined' && pattern.setTransform) {
    pattern.setTransform(new DOMMatrix().translate(tx, ty));
  }
  return pattern;
}

function drawCloneSegment(targetCtx, x1, y1, x2, y2) {
  if (!clonePattern) return;
  const size = state.copyPenBrushSize;
  const r = size / 2;

  targetCtx.save();
  targetCtx.globalCompositeOperation = 'source-over';

  if (state.cloneShape === 'square') {
    targetCtx.fillStyle = clonePattern;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const step = Math.max(2, size / 6);
    const steps = Math.ceil(dist / step);
    for (let i = 0; i <= steps; i++) {
      const t = steps === 0 ? 0 : i / steps;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t;
      targetCtx.fillRect(px - r, py - r, size, size);
    }
  } else {
    targetCtx.strokeStyle = clonePattern;
    targetCtx.lineWidth = size;
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';
    targetCtx.beginPath();
    targetCtx.moveTo(x1, y1);
    targetCtx.lineTo(x2, y2);
    targetCtx.stroke();
  }

  targetCtx.restore();
}

function getLayerCoords(layer, pt) {
  if (!layer) return pt;
  return {
    x: layer.flipH ? (state.imgWidth - pt.x) : pt.x,
    y: layer.flipV ? (state.imgHeight - pt.y) : pt.y
  };
}

let strokeHistory = null;

function strokePad() {
  return (state.activeTool === 'copypen' ? state.copyPenBrushSize : state.brushSize) / 2 + 2;
}

function beginConfirmedStroke(startPt, currentPt) {
  const active = getActiveLayer();
  if (!active || (!active.canvas && !active.tiled)) return;

  if (!active.visible) {
    active.visible = true;
    renderLayersDOM();
  }

  strokeHistory = saveCanvasHistory(active);
  activeDrawLayer = active;
  const p1 = getLayerCoords(active, startPt);
  const p2 = getLayerCoords(active, currentPt);
  touchHistory(strokeHistory, active, p1.x, p1.y, p2.x, p2.y, strokePad());

  isDrawing = true;
  pendingDraw = false;
  lastDrawX = p2.x;
  lastDrawY = p2.y;

  if (state.activeTool === 'brush' || state.activeTool === 'eraser') {
    const isEraser = state.activeTool === 'eraser';
    if (activeDrawLayer.tiled) {
      activeDrawLayer.tiled.strokeBrush(p1.x, p1.y, p2.x + 0.1, p2.y + 0.1, state.brushSize, state.brushColor, isEraser);
    } else {
      const targetCtx = activeDrawLayer.canvas.getContext('2d');
      drawBrushSegment(targetCtx, p1.x, p1.y, p2.x + 0.1, p2.y + 0.1, isEraser);
    }
      } else if (state.activeTool === 'copypen' && state.cloneSource) {
    const srcPt = getLayerCoords(active, state.cloneSource);
    const offsetX = srcPt.x - p1.x;
    const offsetY = srcPt.y - p1.y;
    prepareCloneSource(offsetX, offsetY);

    if (activeDrawLayer.tiled) {
      activeDrawLayer.tiled.strokeClone(p1.x, p1.y, p2.x + 0.1, p2.y + 0.1, state.copyPenBrushSize, state.cloneShape, cloneFlatCanvas, cloneOrigin.x, cloneOrigin.y);
    } else if (activeDrawLayer.canvas) {
      const targetCtx = activeDrawLayer.canvas.getContext('2d');
      clonePattern = createOffsetClonePattern(targetCtx, cloneFlatCanvas, cloneOrigin.x, cloneOrigin.y);
      drawCloneSegment(targetCtx, p1.x, p1.y, p2.x + 0.1, p2.y + 0.1);
    }
  }
}
// --- Spot Heal: sapu objek, lalu isi dari warna di sekitarnya (tanpa internet) ---
let healPoints = null;
let healBusy = false;

const healOverlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
healOverlay.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:98;display:none;';
const healPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
healPath.setAttribute('fill', 'none');
healPath.setAttribute('stroke', 'rgba(239,68,68,0.5)');
healPath.setAttribute('stroke-linecap', 'round');
healPath.setAttribute('stroke-linejoin', 'round');
healOverlay.appendChild(healPath);
canvasWrapper.appendChild(healOverlay);

function drawHealPreview() {
  const first = healPoints[0];
  healPath.setAttribute('stroke-width', state.brushSize);
  healPath.setAttribute('d', `M${first.x} ${first.y}` + healPoints.map(p => `L${p.x} ${p.y}`).join(''));
  healOverlay.style.display = 'block';
}

function cancelHeal() {
  if (healBusy) return;
  healPoints = null;
  healOverlay.style.display = 'none';
}

// Gambar semua layer (tanpa teks) hanya pada area yang dibutuhkan
function compositeRegion(x, y, w, h) {
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  state.layers.forEach(lyr => {
    if (!lyr.visible || lyr.type === 'text' || (!lyr.canvas && !lyr.tiled)) return;
    const sx = lyr.flipH ? state.imgWidth - x - w : x;
    const sy = lyr.flipV ? state.imgHeight - y - h : y;
    const part = readLayerRegion(lyr, sx, sy, w, h);
    if (lyr.invert) {
      const pctx = part.getContext('2d');
      const data = pctx.getImageData(0, 0, w, h);
      for (let i = 0; i < data.data.length; i += 4) {
        data.data[i] = 255 - data.data[i];
        data.data[i + 1] = 255 - data.data[i + 1];
        data.data[i + 2] = 255 - data.data[i + 2];
      }
      pctx.putImageData(data, 0, 0);
    }
    ctx.save();
    ctx.globalAlpha = lyr.opacity / 100;
    ctx.globalCompositeOperation = lyr.blendMode === 'normal' ? 'source-over' : lyr.blendMode;
    ctx.translate(lyr.flipH ? w : 0, lyr.flipV ? h : 0);
    ctx.scale(lyr.flipH ? -1 : 1, lyr.flipV ? -1 : 1);
    ctx.drawImage(part, 0, 0);
    ctx.restore();
  });
  return out;
}

// Isi piksel bertanda (mask = 1) agar menyambung halus dengan sekelilingnya.
// Dihitung dulu di ukuran kecil, lalu diperhalus di ukuran asli.
function fillMasked(rgb, mask, w, h) {
  if (w > 4 && h > 4) {
    const sw = Math.ceil(w / 2);
    const sh = Math.ceil(h / 2);
    const smallRgb = new Float32Array(sw * sh * 3);
    const smallMask = new Uint8Array(sw * sh);
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const o = y * sw + x;
        let n = 0;
        for (let k = 0; k < 4; k++) {
          const px = x * 2 + (k & 1);
          const py = y * 2 + (k >> 1);
          if (px >= w || py >= h || mask[py * w + px]) continue;
          for (let c = 0; c < 3; c++) smallRgb[o * 3 + c] += rgb[(py * w + px) * 3 + c];
          n++;
        }
        if (n) for (let c = 0; c < 3; c++) smallRgb[o * 3 + c] /= n;
        else smallMask[o] = 1;
      }
    }
    fillMasked(smallRgb, smallMask, sw, sh);
    for (let i = 0; i < w * h; i++) {
      if (!mask[i]) continue;
      const o = (Math.floor(i / w) >> 1) * sw + ((i % w) >> 1);
      for (let c = 0; c < 3; c++) rgb[i * 3 + c] = smallRgb[o * 3 + c];
    }
  }

  const holes = [];
  for (let i = 0; i < w * h; i++) if (mask[i]) holes.push(i);
  for (let pass = 0; pass < 40; pass++) {
    for (let j = 0; j < holes.length; j++) {
      const i = holes[pass % 2 ? holes.length - 1 - j : j];
      const x = i % w;
      const y = (i - x) / w;
      const a = x > 0 ? i - 1 : i;
      const b = x < w - 1 ? i + 1 : i;
      const u = y > 0 ? i - w : i;
      const d = y < h - 1 ? i + w : i;
      for (let c = 0; c < 3; c++) {
        rgb[i * 3 + c] = (rgb[a * 3 + c] + rgb[b * 3 + c] + rgb[u * 3 + c] + rgb[d * 3 + c]) / 4;
      }
    }
  }
}

// Seberapa "bertekstur" daerah di sekitar sapuan (rata-rata beda warna antar piksel bertetangga)
function surroundingDetail(rgb, mask, w, h) {
  let sum = 0;
  let n = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w - 1; x++) {
      const i = y * w + x;
      if (mask[i] || mask[i + 1]) continue;
      sum += Math.abs(rgb[i * 3 + 1] - rgb[i * 3 + 4]);
      n++;
    }
  }
  return n ? sum / n : 0;
}

// "Tinta" = piksel yang sangat kontras dengan latar (huruf, garis). null kalau latarnya memang ramai.
function findInk(rgb, mask, w, h) {
  const hist = new Uint32Array(256);
  let total = 0;
  for (let i = 0; i < w * h; i++) {
    if (mask[i]) continue;
    hist[(rgb[i * 3] + rgb[i * 3 + 1] + rgb[i * 3 + 2]) / 3 | 0]++;
    total++;
  }
  let median = 0;
  for (let seen = 0; median < 255; median++) {
    seen += hist[median];
    if (seen * 2 >= total) break;
  }
  const ink = new Uint8Array(w * h);
  let count = 0;
  for (let i = 0; i < w * h; i++) {
    const v = (rgb[i * 3] + rgb[i * 3 + 1] + rgb[i * 3 + 2]) / 3;
    if (Math.abs(v - median) > 100) {
      ink[i] = 1;
      if (!mask[i]) count++;
    }
  }
  return count < total * 0.25 ? ink : null;
}

// Sisa huruf yang menyembul dari sapuan ikut dihapus. Garis panjang (misalnya garis panel) dibiarkan.
function includeLeftovers(ink, mask, w, h, reach) {
  const seen = new Uint8Array(w * h);
  const extra = [];
  const around = i => {
    const x = i % w;
    return [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w].filter(q => q >= 0 && q < w * h);
  };
  for (let start = 0; start < w * h; start++) {
    if (mask[start] || !ink[start] || seen[start] || !around(start).some(q => mask[q])) continue;
    // Telusuri seluruh sisa yang tersambung, mulai dari semua yang menempel di sapuan
    const part = [start];
    const depth = [0];
    seen[start] = 1;
    let long = false;
    for (let k = 0; k < part.length; k++) {
      around(part[k]).forEach(q => {
        if (mask[q] || !ink[q] || seen[q]) return;
        const d = around(q).some(n => mask[n]) ? 0 : depth[k] + 1;
        if (d > reach) { long = true; return; }
        seen[q] = 1;
        part.push(q);
        depth.push(d);
      });
    }
    if (!long) part.forEach(i => extra.push(i));
  }
  // Lebarkan sedikit supaya tepi halus hurufnya juga hilang
  extra.forEach(i => {
    const x = i % w;
    const y = (i - x) / w;
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        if (x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < h) mask[(y + dy) * w + x + dx] = 1;
      }
    }
  });
}

// Isi dengan MENEMPEL potongan asli dari sekitarnya (metode exemplar / Criminisi).
// Lubang diisi dari pinggir ke dalam, garis yang terpotong didahulukan supaya tersambung.
function fillTexture(rgb, mask, w, h, ink) {
  const R = 4;          // potongan 9x9
  const SEARCH = 80;    // jarak pencarian sumber
  const N = w * h;
  if (w <= R * 2 || h <= R * 2) return false;

  const hole = mask.slice();
  const conf = new Float32Array(N);
  const gray = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    conf[i] = hole[i] ? 0 : 1;
    gray[i] = (rgb[i * 3] + rgb[i * 3 + 1] + rgb[i * 3 + 2]) / 3;
  }

  // Sumber sah: potongan yang seluruhnya berada di luar sapuan asli
  const sum = new Int32Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      sum[(y + 1) * (w + 1) + x + 1] = mask[y * w + x] + sum[y * (w + 1) + x + 1] +
        sum[(y + 1) * (w + 1) + x] - sum[y * (w + 1) + x];
    }
  }
  const valid = new Uint8Array(N);
  const inky = new Uint8Array(N); // potongan sumber yang mengandung huruf/garis
  let anyValid = false;
  for (let y = R; y < h - R; y++) {
    for (let x = R; x < w - R; x++) {
      const inside = sum[(y + R + 1) * (w + 1) + x + R + 1] - sum[(y - R) * (w + 1) + x + R + 1] -
        sum[(y + R + 1) * (w + 1) + x - R] + sum[(y - R) * (w + 1) + x - R];
      if (inside) continue;
      valid[y * w + x] = 1;
      anyValid = true;
      if (!ink) continue;
      for (let dy = -R; dy <= R && !inky[y * w + x]; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          if (ink[(y + dy) * w + x + dx]) { inky[y * w + x] = 1; break; }
        }
      }
    }
  }
  if (!anyValid) return false;

  const isEdge = i => {
    if (!hole[i]) return false;
    const x = i % w;
    return (x > 0 && !hole[i - 1]) || (x < w - 1 && !hole[i + 1]) ||
      (i >= w && !hole[i - w]) || (i < N - w && !hole[i + w]);
  };

  // Prioritas: banyak tetangga yang sudah diketahui + ada garis yang masuk ke lubang
  const priority = new Float32Array(N);
  const front = new Set();
  const rate = i => {
    const px = i % w;
    const py = (i - px) / w;
    let c = 0;
    let best = 0;
    let lineX = 0;
    let lineY = 0;
    for (let y = Math.max(1, py - R); y <= Math.min(h - 2, py + R); y++) {
      for (let x = Math.max(1, px - R); x <= Math.min(w - 2, px + R); x++) {
        const q = y * w + x;
        c += conf[q];
        if (hole[q] || hole[q - 1] || hole[q + 1] || hole[q - w] || hole[q + w]) continue;
        const gx = gray[q + 1] - gray[q - 1];
        const gy = gray[q + w] - gray[q - w];
        const m = gx * gx + gy * gy;
        if (m > best) { best = m; lineX = -gy; lineY = gx; }
      }
    }
    const nx = (px < w - 1 ? hole[i + 1] : 1) - (px > 0 ? hole[i - 1] : 1);
    const ny = (i < N - w ? hole[i + w] : 1) - (i >= w ? hole[i - w] : 1);
    const len = Math.hypot(nx, ny) || 1;
    const data = Math.abs(lineX * nx + lineY * ny) / len / 255;
    priority[i] = (c / 81) * (data + 0.05);
  };

  for (let i = 0; i < N; i++) if (isEdge(i)) front.add(i);
  front.forEach(rate);

  const origin = new Int32Array(N).fill(-1); // asal tiap piksel yang sudah diisi
  const offsets = new Int32Array(81);
  const known = new Int32Array(81);

  while (front.size) {
    let p = -1;
    let top = -1;
    front.forEach(i => { if (priority[i] > top) { top = priority[i]; p = i; } });
    const px = p % w;
    const py = (p - px) / w;

    let n = 0;
    let confSum = 0;
    let lineNearby = false;
    for (let dy = -R; dy <= R; dy++) {
      if (py + dy < 0 || py + dy >= h) continue;
      for (let dx = -R; dx <= R; dx++) {
        if (px + dx < 0 || px + dx >= w) continue;
        const q = p + dy * w + dx;
        confSum += conf[q];
        if (!hole[q]) {
          known[n++] = dy * w + dx;
          if (ink && ink[origin[q] >= 0 ? origin[q] : q]) lineNearby = true;
        }
      }
    }

    let bestScore = Infinity;
    let bestSource = -1;
    const test = (sx, sy) => {
      if (sx < R || sy < R || sx >= w - R || sy >= h - R) return;
      const s = sy * w + sx;
      // Huruf/garis hanya boleh ditempel untuk menyambung garis yang memang ada di situ
      if (!valid[s] || (inky[s] && !lineNearby)) return;
      // Sedikit lebih suka sumber yang dekat
      let total = ((sx - px) * (sx - px) + (sy - py) * (sy - py)) * 0.02 * n;
      for (let k = 0; k < n && total < bestScore; k++) {
        const a = (p + known[k]) * 3;
        const b = (s + known[k]) * 3;
        const d0 = rgb[a] - rgb[b];
        const d1 = rgb[a + 1] - rgb[b + 1];
        const d2 = rgb[a + 2] - rgb[b + 2];
        total += d0 * d0 + d1 * d1 + d2 * d2;
      }
      if (total < bestScore) { bestScore = total; bestSource = s; }
    };

    // Coba dulu kelanjutan dari tempelan tetangga (pola tetap sejajar)
    for (let k = 0; k < n; k += 3) {
      const o = origin[p + known[k]];
      if (o < 0) continue;
      const s = o - known[k];
      test(s % w, Math.floor(s / w));
    }
    for (let range = SEARCH; bestSource < 0 || range === SEARCH; range *= 2) {
      for (let sy = py - range; sy <= py + range; sy += 2) {
        for (let sx = px - range + (sy & 1); sx <= px + range; sx += 2) test(sx, sy);
      }
      if (range > Math.max(w, h)) break;
    }
    if (bestSource < 0) return false;
    const bx = bestSource % w;
    const by = (bestSource - bx) / w;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) test(bx + dx, by + dy);

    const c = confSum / 81;
    for (let dy = -R; dy <= R; dy++) {
      if (py + dy < 0 || py + dy >= h) continue;
      for (let dx = -R; dx <= R; dx++) {
        if (px + dx < 0 || px + dx >= w) continue;
        const q = p + dy * w + dx;
        if (!hole[q]) continue;
        const s = bestSource + dy * w + dx;
        rgb[q * 3] = rgb[s * 3];
        rgb[q * 3 + 1] = rgb[s * 3 + 1];
        rgb[q * 3 + 2] = rgb[s * 3 + 2];
        gray[q] = gray[s];
        origin[q] = s;
        conf[q] = c;
        hole[q] = 0;
        front.delete(q);
      }
    }

    // Perbarui tepi lubang di sekitar tempelan
    for (let y = Math.max(0, py - R * 2); y <= Math.min(h - 1, py + R * 2); y++) {
      for (let x = Math.max(0, px - R * 2); x <= Math.min(w - 1, px + R * 2); x++) {
        const q = y * w + x;
        if (isEdge(q)) { front.add(q); rate(q); }
      }
    }
  }
  return true;
}

// Hasil ditaruh di layer cleaning biasa paling atas (di atas semua gambar); gambar asli tidak diubah
function getHealTargetLayer() {
  let lastImage = -1;
  state.layers.forEach((l, i) => { if (l.type === 'image') lastImage = i; });
  for (let i = state.layers.length - 1; i > lastImage; i--) {
    const l = state.layers[i];
    if (l.type === 'clean' && l.visible && l.opacity === 100 && l.blendMode === 'normal' &&
        !l.invert && !l.flipH && !l.flipV) return l;
  }
  const layer = createLayerObj('clean', 'Spot Heal');
  state.layers.splice(lastImage + 1, 0, layer);
  state.activeLayerId = layer.id;
  renderLayersDOM();
  return layer;
}

function healArea(points, size) {
  const radius = size / 2;
  const pad = Math.ceil(radius) + 90; // ruang untuk mengambil pola sekitar
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  points.forEach(p => {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  });
  const x = Math.max(0, Math.floor(minX - pad));
  const y = Math.max(0, Math.floor(minY - pad));
  const w = Math.min(state.imgWidth, Math.ceil(maxX + pad)) - x;
  const h = Math.min(state.imgHeight, Math.ceil(maxY + pad)) - y;
  if (w < 1 || h < 1) return false;

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = w;
  maskCanvas.height = h;
  const mctx = maskCanvas.getContext('2d', { willReadFrequently: true });
  mctx.lineCap = 'round';
  mctx.lineJoin = 'round';
  mctx.lineWidth = size;
  mctx.beginPath();
  mctx.moveTo(points[0].x - x, points[0].y - y);
  points.forEach(p => mctx.lineTo(p.x - x + 0.1, p.y - y + 0.1));
  mctx.stroke();

  const maskData = mctx.getImageData(0, 0, w, h).data;
  const source = compositeRegion(x, y, w, h).getContext('2d').getImageData(0, 0, w, h).data;
  const mask = new Uint8Array(w * h);
  const rgb = new Float32Array(w * h * 3);
  let holes = 0;
  for (let i = 0; i < w * h; i++) {
    if (maskData[i * 4 + 3] > 0) { mask[i] = 1; holes++; }
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = source[i * 4 + c];
  }
  if (!holes || holes === w * h) return false;
  const ink = findInk(rgb, mask, w, h);
  if (ink) includeLeftovers(ink, mask, w, h, Math.max(24, Math.round(size * 0.3)));
  // Latar polos/gradasi cukup diratakan; latar berpola disalin polanya
  if (surroundingDetail(rgb, mask, w, h) < 1.2 || !fillTexture(rgb, mask, w, h, ink)) {
    fillMasked(rgb, mask, w, h);
  }

  // Tulis hanya piksel yang disapu
  const patch = mctx.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    if (!mask[i]) continue;
    for (let c = 0; c < 3; c++) patch.data[i * 4 + c] = Math.round(rgb[i * 3 + c]);
    patch.data[i * 4 + 3] = 255;
  }
  mctx.putImageData(patch, 0, 0);

  const layer = getHealTargetLayer();
  const entry = saveCanvasHistory(layer);
  touchHistory(entry, layer, x, y, x + w, y + h, 1);
  if (layer.tiled) layer.tiled.drawImage(maskCanvas, x, y);
  else layer.canvas.getContext('2d').drawImage(maskCanvas, x, y);
  return true;
}

function runHeal() {
  if (!healPoints || healBusy) return;
  const points = healPoints;
  const size = state.brushSize;
  const pageId = activePageId;
  healBusy = true;
  showToast('⏳ Memproses...');

  // Beri waktu agar pesan loading tampil dulu
  setTimeout(() => {
    try {
      if (pageId === activePageId && state.imageLoaded && healArea(points, size)) {
        saveActiveProjectToDB();
        showToast('✨ Selesai');
      }
    } catch (err) {
      console.error('Spot heal error:', err);
      showToast('❌ Spot heal gagal, coba sapuan lebih kecil');
    } finally {
      healBusy = false;
      cancelHeal();
    }
  }, 40);
}

// --- Eyedropper (Tekan Lama 0,8 Detik di Tool Kuas) ---
let eyedropperTimer = null;
let eyedropperTriggered = false;
let eyedropperFlatCanvas = null;

const eyedropperPopup = document.createElement('div');
eyedropperPopup.id = 'eyedropper-popup';
eyedropperPopup.innerHTML = `<span id="eyedropper-swatch"></span><span id="eyedropper-hex">#FFFFFF</span>`;
document.body.appendChild(eyedropperPopup);
const eyedropperSwatch = eyedropperPopup.querySelector('#eyedropper-swatch');
const eyedropperHex = eyedropperPopup.querySelector('#eyedropper-hex');

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function pickColorAt(cx, cy, clientX, clientY, isDragging = false) {
  const px = Math.floor(cx);
  const py = Math.floor(cy);
  if (px < 0 || py < 0 || px >= state.imgWidth || py >= state.imgHeight) return;

  if (!eyedropperFlatCanvas) {
    eyedropperFlatCanvas = document.createElement('canvas');
    compositeLayersToCanvas(eyedropperFlatCanvas, true);
  }

  const pixel = eyedropperFlatCanvas.getContext('2d').getImageData(px, py, 1, 1).data;
  const hex = rgbToHex(pixel[0], pixel[1], pixel[2]);

  state.brushColor = hex;
  inputBrushColor.value = hex;
  colorSwatches.forEach(s => {
    s.classList.toggle('active', s.dataset.color.toLowerCase() === hex.toLowerCase());
  });

  eyedropperSwatch.style.backgroundColor = hex;
  eyedropperHex.textContent = hex.toUpperCase();
  eyedropperPopup.style.left = clientX + 'px';
  eyedropperPopup.style.top = clientY + 'px';
  eyedropperPopup.style.display = 'flex';

  if (!isDragging && navigator.vibrate) navigator.vibrate(25);
}

// --- Interaksi Sentuh ---
let isDraggingCanvas = false;
let draggingTextItem = null;
let draggingTextEl = null;
let resizingTextItem = null;
let rotatingTextItem = null;
let rotatingTextEl = null;
let resizingTextEl = null;
let textSnapshotBeforeDrag = null;
let startBoxWidth = 0;
let startX = 0, startY = 0;
let textStartX = 0, textStartY = 0;
let touchStartClientX = 0, touchStartClientY = 0;
let hasMoved = false;
let wasPinching = false;
let closedDrawerOnTouch = false;
let lastDist = 0, lastMidX = 0, lastMidY = 0;

let twoFingerStartTime = 0;
let twoFingerMoved = false;
let twoFingerStartDist = 0;
let twoFingerStartMid = { x: 0, y: 0 };
let wasThreeFinger = false;
let threeFingerStartTime = 0;
let threeFingerMoved = false;

let tfStartX = 0, tfStartY = 0, tfOrigX = 0, tfOrigY = 0;
let tfStartDist = 0, tfOrigScale = 1, tfMode = null;

viewport.addEventListener('touchstart', (e) => {
  if (!state.imageLoaded) return;
  if (e.target === addTextPopup) return;

  if (transformState.active) {
    if (e.touches.length === 2) {
      tfMode = 'camera';
      lastDist = getTouchDistance(e.touches);
      const mid = getTouchMidpoint(e.touches);
      lastMidX = mid.x;
      lastMidY = mid.y;
    } else if (e.touches.length === 1) {
      const touch = e.touches[0];
      if (e.target.closest('.rot-handle')) {
        tfMode = 'rotate';
        beginRotDrag(transformBox, touch, transformState.rotation);
      } else if (e.target.closest('.tf-handle')) {
        tfMode = 'resize';
        const pt = getCanvasCoords(touch.clientX, touch.clientY);
        tfStartDist = Math.hypot(pt.x - transformState.x, pt.y - transformState.y);
        tfOrigScale = transformState.scale;
      } else if (e.target.closest('#transform-box')) {
        tfMode = 'move';
        tfStartX = touch.clientX;
        tfStartY = touch.clientY;
        tfOrigX = transformState.x;
        tfOrigY = transformState.y;
      } else {
        tfMode = 'camera';
        startX = touch.clientX - state.x;
        startY = touch.clientY - state.y;
      }
    }
    return;
  }

  hideAddTextPopup();
  closedDrawerOnTouch = false;

  if (state.editingTextId !== null && e.touches.length === 1) {
    closeTextModal(true);
    closedDrawerOnTouch = true;
    return;
  }

  if (textControls.classList.contains('expanded') && e.touches.length === 1) {
    setTextDrawerExpanded(false);
    closedDrawerOnTouch = true;
    return;
  }

  if (e.touches.length === 3) {
    clearTimeout(eyedropperTimer);
    hideBrushCursor();
    cancelShapePreview();
    wasThreeFinger = true;
    wasPinching = true;
    hasMoved = true;
    pendingDraw = false;
    isDrawing = false;
    activeDrawLayer = null;
    threeFingerStartTime = Date.now();
    threeFingerMoved = false;
    return;
  }

  if (e.touches.length === 2) {
    if (wasThreeFinger) return;
    clearTimeout(eyedropperTimer);
    hideBrushCursor();
    cancelShapePreview();

    if (isDrawing && (Date.now() - drawStartTime < 150)) {
      undoAction(true);
    }

    wasPinching = true;
    hasMoved = true;
    pendingDraw = false;
    isDrawing = false;
    activeDrawLayer = null;
        clearCloneBuffer();
    isDraggingCanvas = false;
    draggingTextItem = null;
    draggingTextEl = null;
    resizingTextItem = null;
    resizingTextEl = null;
    textSnapshotBeforeDrag = null;
    guideV.style.display = 'none';
    guideH.style.display = 'none';

    lastDist = getTouchDistance(e.touches);
    const mid = getTouchMidpoint(e.touches);
    lastMidX = mid.x;
    lastMidY = mid.y;

    twoFingerStartTime = Date.now();
    twoFingerMoved = false;
    twoFingerStartDist = lastDist;
    twoFingerStartMid = { x: mid.x, y: mid.y };
    return;
  }

  if (e.touches.length === 1) {
    const touch = e.touches[0];
    touchStartClientX = touch.clientX;
    touchStartClientY = touch.clientY;
    hasMoved = false;
    wasPinching = false;

    if (state.activeTool === 'heal') {
      if (!healBusy) {
        healPoints = [getCanvasCoords(touch.clientX, touch.clientY)];
        drawHealPreview();
        updateBrushCursorAt(touch.clientX, touch.clientY);
      }
      return;
    }

        if (state.activeTool === 'shape') {
      const pt = getCanvasCoords(touch.clientX, touch.clientY);
      isDrawingShape = true;
      shapeStartPt = pt;
      shapeCurrPt = pt;
      updateShapePreview(pt, pt);
      return;
    }

    if (['brush', 'eraser', 'copypen'].includes(state.activeTool)) {
      const pt = getCanvasCoords(touch.clientX, touch.clientY);

      if (state.activeTool === 'copypen' && state.settingCloneSource) {
        state.cloneSource = { x: pt.x, y: pt.y };
        updateCopyPenUI();
        return;
      }

      pendingDraw = true;
      eyedropperTriggered = false;
      drawStartTime = Date.now();
      drawStartPt = pt;

      clearTimeout(eyedropperTimer);
      if (state.activeTool === 'brush') {
        eyedropperTimer = setTimeout(() => {
          if (pendingDraw && !wasPinching && !hasMoved) {
            eyedropperTriggered = true;
            pendingDraw = false;
            pickColorAt(drawStartPt.x, drawStartPt.y, touchStartClientX, touchStartClientY, false);
          }
        }, 800);
      }
      return;
    }

    const handleEl = e.target.closest('.resize-handle');
    const textEl = e.target.closest('.text-item');

    if (e.target.closest('.rot-handle') && textEl) {
      const found = findTextById(textEl.dataset.id);
      if (found) {
        textSnapshotBeforeDrag = snapshotTextLayers();
        rotatingTextItem = found.item;
        rotatingTextEl = textEl;
        beginRotDrag(textEl, touch, found.item.rotation || 0);
      }
    } else if (handleEl && textEl) {
      const found = findTextById(textEl.dataset.id);
      if (found) {
        textSnapshotBeforeDrag = snapshotTextLayers();
        resizingTextItem = found.item;
        resizingTextEl = textEl;
        startBoxWidth = textEl.offsetWidth;
      }
    } else if (textEl && (state.activeTool === 'move' || state.activeTool === 'text')) {
      const found = findTextById(textEl.dataset.id);
      if (found) {
        selectText(found.item.id);
        textSnapshotBeforeDrag = snapshotTextLayers();
        draggingTextItem = found.item;
        draggingTextEl = textEl;
        textStartX = found.item.x;
        textStartY = found.item.y;
      }
    } else if (state.activeTool === 'move') {
      selectText(null);
      isDraggingCanvas = true;
      startX = touch.clientX - state.x;
      startY = touch.clientY - state.y;
    }
  }
}, { passive: false });

viewport.addEventListener('touchmove', (e) => {
  if (!state.imageLoaded || closedDrawerOnTouch) return;
  if (e.target === addTextPopup) return;
  e.preventDefault();

    if (transformState.active) {
    if (e.touches.length === 2) {
      tfMode = 'camera';
      const dist = getTouchDistance(e.touches);
      const mid = getTouchMidpoint(e.touches);
      if (lastDist > 0) {
        const factor = dist / lastDist;
        const newScale = Math.min(Math.max(state.scale * factor, 0.1), 8);
        const ratio = newScale / state.scale;
        const rect = viewport.getBoundingClientRect();
        const prevMidX = lastMidX - rect.left;
        const prevMidY = lastMidY - rect.top;
        const currMidX = mid.x - rect.left;
        const currMidY = mid.y - rect.top;

        state.x = currMidX - (prevMidX - state.x) * ratio;
        state.y = currMidY - (prevMidY - state.y) * ratio;
        state.scale = newScale;
        updateTransform();
        cancelShapePreview();
      }
      lastDist = dist;
      lastMidX = mid.x;
      lastMidY = mid.y;
    } else if (e.touches.length === 1) {
      const touch = e.touches[0];
      if (tfMode === 'rotate') {
        transformState.rotation = rotDragDegrees(touch, 1);
        inputTfRotate.value = transformState.rotation;
        valTfRotate.textContent = transformState.rotation;
        renderTransformPreview();
      } else if (tfMode === 'resize' && tfStartDist > 5) {
        const pt = getCanvasCoords(touch.clientX, touch.clientY);
        const currDist = Math.hypot(pt.x - transformState.x, pt.y - transformState.y);
        const newScale = Math.min(3, Math.max(0.05, tfOrigScale * (currDist / tfStartDist)));
        transformState.scale = newScale;
        snapTransform();
        const pct = Math.round(transformState.scale * 100);
        inputTfScale.value = pct;
        valTfScale.textContent = pct;
        renderTransformPreview();
      } else if (tfMode === 'move') {
        const dx = (touch.clientX - tfStartX) / state.scale;
        const dy = (touch.clientY - tfStartY) / state.scale;
        transformState.x = tfOrigX + dx;
        transformState.y = tfOrigY + dy;
        snapTransform();
        renderTransformPreview();
      } else if (tfMode === 'camera') {
        state.x = touch.clientX - startX;
        state.y = touch.clientY - startY;
        updateTransform();
      }
    }
    return;
  }

  if (e.touches.length === 3) {
    threeFingerMoved = true;
    return;
  }

  if (e.touches.length === 2) {
    if (wasThreeFinger) return;
    clearTimeout(eyedropperTimer);
    hideBrushCursor();
    cancelShapePreview();
    wasPinching = true;
    hasMoved = true;
    pendingDraw = false;
    isDrawing = false;
    activeDrawLayer = null;
        clearCloneBuffer();

    const dist = getTouchDistance(e.touches);
    const mid = getTouchMidpoint(e.touches);

    if (
      Math.abs(dist - twoFingerStartDist) > 12 ||
      Math.hypot(mid.x - twoFingerStartMid.x, mid.y - twoFingerStartMid.y) > 12
    ) {
      twoFingerMoved = true;
    }

    if (lastDist > 0) {
      const factor = dist / lastDist;
      const newScale = Math.min(Math.max(state.scale * factor, 0.1), 8);
      const ratio = newScale / state.scale;

      const rect = viewport.getBoundingClientRect();
      const prevMidX = lastMidX - rect.left;
      const prevMidY = lastMidY - rect.top;
      const currMidX = mid.x - rect.left;
      const currMidY = mid.y - rect.top;

      state.x = currMidX - (prevMidX - state.x) * ratio;
      state.y = currMidY - (prevMidY - state.y) * ratio;
      state.scale = newScale;
      updateTransform();
    }

    lastDist = dist;
    lastMidX = mid.x;
    lastMidY = mid.y;
    return;
  }

  if (e.touches.length === 1 && !wasPinching) {
    const touch = e.touches[0];
    const moveDist = Math.hypot(touch.clientX - touchStartClientX, touch.clientY - touchStartClientY);
    if (moveDist > 6) {
      hasMoved = true;
    }
    if (moveDist > 5) clearTimeout(eyedropperTimer);
    
 if (isDrawingShape && shapeStartPt) {
   shapeCurrPt = getCanvasCoords(touch.clientX, touch.clientY);
   updateShapePreview(shapeStartPt, shapeCurrPt);
   return;
 }

    if (healPoints) {
      healPoints.push(getCanvasCoords(touch.clientX, touch.clientY));
      drawHealPreview();
      updateBrushCursorAt(touch.clientX, touch.clientY);
      return;
    }

    if (eyedropperTriggered) {
      const pt = getCanvasCoords(touch.clientX, touch.clientY);
      pickColorAt(pt.x, pt.y, touch.clientX, touch.clientY, true);
      return;
    }

    if (state.activeTool === 'copypen' && state.settingCloneSource) {
      const pt = getCanvasCoords(touch.clientX, touch.clientY);
      state.cloneSource = { x: pt.x, y: pt.y };
      updateCopyPenUI();
      return;
    }

    if (pendingDraw && moveDist > 5) {
      const pt = getCanvasCoords(touch.clientX, touch.clientY);
      beginConfirmedStroke(drawStartPt, pt);
      updateBrushCursorAt(touch.clientX, touch.clientY);
      return;
    }

        if (isDrawing && activeDrawLayer) {
      const rawPt = getCanvasCoords(touch.clientX, touch.clientY);
      const pt = getLayerCoords(activeDrawLayer, rawPt);
      updateBrushCursorAt(touch.clientX, touch.clientY);
      touchHistory(strokeHistory, activeDrawLayer, lastDrawX, lastDrawY, pt.x, pt.y, strokePad());
      if (state.activeTool === 'brush' || state.activeTool === 'eraser') {
        const isEraser = state.activeTool === 'eraser';
        if (activeDrawLayer.tiled) {
          activeDrawLayer.tiled.strokeBrush(lastDrawX, lastDrawY, pt.x, pt.y, state.brushSize, state.brushColor, isEraser);
        } else if (activeDrawLayer.canvas) {
          drawBrushSegment(activeDrawLayer.canvas.getContext('2d'), lastDrawX, lastDrawY, pt.x, pt.y, isEraser);
        }
                  } else if (state.activeTool === 'copypen') {
        if (activeDrawLayer.tiled) {
          activeDrawLayer.tiled.strokeClone(lastDrawX, lastDrawY, pt.x, pt.y, state.copyPenBrushSize, state.cloneShape, cloneFlatCanvas, cloneOrigin.x, cloneOrigin.y);
        } else if (activeDrawLayer.canvas) {
          drawCloneSegment(activeDrawLayer.canvas.getContext('2d'), lastDrawX, lastDrawY, pt.x, pt.y);
        }
        if (state.cloneSource && drawStartPt) {
          cloneSourceMarker.style.left = (state.cloneSource.x + (rawPt.x - drawStartPt.x)) + 'px';
          cloneSourceMarker.style.top = (state.cloneSource.y + (rawPt.y - drawStartPt.y)) + 'px';
        }
      }
      lastDrawX = pt.x;
      lastDrawY = pt.y;
      return;
    }

    if (rotatingTextItem && rotatingTextEl) {
      const layer = state.layers.find(l => l.type === 'text' && l.texts.some(t => t.id === rotatingTextItem.id));
      const flipH = !!(layer && layer.flipH);
      const flipV = !!(layer && layer.flipV);
      const deg = rotDragDegrees(touch, flipH !== flipV ? -1 : 1);
      rotatingTextItem.rotation = deg;
      state.lastTextStyle.rotation = deg;
      rotatingTextEl.style.transform = `translate(-50%, -50%) rotate(${deg}deg)`;
      setRotBadge(rotatingTextEl, deg, flipH, flipV);
      inputRotate.value = deg;
      valRotate.textContent = deg;
    } else if (resizingTextItem && resizingTextEl) {
      const parentLayer = state.layers.find(l => l.type === 'text' && l.texts.some(t => t.id === resizingTextItem.id));
      const dirX = parentLayer && parentLayer.flipH ? -1 : 1;
      const dx = ((touch.clientX - touchStartClientX) / state.scale) * dirX;
      const newWidth = Math.max(40, startBoxWidth + dx * 2);
      resizingTextItem.width = newWidth;
      resizingTextEl.style.width = newWidth + 'px';

      if (!resizingTextItem.curve || resizingTextItem.curve === 0) {
        const contentWrap = resizingTextEl.querySelector('.text-content-wrap');
        if (contentWrap) {
          measureCtx.font = `${resizingTextItem.fontSize}px ${resizingTextItem.fontFamily}`;
          const strokeW = resizingTextItem.strokeWidth || 0;
        const strokeStyle = strokeW > 0 ? `${strokeW * 2}px ${resizingTextItem.strokeColor || '#ffffff'}` : '0px transparent';
        setStraightText(contentWrap, resizingTextItem, getWrappedLines(measureCtx, resizingTextItem).join('\n'), strokeStyle);
        }
      } else {
        renderTextLayersOnly();
        resizingTextEl = document.querySelector(`.text-item[data-id="${resizingTextItem.id}"]`);
      }
    } else if (draggingTextItem && draggingTextEl) {
      const parentLayer = state.layers.find(l => l.type === 'text' && l.texts.some(t => t.id === draggingTextItem.id));
      const dirX = parentLayer && parentLayer.flipH ? -1 : 1;
      const dirY = parentLayer && parentLayer.flipV ? -1 : 1;
      const dx = ((touch.clientX - touchStartClientX) / state.scale) * dirX;
      const dy = ((touch.clientY - touchStartClientY) / state.scale) * dirY;
      draggingTextItem.x = textStartX + dx;
      draggingTextItem.y = textStartY + dy;
      draggingTextEl.style.left = draggingTextItem.x + 'px';
      draggingTextEl.style.top = draggingTextItem.y + 'px';
    } else if (isDraggingCanvas) {
      const rawX = touch.clientX - startX;
      const rawY = touch.clientY - startY;

      const centerX = (viewport.clientWidth - state.imgWidth * state.scale) / 2;
      const centerY = (viewport.clientHeight - state.imgHeight * state.scale) / 2;

      if (Math.abs(rawX - centerX) < SNAP_THRESHOLD) {
        state.x = centerX;
        guideV.style.display = 'block';
      } else {
        state.x = rawX;
        guideV.style.display = 'none';
      }

      if (Math.abs(rawY - centerY) < SNAP_THRESHOLD) {
        state.y = centerY;
        guideH.style.display = 'block';
      } else {
        state.y = rawY;
        guideH.style.display = 'none';
      }

      updateTransform();
    }
  }
}, { passive: false });

viewport.addEventListener('touchend', (e) => {
  if (transformState.active) {
    if (e.touches.length === 1 && tfMode === 'camera') {
      startX = e.touches[0].clientX - state.x;
      startY = e.touches[0].clientY - state.y;
      lastDist = 0;
    } else if (e.touches.length === 0) {
      tfMode = null;
      lastDist = 0;
    }
    return;
  }

  if (e.target === addTextPopup) return;
  if (closedDrawerOnTouch) {
    if (e.touches.length === 0) closedDrawerOnTouch = false;
    return;
  }

  guideV.style.display = 'none';
  guideH.style.display = 'none';

  if (isDrawing || pendingDraw || isDrawingShape || draggingTextItem || resizingTextItem || rotatingTextItem) scheduleProjectSave();

  if (hasMoved && (draggingTextItem || resizingTextItem || rotatingTextItem) && textSnapshotBeforeDrag) {
    saveTextHistory(textSnapshotBeforeDrag);
  }
  textSnapshotBeforeDrag = null;
  if (wasThreeFinger) {
    if (e.touches.length === 0) {
      if (!threeFingerMoved && (Date.now() - threeFingerStartTime < 350)) {
        redoAction(false);
      }
      wasThreeFinger = false;
      wasPinching = false;
      twoFingerMoved = false;
    }
    return;
  }
  if (wasPinching && !twoFingerMoved && e.touches.length === 0 && (Date.now() - twoFingerStartTime < 300)) {
    undoAction(false);
  }

  clearTimeout(eyedropperTimer);
  if (eyedropperTriggered) {
    if (e.touches.length === 0) {
      eyedropperTriggered = false;
      eyedropperFlatCanvas = null;
      eyedropperPopup.style.display = 'none';
    }
    return;
  }
  
if (isDrawingShape && shapeStartPt && shapeCurrPt && e.touches.length === 0) {
commitShapeToActiveLayer(shapeStartPt, shapeCurrPt);
cancelShapePreview();
}
  
  if (healPoints && e.touches.length === 0) {
    hideBrushCursor();
    runHeal();
  }

  if (pendingDraw && !wasPinching && !hasMoved && e.touches.length === 0 && drawStartPt) {
    beginConfirmedStroke(drawStartPt, drawStartPt);
  }

  pendingDraw = false;
  if (isDrawing) {
    isDrawing = false;
    activeDrawLayer = null;
        clearCloneBuffer();
    hideBrushCursor();
  }

  if (!hasMoved && !wasPinching && e.changedTouches.length === 1 && e.touches.length === 0 && state.imageLoaded) {
    const handleEl = e.target.closest('.resize-handle');
    const textEl = e.target.closest('.text-item');
    if (state.activeTool === 'text' && !handleEl && !e.target.closest('.rot-handle')) {
      if (textEl) {
        selectText(textEl.dataset.id);
        openTextModal(textEl.dataset.id);
      } else if (state.selectedTextId !== null) {
        selectText(null);
      } else {
        const rect = viewport.getBoundingClientRect();
        const touch = e.changedTouches[0];
        const viewX = touch.clientX - rect.left;
        const viewY = touch.clientY - rect.top;
        const canvasX = (viewX - state.x) / state.scale;
        const canvasY = (viewY - state.y) / state.scale;
        showAddTextPopup(viewX, viewY, canvasX, canvasY);
      }
    }
  }

  if (e.touches.length === 1 && !draggingTextItem && !resizingTextItem && !rotatingTextItem && !['brush', 'eraser', 'copypen', 'shape', 'heal'].includes(state.activeTool)) {
    isDraggingCanvas = true;
    startX = e.touches[0].clientX - state.x;
    startY = e.touches[0].clientY - state.y;
    lastDist = 0;
  } else {
    isDraggingCanvas = false;
    draggingTextItem = null;
    draggingTextEl = null;
    resizingTextItem = null;
    resizingTextEl = null;
    rotatingTextItem = null;
    rotatingTextEl = null;
    lastDist = 0;
    if (e.touches.length === 0) {
      wasPinching = false;
      twoFingerMoved = false;
    }
  }
});

function getTouchDistance(touches) {
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

function getTouchMidpoint(touches) {
  return {
    x: (touches[0].clientX + touches[1].clientX) / 2,
    y: (touches[0].clientY + touches[1].clientY) / 2
  };
}

// --- Input Angka Manual untuk Semua Slider ---
const numModal = document.createElement('div');
numModal.className = 'modal';
numModal.style.display = 'none';
numModal.innerHTML = `
  <div class="modal-box" style="max-width: 280px;">
    <h3 id="num-modal-title" style="font-size: 15px;">Atur Nilai</h3>
    <input type="number" id="num-input-field" inputmode="decimal">
    <span id="num-modal-range" style="font-size: 11px; color: #9ca3af; text-align: center;"></span>
    <div class="modal-actions">
      <button class="btn" id="btn-cancel-num">Batal</button>
      <button class="btn btn-primary" id="btn-apply-num">Terapkan</button>
    </div>
  </div>
`;
document.body.appendChild(numModal);

const numModalTitle = numModal.querySelector('#num-modal-title');
const numInputField = numModal.querySelector('#num-input-field');
const numModalRange = numModal.querySelector('#num-modal-range');
let activeSliderForNum = null;

const sliderBindings = [
  { valId: 'val-brush-size', inputId: 'input-brush-size', title: 'Ukuran Kuas / Eraser' },
  { valId: 'val-copypen-size', inputId: 'input-copypen-size', title: 'Ukuran Sumber Copy Pen' },
  { valId: 'val-copypen-brush-size', inputId: 'input-copypen-brush-size', title: 'Ukuran Kuas Copy Pen' },
  { valId: 'val-size', inputId: 'input-size', title: 'Ukuran Teks' },
  { valId: 'val-word', inputId: 'input-word', title: 'Jarak Antar Kata' },
  { valId: 'val-line', inputId: 'input-line', title: 'Jarak Antar Baris' },
  { valId: 'val-stroke-width', inputId: 'input-stroke-width', title: 'Tebal Stroke' },
  { valId: 'val-width-scale', inputId: 'input-width-scale', title: 'Lebar Teks (%)' },
  { valId: 'val-curve', inputId: 'input-curve', title: 'Kelengkungan Teks' },
  { valId: 'val-rotate', inputId: 'input-rotate', title: 'Putar Teks (°)' },
  { valId: 'val-layer-opacity', inputId: 'input-layer-opacity', title: 'Opacity Layer (%)' },
  { valId: 'val-tf-scale', inputId: 'input-tf-scale', title: 'Ukuran Gambar (%)' },
  { valId: 'val-tf-rotate', inputId: 'input-tf-rotate', title: 'Putar Gambar (°)' }
];

sliderBindings.forEach(({ valId, inputId, title }) => {
  const valEl = document.getElementById(valId);
  const sliderEl = document.getElementById(inputId);
  if (!valEl || !sliderEl) return;

  valEl.classList.add('val-editable');
  valEl.addEventListener('click', (e) => {
    e.stopPropagation();
    activeSliderForNum = sliderEl;
    numModalTitle.textContent = title;
    numInputField.min = sliderEl.min;
    numInputField.max = sliderEl.max;
    numInputField.step = sliderEl.step || '1';
    numInputField.value = sliderEl.value;
    numModalRange.textContent = `Batas nilai: ${sliderEl.min} sampai ${sliderEl.max}`;
    numModal.style.display = 'flex';
    setTimeout(() => {
      numInputField.focus();
      numInputField.select();
    }, 50);
  });
});

function applyManualNumber() {
  if (!activeSliderForNum) return;
  let val = parseFloat(numInputField.value);
  if (!isNaN(val)) {
    const min = parseFloat(activeSliderForNum.min);
    const max = parseFloat(activeSliderForNum.max);
    val = Math.min(max, Math.max(min, val));
    activeSliderForNum.value = val;
    activeSliderForNum.dispatchEvent(new Event('input'));
    activeSliderForNum.dispatchEvent(new Event('change'));
  }
  numModal.style.display = 'none';
  activeSliderForNum = null;
}

numModal.querySelector('#btn-apply-num').addEventListener('click', applyManualNumber);
numModal.querySelector('#btn-cancel-num').addEventListener('click', () => {
  numModal.style.display = 'none';
  activeSliderForNum = null;
});
numModal.addEventListener('click', (e) => {
  if (e.target === numModal) {
    numModal.style.display = 'none';
    activeSliderForNum = null;
  }
});
numInputField.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') applyManualNumber();
});

// --- Fitur Naskah (Notepad Melayang + Impor .txt) ---
const btnScript = document.getElementById('btn-script');
const scriptInput = document.getElementById('script-input');
const scriptPanel = document.getElementById('script-panel');
const scriptDragHandle = document.getElementById('script-drag-handle');
const btnImportScript = document.getElementById('btn-import-script');
const btnCopyScript = document.getElementById('btn-copy-script');
const btnCloseScript = document.getElementById('btn-close-script');
const scriptTextarea = document.getElementById('script-textarea');

if (scriptTextarea) {
  scriptTextarea.value = localStorage.getItem('tk_saved_script') || '';
  scriptTextarea.addEventListener('input', () => {
    localStorage.setItem('tk_saved_script', scriptTextarea.value);
  });
}

if (btnScript && scriptPanel) {
  btnScript.addEventListener('click', () => {
    const isOpen = scriptPanel.style.display === 'flex';
    scriptPanel.style.display = isOpen ? 'none' : 'flex';
  });
}

if (btnCloseScript) {
  btnCloseScript.addEventListener('click', () => {
    scriptPanel.style.display = 'none';
  });
}

if (btnImportScript && scriptInput) {
  btnImportScript.addEventListener('click', () => scriptInput.click());
  scriptInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      scriptTextarea.value = ev.target.result || '';
      localStorage.setItem('tk_saved_script', scriptTextarea.value);
      showToast(`📝 ${file.name} dimuat`);
    };
    reader.readAsText(file, 'UTF-8');
    scriptInput.value = '';
  });
}

if (btnCopyScript && scriptTextarea) {
  btnCopyScript.addEventListener('click', async () => {
    const start = scriptTextarea.selectionStart;
    const end = scriptTextarea.selectionEnd;
    let textToCopy = '';

    if (start !== end) {
      textToCopy = scriptTextarea.value.substring(start, end);
    } else {
      const val = scriptTextarea.value;
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      let lineEnd = val.indexOf('\n', start);
      if (lineEnd === -1) lineEnd = val.length;
      textToCopy = val.substring(lineStart, lineEnd).trim();
    }

    if (!textToCopy) {
      showToast('ℹ️ Blok teks atau ketuk baris dulu');
      return;
    }

    try {
      await navigator.clipboard.writeText(textToCopy);
      showToast('📋 Disalin!');
    } catch {
      scriptTextarea.focus();
      document.execCommand('copy');
      showToast('📋 Disalin!');
    }
  });
}

if (scriptPanel) {
  ['touchstart', 'touchmove', 'touchend'].forEach(evt => {
    scriptPanel.addEventListener(evt, (e) => e.stopPropagation(), { passive: false });
  });
}

if (scriptDragHandle && scriptPanel) {
  let isDraggingPanel = false;
  let panelStartX = 0, panelStartY = 0;
  let panelOrigLeft = 0, panelOrigTop = 0;

  scriptDragHandle.addEventListener('touchstart', (e) => {
    if (e.target.closest('button')) return;
    const touch = e.touches[0];
    const rect = scriptPanel.getBoundingClientRect();
    const vpRect = viewport.getBoundingClientRect();
    isDraggingPanel = true;
    panelStartX = touch.clientX;
    panelStartY = touch.clientY;
    panelOrigLeft = rect.left - vpRect.left;
    panelOrigTop = rect.top - vpRect.top;
    scriptPanel.style.right = 'auto';
    scriptPanel.style.left = panelOrigLeft + 'px';
    scriptPanel.style.top = panelOrigTop + 'px';
  }, { passive: true });

  scriptDragHandle.addEventListener('touchmove', (e) => {
    if (!isDraggingPanel) return;
    e.preventDefault();
    const touch = e.touches[0];
    const maxL = viewport.clientWidth - scriptPanel.offsetWidth;
    const maxT = viewport.clientHeight - scriptPanel.offsetHeight;
    const newL = Math.max(0, Math.min(maxL, panelOrigLeft + (touch.clientX - panelStartX)));
    const newT = Math.max(0, Math.min(maxT, panelOrigTop + (touch.clientY - panelStartY)));
    scriptPanel.style.left = newL + 'px';
    scriptPanel.style.top = newT + 'px';
  }, { passive: false });

  scriptDragHandle.addEventListener('touchend', () => {
    isDraggingPanel = false;
  });
}

// --- Sistem Multi-Halaman (Sleep Tab Hemat RAM + Scroll Kiri-Kanan) ---
const pageTabsBar = document.getElementById('page-tabs-bar');
const pageTabsList = document.getElementById('page-tabs-list');
const btnReorderTabs = document.getElementById('btn-reorder-tabs');
const btnAddPage = document.getElementById('btn-add-page');
const addPageInput = document.getElementById('add-page-input');

let pages = [];
let projects = [];
let activeProjectId = null;
let isCreatingNewProject = false;
let activePageId = null;
let pageCounter = 0;
let isSwitchingPage = false;

let isReorderTabMode = false;
let draggingTabId = null;
let dragTabClientX = 0;
let tabAutoScrollRaf = null;
let tabDidReorder = false;

function setReorderTabMode(active) {
  isReorderTabMode = active;
  if (btnReorderTabs) {
    btnReorderTabs.classList.toggle('active', active);
    btnReorderTabs.textContent = active ? '✓ Selesai' : 'Pindah Tab';
  }
  if (pageTabsList) {
    pageTabsList.classList.toggle('reorder-mode', active);
  }
  if (!active) {
    stopTabAutoScroll();
    draggingTabId = null;
  }
}

if (btnReorderTabs) {
  btnReorderTabs.addEventListener('click', () => {
    setReorderTabMode(!isReorderTabMode);
    if (isReorderTabMode) {
      showToast('↔️ Mode Pindah Tab aktif — geser tab');
    }
  });
}

function stopTabAutoScroll() {
  if (tabAutoScrollRaf) {
    cancelAnimationFrame(tabAutoScrollRaf);
    tabAutoScrollRaf = null;
  }
}

function performTabSwap(clientX) {
  if (!draggingTabId || !pageTabsList) return;
  const tabs = Array.from(pageTabsList.querySelectorAll('.page-tab-item'));
  const hovered = tabs.find(el => {
    const r = el.getBoundingClientRect();
    return clientX >= r.left && clientX <= r.right;
  });

  if (hovered && hovered.dataset.pageId && hovered.dataset.pageId !== draggingTabId) {
    const fromIdx = pages.findIndex(p => p.id === draggingTabId);
    const toIdx = pages.findIndex(p => p.id === hovered.dataset.pageId);
    if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) {
      const [moved] = pages.splice(fromIdx, 1);
      pages.splice(toIdx, 0, moved);
      tabDidReorder = true;
      updatePageCounter();
      renderPageTabs(true);
      const activeDragEl = pageTabsList.querySelector(`.page-tab-item[data-page-id="${draggingTabId}"]`);
      if (activeDragEl) activeDragEl.classList.add('dragging');
    }
  }
}

function performTabSwap(clientX) {
  if (!draggingTabId || !pageTabsList) return;
  const draggedEl = pageTabsList.querySelector(`.page-tab-item[data-page-id="${draggingTabId}"]`);
  if (!draggedEl) return;

  const listRect = pageTabsList.getBoundingClientRect();
  const lookupX = Math.max(listRect.left + 8, Math.min(listRect.right - 8, clientX));

  const tabs = Array.from(pageTabsList.querySelectorAll('.page-tab-item'));
  const hovered = tabs.find(el => {
    if (el === draggedEl) return false;
    const r = el.getBoundingClientRect();
    return lookupX >= r.left && lookupX <= r.right;
  });

  if (hovered && hovered.dataset.pageId) {
    const fromIdx = pages.findIndex(p => p.id === draggingTabId);
    const toIdx = pages.findIndex(p => p.id === hovered.dataset.pageId);
    if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) {
      const [moved] = pages.splice(fromIdx, 1);
      pages.splice(toIdx, 0, moved);
      tabDidReorder = true;
      updatePageCounter();

      if (fromIdx < toIdx) {
        pageTabsList.insertBefore(draggedEl, hovered.nextSibling);
      } else {
        pageTabsList.insertBefore(draggedEl, hovered);
      }
    }
  }
}

function startTabAutoScroll() {
  stopTabAutoScroll();
  const step = () => {
    if (!draggingTabId || !pageTabsList) return;
    const rect = pageTabsList.getBoundingClientRect();
    const edgeZone = 60;
    let scrolled = false;

    if (dragTabClientX < rect.left + edgeZone) {
      const prev = pageTabsList.scrollLeft;
      pageTabsList.scrollLeft -= 12;
      scrolled = pageTabsList.scrollLeft !== prev;
    } else if (dragTabClientX > rect.right - edgeZone) {
      const prev = pageTabsList.scrollLeft;
      pageTabsList.scrollLeft += 12;
      scrolled = pageTabsList.scrollLeft !== prev;
    }

    if (scrolled) {
      performTabSwap(dragTabClientX);
    }
    tabAutoScrollRaf = requestAnimationFrame(step);
  };
  tabAutoScrollRaf = requestAnimationFrame(step);
}

if (pageTabsList) {
  let tabDragStartX = 0;
  let tabStartScrollLeft = 0;
  let tabIsSwiping = false;
  let tabLongPressTimer = null;

  pageTabsList.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    const touch = e.touches[0];
    tabDragStartX = touch.clientX;
    tabStartScrollLeft = pageTabsList.scrollLeft;
    tabIsSwiping = false;
    clearTimeout(tabLongPressTimer);

    if (isReorderTabMode) {
      const tabEl = e.target.closest('.page-tab-item');
      if (tabEl && tabEl.dataset.pageId) {
        const targetId = tabEl.dataset.pageId;
        dragTabClientX = touch.clientX;
        tabLongPressTimer = setTimeout(() => {
          if (!tabIsSwiping && isReorderTabMode) {
            draggingTabId = targetId;
            tabDidReorder = false;
            tabEl.classList.add('dragging');
            if (navigator.vibrate) navigator.vibrate(25);
            startTabAutoScroll();
          }
        }, 450); // Ubah angka ini (ms) kalau mau lebih lama/cepat, misal 600 = 0.6 detik
      }
    }
  }, { passive: true });

  pageTabsList.addEventListener('touchmove', (e) => {
    e.stopPropagation();
    const touch = e.touches[0];

    if (isReorderTabMode && draggingTabId) {
      e.preventDefault();
      dragTabClientX = touch.clientX;
      performTabSwap(dragTabClientX);
      return;
    }

    const dx = touch.clientX - tabDragStartX;
    if (Math.abs(dx) > 6) {
      clearTimeout(tabLongPressTimer);
      tabIsSwiping = true;
      pageTabsList.scrollLeft = tabStartScrollLeft - dx;
    }
  }, { passive: false });

  const finishTabDrag = (e) => {
    e.stopPropagation();
    clearTimeout(tabLongPressTimer);
    stopTabAutoScroll();
    if (draggingTabId) {
      const wasReordered = tabDidReorder;
      draggingTabId = null;
      tabDidReorder = false;
      pageTabsList.querySelectorAll('.page-tab-item.dragging').forEach(el => el.classList.remove('dragging'));
      if (wasReordered) {
        syncActiveProjectMeta();
        scheduleProjectSave();
        showToast('✅ Urutan tab diperbarui');
      }
    }
  };

  pageTabsList.addEventListener('touchend', finishTabDrag, { passive: true });
  pageTabsList.addEventListener('touchcancel', finishTabDrag, { passive: true });

  pageTabsList.addEventListener('click', (e) => {
    if (isReorderTabMode) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (tabIsSwiping) {
      e.preventDefault();
      e.stopPropagation();
      tabIsSwiping = false;
    }
  }, true);
}

// Hasil encode disimpan per kanvas, jadi layer yang tidak berubah tidak diproses ulang.
// Setiap operasi gambar pada sebuah kanvas otomatis membuang cache-nya.
const canvasBlobCache = new WeakMap();
['drawImage', 'clearRect', 'fillRect', 'fill', 'stroke', 'fillText', 'strokeText', 'putImageData'].forEach(name => {
  const original = CanvasRenderingContext2D.prototype[name];
  CanvasRenderingContext2D.prototype[name] = function (...args) {
    canvasBlobCache.delete(this.canvas);
    return original.apply(this, args);
  };
});

function canvasToBlob(canvas) {
  if (!canvas || canvas.width === 0 || canvas.height === 0) return Promise.resolve(null);
  let pending = canvasBlobCache.get(canvas);
  if (!pending) {
    pending = new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.95));
    canvasBlobCache.set(canvas, pending);
  }
  return pending;
}

function drawBlobToCanvas(blob, canvas) {
  return new Promise((resolve) => {
    if (!blob) return resolve();
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      canvas.getContext('2d').drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      resolve();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve();
    };
    img.src = url;
  });
}

function createThumbDataURL(source) {
  const thumbC = document.createElement('canvas');
  thumbC.width = 28;
  thumbC.height = 40;
  const ctx = thumbC.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 28, 40);
  if (source) {
    const srcEl = source.tiles ? source.tiles[0]?.canvas : source;
    if (srcEl) ctx.drawImage(srcEl, 0, 0, 28, 40);
  }
  return thumbC.toDataURL('image/jpeg', 0.6);
}

function syncActiveProjectMeta() {
  if (!activeProjectId) return;
  const proj = projects.find(pr => pr.id === activeProjectId);
  if (!proj) return;
  proj.pages = pages;
  proj.activePageId = activePageId;
  const activeP = pages.find(p => p.id === activePageId) || pages[0];
  if (activeP) {
    proj.thumb = activeP.thumb;
    proj.imgWidth = activeP.imgWidth;
    proj.imgHeight = activeP.imgHeight;
  }
}

function registerOrUpdateActivePage(fileName) {
  const cleanName = (fileName || '').replace(/\.[^/.]+$/, '').trim() || `Hal ${pageCounter + 1}`;
  const baseLayer = state.layers[0];
  const thumbUrl = createThumbDataURL(baseLayer?.tiled || baseLayer?.canvas || null);

  if (!activePageId || pages.length === 0) {
    pageCounter++;
    const newId = 'page_' + Date.now() + '_' + pageCounter;
    pages.push({
      id: newId,
      name: cleanName,
      thumb: thumbUrl,
      imgWidth: state.imgWidth,
      imgHeight: state.imgHeight,
      scale: state.scale,
      x: state.x,
      y: state.y,
      activeLayerId: state.activeLayerId,
      selectedTextId: state.selectedTextId,
      layers: []
    });
    activePageId = newId;
  } else {
    const curr = pages.find(p => p.id === activePageId);
    if (curr) {
      curr.name = cleanName;
      curr.thumb = thumbUrl;
      curr.imgWidth = state.imgWidth;
      curr.imgHeight = state.imgHeight;
    }
  }

  if (!activeProjectId) {
    const newProjId = 'proj_' + Date.now();
    projects.unshift({
      id: newProjId,
      name: cleanName,
      thumb: thumbUrl,
      imgWidth: state.imgWidth,
      imgHeight: state.imgHeight,
      pages: pages,
      activePageId: activePageId
    });
    activeProjectId = newProjId;
  } else {
    syncActiveProjectMeta();
  }

  if (pageTabsBar) pageTabsBar.style.display = 'flex';
  renderPageTabs();
  scheduleProjectSave();
}

async function sleepCurrentPage() {
  if (!activePageId || !state.imageLoaded) return;
  const currPage = pages.find(p => p.id === activePageId);
  if (!currPage) return;

  if (transformState.active) endTransformMode(true);
  if (state.editingTextId !== null) closeTextModal(true);
  await saveChain;

  currPage.imgWidth = state.imgWidth;
  currPage.imgHeight = state.imgHeight;
  currPage.scale = state.scale;
  currPage.x = state.x;
  currPage.y = state.y;
  currPage.activeLayerId = state.activeLayerId;
  currPage.selectedTextId = state.selectedTextId;

  const sleepingLayers = [];
  for (const lyr of state.layers) {
    let blob = null;
    let tileBlobs = null;
    if (lyr.tiled) {
      tileBlobs = await lyr.tiled.toBlobs();
      lyr.tiled.destroy();
    } else if (lyr.canvas) {
      blob = await canvasToBlob(lyr.canvas);
      lyr.canvas.width = 0;
      lyr.canvas.height = 0;
    }
    sleepingLayers.push({
      id: lyr.id,
      type: lyr.type,
      name: lyr.name,
      visible: lyr.visible,
      opacity: lyr.opacity,
      blendMode: lyr.blendMode,
      invert: lyr.invert,
      flipH: lyr.flipH,
      flipV: lyr.flipV,
      texts: lyr.texts.map(t => ({ ...t })),
      canvasBlob: blob,
      tileBlobs: tileBlobs,
      canvas: null,
      tiled: null
    });
  }

  currPage.layers = sleepingLayers;
  state.layers = [];
    state.redoStack = [];
  updateUndoRedoUI();
  syncActiveProjectMeta();
  await saveActiveProjectToDB();
}

async function wakePage(pageId) {
  const target = pages.find(p => p.id === pageId);
  if (!target) return;

  activePageId = target.id;
  state.imgWidth = target.imgWidth;
  state.imgHeight = target.imgHeight;
  state.scale = target.scale || 1;
  state.x = target.x || 0;
  state.y = target.y || 0;
  state.activeLayerId = target.activeLayerId;
  state.selectedTextId = target.selectedTextId;
  state.history = [];
  state.cloneSource = null;
  state.settingCloneSource = true;
  cloneSourceMarker.style.display = 'none';
  hideAddTextPopup();
  setTextDrawerExpanded(false);

  canvasWrapper.style.width = state.imgWidth + 'px';
  canvasWrapper.style.height = state.imgHeight + 'px';
  canvasInfo.textContent = `${state.imgWidth}×${state.imgHeight}`;

  const awakeLayers = [];
  const useTiled = state.imgHeight > TILE_MAX_H;
  for (const lyr of target.layers) {
    if (useTiled) {
      const tiled = new TiledCanvas(state.imgWidth, state.imgHeight);
      if (lyr.tileBlobs) {
        await tiled.fromBlobs(lyr.tileBlobs);
      } else if (lyr.canvasBlob) {
        const url = URL.createObjectURL(lyr.canvasBlob);
        await new Promise((res) => {
          const im = new Image();
          im.onload = () => { tiled.drawImage(im, 0, 0); URL.revokeObjectURL(url); res(); };
          im.onerror = () => { URL.revokeObjectURL(url); res(); };
          im.src = url;
        });
      }
      awakeLayers.push({ ...lyr, canvas: null, tiled, canvasBlob: null, tileBlobs: null });
    } else {
      const c = document.createElement('canvas');
      c.width = state.imgWidth;
      c.height = state.imgHeight;
      if (lyr.canvasBlob) {
        await drawBlobToCanvas(lyr.canvasBlob, c);
        canvasBlobCache.set(c, Promise.resolve(lyr.canvasBlob));
      }
      awakeLayers.push({ ...lyr, canvas: c, tiled: null, canvasBlob: null, tileBlobs: null });
    }
  }

  state.layers = awakeLayers;
  target.layers = [];
  state.imageLoaded = true;
  state.redoStack = [];
  updateUndoRedoUI();

  emptyState.style.display = 'none';
  canvasWrapper.style.display = 'block';
  btnLayers.style.display = 'inline-block';
  btnExport.style.display = 'inline-block';
  if (pageTabsBar) pageTabsBar.style.display = 'flex';

  renderLayersDOM();
  updateTransform();
  updateToolPanels();
  syncActiveProjectMeta();
  renderPageTabs();
  requestAnimationFrame(() => {
    void canvasWrapper.offsetHeight;
    updateTransform();
  });
}

async function prepareNewProject() {
  if (activeProjectId && activePageId && state.imageLoaded) {
    await sleepCurrentPage();
  }
  pages = [];
  activePageId = null;
  activeProjectId = null;
  state.imageLoaded = false;
  state.layers = [];
}

async function openProject(projectId) {
  if (isSwitchingPage) return;
  if (projectId === activeProjectId) {
    hideHomeScreen();
    renderLayersDOM();
    requestAnimationFrame(() => updateTransform());
    return;
  }

  isSwitchingPage = true;
  if (activeProjectId && activePageId && state.imageLoaded) {
    await sleepCurrentPage();
  }
  layersStack.innerHTML = '';

  const targetProj = projects.find(pr => pr.id === projectId);
  if (targetProj) {
    activeProjectId = targetProj.id;
    pages = targetProj.pages;
    const pageToWake = targetProj.activePageId || pages[0]?.id;
    if (pageToWake) {
      await wakePage(pageToWake);
    }
  }
  hideHomeScreen();
  requestAnimationFrame(() => {
    void canvasWrapper.offsetHeight;
    updateTransform();
  });
  isSwitchingPage = false;
}
async function switchToPage(pageId) {
  if (isSwitchingPage || pageId === activePageId) return;
  isSwitchingPage = true;
  await sleepCurrentPage();
  await wakePage(pageId);
  isSwitchingPage = false;
}
// --- Modal Konfirmasi Tutup Tab ---
const closeTabModal = document.createElement('div');
closeTabModal.className = 'modal';
closeTabModal.style.display = 'none';
closeTabModal.innerHTML = `
  <div class="modal-box" style="max-width: 300px; text-align: center;">
    <h3 id="close-tab-msg" style="font-size: 15px; line-height: 1.4;">Menghapus halaman?</h3>
    <div class="modal-actions" style="justify-content: center;">
      <button class="btn" id="btn-cancel-close-tab">Batal</button>
      <button class="btn btn-danger" id="btn-confirm-close-tab">Confirm</button>
    </div>
  </div>
`;
document.body.appendChild(closeTabModal);

const closeTabMsg = closeTabModal.querySelector('#close-tab-msg');
let pendingCloseTabId = null;

function requestClosePageTab(pageId) {
  if (isSwitchingPage) return;
  if (pages.length <= 1) {
    showToast('ℹ️ Minimal harus ada 1 halaman');
    return;
  }
  const target = pages.find(p => p.id === pageId);
  if (!target) return;

  pendingCloseTabId = pageId;
  closeTabMsg.textContent = `Menghapus ${target.name}?`;
  closeTabModal.style.display = 'flex';
}

closeTabModal.querySelector('#btn-cancel-close-tab').addEventListener('click', () => {
  pendingCloseTabId = null;
  closeTabModal.style.display = 'none';
});

closeTabModal.querySelector('#btn-confirm-close-tab').addEventListener('click', async () => {
  const idToClose = pendingCloseTabId;
  pendingCloseTabId = null;
  closeTabModal.style.display = 'none';
  if (idToClose) await closePageTab(idToClose);
});

closeTabModal.addEventListener('click', (e) => {
  if (e.target === closeTabModal) {
    pendingCloseTabId = null;
    closeTabModal.style.display = 'none';
  }
});

async function closePageTab(pageId) {
  if (isSwitchingPage) return;
  if (pages.length <= 1) {
    showToast('ℹ️ Minimal harus ada 1 halaman');
    return;
  }
  const idx = pages.findIndex(p => p.id === pageId);
  if (idx < 0) return;

  await saveChain;
  const isClosingActive = (pageId === activePageId);
  if (isClosingActive) {
    state.layers.forEach(l => {
      if (l.canvas) { l.canvas.width = 0; l.canvas.height = 0; }
    });
    state.layers = [];
    state.history = [];
      state.redoStack = [];
  updateUndoRedoUI();
  }

  pages.splice(idx, 1);

  if (isClosingActive) {
    const nextPage = pages[Math.max(0, idx - 1)];
    isSwitchingPage = true;
    await wakePage(nextPage.id);
    isSwitchingPage = false;
    scheduleProjectSave();
  } else {
    renderPageTabs();
    scheduleProjectSave()
  }
}

function updatePageCounter() {
  const el = document.getElementById('page-counter');
  if (!el) return;
  const idx = pages.findIndex(p => p.id === activePageId);
  el.textContent = idx >= 0 ? `${idx + 1}/${pages.length}` : '';
}

function renderPageTabs(skipScroll = false) {
  if (!pageTabsList) return;
  pageTabsList.innerHTML = '';
    if (btnReorderTabs) {
    btnReorderTabs.style.display = pages.length > 1 ? 'inline-block' : 'none';
    if (pages.length <= 1 && isReorderTabMode) setReorderTabMode(false);
  }

  updatePageCounter();

  pages.forEach((p) => {
    const tab = document.createElement('div');
    tab.className = 'page-tab-item' + (p.id === activePageId ? ' active' : '');
        tab.dataset.pageId = p.id;


    if (p.thumb) {
      const thumb = document.createElement('img');
      thumb.className = 'page-tab-thumb';
      thumb.src = p.thumb;
      tab.appendChild(thumb);
    }

    const label = document.createElement('span');
    label.className = 'page-tab-label';
    label.textContent = p.name;
    label.title = p.name;

    const closeBtn = document.createElement('button');
    closeBtn.className = 'page-tab-close';
    closeBtn.textContent = '✕';
        closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      requestClosePageTab(p.id);
    });

    tab.addEventListener('click', () => switchToPage(p.id));
    tab.append(label, closeBtn);
    pageTabsList.appendChild(tab);

        if (p.id === activePageId && !skipScroll) {
      setTimeout(() => tab.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' }), 30);
    }
  });
}

if (btnAddPage && addPageInput) {
  btnAddPage.addEventListener('click', () => addPageInput.click());

  addPageInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0 || isSwitchingPage) return;

    isSwitchingPage = true;
    showToast('⏳ Memuat halaman...');
    await sleepCurrentPage();

    let lastCreatedId = null;

    for (const file of files) {
      const objUrl = URL.createObjectURL(file);
      const img = await new Promise((resolve) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => resolve(null);
        im.src = objUrl;
      });
      if (!img) {
        URL.revokeObjectURL(objUrl);
        continue;
      }

      pageCounter++;
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const thumbUrl = createThumbDataURL(img);
      URL.revokeObjectURL(objUrl);

      const baseLayerId = 'lyr_' + Date.now() + '_' + (++layerCounter);
      const cleanLayerId = 'lyr_' + Date.now() + '_' + (++layerCounter);
      const vw = viewport.clientWidth;
      const vh = viewport.clientHeight;
      const fitScale = Math.min((vw - 24) / w, (vh - 24) / h, 1);

      const pageObj = {
        id: 'page_' + Date.now() + '_' + pageCounter,
        name: file.name.replace(/\.[^/.]+$/, '').trim() || `Hal ${pageCounter}`,
        thumb: thumbUrl,
        imgWidth: w,
        imgHeight: h,
        scale: fitScale,
        x: (vw - w * fitScale) / 2,
        y: (vh - h * fitScale) / 2,
        activeLayerId: cleanLayerId,
        selectedTextId: null,
        layers: [
          {
            id: baseLayerId,
            type: 'image',
            name: 'Gambar Asli',
            visible: true,
            opacity: 100,
            blendMode: 'normal',
            invert: false,
            flipH: false,
            flipV: false,
            texts: [],
            canvasBlob: file,
            canvas: null
          },
          {
            id: cleanLayerId,
            type: 'clean',
            name: 'Cleaning',
            visible: true,
            opacity: 100,
            blendMode: 'normal',
            invert: false,
            flipH: false,
            flipV: false,
            texts: [],
            canvasBlob: null,
            canvas: null
          }
        ]
      };

      pages.push(pageObj);
      lastCreatedId = pageObj.id;
    }

    if (lastCreatedId) {
      if (pageTabsBar) pageTabsBar.style.display = 'flex';
      await wakePage(lastCreatedId);
      requestAnimationFrame(() => {
        renderPageTabs();
        updateTransform();
      });
      showToast(`📄 +${files.length} halaman ditambahkan`);
    }

    addPageInput.value = '';
    isSwitchingPage = false;
  });
}
// --- Homescreen, Pengaturan Bahasa, & Musik Latar Lo-fi Bawaan ---
const homeScreen = document.getElementById('home-screen');
const btnBackHome = document.getElementById('btn-back-home');
const btnHomeSettings = document.getElementById('btn-home-settings');
const btnHomeStart = document.getElementById('btn-home-start');
const btnHomeQuickOpen = document.getElementById('btn-home-quick-open');
const btnHomeFontLib = document.getElementById('btn-home-font-lib');
const btnHomeResume = document.getElementById('btn-home-resume');
const btnHomeTips = document.getElementById('btn-home-tips');
const btnContactDev = document.getElementById('btn-contact-dev');

if (btnContactDev) {
  btnContactDev.addEventListener('click', () => {
    window.open('https://tako.id/Weezo', '_system');
  });
}

const homeSearchInput = document.getElementById('home-search-input');
const homeFontCount = document.getElementById('home-font-count');
const homeProjectList = document.getElementById('home-project-list');
const homeNavBtns = document.querySelectorAll('.home-nav-btn');

const settingsModal = document.getElementById('settings-modal');
const btnCloseSettings = document.getElementById('btn-close-settings');
const btnDoneSettings = document.getElementById('btn-done-settings');
const tipsModal = document.getElementById('tips-modal');
const btnCloseTips = document.getElementById('btn-close-tips');

function showHomeScreen() {
  if (!homeScreen) return;
  syncActiveProjectMeta();
  saveActiveProjectToDB();
  viewport.style.display = 'none';
  updateHomeUI();
  homeScreen.style.display = 'flex';
  showHomeBanner();
}

function hideHomeScreen() {
  if (!homeScreen) return;
  homeScreen.style.display = 'none';
  viewport.style.display = '';
  hideHomeBanner();
}

function updateHomeUI() {
  if (homeFontCount) {
    homeFontCount.textContent = `Kelola file .ttf (${importedFonts.length} terpasang)`;
  }
  if (btnHomeResume) {
    btnHomeResume.style.display = projects.length > 0 ? 'inline-block' : 'none';
  }
  renderHomeProjects();
}

// --- Modal Konfirmasi Hapus Proyek ---
const deleteProjectModal = document.createElement('div');
deleteProjectModal.className = 'modal';
deleteProjectModal.style.display = 'none';
deleteProjectModal.innerHTML = `
  <div class="modal-box" style="max-width: 300px; text-align: center;">
    <h3 id="del-proj-msg" style="font-size: 15px; line-height: 1.4;">Hapus proyek ini?</h3>
    <p style="font-size: 11px; color: #9ca3af;">Semua halaman di dalam proyek ini akan ikut dihapus.</p>
    <div class="modal-actions" style="justify-content: center;">
      <button class="btn" id="btn-cancel-del-proj">Batal</button>
      <button class="btn btn-danger" id="btn-confirm-del-proj">Hapus</button>
    </div>
  </div>
`;
document.body.appendChild(deleteProjectModal);

const delProjMsg = deleteProjectModal.querySelector('#del-proj-msg');
let pendingDeleteProjectId = null;

function requestDeleteProject(projectId) {
  const target = projects.find(pr => pr.id === projectId);
  if (!target) return;
  pendingDeleteProjectId = projectId;
  delProjMsg.textContent = `Hapus proyek "${target.name}"?`;
  deleteProjectModal.style.display = 'flex';
}

deleteProjectModal.querySelector('#btn-cancel-del-proj').addEventListener('click', () => {
  pendingDeleteProjectId = null;
  deleteProjectModal.style.display = 'none';
});

deleteProjectModal.querySelector('#btn-confirm-del-proj').addEventListener('click', () => {
  const idToDelete = pendingDeleteProjectId;
  pendingDeleteProjectId = null;
  deleteProjectModal.style.display = 'none';
  if (idToDelete) deleteProject(idToDelete);
});

deleteProjectModal.addEventListener('click', (e) => {
  if (e.target === deleteProjectModal) {
    pendingDeleteProjectId = null;
    deleteProjectModal.style.display = 'none';
  }
});
// --- Modal Ganti Nama Proyek ---
const renameProjectModal = document.createElement('div');
renameProjectModal.className = 'modal';
renameProjectModal.style.display = 'none';
renameProjectModal.innerHTML = `
  <div class="modal-box" style="max-width: 320px;">
    <h3 style="font-size: 15px;">Ganti Nama Proyek</h3>
    <div class="form-group">
      <input type="text" id="rename-proj-input" placeholder="Masukkan nama proyek...">
    </div>
    <div class="modal-actions">
      <button class="btn" id="btn-cancel-rename-proj">Batal</button>
      <button class="btn btn-primary" id="btn-confirm-rename-proj">Simpan</button>
    </div>
  </div>
`;
document.body.appendChild(renameProjectModal);

const renameProjInput = renameProjectModal.querySelector('#rename-proj-input');
let pendingRenameProjectId = null;

function requestRenameProject(projectId) {
  const target = projects.find(pr => pr.id === projectId);
  if (!target) return;
  pendingRenameProjectId = projectId;
  renameProjInput.value = target.name || '';
  renameProjectModal.style.display = 'flex';
  setTimeout(() => {
    renameProjInput.focus();
    renameProjInput.select();
  }, 50);
}

async function applyRenameProject() {
  const idToRename = pendingRenameProjectId;
  const newName = renameProjInput.value.trim();
  if (!idToRename || !newName) {
    showToast('ℹ️ Nama proyek tidak boleh kosong');
    return;
  }

  const target = projects.find(pr => pr.id === idToRename);
  if (target) {
    target.name = newName;
    if (idToRename === activeProjectId) {
      await saveActiveProjectToDB();
    } else {
      await updateProjectNameInDB(idToRename, newName);
    }
    renderHomeProjects();
    showToast('✅ Nama proyek diubah');
  }

  pendingRenameProjectId = null;
  renameProjectModal.style.display = 'none';
}

renameProjectModal.querySelector('#btn-cancel-rename-proj').addEventListener('click', () => {
  pendingRenameProjectId = null;
  renameProjectModal.style.display = 'none';
});

renameProjectModal.querySelector('#btn-confirm-rename-proj').addEventListener('click', applyRenameProject);

renameProjectModal.addEventListener('click', (e) => {
  if (e.target === renameProjectModal) {
    pendingRenameProjectId = null;
    renameProjectModal.style.display = 'none';
  }
});

renameProjInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') applyRenameProject();
});

function deleteProject(projectId) {
  const idx = projects.findIndex(pr => pr.id === projectId);
  if (idx < 0) return;

  // Jika proyek yang dihapus sedang aktif, bersihkan kanvas & memori editor
  if (projectId === activeProjectId) {
    state.layers.forEach(l => {
      if (l.tiled) l.tiled.destroy();
      if (l.canvas) { l.canvas.width = 0; l.canvas.height = 0; }
    });
    state.layers = [];
    state.history = [];
      state.redoStack = [];
    state.imageLoaded = false;
    updateUndoRedoUI();
    state.selectedTextId = null;
    pages = [];
    activePageId = null;
    activeProjectId = null;

    layersStack.innerHTML = '';
    canvasWrapper.style.display = 'none';
    emptyState.style.display = 'flex';
    if (pageTabsBar) pageTabsBar.style.display = 'none';
    btnLayers.style.display = 'none';
    btnExport.style.display = 'none';
    canvasInfo.textContent = 'Belum ada gambar';
    updateToolPanels();
  }

  projects.splice(idx, 1);
  saveChain = saveChain.then(() => deleteProjectFromDB(projectId));
  updateHomeUI();
  showToast('🗑 Proyek dihapus');
}

function renderHomeProjects() {
  if (!homeProjectList) return;
  const q = (homeSearchInput?.value || '').trim().toLowerCase();
  const filtered = projects.filter(pr => !q || pr.name.toLowerCase().includes(q));

  homeProjectList.innerHTML = '';
  if (filtered.length === 0) {
    homeProjectList.innerHTML = `
      <div class="home-project-empty">
        ${projects.length === 0
          ? 'Belum ada proyek terbuka. Ketuk "+ Mulai" untuk membuka halaman komik.'
          : 'Proyek tidak ditemukan.'}
      </div>
    `;
    return;
  }

  filtered.forEach(pr => {
    const row = document.createElement('div');
    row.className = 'home-project-item';
    const tabCount = pr.pages ? pr.pages.length : 1;
        row.innerHTML = `
      <img class="home-project-thumb" src="${pr.thumb || ''}" alt="">
      <div class="quick-info">
        <div class="quick-title">${pr.name}</div>
        <div class="quick-sub">${pr.imgWidth}×${pr.imgHeight} px · ${tabCount} hal ${pr.id === activeProjectId ? '• Aktif' : ''}</div>
      </div>
      <div class="home-project-actions">
        <button class="btn-rename-project" title="Ganti Nama Proyek">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
          </svg>
        </button>
        <button class="btn-del-project" title="Hapus Proyek">🗑</button>
      </div>
    `;

    row.querySelector('.btn-rename-project').addEventListener('click', (e) => {
      e.stopPropagation();
      requestRenameProject(pr.id);
    });

    row.querySelector('.btn-del-project').addEventListener('click', (e) => {
      e.stopPropagation();
      requestDeleteProject(pr.id);
    });

    row.addEventListener('click', () => openProject(pr.id));
    homeProjectList.appendChild(row);
  });
}

if (homeSearchInput) {
  homeSearchInput.addEventListener('input', renderHomeProjects);
}

if (btnBackHome) {
  btnBackHome.addEventListener('click', showHomeScreen);
}

if (btnHomeStart) {
  btnHomeStart.addEventListener('click', () => {
    if (importModeModal) importModeModal.style.display = 'flex';
  });
}

if (btnHomeQuickOpen) {
  btnHomeQuickOpen.addEventListener('click', () => {
    isCreatingNewProject = true;
    fileInput.click();
  });
}

if (btnHomeResume) {
  btnHomeResume.addEventListener('click', hideHomeScreen);
}

if (btnHomeFontLib) {
  btnHomeFontLib.addEventListener('click', () => {
    fontSearchInput.value = '';
    fontSearchQuery = '';
    renderFontModal();
    fontModal.style.display = 'flex';
  });
}

if (btnHomeTips && tipsModal) {
  btnHomeTips.addEventListener('click', () => { tipsModal.style.display = 'flex'; });
  btnCloseTips.addEventListener('click', () => { tipsModal.style.display = 'none'; });
  tipsModal.addEventListener('click', (e) => {
    if (e.target === tipsModal) tipsModal.style.display = 'none';
  });
}

function openSettingsModal() {
  if (!settingsModal) return;
  renderMusicPlaylistUI();
  settingsModal.style.display = 'flex';
}

if (btnHomeSettings) btnHomeSettings.addEventListener('click', openSettingsModal);
if (btnCloseSettings) btnCloseSettings.addEventListener('click', () => { settingsModal.style.display = 'none'; });
if (btnDoneSettings) btnDoneSettings.addEventListener('click', () => { settingsModal.style.display = 'none'; });
if (settingsModal) {
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.style.display = 'none';
  });
}

homeNavBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.homeNav;
    if (target === 'font') {
      fontSearchInput.value = '';
      fontSearchQuery = '';
      renderFontModal();
      fontModal.style.display = 'flex';
      return;
    }
    if (target === 'pengaturan') {
      openSettingsModal();
      return;
    }
    homeNavBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (target === 'proyek' && homeProjectList) {
      homeProjectList.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// --- Playlist Musik Latar Lo-fi Bawaan (Tinggal taruh file .mp3 di folder music/) ---
const LOFI_PLAYLIST = [
  { title: '1. Midnight Typeset (Lo-fi)', src: 'music/lofi-1.mp3' },
  { title: '2. Rainy Panel Study', src: 'music/lofi-2.mp3' },
  { title: '3. Late Night Manga Desk', src: 'music/lofi-3.mp3' }
];

const bgAudio = new Audio();
bgAudio.loop = false;

let currentTrackIdx = parseInt(localStorage.getItem('yt_music_idx') || '0', 10) || 0;
let musicVol = parseInt(localStorage.getItem('yt_music_vol') || '50', 10);
bgAudio.volume = musicVol / 100;

const musicNowPlaying = document.getElementById('music-now-playing');
const musicEnableToggle = document.getElementById('music-enable-toggle');
const btnMusicPrev = document.getElementById('btn-music-prev');
const btnMusicPlay = document.getElementById('btn-music-play');
const btnMusicNext = document.getElementById('btn-music-next');
const inputMusicVol = document.getElementById('input-music-vol');
const valMusicVol = document.getElementById('val-music-vol');
const musicPlaylistUI = document.getElementById('music-playlist-ui');

if (inputMusicVol && valMusicVol) {
  inputMusicVol.value = musicVol;
  valMusicVol.textContent = musicVol;
  inputMusicVol.addEventListener('input', () => {
    musicVol = parseInt(inputMusicVol.value, 10);
    valMusicVol.textContent = musicVol;
    bgAudio.volume = musicVol / 100;
    localStorage.setItem('yt_music_vol', String(musicVol));
  });
}

function updateMusicUI() {
  const track = LOFI_PLAYLIST[currentTrackIdx] || LOFI_PLAYLIST[0];
  if (musicNowPlaying && track) {
    musicNowPlaying.textContent = bgAudio.paused ? `${track.title} (Dijeda)` : `Sedang diputar: ${track.title}`;
  }
  if (btnMusicPlay) {
    btnMusicPlay.textContent = bgAudio.paused ? '▶ Putar' : '⏸ Jeda';
  }
  if (musicEnableToggle) {
    musicEnableToggle.checked = !bgAudio.paused;
  }
  renderMusicPlaylistUI();
}

function playTrack(idx) {
  if (LOFI_PLAYLIST.length === 0) return;
  currentTrackIdx = (idx + LOFI_PLAYLIST.length) % LOFI_PLAYLIST.length;
  localStorage.setItem('yt_music_idx', String(currentTrackIdx));
  const track = LOFI_PLAYLIST[currentTrackIdx];
  bgAudio.src = track.src;
  bgAudio.play().then(() => {
    updateMusicUI();
  }).catch((err) => {
    // AbortError muncul kalau lagu diganti cepat-cepat, bukan masalah
    if (err && err.name !== 'AbortError') {
      showToast(track.id ? `ℹ️ "${track.title}" tidak bisa diputar` : `ℹ️ File ${track.src} belum ada di folder music/`);
    }
    updateMusicUI();
  });
}

function toggleMusicPlay() {
  if (bgAudio.paused) {
    if (!bgAudio.src) {
      playTrack(currentTrackIdx);
    } else {
      bgAudio.play().then(updateMusicUI).catch(() => {
        showToast('ℹ️ Pastikan file .mp3 ada di folder music/');
      });
    }
  } else {
    bgAudio.pause();
    updateMusicUI();
  }
}

bgAudio.addEventListener('ended', () => playTrack(currentTrackIdx + 1));

if (btnMusicPlay) btnMusicPlay.addEventListener('click', toggleMusicPlay);
if (btnMusicPrev) btnMusicPrev.addEventListener('click', () => playTrack(currentTrackIdx - 1));
if (btnMusicNext) btnMusicNext.addEventListener('click', () => playTrack(currentTrackIdx + 1));
if (musicEnableToggle) {
  musicEnableToggle.addEventListener('change', () => {
    if (musicEnableToggle.checked) {
      if (bgAudio.paused) toggleMusicPlay();
    } else {
      bgAudio.pause();
      updateMusicUI();
    }
  });
}

function renderMusicPlaylistUI() {
  if (!musicPlaylistUI) return;
  musicPlaylistUI.innerHTML = '';
  LOFI_PLAYLIST.forEach((track, idx) => {
    const row = document.createElement('div');
    row.className = 'music-track-row' + (idx === currentTrackIdx ? ' active' : '');
    // Pakai textContent supaya nama file tidak dibaca sebagai HTML
    const title = document.createElement('span');
    title.className = 'music-track-title';
    title.textContent = track.title;
    const actions = document.createElement('span');
    actions.className = 'music-track-actions';
    actions.textContent = idx === currentTrackIdx && !bgAudio.paused ? '🔊' : '▶';
    if (track.id) {
      const del = document.createElement('button');
      del.className = 'music-track-del';
      del.textContent = '✕';
      del.setAttribute('aria-label', `Hapus ${track.title}`);
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        if (del.dataset.confirm) {
          removeImportedSong(idx);
        } else {
          del.dataset.confirm = '1';
          del.textContent = 'Hapus?';
        }
      });
      actions.appendChild(del);
    }
    row.append(title, actions);
    row.addEventListener('click', () => playTrack(idx));
    musicPlaylistUI.appendChild(row);
  });
}

// Perbarui jumlah font & tampilkan Homescreen saat awal dibuka
// --- Impor Lagu MP3 & Ulangi Lagu ---
const SONG_DB_NAME = 'YumeTypeSongsDB';
const SONG_STORE = 'songs';

const btnMusicImport = document.getElementById('btn-music-import');
const inputMusicFile = document.getElementById('input-music-file');
const btnMusicRepeat = document.getElementById('btn-music-repeat');

function openSongDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(SONG_DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(SONG_STORE, { keyPath: 'id', autoIncrement: true });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Jalankan satu operasi lalu tunggu sampai transaksinya benar-benar selesai
async function songTx(mode, action) {
  const db = await openSongDB();
  try {
    const tx = db.transaction(SONG_STORE, mode);
    const req = action(tx.objectStore(SONG_STORE));
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
    return req.result;
  } finally {
    db.close();
  }
}

function addSongToPlaylist(id, title, blob) {
  LOFI_PLAYLIST.push({ id, title, src: URL.createObjectURL(blob) });
}

async function loadImportedSongs() {
  try {
    const songs = await songTx('readonly', store => store.getAll());
    songs.forEach(s => addSongToPlaylist(s.id, s.title, s.blob));
    renderMusicPlaylistUI();
  } catch (err) {
    console.error('Gagal memuat lagu:', err);
  }
}

async function importSongs(files) {
  let added = 0;
  let failed = 0;
  for (const file of files) {
    if (!/\.mp3$/i.test(file.name) && file.type !== 'audio/mpeg') {
      failed++;
      continue;
    }
    const title = file.name.replace(/\.mp3$/i, '');
    try {
      const id = await songTx('readwrite', store => store.add({ title, blob: file }));
      addSongToPlaylist(id, title, file);
      added++;
    } catch (err) {
      console.error('Gagal menyimpan lagu:', err);
      failed++;
    }
  }
  renderMusicPlaylistUI();
  showToast(failed ? `ℹ️ ${added} lagu diimpor, ${failed} gagal` : `✅ ${added} lagu diimpor`);
}

async function removeImportedSong(idx) {
  const track = LOFI_PLAYLIST[idx];
  if (!track || !track.id) return;
  try {
    await songTx('readwrite', store => store.delete(track.id));
  } catch (err) {
    console.error('Gagal menghapus lagu:', err);
    showToast('ℹ️ Lagu gagal dihapus');
    return;
  }
  const pos = LOFI_PLAYLIST.indexOf(track);
  if (pos < 0) return;
  LOFI_PLAYLIST.splice(pos, 1);
  if (pos === currentTrackIdx) {
    bgAudio.pause();
    bgAudio.removeAttribute('src');
    currentTrackIdx = 0;
  } else if (pos < currentTrackIdx) {
    currentTrackIdx--;
  }
  URL.revokeObjectURL(track.src);
  localStorage.setItem('yt_music_idx', String(currentTrackIdx));
  updateMusicUI();
}

function updateRepeatUI() {
  if (!btnMusicRepeat) return;
  btnMusicRepeat.textContent = bgAudio.loop ? '🔁 Ulangi: Aktif' : '🔁 Ulangi: Mati';
  btnMusicRepeat.classList.toggle('btn-primary', bgAudio.loop);
  btnMusicRepeat.setAttribute('aria-pressed', String(bgAudio.loop));
}

bgAudio.loop = localStorage.getItem('yt_music_repeat') === '1';
updateRepeatUI();

if (btnMusicRepeat) {
  btnMusicRepeat.addEventListener('click', () => {
    bgAudio.loop = !bgAudio.loop;
    localStorage.setItem('yt_music_repeat', bgAudio.loop ? '1' : '0');
    updateRepeatUI();
  });
}

if (btnMusicImport && inputMusicFile) {
  btnMusicImport.addEventListener('click', () => inputMusicFile.click());
  inputMusicFile.addEventListener('change', async () => {
    const files = Array.from(inputMusicFile.files);
    inputMusicFile.value = '';
    if (files.length) await importSongs(files);
  });
}

loadImportedSongs();

// --- IndexedDB untuk Simpan Proyek Permanen ---
const PROJ_DB_NAME = 'YumeTypeProjectsDB';
const PROJ_STORE = 'projects';
let projectSaveTimer = null;

function openProjectDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(PROJ_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(PROJ_STORE)) {
        db.createObjectStore(PROJ_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function serializeLiveLayersForDB(layers) {
  const result = [];
  for (const lyr of layers) {
    let blob = lyr.canvasBlob || null;
    let tileBlobs = lyr.tileBlobs || null;

    if (lyr.tiled) {
      tileBlobs = await lyr.tiled.toBlobs();
    } else if (lyr.canvas) {
      blob = await canvasToBlob(lyr.canvas);
    }

    result.push({
      id: lyr.id,
      type: lyr.type,
      name: lyr.name,
      visible: lyr.visible,
      opacity: lyr.opacity,
      blendMode: lyr.blendMode,
      invert: lyr.invert,
      flipH: lyr.flipH,
      flipV: lyr.flipV,
      texts: (lyr.texts || []).map(t => ({ ...t })),
      canvasBlob: blob,
      tileBlobs: tileBlobs,
      canvas: null,
      tiled: null
    });
  }
  return result;
}

// Penyimpanan diantrekan supaya tidak saling menimpa atau membaca kanvas yang sudah dikosongkan
let saveChain = Promise.resolve();

function saveActiveProjectToDB() {
  saveChain = saveChain.then(writeActiveProject);
  return saveChain;
}

async function writeActiveProject() {
  if (!activeProjectId) return;
  syncActiveProjectMeta();
  const proj = projects.find(pr => pr.id === activeProjectId);
  if (!proj) return;

  try {
    const serializedPages = [];
    for (const p of proj.pages) {
      if (p.id === activePageId && state.imageLoaded && state.layers.length > 0) {
        serializedPages.push({
          ...p,
          imgWidth: state.imgWidth,
          imgHeight: state.imgHeight,
          scale: state.scale,
          x: state.x,
          y: state.y,
          activeLayerId: state.activeLayerId,
          selectedTextId: state.selectedTextId,
          layers: await serializeLiveLayersForDB(state.layers)
        });
      } else {
        serializedPages.push({
          ...p,
          layers: (p.layers || []).map(l => ({ ...l, canvas: null, tiled: null }))
        });
      }
    }

    const dataToSave = {
      id: proj.id,
      name: proj.name,
      thumb: proj.thumb,
      imgWidth: proj.imgWidth,
      imgHeight: proj.imgHeight,
      activePageId: proj.activePageId,
      updatedAt: Date.now(),
      pages: serializedPages
    };

    const db = await openProjectDB();
    const tx = db.transaction(PROJ_STORE, 'readwrite');
    tx.objectStore(PROJ_STORE).put(dataToSave);
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } catch (err) {
    console.error('Gagal menyimpan proyek ke DB:', err);
  }
}

function scheduleProjectSave() {
  saveLastTextStyle();
  clearTimeout(projectSaveTimer);
  projectSaveTimer = setTimeout(() => {
    // Tunggu sampai sapuan selesai atau pergantian halaman beres
    if (isDrawing || isDrawingShape || isSwitchingPage || transformState.active) {
      scheduleProjectSave();
      return;
    }
    saveActiveProjectToDB();
  }, 400);
}

// Perubahan lewat panel teks, panel layer, dan pustaka font
['text-controls', 'text-modal', 'layer-modal', 'font-modal'].forEach(id => {
  const panel = document.getElementById(id);
  ['click', 'input', 'change', 'touchend'].forEach(evt => {
    panel.addEventListener(evt, () => scheduleProjectSave(), true);
  });
});

async function updateProjectNameInDB(projectId, newName) {
  try {
    const db = await openProjectDB();
    const tx = db.transaction(PROJ_STORE, 'readwrite');
    const store = tx.objectStore(PROJ_STORE);
    const req = store.get(projectId);
    req.onsuccess = () => {
      if (req.result) {
        req.result.name = newName;
        req.result.updatedAt = Date.now();
        store.put(req.result);
      }
    };
  } catch (err) {
    console.error('Gagal mengganti nama proyek di DB:', err);
  }
}

async function deleteProjectFromDB(projectId) {
  try {
    const db = await openProjectDB();
    const tx = db.transaction(PROJ_STORE, 'readwrite');
    tx.objectStore(PROJ_STORE).delete(projectId);
  } catch (err) {
    console.error('Gagal menghapus proyek dari DB:', err);
  }
}

async function loadSavedProjects() {
  try {
    const db = await openProjectDB();
    const tx = db.transaction(PROJ_STORE, 'readonly');
    const req = tx.objectStore(PROJ_STORE).getAll();
    req.onsuccess = () => {
      const saved = req.result || [];
      saved.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      projects = saved;
      updateHomeUI();
    };
  } catch (err) {
    console.error('Gagal memuat proyek tersimpan:', err);
  }
}

// Otomatis simpan saat pengguna pindah aplikasi / meminimalkan HP
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    saveLastTextStyle();
    saveActiveProjectToDB();
  }
});

// Muat daftar proyek saat aplikasi pertama dibuka
loadSavedProjects();

setTimeout(updateHomeUI, 300);
// --- Modal Pilihan Mode Impor & Penyambung Kanvas (Vertikal / Spread) ---
const importModeModal = document.getElementById('import-mode-modal');
const btnCloseImportMode = document.getElementById('btn-close-import-mode');
const btnCancelImportMode = document.getElementById('btn-cancel-import-mode');
const importModeCards = document.querySelectorAll('.import-mode-card');
const stitchFileInput = document.getElementById('stitch-file-input');

let pendingStitchMode = null;

function closeImportModeModal() {
  if (importModeModal) importModeModal.style.display = 'none';
}

if (btnCloseImportMode) btnCloseImportMode.addEventListener('click', closeImportModeModal);
if (btnCancelImportMode) btnCancelImportMode.addEventListener('click', closeImportModeModal);
if (importModeModal) {
  importModeModal.addEventListener('click', (e) => {
    if (e.target === importModeModal) closeImportModeModal();
  });
}

importModeCards.forEach(card => {
  card.addEventListener('click', () => {
    importModeCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    const mode = card.dataset.importMode;
    closeImportModeModal();

        if (mode === 'single') {
      isCreatingNewProject = true;
      fileInput.click();
    } else if (mode === 'vertical' || mode === 'spread') {
      pendingStitchMode = mode;
      if (stitchFileInput) stitchFileInput.click();
    }
  });
});

function loadStitchedImagesToEditor(imgs, mode, projectName) {
  if (transformState.active) endTransformMode(false);

  let totalW = 0, totalH = 0;
  if (mode === 'vertical') {
    totalW = Math.max(...imgs.map(i => i.img.naturalWidth));
    totalH = imgs.reduce((sum, i) => sum + i.img.naturalHeight, 0);
  } else {
    totalW = imgs[1].img.naturalWidth + imgs[0].img.naturalWidth;
    totalH = Math.max(imgs[1].img.naturalHeight, imgs[0].img.naturalHeight);
  }

  state.imgWidth = totalW;
  state.imgHeight = totalH;
  canvasWrapper.style.width = totalW + 'px';
  canvasWrapper.style.height = totalH + 'px';

  layerCounter = 0;
  const baseLayer = createLayerObj('image', 'Gambar Asli');

  if (mode === 'vertical') {
    let currY = 0;
    imgs.forEach(({ img }) => {
      const offsetX = Math.round((totalW - img.naturalWidth) / 2);
      if (baseLayer.tiled) {
        baseLayer.tiled.drawImage(img, offsetX, currY);
      } else {
        baseLayer.canvas.getContext('2d').drawImage(img, offsetX, currY);
      }
      currY += img.naturalHeight;
    });
  } else {
    const rightImg = imgs[0].img;
    const leftImg = imgs[1].img;
    const leftY = Math.round((totalH - leftImg.naturalHeight) / 2);
    const rightY = Math.round((totalH - rightImg.naturalHeight) / 2);
    if (baseLayer.tiled) {
      baseLayer.tiled.drawImage(leftImg, 0, leftY);
      baseLayer.tiled.drawImage(rightImg, leftImg.naturalWidth, rightY);
    } else {
      const ctx = baseLayer.canvas.getContext('2d');
      ctx.drawImage(leftImg, 0, leftY);
      ctx.drawImage(rightImg, leftImg.naturalWidth, rightY);
    }
  }

  const cleanLayer = createLayerObj('clean', 'Cleaning');
  state.layers = [baseLayer, cleanLayer];
  state.activeLayerId = cleanLayer.id;
  state.imageLoaded = true;
  state.history = [];
    state.redoStack = [];
  updateUndoRedoUI();
  state.cloneSource = null;
  state.settingCloneSource = true;
  state.selectedTextId = null;
  cloneSourceMarker.style.display = 'none';
  setTextDrawerExpanded(false);
  hideAddTextPopup();

  emptyState.style.display = 'none';
  canvasWrapper.style.display = 'block';
  btnLayers.style.display = 'inline-block';
  btnExport.style.display = 'inline-block';
  canvasInfo.textContent = `${state.imgWidth}×${state.imgHeight}`;

  hideHomeScreen();
  renderLayersDOM();
  updateToolPanels();
  fitToScreen();
  registerOrUpdateActivePage(projectName);
}

if (stitchFileInput) {
  stitchFileInput.addEventListener('change', async (e) => {
    let files = Array.from(e.target.files || []);
    stitchFileInput.value = '';
    if (files.length === 0 || !pendingStitchMode) return;

    const mode = pendingStitchMode;
    pendingStitchMode = null;

    if (mode === 'vertical') {
      if (files.length < 2) {
        showToast('ℹ️ Pilih minimal 2 gambar (2–5 halaman)');
        return;
      }
      if (files.length > 5) {
        files = files.slice(0, 5);
        showToast('ℹ️ Maksimal 5 gambar, 5 gambar pertama digabung');
      }
    } else if (mode === 'spread') {
      if (files.length < 2) {
        showToast('ℹ️ Pilih 2 gambar untuk format Spread');
        return;
      }
      if (files.length > 2) {
        files = files.slice(0, 2);
        showToast('ℹ️ Hanya 2 gambar pertama yang digabung');
      }
    }

    showToast('⏳ Menyambung gambar...');

    const imgs = [];
    for (const file of files) {
      const objUrl = URL.createObjectURL(file);
      const img = await new Promise((resolve) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => resolve(null);
        im.src = objUrl;
      });
      URL.revokeObjectURL(objUrl);
      if (img) imgs.push({ img, name: file.name.replace(/\.[^/.]+$/, '').trim() });
    }

    if (imgs.length < 2) {
      showToast('❌ Gagal memuat gambar');
      return;
    }

        if (mode === 'vertical') {
      const tabName = `${imgs[0].name}-${imgs[imgs.length - 1].name}`;
      await prepareNewProject();
      loadStitchedImagesToEditor(imgs, 'vertical', tabName);
      showToast(`✅ ${imgs.length} halaman disambung vertikal`);
    } else if (mode === 'spread') {
      const tabName = `${imgs[0].name}_${imgs[1].name}`;
      await prepareNewProject();
      loadStitchedImagesToEditor(imgs, 'spread', tabName);
      showToast('✅ 2 halaman disambung (Kanan → Kiri)');
    }
  });
}
  // --- Google AdMob (Mode Tes) ---
let admobReady = false;
const ENABLE_ADMOB = false;
const ADMOB_BANNER_ID = 'ca-app-pub-3374509880490640/8498155585'; // ID Tes Banner Google

async function initAdMob() {
  if (!ENABLE_ADMOB) return;
  const admob = window.Capacitor?.Plugins?.AdMob;
  if (!admob || admobReady) return;
  try {
    await admob.initialize({ initializeForTesting: false });
    admobReady = true;
    showHomeBanner();
  } catch (e) {
    console.error('AdMob init error:', e);
  }
}

async function showHomeBanner() {
  if (!ENABLE_ADMOB) return;
  const admob = window.Capacitor?.Plugins?.AdMob;
  if (!admob || !admobReady) return;
  try {
    await admob.showBanner({
      adId: ADMOB_BANNER_ID,
      adSize: 'ADAPTIVE_BANNER',
      position: 'BOTTOM_CENTER',
      margin: 60, // Jarak 60px dari bawah agar tidak menutupi menu navigasi Beranda
      isTesting: false
    });
  } catch (e) {}
}

async function hideHomeBanner() {
  const admob = window.Capacitor?.Plugins?.AdMob;
  if (!admob || !admobReady) return;
  try {
    await admob.hideBanner();
  } catch (e) {}
}

initAdMob();
// --- Sistem Gradient Teks ---
const btnToggleGradient = document.getElementById('btn-toggle-gradient');
const gradPreviewBox = document.getElementById('grad-preview-box');
const gradPreviewText = document.getElementById('grad-preview-text');
const gradEditorWrap = document.getElementById('grad-editor-wrap');
const inputGradSmooth = document.getElementById('input-grad-smooth');
const valGradSmooth = document.getElementById('val-grad-smooth');
const btnGradAddStop = document.getElementById('btn-grad-add-stop');
const btnGradDelStop = document.getElementById('btn-grad-del-stop');
const gradColorBar = document.getElementById('grad-color-bar');
const gradStopsTrack = document.getElementById('grad-stops-track');
const inputGradStopColor = document.getElementById('input-grad-stop-color');
const gradStopSwatch = document.getElementById('grad-stop-swatch');
const gradStopLabel = document.getElementById('grad-stop-label');
const gradStopLoc = document.getElementById('grad-stop-loc');
const inputGradOpacity = document.getElementById('input-grad-opacity');
const valGradOpacity = document.getElementById('val-grad-opacity');
const btnGradReverse = document.getElementById('btn-grad-reverse');
const btnGradStyle = document.getElementById('btn-grad-style');
const valGradStyle = document.getElementById('val-grad-style');
const gradStyleMenu = document.getElementById('grad-style-menu');
const gradStyleOpts = document.querySelectorAll('.grad-style-opt');

let selectedGradStopIdx = 0;

function createDefaultGradient() {
  return {
    enabled: false,
    stops: [
      { pos: 0, color: '#ff0000' },
      { pos: 100, color: '#0066ff' }
    ],
    smoothness: 100,
    opacity: 100,
    reverse: false,
    style: 'linear'
  };
}

function hexToRgbObj(hex) {
  const clean = (hex || '#000000').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16) || 0;
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function blendHexColors(baseHex, topHex, alpha01) {
  const b = hexToRgbObj(baseHex);
  const t = hexToRgbObj(topHex);
  const r = Math.round(b.r + (t.r - b.r) * alpha01);
  const g = Math.round(b.g + (t.g - b.g) * alpha01);
  const bl = Math.round(b.b + (t.b - b.b) * alpha01);
  return `rgb(${r}, ${g}, ${bl})`;
}

function computeProcessedStops(grad, baseColor = null) {
  const raw = (grad.stops || []).map(s => ({ pos: s.pos, color: s.color })).sort((a, b) => a.pos - b.pos);
  const ordered = grad.reverse
    ? raw.map(s => ({ pos: 100 - s.pos, color: s.color })).sort((a, b) => a.pos - b.pos)
    : raw;

  const alpha = (grad.opacity ?? 100) / 100;
  const smooth = (grad.smoothness ?? 100) / 100;
  const colorOf = (hex) => (baseColor ? blendHexColors(baseColor, hex, alpha) : hex);

  const expanded = [];
  for (let i = 0; i < ordered.length; i++) {
    const curr = ordered[i];
    if (i === 0) {
      expanded.push({ pos: curr.pos, color: colorOf(curr.color) });
    }
    if (i < ordered.length - 1) {
      const next = ordered[i + 1];
      const mid = (curr.pos + next.pos) / 2;
      const halfSpan = ((next.pos - curr.pos) / 2) * smooth;
      const p1 = Math.max(curr.pos, mid - halfSpan);
      const p2 = Math.min(next.pos, mid + halfSpan);
      if (smooth < 0.99) {
        expanded.push({ pos: p1, color: colorOf(curr.color) });
        expanded.push({ pos: p2, color: colorOf(next.color) });
      }
      expanded.push({ pos: next.pos, color: colorOf(next.color) });
    }
  }

  if (grad.style === 'reflected') {
    const firstHalf = expanded.map(s => ({ pos: s.pos * 0.5, color: s.color }));
    const secondHalf = [...expanded].reverse().map(s => ({ pos: 50 + (100 - s.pos) * 0.5, color: s.color }));
    return [...firstHalf, ...secondHalf];
  }
  return expanded;
}

function buildTextGradientCSS(grad, baseColor, forBar = false) {
  if (!grad) return 'none';
  const stops = computeProcessedStops(
    forBar ? { ...grad, style: 'linear', opacity: 100 } : grad,
    forBar ? null : baseColor
  );
  const stopStr = stops.map(s => `${s.color} ${s.pos.toFixed(1)}%`).join(', ');
  if (forBar) return `linear-gradient(90deg, ${stopStr})`;
  if (grad.style === 'angle') return `conic-gradient(from 0deg, ${stopStr})`;
  return `linear-gradient(180deg, ${stopStr})`;
}

function applyGradientStyleToElement(el, item) {
  if (item.gradient && item.gradient.enabled) {
    el.style.backgroundImage = buildTextGradientCSS(item.gradient, item.color, false);
    el.style.webkitBackgroundClip = 'text';
    el.style.backgroundClip = 'text';
    el.style.color = 'transparent';
    el.style.webkitTextFillColor = 'transparent';
  } else {
    el.style.backgroundImage = '';
    el.style.webkitBackgroundClip = '';
    el.style.backgroundClip = '';
    el.style.color = item.color;
    el.style.webkitTextFillColor = '';
  }
}

function updateGradientUI() {
  if (!btnToggleGradient || !gradEditorWrap) return;
  const item = getSelectedText();
  const grad = item?.gradient || createDefaultGradient();
  const isActive = !!(item && grad.enabled);

  btnToggleGradient.classList.toggle('active', isActive);
  btnToggleGradient.textContent = isActive ? '✨ Gradient Teks: Aktif' : '✨ Gradient Teks';
  gradEditorWrap.classList.toggle('disabled', !isActive);
  if (gradStyleMenu) gradStyleMenu.style.display = 'none';

  // Preview Box
  if (gradPreviewText) {
    if (isActive && item) {
      gradPreviewText.textContent = item.text || 'Teks Kosong';
      gradPreviewText.style.fontFamily = item.fontFamily;
      applyGradientStyleToElement(gradPreviewText, item);
    } else {
      gradPreviewText.textContent = 'Ketuk "Gradient Teks" untuk scan teks';
      gradPreviewText.style.fontFamily = 'inherit';
      gradPreviewText.style.backgroundImage = '';
      gradPreviewText.style.webkitBackgroundClip = '';
      gradPreviewText.style.backgroundClip = '';
      gradPreviewText.style.color = '#6b7280';
      gradPreviewText.style.webkitTextFillColor = '';
    }
  }

  // Bar Color & Stops
  if (selectedGradStopIdx >= grad.stops.length) selectedGradStopIdx = 0;
  if (gradColorBar) {
    gradColorBar.style.background = buildTextGradientCSS(grad, item?.color || '#000000', true);
  }
    if (gradStopsTrack) {
    gradStopsTrack.innerHTML = '';
    grad.stops.forEach((s, idx) => {
      const mk = document.createElement('div');
      mk.className = 'grad-stop-marker' + (idx === selectedGradStopIdx ? ' selected' : '');
      mk.style.left = s.pos + '%';
      mk.style.backgroundColor = s.color;

      const updateStopPos = (clientX) => {
        const currItem = getSelectedText();
        if (!currItem?.gradient?.enabled) return;
        const rect = gradColorBar.getBoundingClientRect();
        if (rect.width <= 0) return;

        const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        const stopObj = currItem.gradient.stops[idx];
        if (!stopObj) return;

        saveTextHistoryForSlider();
        stopObj.pos = Math.round(pct);
        mk.style.left = stopObj.pos + '%';
        if (gradStopLoc) gradStopLoc.textContent = stopObj.pos + '%';
        if (gradColorBar) {
          gradColorBar.style.background = buildTextGradientCSS(currItem.gradient, currItem.color, true);
        }
        if (gradPreviewText) {
          applyGradientStyleToElement(gradPreviewText, currItem);
        }
        renderTextLayersOnly();
      };

      const selectStopVisual = () => {
        selectedGradStopIdx = idx;
        gradStopsTrack.querySelectorAll('.grad-stop-marker').forEach((el, i) => {
          el.classList.toggle('selected', i === idx);
        });
        if (gradStopSwatch) gradStopSwatch.style.backgroundColor = s.color;
        if (inputGradStopColor) inputGradStopColor.value = s.color;
        if (gradStopLoc) gradStopLoc.textContent = Math.round(s.pos) + '%';
        if (gradStopLabel) {
          gradStopLabel.textContent = idx === 0 ? 'Kiri' : (idx === grad.stops.length - 1 ? 'Kanan' : 'Tengah');
        }
      };

      // Sentuhan HP (Touch)
      mk.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        selectStopVisual();
        mk.classList.add('dragging');
      }, { passive: true });

      mk.addEventListener('touchmove', (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (e.touches[0]) updateStopPos(e.touches[0].clientX);
      }, { passive: false });

      const endDrag = (e) => {
        e.stopPropagation();
        mk.classList.remove('dragging');
        endSliderSession();
      };

      mk.addEventListener('touchend', endDrag, { passive: true });
      mk.addEventListener('touchcancel', endDrag, { passive: true });

      // Klik biasa (Mouse / Tap)
      mk.addEventListener('click', (e) => {
        e.stopPropagation();
        selectStopVisual();
      });

      gradStopsTrack.appendChild(mk);
    });
  }

  const selStop = grad.stops[selectedGradStopIdx] || grad.stops[0];
  if (selStop) {
    if (gradStopSwatch) gradStopSwatch.style.backgroundColor = selStop.color;
    if (inputGradStopColor) inputGradStopColor.value = selStop.color;
    if (gradStopLoc) gradStopLoc.textContent = Math.round(selStop.pos) + '%';
    if (gradStopLabel) {
      gradStopLabel.textContent = selectedGradStopIdx === 0 ? 'Kiri' : (selectedGradStopIdx === grad.stops.length - 1 ? 'Kanan' : 'Tengah');
    }
  }

  if (btnGradAddStop) btnGradAddStop.style.display = grad.stops.length < 3 ? 'inline-block' : 'none';
  if (btnGradDelStop) btnGradDelStop.style.display = grad.stops.length >= 3 ? 'inline-block' : 'none';

  if (inputGradSmooth) inputGradSmooth.value = grad.smoothness ?? 100;
  if (valGradSmooth) valGradSmooth.textContent = grad.smoothness ?? 100;
  if (inputGradOpacity) inputGradOpacity.value = grad.opacity ?? 100;
  if (valGradOpacity) valGradOpacity.textContent = grad.opacity ?? 100;
  if (btnGradReverse) btnGradReverse.classList.toggle('btn-primary', !!grad.reverse);

  const styleLabels = { linear: 'Linear', angle: 'Angle', reflected: 'Reflected' };
  if (valGradStyle) valGradStyle.textContent = styleLabels[grad.style] || 'Linear';
  gradStyleOpts.forEach(opt => opt.classList.toggle('active', opt.dataset.style === (grad.style || 'linear')));
}

if (btnToggleGradient) {
  btnToggleGradient.addEventListener('click', () => {
    const item = getSelectedText();
    if (!item) return;
    saveTextHistory();
    if (!item.gradient) item.gradient = createDefaultGradient();
    item.gradient.enabled = !item.gradient.enabled;
    selectedGradStopIdx = 0;
    renderTextLayersOnly();
    updateGradientUI();
    showToast(item.gradient.enabled ? '✨ Teks discan — Gradient aktif' : 'Gradient dinonaktifkan');
  });
}

if (btnGradAddStop) {
  btnGradAddStop.addEventListener('click', () => {
    const item = getSelectedText();
    if (!item?.gradient?.enabled || item.gradient.stops.length >= 3) return;
    saveTextHistory();
    item.gradient.stops.splice(1, 0, { pos: 50, color: '#ffff00' });
    selectedGradStopIdx = 1;
    renderTextLayersOnly();
    updateGradientUI();
  });
}

if (btnGradDelStop) {
  btnGradDelStop.addEventListener('click', () => {
    const item = getSelectedText();
    if (!item?.gradient?.enabled || item.gradient.stops.length < 3) return;
    saveTextHistory();
    item.gradient.stops.splice(1, 1);
    selectedGradStopIdx = 0;
    renderTextLayersOnly();
    updateGradientUI();
  });
}

if (inputGradStopColor) {
  inputGradStopColor.addEventListener('input', () => {
    const item = getSelectedText();
    if (!item?.gradient?.enabled) return;
    saveTextHistoryForSlider();
    const stop = item.gradient.stops[selectedGradStopIdx];
    if (stop) stop.color = inputGradStopColor.value;
    renderTextLayersOnly();
    updateGradientUI();
  });
  inputGradStopColor.addEventListener('change', endSliderSession);
}

if (inputGradSmooth) {
  inputGradSmooth.addEventListener('input', () => {
    const item = getSelectedText();
    if (!item?.gradient?.enabled) return;
    saveTextHistoryForSlider();
    item.gradient.smoothness = parseInt(inputGradSmooth.value, 10);
    renderTextLayersOnly();
    updateGradientUI();
  });
  inputGradSmooth.addEventListener('change', endSliderSession);
}

if (inputGradOpacity) {
  inputGradOpacity.addEventListener('input', () => {
    const item = getSelectedText();
    if (!item?.gradient?.enabled) return;
    saveTextHistoryForSlider();
    item.gradient.opacity = parseInt(inputGradOpacity.value, 10);
    renderTextLayersOnly();
    updateGradientUI();
  });
  inputGradOpacity.addEventListener('change', endSliderSession);
}

if (btnGradReverse) {
  btnGradReverse.addEventListener('click', () => {
    const item = getSelectedText();
    if (!item?.gradient?.enabled) return;
    saveTextHistory();
    item.gradient.reverse = !item.gradient.reverse;
    renderTextLayersOnly();
    updateGradientUI();
  });
}

if (btnGradStyle && gradStyleMenu) {
  btnGradStyle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = gradStyleMenu.style.display === 'flex';
    gradStyleMenu.style.display = isOpen ? 'none' : 'flex';
  });
}

gradStyleOpts.forEach(opt => {
  opt.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = getSelectedText();
    if (!item?.gradient?.enabled) return;
    saveTextHistory();
    item.gradient.style = opt.dataset.style;
    if (gradStyleMenu) gradStyleMenu.style.display = 'none';
    renderTextLayersOnly();
    updateGradientUI();
  });
});

// --- Teks Otomatis Pas di Balon (pengguna menarik kotak di dalam balon) ---
function findFitFontSize(item, boxW, boxH, hyphenate, maxSize) {
  const scaleX = (item.widthScale || 100) / 100;
  const stroke = (item.strokeWidth || 0) * 2;
  const maxW = Math.max(1, boxW - stroke) / scaleX;
  const fits = (size) => {
    const probe = { ...item, fontSize: size, width: boxW + 24, hyphenate };
    measureCtx.font = `${size}px ${item.fontFamily}`;
    // Kata utuh (atau suku katanya, bila dipenggal) harus muat; tidak boleh dipotong per huruf
    const pieces = item.text.split(/\s+/).flatMap(w => {
      if (!hyphenate) return [w];
      const cuts = [0, ...getSyllableBreaks(w), w.length];
      return cuts.slice(1).map((end, i) => w.slice(cuts[i], end) + (end < w.length ? '-' : ''));
    });
    if (pieces.some(p => measureLineWidth(measureCtx, p, 0) > maxW)) return false;
    const lines = getWrappedLines(measureCtx, probe);
    if (lines.some(l => measureLineWidth(measureCtx, l, item.wordSpacing) > maxW)) return false;
    return lines.length * size * item.lineHeight + stroke <= boxH;
  };
  const slider = document.getElementById('input-size');
  let low = 6;
  let high = Math.min(Number(slider && slider.max) || 600, maxSize || 600, Math.max(6, Math.floor(boxH)));
  if (!fits(low)) return null;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (fits(mid)) low = mid; else high = mid - 1;
  }
  return low;
}

// Batas ukuran = nilai slider "Ukuran". Hasil Pas Balon sebelumnya tidak ikut mengecilkan batas
function getFitCap(item) {
  return item.fitSize === item.fontSize && item.fitCap ? item.fitCap : item.fontSize;
}

// Kata diutamakan utuh; dipenggal hanya kalau hurufnya harus turun lebih dari 10% dari batas
function chooseFit(item, boxW, boxH) {
  const cap = getFitCap(item);
  const whole = findFitFontSize(item, boxW, boxH, false, cap) || 0;
  if (whole >= cap * 0.9) return { size: whole, hyphenate: false, cap };
  const split = findFitFontSize(item, boxW, boxH, true, cap) || 0;
  if (split > whole) return { size: split, hyphenate: true, cap };
  return whole ? { size: whole, hyphenate: false, cap } : null;
}

function applyFitToBox(textId, a, b) {
  const found = findTextById(textId);
  if (!found) return;
  const { layer, item } = found;
  const boxW = Math.round(Math.abs(b.x - a.x));
  const boxH = Math.round(Math.abs(b.y - a.y));
  const fit = chooseFit(item, boxW, boxH);
  if (!fit) {
    showToast('⚠️ Kotaknya terlalu kecil');
    return;
  }
  let cx = (a.x + b.x) / 2;
  let cy = (a.y + b.y) / 2;
  if (layer.flipH) cx = state.imgWidth - cx;
  if (layer.flipV) cy = state.imgHeight - cy;

  const { size, hyphenate, cap } = fit;
  saveTextHistory();
  Object.assign(item, { x: cx, y: cy, width: boxW + 24, fontSize: size, curve: 0, hyphenate, fitSize: size, fitCap: cap });
  renderTextLayersOnly();
  updateTextControlsUI();
  scheduleProjectSave();
  showToast(`📐 Ukuran font: ${size}px`);
}

function startFitMode() {
  const item = getSelectedText();
  if (!item || !item.text.trim()) {
    showToast('⚠️ Pilih teks yang sudah diisi dulu');
    return;
  }
  const textId = item.id;
  setTextDrawerExpanded(false);

  const view = viewport.getBoundingClientRect();
  const overlay = document.createElement('div');
  overlay.className = 'fit-overlay';
  overlay.style.cssText = `left:${view.left}px;top:${view.top}px;width:${view.width}px;height:${view.height}px;`;
  overlay.innerHTML = '<div class="fit-hint">Ketuk balon / tarik kotak <button class="btn btn-sm">Batal</button></div><div class="fit-box"></div>';
  document.body.appendChild(overlay);
  const box = overlay.querySelector('.fit-box');

  let start = null;
  overlay.querySelector('button').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.target.closest('.fit-hint')) return;
    start = { x: e.clientX, y: e.clientY };
    overlay.setPointerCapture(e.pointerId);
  });
  overlay.addEventListener('pointermove', (e) => {
    if (!start || !e.isPrimary) return;
    box.style.display = 'block';
    box.style.left = Math.min(start.x, e.clientX) - view.left + 'px';
    box.style.top = Math.min(start.y, e.clientY) - view.top + 'px';
    box.style.width = Math.abs(e.clientX - start.x) + 'px';
    box.style.height = Math.abs(e.clientY - start.y) + 'px';
  });
  overlay.addEventListener('pointerup', (e) => {
    if (!start || !e.isPrimary) return;
    const from = start;
    start = null;
    // Ketukan: deteksi balon otomatis
    if (Math.abs(e.clientX - from.x) < 12 && Math.abs(e.clientY - from.y) < 12) {
      const found = detectBalloonBox(textId, getCanvasCoords(e.clientX, e.clientY));
      if (!found) {
        showToast('⚠️ Balon tidak terdeteksi. Ketuk bagian putihnya atau tarik kotak');
        return;
      }
      overlay.remove();
      applyFitToBox(textId, found.a, found.b);
      return;
    }
    // Geseran terlalu tipis: tetap di mode ini
    if (Math.abs(e.clientX - from.x) < 20 || Math.abs(e.clientY - from.y) < 20) {
      box.style.display = 'none';
      return;
    }
    overlay.remove();
    applyFitToBox(textId, getCanvasCoords(from.x, from.y), getCanvasCoords(e.clientX, e.clientY));
  });
  overlay.addEventListener('pointercancel', () => { start = null; box.style.display = 'none'; });
}

document.getElementById('btn-fit-text').addEventListener('click', startFitMode);

// --- Deteksi Balon (flood fill) untuk Pas Balon ---
// Mengembalikan { a, b } (sudut kotak teks di koordinat halaman) atau null bila gagal
function detectBalloonBox(textId, point) {
  const found = findTextById(textId);
  if (!found) return null;
  const flat = document.createElement('canvas');
  compositeLayersToCanvas(flat, false);

  // Cukup periksa area di sekitar ketukan (penting untuk webtoon yang sangat panjang)
  const win = 1800;
  const left = Math.max(0, Math.min(state.imgWidth - win, Math.round(point.x - win / 2)));
  const top = Math.max(0, Math.min(state.imgHeight - win, Math.round(point.y - win / 2)));
  const W = Math.min(win, state.imgWidth);
  const H = Math.min(win, state.imgHeight);
  const px = Math.floor(point.x) - left;
  const py = Math.floor(point.y) - top;
  if (px < 0 || py < 0 || px >= W || py >= H) return null;
  const data = flat.getContext('2d').getImageData(left, top, W, H).data;

  const N = W * H;
  const region = new Uint8Array(N);
  const queue = new Int32Array(N);
  const seed = (py * W + px) * 4;
  const similar = (i) => Math.abs(data[i * 4] - data[seed]) + Math.abs(data[i * 4 + 1] - data[seed + 1]) + Math.abs(data[i * 4 + 2] - data[seed + 2]) <= 120;
  let head = 0;
  let tail = 0;
  let minX = px, maxX = px, minY = py, maxY = py;
  const visit = (i) => {
    if (!region[i] && similar(i)) { region[i] = 1; queue[tail++] = i; }
  };
  visit(py * W + px);
  while (head < tail) {
    const i = queue[head++];
    const x = i % W;
    const y = (i - x) / W;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    if (x > 0) visit(i - 1);
    if (x < W - 1) visit(i + 1);
    if (y > 0) visit(i - W);
    if (y < H - 1) visit(i + W);
  }

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const leaked = (minX === 0 && left > 0) || (minY === 0 && top > 0) ||
    (maxX === W - 1 && left + W < state.imgWidth) || (maxY === H - 1 && top + H < state.imgHeight) ||
    tail > state.imgWidth * state.imgHeight * 0.4;
  if (leaked || bw < 30 || bh < 30) return null;

  // Tutup lubang (sisa huruf di dalam balon): yang bisa dicapai dari luar = bukan balon
  const gw = bw + 2;
  const gh = bh + 2;
  const outside = new Uint8Array(gw * gh);
  const inRegion = (x, y) => x >= 1 && y >= 1 && x <= bw && y <= bh && region[(y - 1 + minY) * W + (x - 1 + minX)];
  const stack = [0];
  outside[0] = 1;
  while (stack.length) {
    const i = stack.pop();
    const x = i % gw;
    const y = (i - x) / gw;
    [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(([nx, ny]) => {
      if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) return;
      const n = ny * gw + nx;
      if (!outside[n] && !inRegion(nx, ny)) { outside[n] = 1; stack.push(n); }
    });
  }

  // Jarak tiap piksel balon ke garis batas
  const dist = new Float32Array(gw * gh);
  for (let i = 0; i < dist.length; i++) dist[i] = outside[i] ? 0 : 1e9;
  const relax = (x, y, dir) => {
    const i = y * gw + x;
    if (!dist[i]) return;
    dist[i] = Math.min(dist[i], dist[i - dir] + 1, dist[i - dir * gw] + 1, dist[i - dir * gw - 1] + 1.414, dist[i - dir * gw + 1] + 1.414);
  };
  for (let y = 1; y <= bh; y++) for (let x = 1; x <= bw; x++) relax(x, y, 1);
  for (let y = bh; y >= 1; y--) for (let x = bw; x >= 1; x--) relax(x, y, -1);

  // Pusat diambil dari badan utama balon, sehingga ekor balon tidak ikut menggeser
  let maxDist = 0;
  for (let i = 0; i < dist.length; i++) if (dist[i] > maxDist) maxDist = dist[i];
  let sx = 0, sy = 0, n = 0;
  for (let y = 1; y <= bh; y++) {
    for (let x = 1; x <= bw; x++) {
      if (dist[y * gw + x] > maxDist * 0.5) { sx += x; sy += y; n++; }
    }
  }
  if (!n) return null;
  const cx = Math.round(sx / n);
  const cy = Math.round(sy / n);

  // Jarak aman antara teks dan garis balon
  const gap = Math.max(4, Math.min(bw, bh) * 0.07);
  const sum = new Int32Array((gw + 1) * (gh + 1));
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      sum[(y + 1) * (gw + 1) + x + 1] = (dist[y * gw + x] <= gap ? 1 : 0) +
        sum[y * (gw + 1) + x + 1] + sum[(y + 1) * (gw + 1) + x] - sum[y * (gw + 1) + x];
    }
  }
  const clear = (hw, hh) => {
    const x0 = cx - hw, x1 = cx + hw + 1, y0 = cy - hh, y1 = cy + hh + 1;
    if (x0 < 0 || y0 < 0 || x1 > gw || y1 > gh) return false;
    return sum[y1 * (gw + 1) + x1] - sum[y0 * (gw + 1) + x1] - sum[y1 * (gw + 1) + x0] + sum[y0 * (gw + 1) + x0] === 0;
  };

  // Coba berbagai bentuk kotak, pilih yang menghasilkan huruf terbesar
  let best = null;
  for (let step = 5; step <= 20; step++) {
    const hw = Math.floor(bw * step / 40);
    if (!clear(hw, 1)) continue;
    let hh = 1;
    while (clear(hw, hh + 1)) hh++;
    const fit = chooseFit(found.item, hw * 2, hh * 2);
    if (!fit) continue;
    // Urutan pilihan: huruf terbesar (kata utuh diutamakan), lalu baris paling sedikit
    const score = fit.hyphenate ? fit.size * 0.9 : fit.size;
    measureCtx.font = `${fit.size}px ${found.item.fontFamily}`;
    const lines = getWrappedLines(measureCtx, { ...found.item, fontSize: fit.size, width: hw * 2 + 24, hyphenate: fit.hyphenate }).length;
    if (!best || score > best.score || (score === best.score && lines < best.lines)) best = { score, lines, hw, hh };
  }
  if (!best) return null;
  const ox = left + minX + cx - 1;
  const oy = top + minY + cy - 1;
  return { a: { x: ox - best.hw, y: oy - best.hh }, b: { x: ox + best.hw, y: oy + best.hh } };
}
