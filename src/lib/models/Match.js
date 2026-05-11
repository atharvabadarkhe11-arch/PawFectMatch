import mongoose from 'mongoose'

const MatchSchema = new mongoose.Schema({
  pet1: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet' },
  pet2: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet' },
  likedByPet1: { type: Boolean, default: false },
  likedByPet2: { type: Boolean, default: false },
}, { timestamps: true })

MatchSchema.index({ pet1: 1, pet2: 1 }, { unique: true })

export default mongoose.models.Match || mongoose.model('Match', MatchSchema)