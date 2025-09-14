import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ROLES = [
  { key: "etudiant", label: "Etudiant", path: "/etudiant/login" },
  { key: "prof", label: "Prof", path: "/prof/login" },
  { key: "admin", label: "Admin", path: "/admin/login" },
];

function getActiveRole(pathname) {
  const p = pathname.toLowerCase();
  if (p.startsWith("/prof")) return "prof";
  if (p.startsWith("/admin")) return "admin";
  return "etudiant";
}

export default function Profiles() {
  const location = useLocation();
  const navigate = useNavigate();

  const active = getActiveRole(location.pathname);

  const onSelect = (role) => {
    const config = ROLES.find((r) => r.key === role);
    if (!config) return;
    if (location.pathname !== config.path) {
      navigate(config.path);
    }
  };

  return (
    <div className="profiles-switcher" aria-label="Choisir le profil de connexion">
      <div className="profiles-segment">
        {ROLES.map((r) => (
          <button
            key={r.key}
            type="button"
            className={`profiles-btn ${active === r.key ? "active" : ""}`}
            aria-pressed={active === r.key}
            onClick={() => onSelect(r.key)}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}