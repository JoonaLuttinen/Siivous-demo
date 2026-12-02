export function sortWorksites(worksites) {

  const activeWorksites = worksites.filter(
    worksite => worksite.status === "Aktiivinen"
  )

  const upcomingWorksites = worksites.filter(
    worksite => worksite.status === "Tulossa"
  )

  return [...activeWorksites, ...upcomingWorksites]
}