// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.
// TODO 3: lengkapi pengambilan data (GET) dan pengiriman data (POST) di bawah ini.

import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";
import ProdiForm from "./components/ProdiForm";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function hasValidToken() {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );
    return !payload.exp || payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [prodiList, setProdiList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(hasValidToken);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const [mahasiswaRes, prodiRes] = await Promise.all([
          api.get("/mahasiswa"),
          api.get("/prodi"),
        ]);
        setMahasiswa(mahasiswaRes.data.data);
        setProdiList(prodiRes.data);
      } catch {
        setError("Gagal memuat data mahasiswa");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleSimpan(data) {
    try {
      if (editing) {
        const res = await api.put(`/mahasiswa/${editing._id}`, data);
        setMahasiswa((prev) => prev.map((item) => item._id === editing._id ? res.data : item));
        setEditing(null);
      } else {
        const res = await api.post("/mahasiswa", data);
        setMahasiswa((prev) => [...prev, res.data]);
      }
    } catch {
      alert("Gagal menyimpan data (pastikan Anda sudah login)");
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Hapus mahasiswa ${item.nama}?`)) return;
    try {
      await api.delete(`/mahasiswa/${item._id}`);
      setMahasiswa((prev) => prev.filter((m) => m._id !== item._id));
      if (editing?._id === item._id) setEditing(null);
    } catch {
      alert("Gagal menghapus data");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            onSimpan={handleSimpan}
            prodiList={prodiList}
            editing={editing}
            onBatal={() => setEditing(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function ProdiPage() {
  const [prodiList, setProdiList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(hasValidToken);

  async function load() {
    try {
      const res = await api.get("/prodi");
      setProdiList(res.data);
      setError("");
    } catch {
      setError("Gagal memuat data prodi");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleSimpan(data) {
    try {
      if (editing) {
        await api.put(`/prodi/${editing._id}`, data);
      } else {
        await api.post("/prodi", data);
      }
      setEditing(null);
      await load();
      return true;
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        alert("Sesi login tidak valid atau sudah berakhir. Silakan login kembali.");
      } else {
        alert(err.response?.data?.message || "Gagal menyimpan prodi");
      }
      return false;
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Hapus prodi ${item.nama}?`)) return;
    try {
      await api.delete(`/prodi/${item._id}`);
      await load();
    } catch {
      alert("Gagal menghapus prodi");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  return (
    <>
      {isLoggedIn ? (
        <>
          <ProdiForm
            key={editing?._id || "new"}
            onSimpan={handleSimpan}
            editing={editing}
            onBatal={() => setEditing(null)}
          />
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <div className="mahasiswa-list">
          {prodiList.map((item) => (
            <div className="card" key={item._id}>
              <div>
                <h3>{item.nama}</h3>
                <p>Jenjang: {item.jenjang}</p>
              </div>
              {isLoggedIn && (
                <div className="card-actions">
                  <button type="button" onClick={() => setEditing(item)}>Edit</button>
                  <button type="button" className="danger" onClick={() => handleDelete(item)}>Hapus</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function App() {
  const location = useLocation();
  const judul =
    location.pathname === "/prodi"
      ? "Program Studi"
      : location.pathname === "/tentang"
        ? "Tentang"
        : "Daftar Mahasiswa";

  return (
    <div className="app">
      <PageHeader judul={judul} />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<ProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;