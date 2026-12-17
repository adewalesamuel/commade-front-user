import { BookingCreateView } from "../booking/BookingCreateView";

export function HomeView() {
  return (
    <>
      <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#accueil">
            Mon Salon
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
            aria-controls="menu"
            aria-expanded="false"
            aria-label="Ouvrir le menu"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto align-items-md-center gap-md-2">
              <li className="nav-item">
                <a className="btn btn-primary" href="#reservation">Réserver</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <header id="accueil" className="bg-light py-5">
        <div className="container py-4 py-md-5">
          <div className="row">
            <div className="col-12 col-lg-7">
              <h1 className="display-5 fw-bold mb-3">
                Prenez rendez-vous dans votre salon de coiffure
              </h1>
              <p className="lead text-muted mb-4">
                Choisissez votre prestation, le jour et l’heure : nous vous attendons.
              </p>
              <a href="#reservation" className="btn btn-primary btn-lg me-2">
                Réserver un créneau
              </a>
            </div>
            <div className="col-12 col-lg-5">
                <BookingCreateView />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}