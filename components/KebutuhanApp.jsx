"use client";

import { useState, useEffect, useMemo } from "react";
import Icon from "./Icons";
import { DEFAULT_CATEGORIES, getDefaultHpl, formatRp, formatDateID, daysUntil } from "@/lib/data";

// ─── Tiny haptic-ish ripple ─────────────────────────────────
function pulse(el) {
  if (!el) return;
  el.animate(
    [{ transform: "scale(1)" }, { transform: "scale(0.96)" }, { transform: "scale(1)" }],
    { duration: 180, easing: "ease-out" }
  );
}

// ─── Sync indicator tied to real API calls ──────────────────
function useSync() {
  const [state, setState] = useState("synced");
  const ping = (apiPromise) => {
    setState("syncing");
    apiPromise
      .then(() => setState("synced"))
      .catch(() => setState("error"));
  };
  return [state, ping];
}

// ─── Currency input helper ──────────────────────────────────
function RpInput({ value, onChange, placeholder }) {
  const fmt = (v) => v ? "Rp" + Number(v).toLocaleString("id-ID") : "";
  return (
    <input
      type="text"
      value={fmt(value)}
      placeholder={placeholder || "Rp0"}
      onChange={(e) => {
        const n = parseInt(e.target.value.replace(/[^0-9]/g, ""), 10) || 0;
        onChange(n);
      }}
      className="kn-input"
    />
  );
}

// ─── Item Form Modal ────────────────────────────────────────
function ItemModal({ open, onClose, onSave, initial, categoryName, categoryTint }) {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(0);
  const [note, setNote] = useState("");
  const [link, setLink] = useState("");

  useEffect(() => {
    if (open) {
      setName(initial?.name || "");
      setBrand(initial?.brand || "");
      setQty(initial?.qty || 1);
      setPrice(initial?.price || 0);
      setNote(initial?.note || "");
      setLink(initial?.link || "");
    }
  }, [open, initial]);

  if (!open) return null;
  const isEdit = !!initial;
  const total = qty * price;

  return (
    <div className="kn-modal-backdrop" onClick={onClose}>
      <div className="kn-modal" onClick={(e) => e.stopPropagation()}>
        <div className="kn-modal-handle" />
        <div className="kn-modal-head">
          <div>
            <div className="kn-modal-eyebrow" style={{ color: categoryTint }}>{categoryName}</div>
            <div className="kn-modal-title">{isEdit ? "Edit item" : "Tambah item"}</div>
          </div>
          <button className="kn-icon-btn" onClick={onClose} aria-label="tutup">
            <Icon name="x" size={20} tint="#5b4a40" />
          </button>
        </div>

        <div className="kn-form">
          <label className="kn-field">
            <span>Nama barang</span>
            <input className="kn-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Handuk bayi" autoFocus />
          </label>
          <label className="kn-field">
            <span>Merk</span>
            <input className="kn-input" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Opsional" />
          </label>
          <div className="kn-row2">
            <label className="kn-field">
              <span>Jumlah</span>
              <div className="kn-stepper">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="kurangi">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="tambah">+</button>
              </div>
            </label>
            <label className="kn-field">
              <span>Harga satuan</span>
              <RpInput value={price} onChange={setPrice} />
            </label>
          </div>
          <label className="kn-field">
            <span>Catatan</span>
            <input className="kn-input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Opsional, mis: 'isi 20 pcs'" />
          </label>
          <label className="kn-field">
            <span>Link marketplace</span>
            <div className="kn-input-with-icon">
              <Icon name="cart" size={16} tint="#9a8b80" />
              <input className="kn-input kn-input-flush" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://shopee.co.id/…" type="url" />
            </div>
          </label>

          <div className="kn-total-preview" style={{ background: categoryTint + "20", borderColor: categoryTint + "55" }}>
            <span>Total</span>
            <strong>{formatRp(total)}</strong>
          </div>
        </div>

        <div className="kn-modal-actions">
          <button className="kn-btn kn-btn-ghost" onClick={onClose}>Batal</button>
          <button
            className="kn-btn kn-btn-primary"
            disabled={!name.trim() || price <= 0}
            onClick={() => onSave({ name: name.trim(), brand: brand.trim() || "—", qty, price, note: note.trim(), link: link.trim() })}
          >
            <Icon name="check" size={18} tint="#fff" />
            {isEdit ? "Simpan perubahan" : "Tambah ke list"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Confirm delete ─────────────────────────────────────────
function ConfirmModal({ open, onClose, onConfirm, itemName }) {
  if (!open) return null;
  return (
    <div className="kn-modal-backdrop" onClick={onClose}>
      <div className="kn-modal kn-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="kn-confirm-icon">
          <Icon name="trash" size={28} tint="#D9858A" soft="rgba(217,133,138,0.18)" />
        </div>
        <div className="kn-confirm-title">Hapus item ini?</div>
        <div className="kn-confirm-sub">"{itemName}" akan dihapus permanen dari list.</div>
        <div className="kn-modal-actions">
          <button className="kn-btn kn-btn-ghost" onClick={onClose}>Batal</button>
          <button className="kn-btn kn-btn-danger" onClick={onConfirm}>Hapus</button>
        </div>
      </div>
    </div>
  );
}

// ─── Confirm delete category ─────────────────────────────────
function ConfirmCategoryModal({ open, onClose, onConfirm, catName, itemCount }) {
  if (!open) return null;
  return (
    <div className="kn-modal-backdrop" onClick={onClose}>
      <div className="kn-modal kn-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="kn-confirm-icon">
          <Icon name="trash" size={28} tint="#D9858A" soft="rgba(217,133,138,0.18)" />
        </div>
        <div className="kn-confirm-title">Hapus kategori?</div>
        <div className="kn-confirm-sub">
          "{catName}"{itemCount > 0 ? ` beserta ${itemCount} item di dalamnya` : ""} akan dihapus permanen.
        </div>
        <div className="kn-modal-actions">
          <button className="kn-btn kn-btn-ghost" onClick={onClose}>Batal</button>
          <button className="kn-btn kn-btn-danger" onClick={onConfirm}>Hapus</button>
        </div>
      </div>
    </div>
  );
}

// ─── Category create modal ───────────────────────────────────
const CAT_ICONS = ["star", "moon", "heart", "bag", "basket", "bottle", "kit", "shirt", "soap", "bath", "diaper", "drawer", "carrier", "pad", "towel", "calendar", "spark", "brush", "blanket", "mat"];
const CAT_TINTS = ["#E8B4A0", "#D4A574", "#A3C4BC", "#D9858A", "#9BAFD9", "#C8B6E0", "#88B8B4", "#B8A88A", "#8FA68E", "#F0C8B0", "#A8C5DA", "#D4B896"];

function CategoryModal({ open, onClose, onSave }) {
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [icon, setIcon] = useState("star");
  const [tint, setTint] = useState("#C8B6E0");

  useEffect(() => {
    if (open) { setName(""); setTagline(""); setIcon("star"); setTint("#C8B6E0"); }
  }, [open]);

  if (!open) return null;

  return (
    <div className="kn-modal-backdrop" onClick={onClose}>
      <div className="kn-modal" onClick={(e) => e.stopPropagation()}>
        <div className="kn-modal-handle" />
        <div className="kn-modal-head">
          <div>
            <div className="kn-modal-eyebrow" style={{ color: tint }}>Kategori baru</div>
            <div className="kn-modal-title">Tambah kategori</div>
          </div>
          <button className="kn-icon-btn" onClick={onClose} aria-label="tutup">
            <Icon name="x" size={20} tint="#5b4a40" />
          </button>
        </div>

        <div className="kn-form">
          <label className="kn-field">
            <span>Nama kategori</span>
            <input className="kn-input" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Mainan Edukasi" autoFocus />
          </label>
          <label className="kn-field">
            <span>Deskripsi singkat <span style={{ fontWeight: 400, opacity: 0.6 }}>(opsional)</span></span>
            <input className="kn-input" value={tagline} onChange={(e) => setTagline(e.target.value)}
              placeholder="Contoh: stimulasi tumbuh kembang" />
          </label>

          <div className="kn-field">
            <span>Warna</span>
            <div className="kn-color-grid">
              {CAT_TINTS.map((t) => (
                <button key={t} className={"kn-color-swatch" + (tint === t ? " selected" : "")}
                  style={{ background: t, boxShadow: tint === t ? `0 0 0 2px #fff, 0 0 0 4px ${t}` : "none" }}
                  onClick={() => setTint(t)} aria-label={t} />
              ))}
            </div>
          </div>

          <div className="kn-field">
            <span>Ikon</span>
            <div className="kn-icon-grid">
              {CAT_ICONS.map((ic) => (
                <button key={ic} className={"kn-icon-pick" + (icon === ic ? " selected" : "")}
                  style={icon === ic ? { background: tint + "33", borderColor: tint } : {}}
                  onClick={() => setIcon(ic)}>
                  <Icon name={ic} size={22} tint={icon === ic ? tint : "#9a8b80"} />
                </button>
              ))}
            </div>
          </div>

          <div className="kn-total-preview" style={{ background: tint + "20", borderColor: tint + "55" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: tint + "33",
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={icon} size={22} tint={tint} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>{name || "Nama kategori"}</div>
                {tagline && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 1 }}>{tagline}</div>}
              </div>
            </div>
          </div>
        </div>

        <div className="kn-modal-actions">
          <button className="kn-btn kn-btn-ghost" onClick={onClose}>Batal</button>
          <button className="kn-btn kn-btn-primary" disabled={!name.trim()}
            onClick={() => onSave({ name: name.trim(), tagline: tagline.trim(), icon, tint })}>
            <Icon name="check" size={18} tint="#fff" />
            Buat kategori
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Item row ───────────────────────────────────────────────
function ItemRow({ item, tint, onEdit, onDelete, onToggleBought }) {
  const [open, setOpen] = useState(false);
  const total = item.qty * item.price;
  const bought = !!item.bought;

  return (
    <div className={"kn-item " + (open ? "kn-item-open " : "") + (bought ? "kn-item-bought" : "")}>
      <div className="kn-item-main">
        <button
          className={"kn-check " + (bought ? "kn-check-on" : "")}
          style={bought ? { background: tint, borderColor: tint } : {}}
          onClick={(e) => { e.stopPropagation(); pulse(e.currentTarget); onToggleBought(); }}
          aria-label={bought ? "tandai belum dibeli" : "tandai sudah dibeli"}
        >
          {bought && (
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M3 7l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        <button className="kn-item-row" onClick={(e) => { pulse(e.currentTarget); setOpen(!open); }}>
          <div className="kn-item-icon" style={{ background: tint + "22", color: tint }}>
            <Icon name={item.icon} size={22} tint={tint} soft={tint + "33"} />
          </div>
          <div className="kn-item-body">
            <div className="kn-item-name">{item.name}</div>
            <div className="kn-item-meta">
              {item.brand !== "—" && <span>{item.brand}</span>}
              {item.brand !== "—" && <span className="kn-dot">·</span>}
              <span>{item.qty}×</span>
              {item.note && <><span className="kn-dot">·</span><span className="kn-item-note">{item.note}</span></>}
            </div>
          </div>
          <div className="kn-item-price">
            <div className="kn-item-total">{formatRp(total)}</div>
            {item.qty > 1 && <div className="kn-item-unit">@{formatRp(item.price)}</div>}
          </div>
        </button>
      </div>

      <div className="kn-item-actions">
        {item.link ? (
          <a className="kn-action kn-action-link" href={item.link} target="_blank" rel="noopener noreferrer"
            style={{ background: tint, color: "#fff" }} onClick={() => setOpen(false)}>
            <Icon name="cart" size={16} tint="#fff" />
            <span>Beli</span>
          </a>
        ) : (
          <button className="kn-action kn-action-edit kn-action-nolink" onClick={() => { setOpen(false); onEdit(); }}>
            <Icon name="cart" size={16} tint="#9a8b80" />
            <span>+ Link</span>
          </button>
        )}
        <button className="kn-action kn-action-edit" onClick={() => { setOpen(false); onEdit(); }}>
          <Icon name="edit" size={16} tint="#5b4a40" />
          <span>Edit</span>
        </button>
        <button className="kn-action kn-action-delete" onClick={() => { setOpen(false); onDelete(); }}>
          <Icon name="trash" size={16} tint="#fff" />
        </button>
      </div>
    </div>
  );
}

// ─── Category accordion ─────────────────────────────────────
function CategorySection({ cat, expanded, onToggle, onAdd, onEdit, onDelete, onToggleBought, onDeleteCategory }) {
  const total = cat.items.reduce((a, i) => a + i.qty * i.price, 0);
  const count = cat.items.length;
  const done = cat.items.filter(i => i.bought).length;
  const pct = count ? done / count : 0;

  return (
    <div className="kn-cat" style={{ "--tint": cat.tint }}>
      <button className="kn-cat-head" onClick={onToggle}>
        <div className="kn-cat-icon" style={{ background: cat.tint + "1f" }}>
          <Icon name={cat.icon} size={26} tint={cat.tint} soft={cat.tint + "33"} />
        </div>
        <div className="kn-cat-info">
          <div className="kn-cat-name">{cat.name}</div>
          <div className="kn-cat-meta">
            <span>{done}/{count} terbeli</span>
            <span className="kn-dot">·</span>
            <span>{formatRp(total)}</span>
          </div>
          <div className="kn-cat-progress">
            <div className="kn-cat-progress-fill" style={{ width: (pct * 100) + "%", background: cat.tint }} />
          </div>
        </div>
        {cat.userCreated ? (
          <button className="kn-cat-del-btn" aria-label="hapus kategori"
            onClick={(e) => { e.stopPropagation(); onDeleteCategory(); }}>
            <Icon name="trash" size={16} tint="#D9858A" />
          </button>
        ) : (
          <div className={"kn-cat-chev " + (expanded ? "open" : "")}>
            <Icon name="chevron" size={18} tint="#9a8b80" />
          </div>
        )}
        {cat.userCreated && (
          <div className={"kn-cat-chev " + (expanded ? "open" : "")}>
            <Icon name="chevron" size={18} tint="#9a8b80" />
          </div>
        )}
      </button>

      <div className={"kn-cat-body " + (expanded ? "open" : "")}>
        <div className="kn-cat-inner">
          {cat.items.map((it) => (
            <ItemRow key={it.id} item={it} tint={cat.tint}
              onEdit={() => onEdit(it)}
              onDelete={() => onDelete(it)}
              onToggleBought={() => onToggleBought(it)}
            />
          ))}
          <button className="kn-add-inline" onClick={onAdd}>
            <Icon name="plus" size={16} tint={cat.tint} />
            <span>Tambah item ke {cat.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Toast ──────────────────────────────────────────────────
function Toast({ msg, kind }) {
  if (!msg) return null;
  return (
    <div className={"kn-toast kn-toast-" + (kind || "ok")}>
      <Icon name={kind === "del" ? "trash" : "check"} size={16} tint="#fff" />
      <span>{msg}</span>
    </div>
  );
}

// ─── Sparkline ──────────────────────────────────────────────
function SparkChart({ data }) {
  const totals = data.map(c => c.items.reduce((a, i) => a + i.qty * i.price, 0));
  const max = Math.max(...totals, 1);
  return (
    <div className="kn-spark">
      {data.map((c, i) => (
        <div key={c.id} className="kn-spark-bar"
          style={{ height: 6 + (totals[i] / max) * 38, background: c.tint }}
          title={c.name} />
      ))}
    </div>
  );
}

// ─── Floating Add Button ────────────────────────────────────
function FloatingAdd({ categories, onPick, onAddCategory }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="kn-fab-wrap">
      {open && (
        <div className="kn-fab-sheet-bg" onClick={() => setOpen(false)}>
          <div className="kn-fab-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="kn-modal-handle" />
            <div className="kn-fab-sheet-title">Tambah ke kategori</div>
            <div className="kn-fab-grid">
              {categories.map(c => (
                <button key={c.id} className="kn-fab-tile"
                  onClick={() => { setOpen(false); onPick(c.id); }}>
                  <div className="kn-fab-tile-icon" style={{ background: c.tint + "22" }}>
                    <Icon name={c.icon} size={22} tint={c.tint} soft={c.tint + "33"} />
                  </div>
                  <div className="kn-fab-tile-label">{c.name}</div>
                </button>
              ))}
            </div>
            <button className="kn-add-cat-btn" onClick={() => { setOpen(false); onAddCategory(); }}>
              <Icon name="plus" size={16} tint="#C97B5C" />
              <span>Buat kategori baru</span>
            </button>
          </div>
        </div>
      )}
      <button className="kn-fab" onClick={() => setOpen(true)} aria-label="tambah">
        <Icon name="plus" size={26} tint="#fff" />
      </button>
    </div>
  );
}

// ─── HPL Ring ───────────────────────────────────────────────
function BellyRing({ pct, week }) {
  const size = 78, r = 32, c = 2 * Math.PI * r;
  return (
    <div className="kn-belly-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="kn-belly-ring">
        <circle cx={size / 2} cy={size / 2} r={r} fill="#fff" stroke="rgba(201,123,92,0.12)" strokeWidth="5" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#hpl-grad)"
          strokeWidth="5" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(.2,.8,.2,1)" }} />
        <defs>
          <linearGradient id="hpl-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8B4A0" />
            <stop offset="100%" stopColor="#C97B5C" />
          </linearGradient>
        </defs>
      </svg>
      <div className="kn-belly-inner">
        <div className="kn-belly-week">{week}</div>
        <div className="kn-belly-label">minggu</div>
      </div>
    </div>
  );
}

// ─── HPL Card ───────────────────────────────────────────────
function HPLCard({ hpl, daysLeft, onEdit }) {
  const safe = daysLeft == null ? 0 : daysLeft;
  const weeks = Math.floor(Math.abs(safe) / 7);
  const remDays = Math.abs(safe) % 7;
  const isPast = safe < 0;
  const isToday = safe === 0;
  const elapsed = Math.max(0, Math.min(280, 280 - safe));
  const week = Math.max(0, Math.min(40, Math.floor(elapsed / 7)));

  return (
    <button className="kn-hpl-card" onClick={onEdit}>
      <div className="kn-hpl-glow" />
      <div className="kn-hpl-content">
        <div className="kn-hpl-left">
          <div className="kn-hpl-eyebrow">
            <Icon name="heart" size={12} tint="#C97B5C" soft="rgba(201,123,92,0.25)" />
            <span>Hari Perkiraan Lahir</span>
          </div>
          <div className="kn-hpl-big">
            {isToday ? (
              <span className="kn-hpl-today">Hari ini! 🌸</span>
            ) : isPast ? (
              <><span className="kn-hpl-num">{Math.abs(safe)}</span><span className="kn-hpl-unit">hari yang lalu</span></>
            ) : (
              <><span className="kn-hpl-num">{safe}</span><span className="kn-hpl-unit">hari lagi</span></>
            )}
          </div>
          <div className="kn-hpl-meta">
            <span>{formatDateID(hpl, true)}</span>
            {!isPast && !isToday && (weeks > 0 || remDays > 0) && (
              <><span className="kn-dot">·</span>
                <span>{weeks > 0 && `${weeks} mgg`}{weeks > 0 && remDays > 0 && " "}{remDays > 0 && `${remDays} hr`}</span>
              </>
            )}
          </div>
        </div>
        <BellyRing pct={elapsed / 280} week={week} />
      </div>
    </button>
  );
}

// ─── HPL Editor Modal ───────────────────────────────────────
function HPLModal({ open, value, onClose, onSave }) {
  const [val, setVal] = useState(value);
  useEffect(() => { if (open) setVal(value); }, [open, value]);
  if (!open) return null;
  const days = daysUntil(val);
  return (
    <div className="kn-modal-backdrop" onClick={onClose}>
      <div className="kn-modal kn-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="kn-confirm-icon">
          <Icon name="calendar" size={28} tint="#C97B5C" soft="rgba(201,123,92,0.18)" />
        </div>
        <div className="kn-confirm-title">Tanggal HPL</div>
        <div className="kn-confirm-sub">Atur Hari Perkiraan Lahir agar countdown akurat.</div>
        <div className="kn-form" style={{ marginTop: 16 }}>
          <label className="kn-field">
            <span>Tanggal</span>
            <input className="kn-input" type="date" value={val} onChange={(e) => setVal(e.target.value)} />
          </label>
          {val && (
            <div className="kn-total-preview" style={{ background: "rgba(201,123,92,0.10)", borderColor: "rgba(201,123,92,0.4)" }}>
              <span>{formatDateID(val, true)}</span>
              <strong>{days > 0 ? `${days} hari lagi` : days === 0 ? "Hari ini" : `${Math.abs(days)} hari lalu`}</strong>
            </div>
          )}
        </div>
        <div className="kn-modal-actions">
          <button className="kn-btn kn-btn-ghost" onClick={onClose}>Batal</button>
          <button className="kn-btn kn-btn-primary" onClick={() => onSave(val)} disabled={!val}>
            <Icon name="check" size={18} tint="#fff" />
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_CAT_IDS = new Set(DEFAULT_CATEGORIES.map((c) => c.id));

// ─── Main App ───────────────────────────────────────────────
export default function KebutuhanApp() {
  const [data, setData] = useState(() => JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)));
  const [hpl, setHpl] = useState(getDefaultHpl);
  const [loading, setLoading] = useState(true);
  const [hplEditOpen, setHplEditOpen] = useState(false);
  const [expanded, setExpanded] = useState(() => new Set(["ibu", "menyusui"]));
  const [search, setSearch] = useState("");
  const [filterMode, setFilterMode] = useState("all");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [catConfirm, setCatConfirm] = useState(null);
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [syncState, ping] = useSync();

  // ── Initial load from DB ──────────────────────────────────
  useEffect(() => {
    Promise.all([
      fetch("/api/items").then(r => r.json()),
      fetch("/api/hpl").then(r => r.json()),
    ]).then(([cats, { hpl: savedHpl }]) => {
      if (Array.isArray(cats)) setData(cats);
      if (savedHpl) setHpl(savedHpl);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // ── Derived totals ────────────────────────────────────────
  const grandTotal = useMemo(() => data.reduce((a, c) => a + c.items.reduce((s, i) => s + i.qty * i.price, 0), 0), [data]);
  const boughtTotal = useMemo(() => data.reduce((a, c) => a + c.items.filter(i => i.bought).reduce((s, i) => s + i.qty * i.price, 0), 0), [data]);
  const itemCount = useMemo(() => data.reduce((a, c) => a + c.items.length, 0), [data]);
  const boughtCount = useMemo(() => data.reduce((a, c) => a + c.items.filter(i => i.bought).length, 0), [data]);
  const progressPct = itemCount ? boughtCount / itemCount : 0;
  const daysLeft = daysUntil(hpl);

  // ── Filter ────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.map(c => {
      let items = c.items;
      if (q) items = items.filter(i => i.name.toLowerCase().includes(q) || i.brand.toLowerCase().includes(q) || c.name.toLowerCase().includes(q));
      if (filterMode === "todo") items = items.filter(i => !i.bought);
      if (filterMode === "done") items = items.filter(i => i.bought);
      return { ...c, items };
    }).filter(c => c.items.length > 0);
  }, [data, search, filterMode]);

  const effectiveExpanded = (search.trim() || filterMode !== "all") ? new Set(filtered.map(c => c.id)) : expanded;

  const showToast = (msg, kind) => { setToast({ msg, kind }); setTimeout(() => setToast(null), 1900); };
  const toggleCat = (id) => { const next = new Set(expanded); next.has(id) ? next.delete(id) : next.add(id); setExpanded(next); };

  // ── Mutations (optimistic + API) ──────────────────────────
  const handleSave = (vals) => {
    const { catId, item } = modal;
    setModal(null);

    if (item) {
      // Edit existing
      setData(prev => prev.map(c =>
        c.id !== catId ? c : { ...c, items: c.items.map(i => i.id === item.id ? { ...i, ...vals } : i) }
      ));
      ping(fetch(`/api/items/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vals),
      }).then(r => { if (!r.ok) throw new Error(); }));
      showToast("Item diperbarui", "ok");
    } else {
      // Add new — get the temp ID from API response then replace in state
      const tempId = "tmp" + Date.now();
      const cat = data.find(c => c.id === catId);
      const newItem = { id: tempId, icon: cat?.icon === "wash" ? "soap" : (cat?.icon || "star"), bought: false, ...vals };
      setData(prev => prev.map(c => c.id !== catId ? c : { ...c, items: [...c.items, newItem] }));

      ping(
        fetch("/api/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ catId, ...vals, icon: newItem.icon }),
        }).then(r => r.json()).then(created => {
          setData(prev => prev.map(c =>
            c.id !== catId ? c : { ...c, items: c.items.map(i => i.id === tempId ? { ...i, id: created.id } : i) }
          ));
        })
      );
      showToast("Item ditambahkan", "ok");
    }
  };

  const handleToggleBought = (catId, item) => {
    const next = !item.bought;
    setData(prev => prev.map(c =>
      c.id !== catId ? c : { ...c, items: c.items.map(i => i.id === item.id ? { ...i, bought: next } : i) }
    ));
    ping(fetch(`/api/items/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bought: next }),
    }).then(r => { if (!r.ok) throw new Error(); }));
    if (next) showToast("Sudah terbeli ✓", "ok");
  };

  const handleDelete = () => {
    const { catId, item } = confirm;
    setData(prev => prev.map(c => c.id !== catId ? c : { ...c, items: c.items.filter(i => i.id !== item.id) }));
    setConfirm(null);
    ping(fetch(`/api/items/${item.id}`, { method: "DELETE" }).then(r => { if (!r.ok) throw new Error(); }));
    showToast("Item dihapus", "del");
  };

  const handleHplSave = (v) => {
    setHpl(v);
    setHplEditOpen(false);
    ping(fetch("/api/hpl", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hpl: v }),
    }).then(r => { if (!r.ok) throw new Error(); }));
    showToast("Tanggal HPL diperbarui", "ok");
  };

  const handleAddCategory = (vals) => {
    setCatModalOpen(false);
    const tempId = "tmp_cat_" + Date.now();
    const newCat = { id: tempId, ...vals, items: [], userCreated: true };
    setData((prev) => [...prev, newCat]);
    setExpanded((prev) => new Set([...prev, tempId]));

    ping(
      fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vals),
      })
        .then((r) => r.json())
        .then((created) => {
          setData((prev) =>
            prev.map((c) => (c.id === tempId ? { ...c, id: created.id } : c))
          );
          setExpanded((prev) => {
            const next = new Set(prev);
            next.delete(tempId);
            next.add(created.id);
            return next;
          });
        })
    );
    showToast("Kategori ditambahkan", "ok");
  };

  const handleDeleteCategory = () => {
    const { cat } = catConfirm;
    setData((prev) => prev.filter((c) => c.id !== cat.id));
    setCatConfirm(null);
    ping(
      fetch(`/api/categories/${cat.id}`, { method: "DELETE" }).then((r) => {
        if (!r.ok) throw new Error();
      })
    );
    showToast("Kategori dihapus", "del");
  };

  const resetData = () => {
    if (confirm || modal) return;
    if (window.confirm("Reset ke data default dari spreadsheet?")) {
      ping(
        fetch("/api/reset", { method: "POST" })
          .then(r => r.json())
          .then(() => fetch("/api/items").then(r => r.json()))
          .then(cats => { if (Array.isArray(cats)) setData(cats); })
      );
      showToast("Direset ke default", "ok");
    }
  };

  const activeCat = modal ? data.find(c => c.id === modal.catId) : null;

  return (
    <div className="kn-root">
      <div className="kn-app">
        {/* ── Header ── */}
        <div className="kn-header">
          <div className="kn-header-top">
            <div>
              <div className="kn-eyebrow">
                <span className="kn-baby-mark">
                  <svg width="14" height="14" viewBox="0 0 28 28">
                    <circle cx="14" cy="14" r="9" fill="#fff" stroke="#C97B5C" strokeWidth="1.4" />
                    <circle cx="11" cy="13" r="0.9" fill="#C97B5C" />
                    <circle cx="17" cy="13" r="0.9" fill="#C97B5C" />
                    <path d="M11 17c1 1 5 1 6 0" stroke="#C97B5C" strokeWidth="1.4" strokeLinecap="round" fill="none" />
                  </svg>
                </span>
                checklist newborn
              </div>
              <h1 className="kn-title">Halo, istriku Karima <span className="kn-wave">❤️</span></h1>
              <div className="kn-subtitle">dari suami untuk istri dan dede tersayang</div>
            </div>
          </div>

          <HPLCard hpl={hpl} daysLeft={daysLeft} onEdit={() => setHplEditOpen(true)} />

          <div className="kn-summary-card">
            <div className="kn-summary-row">
              <div className="kn-summary-block">
                <div className="kn-summary-label">Total estimasi</div>
                <div className="kn-summary-amount">{formatRp(grandTotal)}</div>
                <div className="kn-summary-bought">
                  <Icon name="tick" size={14} tint="#8FA68E" soft="rgba(143,166,142,0.18)" />
                  <span>Sudah dibeli {formatRp(boughtTotal)}</span>
                </div>
              </div>
              <SparkChart data={data} />
            </div>

            <div className="kn-progress-wrap">
              <div className="kn-progress-track">
                <div className="kn-progress-fill" style={{ width: (progressPct * 100) + "%" }} />
              </div>
              <div className="kn-progress-text">
                <strong>{boughtCount}</strong> dari <strong>{itemCount}</strong> item ({Math.round(progressPct * 100)}%)
              </div>
            </div>

            <div className="kn-summary-foot">
              <div className="kn-summary-stat"><strong>{data.length}</strong> kategori</div>
              <div className="kn-summary-sync">
                <span className={"kn-sync-dot kn-sync-" + syncState} />
                <span>
                  {loading && "Memuat…"}
                  {!loading && syncState === "synced" && "Tersimpan di Neon"}
                  {!loading && syncState === "syncing" && "Menyimpan…"}
                  {!loading && syncState === "error" && "Gagal sync"}
                </span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="kn-search">
            <Icon name="search" size={18} tint="#9a8b80" />
            <input placeholder="Cari barang, merk, atau kategori…" value={search} onChange={(e) => setSearch(e.target.value)} />
            {search && <button onClick={() => setSearch("")} aria-label="hapus"><Icon name="x" size={16} tint="#9a8b80" /></button>}
          </div>

          {/* Filter tabs */}
          <div className="kn-filter-tabs">
            <button className={"kn-filter-tab " + (filterMode === "all" ? "active" : "")} onClick={() => setFilterMode("all")}>Semua <span>{itemCount}</span></button>
            <button className={"kn-filter-tab " + (filterMode === "todo" ? "active" : "")} onClick={() => setFilterMode("todo")}>Belum dibeli <span>{itemCount - boughtCount}</span></button>
            <button className={"kn-filter-tab " + (filterMode === "done" ? "active" : "")} onClick={() => setFilterMode("done")}>Terbeli <span>{boughtCount}</span></button>
          </div>
        </div>

        {/* ── Category list ── */}
        <div className="kn-list">
          {loading ? (
            <div className="kn-empty">
              <div className="kn-empty-art" style={{ animation: "syncing-pulse 1s ease-in-out infinite" }}>
                <Icon name="spark" size={36} tint="#C97B5C" soft="#F4D4C8" />
              </div>
              <div className="kn-empty-title">Memuat data…</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="kn-empty">
              <div className="kn-empty-art"><Icon name="search" size={36} tint="#C97B5C" soft="#F4D4C8" /></div>
              <div className="kn-empty-title">Tidak ada yang cocok</div>
              <div className="kn-empty-sub">Coba kata kunci lain</div>
            </div>
          ) : filtered.map((cat) => (
            <CategorySection key={cat.id} cat={cat}
              expanded={effectiveExpanded.has(cat.id)}
              onToggle={() => toggleCat(cat.id)}
              onAdd={() => setModal({ catId: cat.id })}
              onEdit={(item) => setModal({ catId: cat.id, item })}
              onDelete={(item) => setConfirm({ catId: cat.id, item })}
              onToggleBought={(item) => handleToggleBought(cat.id, item)}
              onDeleteCategory={() => setCatConfirm({ cat })}
            />
          ))}

          {!loading && (
            <button className="kn-reset" onClick={resetData}>
              <Icon name="spark" size={14} tint="#9a8b80" />
              <span>Kembalikan ke data spreadsheet</span>
            </button>
          )}

          <div className="kn-foot-sig">dibuat dengan ♡ untuk si kecil</div>
        </div>
      </div>

      {/* FAB — fixed inside .kn-root because of translateZ(0) */}
      <FloatingAdd categories={data} onPick={(catId) => setModal({ catId })}
        onAddCategory={() => setCatModalOpen(true)} />

      {/* Modals & Toast */}
      <ItemModal open={!!modal} initial={modal?.item}
        categoryName={activeCat?.name} categoryTint={activeCat?.tint}
        onClose={() => setModal(null)} onSave={handleSave} />
      <ConfirmModal open={!!confirm} itemName={confirm?.item.name}
        onClose={() => setConfirm(null)} onConfirm={handleDelete} />
      <ConfirmCategoryModal open={!!catConfirm} catName={catConfirm?.cat.name}
        itemCount={catConfirm?.cat.items.length ?? 0}
        onClose={() => setCatConfirm(null)} onConfirm={handleDeleteCategory} />
      <CategoryModal open={catModalOpen} onClose={() => setCatModalOpen(false)} onSave={handleAddCategory} />
      <Toast msg={toast?.msg} kind={toast?.kind} />
      <HPLModal open={hplEditOpen} value={hpl}
        onClose={() => setHplEditOpen(false)} onSave={handleHplSave} />
    </div>
  );
}
