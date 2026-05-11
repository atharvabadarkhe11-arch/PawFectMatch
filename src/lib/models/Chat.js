import mongoose from 'mongoose';

// A simple model to represent a chat session between two pets/owners
const ChatSchema = new mongoose.Schema({
  // The two pets involved in the match
  pets: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet',
    required: true,
  }],
  
  // Array of messages (we'll implement this fully in a later step)
  messages: [{
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // The User (owner) who sent the message
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    }
  }],
  
  // Flag for chat status (e.g., if one owner blocked the other)
  status: {
    type: String,
    enum: ['active', 'blocked', 'closed'],
    default: 'active',
  }
  
}, {
  timestamps: true
});

export default mongoose.models.Chat || mongoose.model('Chat', ChatSchema);