import Navbar from '../components/Navbar';
import JournalEntry from '../components/JournalEntry';
import Summary from '../components/Summary';

function Dashboard() {

  return (
    <div>
      <Navbar  />
      <JournalEntry />
      <Summary />
    </div>
  );
}

export default Dashboard;
