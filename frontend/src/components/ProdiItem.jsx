function ProdiItem({ item, isLoggedIn, onEdit, onHapus }) {
  return (
    <div className="prodi-item">
      <div>
        <h3>{item.nama}</h3>
        <p>Jenjang: {item.jenjang}</p>
      </div>

      {isLoggedIn && (
        <div>
          <button onClick={() => onEdit(item)}>
            Edit
          </button>

          <button onClick={() => onHapus(item)}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiItem;
