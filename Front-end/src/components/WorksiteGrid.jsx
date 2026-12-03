
import WorksiteCard from './WorksiteCard'
import { sortWorksites } from '../utils/worksiteUtisl'
import {
  getWorksiteEmployees,
  getAvailableEmployees
} from '../utils/employeeUtils'


function WorksiteGrid(props) {
  const sortedWorksites = sortWorksites(props.worksites)

  const availableEmployees = getAvailableEmployees(
    props.employees,
    props.worksites
  )

  return (
    <section className="worksite-grid">

      <div className="worksite-grid-header">
        <h2>Työkohteet</h2>

        <button className="add-worksite-button">
          + Uusi työkohde
        </button>
      </div>

      <div className="worksite-grid-content">

        
        {sortedWorksites.map(worksite => (
          <WorksiteCard
            key={worksite.id}
            id={worksite.id}
            name={worksite.name}
            status={worksite.status}
            progression={worksite.progression}
            size={worksite.size}
            employees={getWorksiteEmployees(
              worksite.employees,
              props.employees
            )}
            availableEmployees={availableEmployees}
            onAssignEmployee={props.onAssignEmployee}
            onRemoveEmployee={props.onRemoveEmployee}
          />
        ))}


      </div>

    </section>
  )
}

export default WorksiteGrid
