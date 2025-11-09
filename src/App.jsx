
import './App.css'
import Dashboard from "./pages/Dashboard";
import Container from "./store/DataProviderStore"
function App() {


  return (
    <Container>
     <Dashboard></Dashboard>
    </Container>
  )
}

export default App
