import mongoose from 'mongoose'

const PetSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['Dog', 'Cat'], required: true },
  breed: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Male', 'Female'], required: true },
  vaccinated: { type: Boolean, default: false },
  temperament: [{ type: String }],
  bio: String,
  photos: [String],
  verified: { type: Boolean, default: false },
}, { timestamps: true })

export default mongoose.models.Pet || mongoose.model('Pet', PetSchema)