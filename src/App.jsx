import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import './App.css';

function Home() {
  const materias = [
    { name: "Admin", path: "/admin" },
    { name: "Ciberseguridad", path: "/ciberseguridad" },
    { name: "Modelo IA", path: "/modelo-ia" },
    { name: "Spectrum", path: "/spectrum" },
  ];

  return (
    <div className="home">
      <h1>Notas de Clase</h1>
      <nav className="menu">
        {materias.map((materia) => (
          <Link to={materia.path} className="menu-item" key={materia.path}>
            {materia.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function Admin() {
  const pages = [
    { name: "Masterclass Scrum", file: "masterclass_scrum.html" },
    { name: "Masterclass Kanban", file: "masterclass_kanban.html" },
    { name: "Masterclass Scrumban", file: "masterclass_scrumban.html" },
  ];

  return (
    <div className="subpage">
      <Link to="/" className="back-btn">&larr; Volver</Link>
      <h1>Admin</h1>
      <nav className="menu">
        {pages.map((page) => (
          <Link to={`/admin/${page.file}`} className="menu-item" key={page.file}>
            {page.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function AdminPage() {
  const { file } = useParams();
  return (
    <div className="viewer">
      <Link to="/admin" className="back-btn">&larr; Volver</Link>
      <iframe src={`/admin/${file}`} title={file} />
    </div>
  );
}

function Spectrum() {
  const pages = [
    { name: "Modelo BETO - Explicación", file: "modelo_beto_explicacion.html" },
    { name: "Presentación Técnica", file: "presentacion_tecnica.html" },
    { name: "Masterclass N-Gramas + SVM", file: "masterclass_ngrams_svm.html" },
  ];

  return (
    <div className="subpage">
      <Link to="/" className="back-btn">← Volver</Link>
      <h1>Spectrum</h1>
      <nav className="menu">
        {pages.map((page) => (
          <Link to={`/spectrum/${page.file}`} className="menu-item" key={page.file}>
            {page.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function SpectrumPage() {
  const { file } = useParams();
  return (
    <div className="viewer">
      <Link to="/spectrum" className="back-btn">← Volver</Link>
      <iframe src={`/spectrum/${file}`} title={file} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/:file" element={<AdminPage />} />
        <Route path="/spectrum" element={<Spectrum />} />
        <Route path="/spectrum/:file" element={<SpectrumPage />} />
      </Routes>
    </Router>
  );
}

export default App;
