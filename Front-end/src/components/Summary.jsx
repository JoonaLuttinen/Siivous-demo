import {
  getAvailableEmployees
} from '../utils/employeeUtils'

import { 
  findActiveWorksites,
  findUpcomingWorksites
} from '../utils/worksiteUtisl'

function Summary(props) {
  return (
    <section className="summary">

      <div className="summary-card">
        <h2>{findActiveWorksites(props.worksites).length}</h2>
        <p>Aktiiviset työmaat</p>
      </div>

      <div className="summary-card">
        <h2>{findUpcomingWorksites(props.worksites).length}</h2>
        <p>Tulevat työmaat</p>
      </div>

      <div className="summary-card">
        <h2>{props.employees.length}</h2>
        <p>Kaikki työntekijät</p>
      </div>

      <div className="summary-card">
        <h2>{getAvailableEmployees(props.employees, props.worksites).length}</h2>
        <p>Vapaana olevat työntekijät</p>
      </div>

    </section>
  )
}

export default Summary
