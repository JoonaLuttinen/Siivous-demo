export function sortWorksites(worksites) {

  const activeWorksites = findActiveWorksites(worksites)

  const upcomingWorksites = findUpcomingWorksites(worksites)
  
  return [...activeWorksites, ...upcomingWorksites]
}

export function findActiveWorksites(worksites) {

  return worksites.filter(
    worksite => worksite.status === "Aktiivinen"
  )

}

export function findUpcomingWorksites(worksites) {

  return worksites.filter(
    worksite => worksite.status === "Tulossa"
  )
 
}