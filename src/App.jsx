import './App.css'
import UserPage from './pages/UserPage'

function App() {

  return (
    <div className="app-body">
      <header className="header-section">
        <h1 className='title'>User Data</h1>
      </header>
      <main className="main-data">
        <UserPage/>
      </main>
    </div>
  )
}

export default App
