import './App.css'
import Navbar from './Navbar'
import TicketList from './TicketList'
import NewTicket from './NewTicket'
function App() {

  return (
    <div>
      <Navbar />
      <h1>GrønnBank Brukerstøtte</h1>
      <p>Velkommen til brukerstøttesystemet</p>
      <TicketList />
    </div>
  )
}

export default App