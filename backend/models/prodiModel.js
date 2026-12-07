const mongoose = require("mongoose");

const prodiSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: [true, "Nama Prodi wajib diisi"],
  },
  jenjang: {
    type: String,
    enum: {
      values: ["D3", "S1", "S2"],
      message: "Jenjang hanya boleh D3, S1, atau S2",
    },
    default: "S1",
  },
});

module.exports = mongoose.model("Prodi", prodiSchema);
