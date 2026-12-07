import { useState } from "react";

function ProdiForm({ onSimpan, editing, onBatal }) {
  const [nama, setNama] = useState(editing?.nama || "");
  const [jenjang, setJenjang] = useState(editing?.jenjang || "S1");

  async function handleSubmit(e) {
    e.preventDefault();
    const berhasil = await onSimpan({ nama, jenjang });
    if (berhasil && !editing) {
      setNama("");
      setJenjang("S1");
    }
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit}>
      <div className="field">
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama Program Studi"
          required
        />
      </div>
      <div className="field">
        <select value={jenjang} onChange={(e) => setJenjang(e.target.value)}>
          <option value="D3">D3</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="submit">
          {editing ? "Simpan Perubahan" : "Tambah Prodi"}
        </button>
        {editing && (
          <button type="button" className="secondary" onClick={onBatal}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default ProdiForm;