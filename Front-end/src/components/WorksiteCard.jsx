import { useState } from 'react'


function WorksiteCard(props) {

  const [showEmployeeMenu, setShowEmployeeMenu] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState("")

  const statusClass =
    props.status === "Aktiivinen" ? "active" : "upcoming"

  const progressionClasses = {
    "Alussa": "begun",
    "Puolivälissä": "middle",
    "Lopussa": "nearEnd"
  }

  const progressionClass = progressionClasses[props.progression] ?? ""

  function handleAssignEmployee() {

    if (selectedEmployee === "") {
      return
    }

    props.onAssignEmployee(
      props.id,
      Number(selectedEmployee)
    )

    setSelectedEmployee("")
    setShowEmployeeMenu(false)
  }

  return (
    <article className="worksite-card">

      <div className="worksite-card-header">
        <h3>{props.name}</h3>
        <button className="worksite-menu">⋯</button>
      </div>

      <div className={`worksite-status ${statusClass}`}>
        <span className="status-dot"></span>
        {props.status}
      </div>

      <div className={`worksite-progression ${progressionClass}`}>
        {props.status === "Aktiivinen" ? props.progression : null}

      </div>

      <p className="worksite-size">
        {props.size}
      </p>

      <hr />

      
      <div className="assigned-employees">

        {props.employees.length === 0 ? (
          <p>Ei työntekijöitä</p>
        ) : (
          props.employees.map(employee => (

            <div className="assigned-employee-row" key={employee.id}>

              <p>{employee.name}</p>

              <button
                className="remove-employee-button"
                onClick={() => props.onRemoveEmployee(
                  props.id,
                  employee.id
                )}
                aria-label={`Poista ${employee.name} kohteesta`}
              >
                ×
              </button>

            </div>

          ))
        )}

      </div>



      {showEmployeeMenu ? (

        <div className="employee-selection">

          <select
            value={selectedEmployee}
            onChange={event => setSelectedEmployee(event.target.value)}
          >
            <option value="">
              Valitse työntekijä
            </option>

            {props.availableEmployees.map(employee => (
              <option
                key={employee.id}
                value={employee.id}
              >
                {employee.name}
              </option>
            ))}

          </select>

          <button
            onClick={handleAssignEmployee}
            disabled={selectedEmployee === ""}
          >
            Vahvista
          </button>

          <button onClick={() => {
            setShowEmployeeMenu(false)
            setSelectedEmployee("")
          }}>
            Peruuta
          </button>

        </div>

      ) : (

        <button
          className="add-employee-button"
          onClick={() => setShowEmployeeMenu(true)}
        >
          + Lisää työntekijä
        </button>

      )}


    </article>
  )
}

export default WorksiteCard
