
import Header from './components/Header'
import Summary from './components/Summary'
import WorksiteGrid from './components/WorksiteGrid'
import EmployeePanel from './components/EmployeePanel'
import './App.css'

import initialWorksites from './data/worksites'
import initialEmployees from './data/employees'

import { useState } from 'react'

function App() {
  const [worksites, setWorksites] = useState(initialWorksites)
  const [employees, setEmployees] = useState(initialEmployees)

  function assignEmployee(worksiteId, employeeId) {

    setWorksites(previousWorksites =>
      previousWorksites.map(worksite => {

        if (worksite.id === worksiteId) {
          return {
            ...worksite,
            employees: [...worksite.employees, employeeId]
          }
        }

        return worksite
      })
    )
  }


  function removeEmployee(worksiteId, employeeId) {

    setWorksites(previousWorksites =>
      previousWorksites.map(worksite => {

        if (worksite.id === worksiteId) {
          return {
            ...worksite,
            employees: worksite.employees.filter(
              id => id !== employeeId
            )
          }
        }

        return worksite
      })
    )
  }


  return (
    <div className="app">

      <Header />

      <main className="main">

        <Summary 
          worksites={worksites}
          employees={employees}
        />

        <div className="dashboard">

          <WorksiteGrid
            worksites={worksites}
            employees={employees}
            onAssignEmployee={assignEmployee}
            onRemoveEmployee={removeEmployee}
          />

          <EmployeePanel 
            worksites={worksites}
            employees={employees}
          />

        </div>

      </main>

    </div>
  )
}

export default App
