import { useState, useRef } from 'react';
import './simpleCSS.css';

type EntryData = {
  user_id?: number | string; // Changed to match your hardcoded number
  content: string;
  summary?: string;
  mood?: number;
  date: string;
};

const JournalEntry = () => {
  const [userEntry, setUserEntry] = useState('');
  const [status, setStatus] = useState('');
  const [prompt, setPrompt] = useState('');
  const [loadingPrompt, setLoadingPrompt] = useState('');
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef<any>(null);

  // Hardcoded user for local development
  const user = { id: 1 };

  const getOpenAISummaryAndMood = async (input: string) => {
    const res = await fetch('http://localhost:3000/api/summarize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: input }),
    });

    if (!res.ok) throw new Error('Error getting summary from OpenAI');
    return await res.json();
  };

  const postEntry = async (entryData: EntryData) => {
    const res = await fetch('http://localhost:3000/api/journal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entryData),
    });

    if (!res.ok) {
      const message = await res.text();
      throw new Error(message || 'Error posting journal entry');
    }
  };

  const publish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEntry.trim()) return setStatus('Please write something first!');

    try {
      setStatus('Summarizing and Mood-ifying...');
      const { summary, mood } = await getOpenAISummaryAndMood(userEntry);

      setStatus('Saving Entry to Database...');
      await postEntry({
        user_id: user.id,
        content: userEntry,
        summary: summary,
        mood: mood,
        date: new Date().toISOString(),
      });

      setStatus('Journal Entry published successfully!');
      setUserEntry('');
      setPrompt('');
    } catch (err: any) {
      setStatus(err?.message || 'An error occurred while publishing entry');
    }
  };

  const saveDraft = async () => {
    try {
      await postEntry({
        user_id: user.id,
        content: userEntry,
        date: new Date().toISOString(),
      });
      setStatus('Draft saved successfully');
    } catch (err: any) {
      setStatus(err.message || 'Error saving draft');
    }
  };

  const inputSpeech = () => {
    const speechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!speechRecognition) {
      alert('Your browser does not support speech recognition');
      return;
    }

    const recognition = new speechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setUserEntry((prev) => prev + ' ' + transcript);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
    setStatus('Listening...');
  };

  const getPrompt = () => {
    const promptArray = [
      'What are three good things that happened to you today?',
      'What am I feeling right now, and why?',
      'What gave me energy today? What drained me?',
      'What’s one moment from today I want to remember?',
      'What am I avoiding, and what would happen if I faced it?',
      'What do I need more of in my life right now?',
      'What’s something I’m proud of today, even if it’s small?',
      'If my mood could speak, what would it say to me?',
    ];
    const getRandomNum = Math.floor(Math.random() * promptArray.length);
    setPrompt(promptArray[getRandomNum]);
  };

  return (
    <div className='journal-container'>
      <header className='mb-6'>
        <h1 className='text-[#5d534a]'>Journal Entry</h1>
        <h2 className='text-[#888] font-medium'>
          {new Date().toLocaleDateString()}
        </h2>
      </header>

      <form onSubmit={publish} className='space-y-4'>
        <textarea
          name='content'
          value={userEntry}
          onChange={(e) => setUserEntry(e.target.value)}
          placeholder='Write your heart out...'
          rows={10}
          className='w-full p-4 rounded-2xl border-none shadow-inner'
        />

        <div className='flex flex-wrap gap-2'>
          <button type='submit'>Submit Journal</button>
          <button type='button' className='logoutButton' onClick={saveDraft}>
            Save Draft
          </button>
          <button
            type='button'
            className={isListening ? 'bg-[#e68a56]' : ''}
            onClick={() =>
              isListening ? recognitionRef.current.stop() : inputSpeech()
            }
          >
            {isListening ? `I'm Done Talking` : 'Voice To Text'}
          </button>
        </div>

        <div className='mt-8 pt-6 border-t border-[#e0f2f1]'>
          <h2 className='text-[#5d534a] text-sm mb-2'>
            Need help? Click to get a prompt:
          </h2>
          <button type='button' className='logoutButton' onClick={getPrompt}>
            {prompt ? 'Generate New Prompt' : 'Want a prompt?!'}
          </button>
          {prompt && (
            <em className='mt-4 block text-[#4a7c7a] animate-fade-in'>
              {prompt}
            </em>
          )}
        </div>
      </form>

      {status && <p className='status-message'>{status}</p>}
    </div>
  );
};

export default JournalEntry;
