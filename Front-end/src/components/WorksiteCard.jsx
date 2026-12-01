function WorksiteCard() {
  return (
    <article className="worksite-card">

      <div className="worksite-card-header">
        <h3>Toimisto A</h3>
        <button className="worksite-menu">⋯</button>
      </div>

      <div className="worksite-status active">
        <span className="status-dot"></span>
        Aktiivinen
      </div>

      <p className="worksite-size">
        Keskikokoinen
      </p>

      <hr />

      <div className="assigned-employees">
        <p>Matti Meikäläinen</p>
        <p>Maija Virtanen</p>
      </div>

      <button className="add-employee-button">
        + Lisää työntekijä
      </button>

    </article>
  )
}

export default WorksiteCard