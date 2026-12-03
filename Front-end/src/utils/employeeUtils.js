export function getEmployeeNames(employeeIds, employees) {
  const employeeNames = []

  for (const id of employeeIds) {
    const employee = employees.find(
      (employee) => employee.id === id
    )

    if (employee) {
      employeeNames.push(employee.name)
    }
  }

  return employeeNames
}

export function getEmployeeWorksite(employeeId, worksites) {
  return worksites.find(
    worksite => worksite.employees.includes(employeeId)
  )
}

export function getAvailableEmployees(employees, worksites) {
  return employees.filter(
    employee => !getEmployeeWorksite(employee.id, worksites)
  )
}

export function getAssignedEmployees(employees, worksites) {
  return employees.filter(
    employee => getEmployeeWorksite(employee.id, worksites)
  )
}

export function getWorksiteEmployees(employeeIds, employees) {

  const worksiteEmployees = []

  for (const id of employeeIds) {
    const employee = employees.find(
      employee => employee.id === id
    )

    if (employee) {
      worksiteEmployees.push(employee)
    }
  }

  return worksiteEmployees
}