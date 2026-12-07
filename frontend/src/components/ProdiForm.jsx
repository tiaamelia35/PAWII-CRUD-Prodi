
import { useEffect, useState } from "react";

function ProdiForm({
  onTambah,
  prodiDiedit,
  onSimpanEdit,
  onBatalEdit,
}) {
  const [form, setForm] = useState({
    nama: "",
    jenjang: "S1",
  });

  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (prodiDiedit) {
      setForm({
        nama: prodiDiedit.nama,
        jenjang: prodiDiedit.jenjang,
      });
    } else {
      setForm({ nama: "", jenjang: "S1" });
    }

    setError("");
    setTouched(false);
  }, [prodiDiedit]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur() {
    setTouched(true);
    setError(form.nama.trim() ? "" : "Nama Prodi wajib diisi");
  }

  function handleBatal() {
    setForm({ nama: "", jenjang: "S1" });
    setError("");
    setTouched(false);
    onBatalEdit();
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.nama.trim()) {
      setError("Nama Prodi wajib diisi");
      setTouched(true);
      return;
    }

    const data = {
      nama: form.nama.trim(),
      jenjang: form.jenjang,
    };

    if (prodiDiedit) {
      await onSimpanEdit(data);
    } else {
      await onTambah(data);
      setForm({ nama: "", jenjang: "S1" });
      setError("");
      setTouched(false);
    }
  }

  return (
    <form className="prodi-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input
          name="nama"
          placeholder="Nama"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched && error && (
          <span className="error">{error}</span>
        )}
      </div>

      <div className="field">
        <select
          name="jenjang"
          value={form.jenjang}
          onChange={handleChange}
        >
          <option value="D3">D3</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
        </select>
      </div>

      <button type="submit" disabled={!form.nama.trim()}>
        {prodiDiedit ? "Simpan" : "Tambah"}
      </button>

      {prodiDiedit && (
        <button type="button" onClick={handleBatal}>
          Batal
        </button>
      )}
    </form>
  );
}

export default ProdiForm;
