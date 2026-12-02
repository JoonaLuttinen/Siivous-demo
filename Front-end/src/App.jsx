
import Header from './components/Header'
import Summary from './components/Summary'
import WorksiteGrid from './components/WorksiteGrid'
import EmployeePanel from './components/EmployeePanel'
import './App.css'

import worksites from './data/worksites'
import employees from './data/employees'

function App() {
  return (
    <div className="app">

      <Header />

      <main className="main">

        <Summary />

        <div className="dashboard">

          <WorksiteGrid
            worksites={worksites}
            employees={employees}
          />

          <EmployeePanel />

        </div>

      </main>

    </div>
  )
}

export default App
