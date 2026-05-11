import React, { useState } from 'react';
import Image from 'next/image';
import Button from '../common/Button';

// Utility data for report reasons
const REPORT_REASONS = [
  'Inappropriate content', 
  'Spam/Scam', 
  'Harassment', 
  'Fake profile', 
  'Other'
];

// --- Report Modal Component ---
const ReportModal = ({ pet, onClose }) => {
    const [reason, setReason] = useState(REPORT_REASONS[0]);
    const [details, setDetails] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await fetch('/api/report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    reportedPetId: pet._id,
                    reason: reason,
                    details: details,
                }),
            });
            
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Report failed.');
            }
            
            setSuccess(data.message);
            
            // Auto-close modal after a few seconds
            setTimeout(onClose, 3000); 

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
                <h3 className="text-xl font-bold mb-4">Report Profile: {pet.name}</h3>
                
                {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
                {success && <p className="text-sm text-green-600 mb-4">{success}</p>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="reason" className="block text-sm font-medium text-gray-700">Reason</label>
                        <select
                            id="reason"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            required
                            className="mt-1 block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md"
                        >
                            {REPORT_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                    
                    <div>
                        <label htmlFor="details" className="block text-sm font-medium text-gray-700">Details (Optional)</label>
                        <textarea
                            id="details"
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            rows="3"
                            maxLength="500"
                            placeholder="Provide more details about the issue..."
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        ></textarea>
                    </div>

                    <div className="flex justify-end space-x-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Submitting...' : 'Submit Report'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// --- PetCard Component ---
const PetCard = ({ pet }) => {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  
  if (!pet) return null;

  return (
    <>
      <div className="relative w-full max-w-sm mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Pet Image (Placeholder) */}
        {/* ... (Existing image block) ... */}
        <div className="h-64 bg-gray-200 flex items-center justify-center">
            <Image
              src={pet.photos?.[0] || pet.profileImageUrl || '/pets/default-pet.png'}
              alt={`Profile of ${pet.name}`}
              width={384}
              height={256}
              className="w-full h-full object-cover"
            />
        </div>
        
        {/* Pet Details */}
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-900 leading-tight">
            {pet.name}, {pet.ageYears}
          </h2>
          {/* ... (Existing details) ... */}
          <p className="text-lg text-indigo-600 font-semibold mb-4">
            {pet.breed}
          </p>

          <div className="space-y-2 text-gray-700">
            <p>
              <span className="font-medium">Species:</span> {pet.species}
            </p>
            <p>
              <span className="font-medium">Temperament:</span> {pet.temperament}
            </p>
            <p>
              <span className="font-medium">Gender:</span> {pet.gender}
            </p>
            <p className={`text-sm ${pet.isVaccinated ? 'text-green-600' : 'text-red-600'}`}>
              {pet.isVaccinated ? '✅ Vaccinated' : '⚠️ Not Vaccinated'}
            </p>
          </div>
          
          {/* Report Button */}
          <div className="mt-4 text-center">
              <button 
                  onClick={() => setIsReportModalOpen(true)}
                  className="text-xs text-gray-500 hover:text-red-500 transition"
              >
                  Report this profile
              </button>
          </div>

        </div>
      </div>

      {isReportModalOpen && (
          <ReportModal 
              pet={pet} 
              onClose={() => setIsReportModalOpen(false)} 
          />
      )}
    </>
  );
};

export default PetCard;

