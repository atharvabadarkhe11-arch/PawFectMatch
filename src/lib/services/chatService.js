import dbConnect from '../utils/db';
import Chat from '../models/Chat';
import Match from '../models/Match';

const chatService = {

  /**
   * Retrieves the chat session and messages for a given matched pet ID.
   * This is called from the perspective of the *other* pet's ID (the one we clicked on).
   * @param {string} myPetId - The ID of the logged-in owner's pet.
   * @param {string} matchedPetId - The ID of the pet we want to chat with.
   * @returns {object} The chat session object including messages.
   */
  async getChatSession(myPetId, matchedPetId) {
    await dbConnect();
    
    // Find the mutual match record to get the chatSession ID
    const matchRecord = await Match.findOne({
        swiperPet: myPetId,
        swipedPet: matchedPetId,
        isMutual: true,
        // Ensure the chat is active
    });
    
    if (!matchRecord || !matchRecord.chatSession) {
        throw new Error('No active chat session found for this match.');
    }
    
    // Fetch the chat session, populating pet and owner details
    const chatSession = await Chat.findById(matchRecord.chatSession)
      .populate('pets', 'name profileImageUrl owner') // Get pet names and owners
      .populate('messages.sender', 'email'); // Get sender's email (owner)
      
    if (!chatSession) {
        throw new Error('Chat session not found.');
    }

    return chatSession;
  },

  /**
   * Adds a new message to the chat session.
   * @param {string} chatSessionId - The ID of the chat session.
   * @param {string} senderOwnerId - The ID of the user (owner) who is sending the message.
   * @param {string} content - The message content.
   */
  async addMessage(chatSessionId, senderOwnerId, content) {
    await dbConnect();
    
    // 1. Validate input
    if (content.length === 0 || content.length > 500) {
        throw new Error('Message content must be between 1 and 500 characters.');
    }

    // 2. Add the message to the chat document
    const updatedChat = await Chat.findByIdAndUpdate(
      chatSessionId,
      {
        $push: {
          messages: {
            sender: senderOwnerId,
            content: content,
          }
        }
      },
      { new: true } // Return the updated document
    ).populate('messages.sender', 'email'); // Populate sender for immediate return

    if (!updatedChat) {
      throw new Error('Chat session not found or update failed.');
    }

    // Return the last message sent
    return updatedChat.messages[updatedChat.messages.length - 1];
  },
};

export default chatService;