/**
 * @file TopNav.jsx
 * Centered pill navigation tab bar.
 */

import { useState } from "react";
import clsx from "clsx";

const TABS = ["Overview", "Analytics", "Reports", "Settings"];

/**
 * @param {Object} props
 * @param {string} [props.defaultTab="Overview"]
 * @param {(tab: string) => void} [props.onChange]
 * @param {string} [props.className]
 */
export default function TopNav({ defaultTab = "Overview", onChange, className }) {
  const [active, setActive] = useState(defaultTab);

  const handleSelect = (tab) => {
    setActive(tab);
    onChange?.(tab);
  };

  return (
    <nav
      role="tablist"
      aria-label="Dashboard sections"
      className={clsx(
        "inline-flex items-center gap-1 rounded-full bg-black/30 p-1 border border-white/5 backdrop-blur-sm",
        className
      )}
    >
      {TABS.map((tab) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => handleSelect(tab)}
            className={clsx(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
              isActive
                ? "bg-white/10 text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground/90"
            )}
          >
            {tab}
          </button>
        );
      })}
    </nav>
  );
}
