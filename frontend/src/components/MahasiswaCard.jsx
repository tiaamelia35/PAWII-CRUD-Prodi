// Mini Project - Pertemuan 23-24-25: Komponen anak, menerima data lewat props (sudah lengkap dari Pertemuan 17-18)

function MahasiswaCard({ mahasiswa, isLoggedIn, onEdit, onDelete }) {
  const prodiNama = mahasiswa.prodiId?.nama;

  return (
    <div className="card">
      <div>
        <h3>{mahasiswa.nama}</h3>
        <p>NIM: {mahasiswa.nim}</p>
        {prodiNama && <p>Prodi: {prodiNama}</p>}
      </div>
      {isLoggedIn && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(mahasiswa)}>Edit</button>
          <button type="button" className="danger" onClick={() => onDelete(mahasiswa)}>Hapus</button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;