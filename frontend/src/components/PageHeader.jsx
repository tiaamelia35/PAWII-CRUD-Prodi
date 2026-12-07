// Mini Project - Pertemuan 17-18: Komponen presentational sederhana (sudah lengkap)

import { Link, useLocation } from "react-router-dom";

function PageHeader() {
  const location = useLocation();

  const judul =
    location.pathname === "/prodi"
      ? "Program Studi"
      : location.pathname === "/tentang"
      ? "Tentang"
      : "Daftar Mahasiswa";

  return (
    <header className="page-header">
      <h1>{judul}</h1>
      <nav>
        <Link to="/">Daftar Mahasiswa</Link>
        {" | "}
        <Link to="/prodi">Program Studi</Link>
        {" | "}
        <Link to="/tentang">Tentang</Link>
      </nav>
    </header>
  );
}

export default PageHeader;
