
import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import ProdiForm from "./ProdiForm";
import ProdiList from "./ProdiList";
import LoginForm from "./LoginForm";

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [prodiDiedit, setProdiDiedit] = useState(null);

  useEffect(() => {
    api.get("/prodi")
      .then((res) => {
        setProdi(res.data);
      })
      .catch(() => {
        setError("Gagal memuat data Program Studi");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function handleTambah(data) {
    try {
      const res = await api.post("/prodi", data);
      setProdi((prev) => [...prev, res.data]);
    } catch (err) {
      alert(
        err.response?.data?.message || "Gagal menambah data Prodi"
      );
    }
  }

  function handleEdit(item) {
    setProdiDiedit(item);
  }

  async function handleSimpanEdit(data) {
    try {
      const res = await api.put(
        `/prodi/${prodiDiedit._id}`,
        data
      );

      setProdi((prev) =>
        prev.map((item) =>
          item._id === prodiDiedit._id ? res.data : item
        )
      );

      setProdiDiedit(null);
    } catch (err) {
      alert(
        err.response?.data?.message || "Gagal Mengubah Data Prodi"
      );
    }
  }

  async function handleHapus(item) {
    const yakin = window.confirm(
      `Apakah Anda yakin ingin menghapus ${item.nama}?`
    );

    if (!yakin) return;

    try {
      await api.delete(`/prodi/${item._id}`);

      setProdi((prev) =>
        prev.filter((p) => p._id !== item._id)
      );

      if (prodiDiedit?._id === item._id) {
        setProdiDiedit(null);
      }
    } catch (err) {
      alert(
        err.response?.data?.message || "Gagal Menghapus Data Prodi"
      );
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setProdiDiedit(null);
  }

  return (
    <div>
      <h2>Daftar Program Studi</h2>

      {isLoggedIn ? (
        <>
          <ProdiForm
            onTambah={handleTambah}
            prodiDiedit={prodiDiedit}
            onSimpanEdit={handleSimpanEdit}
            onBatalEdit={() => setProdiDiedit(null)}
          />

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      ) : (
        <LoginForm
          onLoginBerhasil={() => setIsLoggedIn(true)}
        />
      )}

      {loading && <p>Memuat data...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <ProdiList
          prodi={prodi}
          isLoggedIn={isLoggedIn}
          onEdit={handleEdit}
          onHapus={handleHapus}
        />
      )}
    </div>
  );
}

export default ProdiPage;
