// Mini Project - Pertemuan 23-24-25: Komponen induk, merender banyak MahasiswaCard (sudah lengkap dari Pertemuan 17-18)
// key memakai _id dari MongoDB.


import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, isLoggedIn, onEdit, onHapus }) {
  if (mahasiswa.length === 0) {
    return <p className="empty">Tidak ada mahasiswa yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((m) => (
        <MahasiswaCard
          key={m._id}
          mahasiswa={m}
          nama={m.nama}
          nim={m.nim}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;
