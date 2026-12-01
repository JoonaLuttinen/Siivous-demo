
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

        <WorksiteCard
          name="Toimisto A"
          status="Aktiivinen"
          size="Keskikokoinen"
          progression="Alussa"
          employees={["Matti Meikäläinen", "Maija Virtanen"]}
        />

        <WorksiteCard
          name="Asunto B"
          status="Aktiivinen"
          size="Pieni"
          progression="Puolivälissä"
          employees={["Liisa Korhonen"]}
        />

        <WorksiteCard
          name="Liiketila C"
          status="Aktiivinen"
          size="Suuri"
          progression="Alussa"
          employees={["Pekka Nieminen", "Anna Laine"]}
        />

        <WorksiteCard
          name="Toimisto D"
          status="Aktiivinen"
          size="Keskikokoinen"
          progression="Lopussa"
          employees={["Mikko Rantanen"]}
        />

        <WorksiteCard
          name="Asunto E"
          status="Tulossa"
          size="Pieni"
          progression="Puolivälissä"
          employees={[]}
        />

        <WorksiteCard
          name="Liiketila F"
          status="Tulossa"
          size="Suuri"
          progression="Lopussa"
          employees={[]}
        />

      </div>

    </section>
  )
}

export default WorksiteGrid
