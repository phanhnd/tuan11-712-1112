
import './App.css'
import GreetingCard from './components/GreetingCard';
import { useState } from 'react';

function App() {
  const [selectedUser, setSelectedUser] = useState('Chua chon ai');
  
  function handleSelectUser(userName) {
    setSelectedUser(userName);
  }

  return (
    <main>
      <h1>Nguoi dung dang chon: {selectedUser}</h1>
      <GreetingCard name="Captain" onSelect={handleSelectUser}/>
      <GreetingCard name="Phanh" onSelect={handleSelectUser}/>
    </main>
  );
}

export default App
