import { NextResponse } from 'next/server';
import chatService from '@/lib/services/chatService';
import Pet from '@/lib/models/Pet';
import { getAuthenticatedUser } from '@/lib/utils/authUtils'; 

// --- Helper to get the authenticated user's primary pet ID ---
async function getMyPetId(ownerId) {
    const ownerPets = await Pet.find({ owner: ownerId }).limit(1);
    if (ownerPets.length === 0) {
        return { error: NextResponse.json({ message: 'Please create a pet profile first.' }, { status: 400 }) };
    }
    return { myPetId: ownerPets[0]._id };
}

/**
 * Handles GET request to fetch chat history.
 * Query parameter: matchedPetId
 * Endpoint: /api/chat?matchedPetId=...
 */
export async function GET(request) {
  const authResult = getAuthenticatedUser(request);
  if (authResult.error) return authResult.error;

  const petResult = await getMyPetId(authResult.userId);
  if (petResult.error) return petResult.error;
  const myPetId = petResult.myPetId;
  
  try {
    const { searchParams } = new URL(request.url);
    const matchedPetId = searchParams.get('matchedPetId');

    if (!matchedPetId) {
      return NextResponse.json({ message: 'Missing matchedPetId query parameter.' }, { status: 400 });
    }

    const chatSession = await chatService.getChatSession(myPetId, matchedPetId);

    return NextResponse.json({ chatSession }, { status: 200 });

  } catch (error) {
    console.error('Chat fetch error:', error);
    return NextResponse.json({ message: error.message || 'Failed to fetch chat history.' }, { status: 500 });
  }
}

/**
 * Handles POST request to send a new message.
 * Endpoint: /api/chat
 */
export async function POST(request) {
  const authResult = getAuthenticatedUser(request);
  if (authResult.error) return authResult.error;
  
  const senderOwnerId = authResult.userId;
  
  try {
    const { chatSessionId, content } = await request.json();

    if (!chatSessionId || !content) {
      return NextResponse.json({ message: 'Missing chatSessionId or content.' }, { status: 400 });
    }

    const newMessage = await chatService.addMessage(chatSessionId, senderOwnerId, content);

    return NextResponse.json({
      message: 'Message sent successfully.',
      newMessage: newMessage
    }, { status: 201 });

  } catch (error) {
    console.error('Message send error:', error);
    return NextResponse.json({ message: error.message || 'Failed to send message.' }, { status: 500 });
  }
}