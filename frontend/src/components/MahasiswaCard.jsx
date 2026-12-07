// Mini Project - Pertemuan 23-24-25: Komponen anak, menerima data lewat props (sudah lengkap dari Pertemuan 17-18)

function MahasiswaCard({ nama, nim, isLoggedIn, onEdit, onHapus, mahasiswa }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>

      {isLoggedIn && (
        <>
          <button onClick={() => onEdit(mahasiswa)}>
            Edit
          </button>

          <button onClick={() => onHapus(mahasiswa)}>
            Hapus
          </button>
        </>
      )}
    </div>
  );
}

export default MahasiswaCard;