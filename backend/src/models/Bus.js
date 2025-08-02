const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  name: String,
  capacity: Number,
  baseRoute: {
    from: String,
    to: String,
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // admin only
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);
