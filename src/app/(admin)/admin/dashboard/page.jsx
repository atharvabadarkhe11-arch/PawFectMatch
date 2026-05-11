'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import Button from '@/components/common/Button';
import { useAuth } from '../../../../context/AuthProvider';
import { useToast } from '@/context/ToastProvider';

const AdminDashboardPage = () => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { showToast } = useToast();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // NOTE: This client-side check is not a security measure, the API route handles security (Step 1).
  const isAdmin = isAuthenticated && user?.role === 'admin';

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError('');
    
    if (!isAdmin) {
        setLoading(false);
        return;
    }

    try {
      // This endpoint is protected by the checkAdmin utility
      const response = await fetch('/api/admin/reports'); 
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch reports.');
      }
      
      setReports(data.reports);
    } catch (err) {
      console.error('Admin Fetch Error:', err);
      setError(err.message || 'Error fetching reports.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!authLoading && isAdmin) {
      fetchReports();
    }
  }, [authLoading, fetchReports, isAdmin]);
  
  // --- Handler to update report status ---
  const handleUpdateStatus = async (reportId, status) => {
    try {
      const response = await fetch('/api/admin/reports', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reportId, status }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update status.');
      }

      // Update the local state to remove the processed report
      setReports(prev => prev.filter(r => r._id !== reportId));
      
    } catch (err) {
      console.error('Status Update Error:', err);
      showToast({ type: 'error', title: 'Could not update report', message: err.message });
    }
  };


  if (authLoading || loading) {
    return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner /></div>;
  }
  
  if (!isAdmin) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-xl mx-auto py-12 px-4 text-center">
                <h1 className="text-3xl font-extrabold text-red-600">Access Denied</h1>
                <p className="text-gray-700 mt-4">You must be logged in as an administrator to view this page.</p>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">
          🐾 PawfectMatch Moderation Panel 🐾
        </h1>

        {error && <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50">{error}</div>}
        
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-700">Pending Reports ({reports.length})</h2>
            <Button onClick={fetchReports} className="bg-blue-500 hover:bg-blue-600">
                Refresh List
            </Button>
        </div>

        {reports.length === 0 ? (
          <div className="p-10 bg-white rounded-xl shadow-lg text-center">
            <p className="text-xl font-semibold text-green-700">All Clear! No pending reports.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reports.map(report => (
              <div key={report._id} className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Report ID: {report._id}</p>
                    <h3 className="text-xl font-bold text-red-700 mt-1">Reason: {report.reason}</h3>
                  </div>
                  <p className="text-sm text-gray-500">{new Date(report.createdAt).toLocaleString()}</p>
                </div>

                <div className="mb-4 space-y-2 border-t pt-4">
                    <p>
                        <span className="font-medium">Reported Pet:</span> **{report.reportedPet.name}** ({report.reportedPet.species}, {report.reportedPet.breed})
                    </p>
                    <p>
                        <span className="font-medium">Reported By:</span> {report.reporter.email}
                    </p>
                    {report.details && (
                        <blockquote className="text-gray-700 italic border-l-4 pl-4 bg-gray-50 py-2">
                            &quot;{report.details}&quot;
                        </blockquote>
                    )}
                </div>

                <div className="flex space-x-3 justify-end border-t pt-4">
                  <Button 
                    onClick={() => handleUpdateStatus(report._id, 'action_taken')}
                    className="bg-red-500 hover:bg-red-600"
                  >
                    Take Action (Block)
                  </Button>
                  <Button 
                    onClick={() => handleUpdateStatus(report._id, 'dismissed')}
                    className="bg-gray-500 hover:bg-gray-600"
                  >
                    Dismiss
                  </Button>
                  <Button 
                    onClick={() => handleUpdateStatus(report._id, 'reviewed')}
                    className="bg-yellow-500 hover:bg-yellow-600"
                  >
                    Mark Reviewed
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;



