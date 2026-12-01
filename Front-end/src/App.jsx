
import Header from './components/Header'
import Summary from './components/Summary'
import WorksiteGrid from './components/WorksiteGrid'
import EmployeePanel from './components/EmployeePanel'

import './App.css'

function App() {
  return (
    <div className="app">

      <Header />

      <main className="main">

        <Summary />

        <div className="dashboard">

          <WorksiteGrid />

          <EmployeePanel />

        </div>

      </main>

    </div>
  )
}

export default App
