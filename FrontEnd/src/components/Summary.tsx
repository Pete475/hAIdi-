import { useState } from 'react';
import './simpleCSS.css';

const Summary = () => {
  const [summaryList, setSummaryList] = useState<string[]>([]);
  // make http request to backend for latest X number of summaries

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    //fake hardcoded data to test:
    //  setSummaryList(['summary 1', 'summary 2', 'summary 3']);

    let guestPass = localStorage.getItem('hAIdi_guest_pass');

    if (!guestPass) {
      guestPass = window.prompt(
        'Please enter the Guest Pass to view AI Summaries',
      );
      if (guestPass) {
        localStorage.setItem('hAIdi_guest_pass', guestPass);
      }
    }

    try {
      const response = await fetch(
        'http://localhost:3000/api/dashboard/getsummaries',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-guest-pass': guestPass || '',
          },
        },
      );

      if (response.status !== 200) {
        throw new Error('Error getting summary list');
      } else {
        const parsedResponse = await response.json();
        const summaries = parsedResponse.map(
          (item: { summary: string }) => item.summary,
        );
        setSummaryList(summaries); // assuming backend returns array here
      }
    } catch (err) {
      console.error('Error getting summaries:', err);
    }
  };

  //then, render the summaries in a list in a text box with a scroll bar

  return (
    <div className='summary-box'>
      <h1>Recent Summaries</h1>
      <ul>
        {' '}
        {summaryList.map((summary, index) => (
          <li key={index}>{summary}</li>
        ))}
      </ul>
      <button onClick={handleSubmit} className='showSummariesButton'>
        Show Summaries
      </button>
    </div>
  );
};

export default Summary;
