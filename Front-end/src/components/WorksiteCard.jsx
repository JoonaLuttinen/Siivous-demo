
function WorksiteCard(props) {
    

  const statusClass = 
    props.status === "Aktiivinen" ? "active" : "upcoming"

  let progressionClass = ""
    
    if (props.progression === "Alussa") {
        progressionClass = "begun"
    } else if (props.progression === "Puolivälissä") {
        progressionClass = "middle"
    } else if (props.progression === "Lopussa") {
        progressionClass = "nearEnd"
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
        {props.status === "Aktiivinen" ? props.progression: null}

      </div>

      <p className="worksite-size">
        {props.size}
      </p>

      <hr />

      <div className="assigned-employees">
        {props.employees.lenght === 0 ? (
            <p>Ei työntekijöitä</p> 
        ) : (
        props.employees.map((employee) => (
          <p key={employee}>{employee}</p>
        )))}
      </div>

      <button className="add-employee-button">
        + Lisää työntekijä
      </button>

    </article>
  )
}

export default WorksiteCard
