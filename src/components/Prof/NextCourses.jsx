
function NextCourses({  }) {
  return (
    <div className="col-md-6">
        <div className="bg-light rounded p-4 h-100">
            <h5 className="mb-3">Nächster Kurs</h5>
            <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                    Algorithmik
                    <span className="badge bg-primary rounded-pill">09:00</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                    Französisch
                    <span className="badge bg-primary rounded-pill">11:00</span>
                </li>
            </ul>
        </div>
    </div>
  );
}

export default NextCourses;