// Mini Project - Pertemuan 13-14: Controller Prodi (sudah lengkap)


const Prodi = require("../models/prodiModel");

// GET semua data Prodi
exports.getAll = async (req, res) => {
  const data = await Prodi.find();
  res.json(data);
};

// GET Prodi berdasarkan ID
exports.getById = async (req, res) => {
  const data = await Prodi.findById(req.params.id);

  if (!data) {
    return res.status(404).json({
      message: "Data Prodi tidak ditemukan!",
    });
  }

  res.json(data);
};

// POST tambah Prodi
exports.create = async (req, res) => {
  const prodi = await Prodi.create(req.body);
  res.status(201).json(prodi);
};

// PUT ubah Prodi
exports.update = async (req, res) => {
  const data = await Prodi.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!data) {
    return res.status(404).json({
      message: "Data Prodi tidak ditemukan!",
    });
  }

  res.json(data);
};

// DELETE hapus Prodi
exports.remove = async (req, res) => {
  const data = await Prodi.findByIdAndDelete(req.params.id);

  if (!data) {
    return res.status(404).json({
      message: "Data Prodi tidak ditemukan!",
    });
  }

  res.status(204).send();
};

