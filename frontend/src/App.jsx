// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.
// TODO 3: lengkapi pengambilan data (GET) dan pengiriman data (POST) di bawah ini.

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";
import ProdiPage from "./components/ProdiPage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );
  const [mahasiswaDiedit, setMahasiswaDiedit] = useState(null);

  useEffect(() => {
    api.get("/mahasiswa")
      .then((res) => {
        console.log("Respons API Mahasiswa:", res.data);
        setMahasiswa(res.data.data);
      })
      .catch(() => setError("Gagal memuat data mahasiswa"))
      .finally(() => setLoading(false));
  }, []);

  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      setMahasiswa((prev) => [...prev, res.data]);
    } catch (err) {
      const pesan =
        err.response?.data?.message || "Gagal menambah data mahasiswa";
      alert(pesan);
    }
  }

  function handleEdit(m) {
    console.log("Mahasiswa yang dipilih:", m);
    setMahasiswaDiedit(m);
  }

  async function handleHapus(m) {
    const yakin = window.confirm(
      `Apakah Anda yakin ingin menghapus ${m.nama}?`
    );

    if (!yakin) return;

    try {
      await api.delete(`/mahasiswa/${m._id}`);

      setMahasiswa((prev) =>
        prev.filter((mhs) => mhs._id !== m._id)
      );

      if (mahasiswaDiedit && mahasiswaDiedit._id === m._id) {
        setMahasiswaDiedit(null);
      }
    } catch (err) {
      const pesan =
        err.response?.data?.message || "Gagal menghapus data mahasiswa";
      alert(pesan);
    }
  }

  async function handleSimpanEdit(data) {
    try {
      const res = await api.put(
        `/mahasiswa/${mahasiswaDiedit._id}`,
        data
      );

      setMahasiswa((prev) =>
        prev.map((m) =>
          m._id === mahasiswaDiedit._id ? res.data : m
        )
      );

      setMahasiswaDiedit(null);
    } catch (err) {
      const pesan =
        err.response?.data?.message || "Gagal mengubah data mahasiswa";
      alert(pesan);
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
            onTambah={handleTambah}
            mahasiswaDiedit={mahasiswaDiedit}
            onSimpanEdit={handleSimpanEdit}
            onBatalEdit={() => setMahasiswaDiedit(null)}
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
          onEdit={handleEdit}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">
        Terhubung ke: {API_BASE_URL}
      </footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<ProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;