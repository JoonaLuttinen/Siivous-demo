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