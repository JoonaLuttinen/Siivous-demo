
import {
  getAvailableEmployees,
  getAssignedEmployees,
  getEmployeeWorksite
} from '../utils/employeeUtils'

function EmployeePanel(props) {

  const availableEmployees = getAvailableEmployees(
    props.employees,
    props.worksites
  )

  const assignedEmployees = getAssignedEmployees(
    props.employees,
    props.worksites
  )

  return (
    <aside className="employee-panel">

      <h2>Työntekijät</h2>

      <section className="employee-group">

        <h3 className="available-heading">
          Vapaana ({availableEmployees.length})
        </h3>

        {availableEmployees.map(employee => (
          <div className="employee-row" key={employee.id}>

            <span className="employee-dot available" />

            <div className="employee-info">
              <p>{employee.name}</p>
            </div>

            <button className="employee-menu">⋯</button>

          </div>
        ))}

      </section>

      <hr />

      <section className="employee-group">

        <h3 className="assigned-heading">
          Varattu ({assignedEmployees.length})
        </h3>

        {assignedEmployees.map(employee => (
          <div className="employee-row" key={employee.id}>

            <span className="employee-dot assigned" />

            <div className="employee-info">
              <p>{employee.name}</p>

              <span className="employee-worksite">
                {getEmployeeWorksite(
                  employee.id,
                  props.worksites
                ).name}
              </span>
            </div>

            <button className="employee-menu">⋯</button>

          </div>
        ))}

      </section>

    </aside>
  )
}

export default EmployeePanel
