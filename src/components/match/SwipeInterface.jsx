'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import PetCard from './PetCard';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';

const SwipeInterface = ({ myPet }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // 1. Fetch suggestions on component mount
  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/match'); // GET request for suggestions
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch suggestions.');
      }
      
      setSuggestions(data.suggestions);
      setCurrentIndex(0);
      
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    if (myPet) {
        fetchSuggestions();
    }
  }, [myPet]);

  // 2. Handle the swipe action (Like or Dislike)
  const handleSwipe = async (action) => {
    const currentPet = suggestions[currentIndex];
    if (!currentPet) return;

    setMessage(''); // Clear previous messages
    
    try {
      const response = await fetch('/api/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          swipedPetId: currentPet._id,
          action: action, // 'like' or 'dislike'
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to record swipe.');
      }
      
      // If it's a mutual match, show a celebratory message
      if (data.isMatch) {
        setMessage(`IT'S A PAWFECTMATCH with ${currentPet.name}! Go to Matches!`);
      } else if (action === 'like') {
        setMessage(`Liked ${currentPet.name}. Awaiting their reply!`);
      }

    } catch (err) {
      console.error('Swipe error:', err);
      setMessage(err.message || 'Error processing swipe.');
    } finally {
      // Move to the next card
      setCurrentIndex(prev => prev + 1);
    }
  };

  const currentPet = suggestions[currentIndex];
  const hasMoreSuggestions = currentIndex < suggestions.length;
  
  if (loading) {
    return <div className="text-center"><LoadingSpinner /></div>;
  }
  
  if (!myPet) {
      return (
          <div className="text-center p-10 bg-red-50 border border-red-200 rounded-lg">
              <p className="font-semibold text-lg text-red-700">
                ⚠️ No Pet Profile Found!
              </p>
              <p className="mt-2 text-red-600">
                You must create a pet profile before you can start matching. 
                Please go to your <Link href="/profile" className="text-indigo-600 font-bold hover:underline">Profile</Link> page.
              </p>
          </div>
      );
  }

  return (
    <div className="flex flex-col items-center space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        Find a Match for {myPet.name}!
      </h1>
      
      {message && (
        <div className={`p-3 rounded-lg text-center font-medium ${message.includes('PAWFECTMATCH') ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
            {message}
        </div>
      )}

      {hasMoreSuggestions ? (
        <div className="w-full">
          <PetCard pet={currentPet} />
          
          <div className="mt-8 flex justify-center space-x-8">
            <Button onClick={() => handleSwipe('dislike')} className="bg-red-500 hover:bg-red-600">
              ❌ Dislike
            </Button>
            <Button onClick={() => handleSwipe('like')} className="bg-green-500 hover:bg-green-600">
              ❤️ Like
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center p-10 bg-gray-100 rounded-lg shadow-inner">
          <p className="text-xl font-semibold text-gray-700">
            That&apos;s all for now!
          </p>
          <p className="text-gray-500 mt-2">
            Check back later for more paw-some suggestions.
          </p>
          <Button onClick={fetchSuggestions} className="mt-4 bg-indigo-500 hover:bg-indigo-600">
            Refresh Suggestions
          </Button>
        </div>
      )}
    </div>
  );
};

export default SwipeInterface;
