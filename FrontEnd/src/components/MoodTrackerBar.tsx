import React, { useState } from 'react';
import './simpleCSS.css'

//type definitions
interface ParsedMoodResponse {
  moods: number[];
}

// mood Lookup Array

const moodLookup = [
  { id: 1, mood: 'happy', emoji: '😊' },
  { id: 2, mood: 'sad', emoji: '😢' },
  { id: 3, mood: 'anxious', emoji: '😰' },
  { id: 4, mood: 'overwhelmed', emoji: '🥵' },
  { id: 5, mood: 'grateful', emoji: '🙏' },
  { id: 6, mood: 'angry', emoji: '😡' },
  { id: 7, mood: 'hopeful', emoji: '🌈' },
  { id: 8, mood: 'lonely', emoji: '😔' },
  { id: 9, mood: 'excited', emoji: '🤩' },
  { id: 10, mood: 'tired', emoji: '😴' },
  { id: 11, mood: 'curious', emoji: '🧐' },
  { id: 12, mood: 'confused', emoji: '😕' },
  { id: 13, mood: 'peaceful', emoji: '🕊️' },
  { id: 14, mood: 'bored', emoji: '🥱' },
  { id: 15, mood: 'guilty', emoji: '😓' },
  { id: 16, mood: 'content', emoji: '😌' },
  { id: 17, mood: 'stressed', emoji: '😫' },
  { id: 18, mood: 'motivated', emoji: '🔥' },
  { id: 19, mood: 'apathetic', emoji: '😐' },
  { id: 20, mood: 'jealous', emoji: '😒' },
  { id: 21, mood: 'numb', emoji: '🧊' },
  { id: 22, mood: 'playful', emoji: '😜' },
  { id: 23, mood: 'ashamed', emoji: '😳' },
  { id: 24, mood: 'nostalgic', emoji: '📸' },
  { id: 25, mood: 'calm', emoji: '🌿' },
  { id: 26, mood: 'frustrated', emoji: '😠' },
  { id: 27, mood: 'worried', emoji: '😟' },
  { id: 28, mood: 'relieved', emoji: '😮‍💨' },
  { id: 29, mood: 'embarrassed', emoji: '🙈' },
  { id: 30, mood: 'determined', emoji: '💪' },
  { id: 31, mood: 'inspired', emoji: '💡' },
  { id: 32, mood: 'helpless', emoji: '😩' },
  { id: 33, mood: 'connected', emoji: '🤝' },
  { id: 34, mood: 'isolated', emoji: '🚪' },
  { id: 35, mood: 'proud', emoji: '🏆' },
  { id: 36, mood: 'irritated', emoji: '😤' },
  { id: 37, mood: 'energetic', emoji: '⚡' },
  { id: 38, mood: 'disappointed', emoji: '😞' },
  { id: 39, mood: 'loving', emoji: '❤️' },
  { id: 40, mood: 'scared', emoji: '😱' },
  { id: 41, mood: 'resentful', emoji: '🤬' },
  { id: 42, mood: 'optimistic', emoji: '✨' },
  { id: 43, mood: 'doubtful', emoji: '🤔' },
  { id: 44, mood: 'overjoyed', emoji: '😁' },
  { id: 45, mood: 'melancholy', emoji: '🌧️' },
  { id: 46, mood: 'confident', emoji: '😎' },
  { id: 47, mood: 'panicked', emoji: '😨' },
  { id: 48, mood: 'touched', emoji: '🥹' },
  { id: 49, mood: 'serene', emoji: '🌸' },
  { id: 50, mood: 'rejected', emoji: '🙁' },
];

// react component MoodTrackerBar

const MoodTrackerBar: React.FC = () => {
  // Initial List should be loaded when user clicks "Show My Moods Over Time" button
  // subsequent moods should be updated whenever a journal entry is submited OR if button clicked again
  const [moodList, setMoodList] = useState<number[]>([]);
  //error handling
  const [error, setError] = useState('');

  //get request to back end for most recent moods (send up to 7 -> handle the # on back end?)
  const handleClick = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:3000/api/dashboard/getMoods', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.status !== 200) {
        const parsedError: { err: string } = await response.json();
        setError(parsedError.err);
      } else {
        const parsedResponse: ParsedMoodResponse = await response.json();
        const moodIdsAsNumbers = parsedResponse.moods.map(moodId => Number(moodId));
        setMoodList(moodIdsAsNumbers);
        console.log(moodIdsAsNumbers); 
      }
    } catch (error) {
      setError('Error fetching moods');
      //test data (hard coded:) 
      setMoodList([1, 2, 3, 6, 7]);
      return console.error('error message:', error);
    }
  };

  return (
    <div className="mood-box">
      <button onClick={handleClick}>Show My Moods Over Time</button>

      {/* display error if there's an error */}
      {error && <p className='error'>{error}</p>}
      {/* display mood bar here */}
      {moodList.length > 0 && (
        <div>
          <h1>My Recent Moods:</h1>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            {moodList.map((moodId, index) => {
              const mood = moodLookup.find((m) => m.id === moodId);
              const emoji = mood?.emoji || '❓';
              const moodText = mood?.mood || `Unknown (${moodId})`;

              return (
                <React.Fragment key={index}>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontSize: '2rem' }}>{emoji}</span>
                    <span style={{ fontSize: '0.9rem' }}>{moodText}</span>
                  </div>
                  {/* Add an arrow between items, but not after the last one */}
                  {index < moodList.length - 1 && (
                    <span style={{ fontSize: '1.5rem' }}>→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodTrackerBar;
