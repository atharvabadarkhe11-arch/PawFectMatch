import dbConnect from '../utils/db';
import Report from '../models/Report';

const reportService = {

  /**
   * Submits a new report against a pet profile.
   * @param {string} reporterId - The ID of the owner submitting the report.
   * @param {string} reportedPetId - The ID of the pet being reported.
   * @param {object} reportData - Reason and optional details.
   * @returns {object} The newly created report document.
   */
  async submitReport(reporterId, reportedPetId, reportData) {
    await dbConnect();
    
    // Ensure the reporter is not reporting themselves (or their own pet)
    // NOTE: This check relies on having the pet ID of the reporter, but 
    // for simplicity, we rely on the unique index and frontend checks for now.

    const newReport = await Report.create({
      reporter: reporterId,
      reportedPet: reportedPetId,
      reason: reportData.reason,
      details: reportData.details,
    });
    
    // We can add logic here to notify moderators via email/slack if needed

    return newReport;
  },

  // --- ADMIN FUNCTION (for Step 13) ---
  /**
   * Retrieves all pending reports for moderator review.
   * @returns {Array} List of pending Report documents.
   */
  async getPendingReports() {
    await dbConnect();
    // Populate reportedPet and reporter details for context
    const reports = await Report.find({ status: 'pending' })
      .populate('reportedPet', 'name species breed')
      .populate('reporter', 'email')
      .sort({ createdAt: 1 }); // Sort by oldest first

    return reports;
  }
};

export default reportService;