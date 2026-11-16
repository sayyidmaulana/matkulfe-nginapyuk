import type { TabId } from "../types";

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "beranda", label: "Beranda", icon: "⌂" },
  { id: "pesan", label: "Pesan", icon: "✉" },
  { id: "akun", label: "Akun", icon: "☺" },
];

interface TabBarProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

/** Komponen 5: Tab bar navigasi bawah (footer) dengan penanda halaman aktif. */
export default function TabBar({ active, onChange }: TabBarProps) {
  return (
    <footer className="tabbar">
      <nav aria-label="Navigasi utama">
        <ul className="tabbar__list">
          {TABS.map((tab) => (
            <li key={tab.id}>
              <button
                type="button"
                className={`tabbar__item${tab.id === active ? " tabbar__item--active" : ""}`}
                aria-current={tab.id === active ? "page" : undefined}
                onClick={() => onChange(tab.id)}
              >
                <span className="tabbar__icon" aria-hidden="true">{tab.icon}</span>
                <span className="tabbar__label">{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
