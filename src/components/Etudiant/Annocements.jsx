import React from "react";
import NavBar from "../../layouts/NavBar";
import Footer from "../../layouts/Footer";
import { users } from "../../services/data";

function Annocements({ annoncements }) {
  // Jedem Ankündigungseintrag den vollständigen Autor zuordnen
  const getAuthor = (authorId) => {
    const entry = users.find((u) => u.id === authorId);
    return entry ? entry.user : null;
  };

  // Ankündigungen vom neuesten zum ältesten sortieren
  const sorted = [...annoncements]
    .map((a) => ({
      ...a,
      authorObj: getAuthor(a.author),
    }))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="content">
      <NavBar />
      <div className="container mt-5">
        <h3 className="mb-4 text-center">Ankündigungen</h3>
        <div className="row justify-content-center">
          <div className="col-md-8">
            {sorted.map((a) => (
              <div className="card mb-3" key={a.id}>
                <div className="card-body">
                  <p className="card-text">{a.message}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      {a.authorObj
                        ? (a.authorObj.role === "admin"
                            ? "Admin"
                            : a.authorObj.role === "prof"
                            ? "Prof"
                             : "Student"
                          ) +
                          " : " +
                          (a.authorObj.nom || a.authorObj.name)
                        : "Autor unbekannt"}
                    </small>
                    <small className="text-muted">{a.date}</small>
                  </div>
                </div>
              </div>
            ))}
            {sorted.length === 0 && (
              <div className="alert alert-info text-center">
                Derzeit keine Ankündigungen.
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Annocements;