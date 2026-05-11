import mongoose from 'mongoose';

const ReportSchema = new mongoose.Schema({
  // The user (owner) who submitted the report
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  
  // The pet profile being reported
  reportedPet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet',
    required: true,
  },
  
  // Reason for the report
  reason: {
    type: String,
    enum: ['Inappropriate content', 'Spam/Scam', 'Harassment', 'Fake profile', 'Other'],
    required: true,
  },
  
  // Optional detailed explanation
  details: {
    type: String,
    maxlength: 500,
  },
  
  // Moderation Status
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'action_taken', 'dismissed'],
    default: 'pending',
  },
  
  // Moderator's notes (for admin panel)
  moderatorNotes: {
    type: String,
  },
  
}, {
  timestamps: true
});

// Enforce a unique index to prevent the same user from submitting the same report reason multiple times
ReportSchema.index({ reporter: 1, reportedPet: 1, reason: 1 }, { unique: true });

export default mongoose.models.Report || mongoose.model('Report', ReportSchema);