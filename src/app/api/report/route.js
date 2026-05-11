import { NextResponse } from 'next/server';
import reportService from '@/lib/services/reportService';
import { getAuthenticatedUser } from '@/lib/utils/authUtils'; 

/**
 * Handles POST request to submit a new report.
 * Endpoint: /api/report
 */
export async function POST(request) {
  const authResult = getAuthenticatedUser(request);
  if (authResult.error) return authResult.error;
  
  const reporterId = authResult.userId;
  
  try {
    const { reportedPetId, reason, details } = await request.json();

    if (!reportedPetId || !reason) {
      return NextResponse.json({ message: 'Report requires a Pet ID and Reason.' }, { status: 400 });
    }
    
    // Check if the user is attempting to report their own pet (simple check, assume front-end handles this)
    // We will trust the Report model's unique index to prevent spam for now.

    const newReport = await reportService.submitReport(
      reporterId,
      reportedPetId,
      { reason, details }
    );

    return NextResponse.json({
      message: 'Report submitted successfully. We will review it shortly.',
      reportId: newReport._id
    }, { status: 201 });

  } catch (error) {
    console.error('Report submission error:', error);
    // Handle unique index error (User already reported this pet for this reason)
    if (error.code === 11000) { 
        return NextResponse.json({ message: 'You have already submitted a similar report for this pet.' }, { status: 409 });
    }
    return NextResponse.json({ message: 'Failed to submit report.' }, { status: 500 });
  }
}