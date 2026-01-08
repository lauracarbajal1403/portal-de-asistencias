"use client"

import { useState } from "react"
import { ProfileSelector } from "@/components/profile-selector"
import { AttendanceDashboard } from "@/components/attendance-dashboard"

export type Employee = {
  id: string
  name: string
  organization: string
  pin: string
}

const employees: Employee[] = [
  {
    id: "1",
    name: "Pedro Casillas",
    organization: "SOCIEDAD MEXICANA DE NEUMOLOGIA Y CIRUGIA DE TORAX DEMO",
    pin: "123456",
  },
  {
    id: "2",
    name: "Tulio Triviño",
    organization: "Hospital general de Oaxaca SA de CV DEMO",
    pin: "654321",
  },
  {
    id: "3",
    name: "NADIA BETANCOURT LOPEZ",
    organization: "Simply Code DEMO",
    pin: "111111",
  },
  {
    id: "4",
    name: "Iau carbajal",
    organization: "SOCIEDAD MEXICANA DE NEUMOLOGIA Y CIRUGIA DE TORAX DEMO",
    pin: "999999",
  },
]

export default function Page() {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  if (!selectedEmployee) {
    return <ProfileSelector employees={employees} onSelectEmployee={setSelectedEmployee} />
  }

  return <AttendanceDashboard employee={selectedEmployee} onChangeProfile={() => setSelectedEmployee(null)} />
}
