
import WorksiteCard from './WorksiteCard'

function WorksiteGrid() {
  return (
    <section className="worksite-grid">

      <div className="worksite-grid-header">
        <h2>Työkohteet</h2>

        <button className="add-worksite-button">
          + Uusi työkohde
        </button>
      </div>

      <div className="worksite-grid-content">

        <WorksiteCard />
        <WorksiteCard />
        <WorksiteCard />
        <WorksiteCard />
        <WorksiteCard />
        <WorksiteCard />

      </div>

    </section>
  )
}

export default WorksiteGrid
