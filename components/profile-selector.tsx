"use client"

import type { Employee } from "@/app/page"
import { Check, Search } from "lucide-react"
import { useState } from "react"

type ProfileSelectorProps = {
  employees: Employee[]
  onSelectEmployee: (employee: Employee) => void
}

export function ProfileSelector({ employees, onSelectEmployee }: ProfileSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Nommy</h1>
          <p className="text-muted-foreground">Portal de Colaboradores</p>
        </div>

        <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border bg-muted/30">
            <h2 className="font-semibold text-foreground">Seleccionar Perfil</h2>
            <p className="text-sm text-muted-foreground mt-1">Accesos directos a las funciones más utilizadas</p>
          </div>

          <div className="p-4 border-b border-border bg-background">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar colaborador..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
                <button
                  key={employee.id}
                  onClick={() => onSelectEmployee(employee)}
                  className="w-full p-4 hover:bg-accent/50 transition-colors flex items-start justify-between group"
                >
                  <div className="text-left">
                    <div className="font-semibold text-foreground group-hover:text-accent-foreground">
                      {employee.name}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{employee.organization}</div>
                  </div>
                  <Check className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                </button>
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">No se encontraron colaboradores</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
