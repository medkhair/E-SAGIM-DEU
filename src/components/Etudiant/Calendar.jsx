import React from "react";
import NavBar from "../../layouts/NavBar";
import Footer from "../../layouts/Footer";

function getModuleName(modules, moduleId) {
  const module = modules.find((m) => m.id === moduleId);
    return module ? module.name : "Unbekannt";
}

function Calendar({ calendrier, modules }) {
  return (
    <div className="content">
        <NavBar />
        <div className="container mt-5">
            <h3 className="mb-4 text-center">Wöchentlicher Kursplan</h3>
            <div className="row">
                {calendrier.map((day, idx) => (
                <div className="col-md-4 mb-4" key={idx}>
                    <div className="card h-100">
                    <div className="card-header bg-primary text-white text-center">
                        <strong>{day.day}</strong>
                    </div>
                    <ul className="list-group list-group-flush">
                        {day.courses.length === 0 ? (
                        <li className="list-group-item text-center text-muted">
                            Keine Kurse
                        </li>
                        ) : (
                        day.courses.map((course, i) => (
                            <li className="list-group-item" key={i}>
                            <div>
                                <strong>{getModuleName(modules, course.module)}</strong>
                            </div>
                            <div>Uhrzeit: {course.heure}</div>
                            <div>Raum: {course.salle}</div>
                            </li>
                        ))
                        )}
                    </ul>
                    </div>
                </div>
                ))}
            </div>
        </div>
        <Footer />
    </div>
  );
}

export default Calendar;