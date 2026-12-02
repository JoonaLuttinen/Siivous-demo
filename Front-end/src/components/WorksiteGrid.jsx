
import WorksiteCard from './WorksiteCard'
import { getEmployeeNames } from '../utils/employeeUtils'
import { sortWorksites } from '../utils/worksiteUtisl'



function WorksiteGrid(props) {
  const sortedWorksites = sortWorksites(props.worksites)

  return (
    <section className="worksite-grid">

      <div className="worksite-grid-header">
        <h2>Työkohteet</h2>

        <button className="add-worksite-button">
          + Uusi työkohde
        </button>
      </div>

      <div className="worksite-grid-content">

        {sortedWorksites.map((worksite) => (
          <WorksiteCard
            key={worksite.id}
            name={worksite.name}
            status={worksite.status}
            progression={worksite.progression}
            size={worksite.size}
            employees={getEmployeeNames(worksite.employees, props.employees)}
          />
        ))}

      </div>

    </section>
  )
}

export default WorksiteGrid
