// Mini Project - Pertemuan 13-14: Route Prodi (sudah lengkap)

const express = require("express");
const router = express.Router();

const prodiController = require("../controllers/prodiController");
const verifyToken = require("../middlewares/verifyToken");

// GET semua Prodi
router.get("/", prodiController.getAll);

// GET Prodi berdasarkan ID 
router.get("/:id", prodiController.getById);

// POST tambah Prodi (login dan regis dulu)
router.post("/", verifyToken, prodiController.create);

// PUT ubah Prodi (login dan regis dulu)
router.put("/:id", verifyToken, prodiController.update);

// DELETE hapus Prodi (wajib login)
router.delete("/:id", verifyToken, prodiController.remove);

module.exports = router;
