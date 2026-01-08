"use client"

import { useState, useEffect } from "react"
import type { Employee } from "@/app/page"
import { Button } from "@/components/ui/button"
import { CalendarIcon, MapPin, LogOut, UtensilsCrossed, ChevronDown, Clock, ClipboardList } from "lucide-react"
import { PinDialog } from "@/components/pin-dialog"
import { cn } from "@/lib/utils"

type AttendanceStatus = "not_started" | "checked_in" | "lunch_started" | "lunch_ended" | "checked_out"

type AttendanceRecord = {
  checkIn?: number
  lunchStart?: number
  lunchEnd?: number
  checkOut?: number
}

type AttendanceDashboardProps = {
  employee: Employee
  onChangeProfile: () => void
}

export function AttendanceDashboard({ employee, onChangeProfile }: AttendanceDashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [status, setStatus] = useState<AttendanceStatus>("not_started")
  const [record, setRecord] = useState<AttendanceRecord>({})
  const [showPinDialog, setShowPinDialog] = useState(false)
  const [pendingAction, setPendingAction] = useState<AttendanceStatus | null>(null)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
  }

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })
  }

  const calculateDuration = (start?: number, end?: number) => {
    if (!start) return "0:00"
    const endTime = end || Date.now()
    const diff = Math.floor((endTime - start) / 1000 / 60)
    const hours = Math.floor(diff / 60)
    const minutes = diff % 60
    return `${hours}:${minutes.toString().padStart(2, "0")}`
  }

  const handleAction = (action: AttendanceStatus) => {
    setPendingAction(action)
    setShowPinDialog(true)
  }

  const handlePinSuccess = () => {
    if (!pendingAction) return

    const now = Date.now()

    switch (pendingAction) {
      case "checked_in":
        setRecord({ ...record, checkIn: now })
        setStatus("checked_in")
        break
      case "lunch_started":
        setRecord({ ...record, lunchStart: now })
        setStatus("lunch_started")
        break
      case "lunch_ended":
        setRecord({ ...record, lunchEnd: now })
        setStatus("lunch_ended")
        break
      case "checked_out":
        setRecord({ ...record, checkOut: now })
        setStatus("checked_out")
        break
    }

    setShowPinDialog(false)
    setPendingAction(null)

    // Return to profile selection after 500ms
    setTimeout(() => {
      onChangeProfile()
    }, 500)
  }

  const getStatusText = () => {
    switch (status) {
      case "not_started":
        return "Sin registrar"
      case "checked_in":
        return "Presente"
      case "lunch_started":
        return "En almuerzo"
      case "lunch_ended":
        return "Presente"
      case "checked_out":
        return "Salida registrada"
      default:
        return "Sin registrar"
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case "checked_in":
      case "lunch_ended":
        return "text-green-600"
      case "lunch_started":
        return "text-yellow-600"
      case "checked_out":
        return "text-gray-600"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <>
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b border-border sticky top-0 z-30">
          <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <h1 className="font-bold text-foreground">Nommy</h1>
                <p className="text-xs text-muted-foreground">Portal de Colaboradores</p>
              </div>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors"
              >
                <ClipboardList className="w-5 h-5 text-muted-foreground" />
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-medium text-foreground">{employee.name}</p>
                  <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                    {employee.organization.split(" ").slice(0, 3).join(" ")}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>

              {showProfileMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                  <div className="absolute right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-lg z-50">
                    <div className="p-3 border-b border-border">
                      <p className="font-semibold text-sm text-popover-foreground">{employee.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{employee.organization}</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowProfileMenu(false)
                        onChangeProfile()
                      }}
                      className="w-full px-3 py-2 text-sm text-left hover:bg-accent transition-colors flex items-center gap-2 text-muted-foreground"
                    >
                      <LogOut className="w-4 h-4" />
                      Cambiar de perfil
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-6 max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-lg p-6 mb-6 text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <UtensilsCrossed className="w-6 h-6" />
                  <h2 className="text-2xl font-bold">Buenos días, {employee.name.split(" ")[0]}!</h2>
                </div>
                <p className="text-teal-50">¡Vamos por un día productivo!</p>
                <div className="flex items-center gap-2 mt-3 text-sm text-teal-50">
                  <CalendarIcon className="w-4 h-4" />
                  {formatDate(currentTime)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[-2, -1, 0, 1, 2, 3, 4].map((offset) => {
              const date = new Date()
              date.setDate(date.getDate() + offset)
              const isToday = offset === 0
              const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

              return (
                <div
                  key={offset}
                  className={cn(
                    "flex flex-col items-center justify-center min-w-[60px] py-3 px-2 rounded-lg border transition-colors",
                    isToday ? "bg-teal-500 text-white border-teal-500" : "bg-card border-border hover:bg-accent",
                  )}
                >
                  <span className="text-xs font-medium mb-1">{dayNames[date.getDay()]}</span>
                  <span className={cn("text-2xl font-bold", isToday ? "text-white" : "text-foreground")}>
                    {date.getDate()}
                  </span>
                  <span className="text-xs mt-1">{date.toLocaleDateString("es-MX", { month: "short" })}</span>
                </div>
              )
            })}
          </div>

          <div className="bg-card border border-border rounded-lg overflow-hidden mb-6">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h3 className="font-semibold text-foreground">Control de Asistencia</h3>
                    <p className="text-sm text-muted-foreground">{formatDate(currentTime)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-foreground font-mono">{formatTime(currentTime)}</div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-3 h-3" />
                    Ubicación registrada
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3 mb-6">
                {status === "not_started" && (
                  <Button
                    onClick={() => handleAction("checked_in")}
                    className="w-full h-16 text-lg bg-teal-500 hover:bg-teal-600 text-white"
                  >
                    <LogOut className="w-6 h-6 mr-2 rotate-180" />
                    Check In
                  </Button>
                )}

                {status === "checked_in" && (
                  <>
                    <Button
                      onClick={() => handleAction("lunch_started")}
                      className="w-full h-14 text-base bg-yellow-500 hover:bg-yellow-600 text-white"
                    >
                      <UtensilsCrossed className="w-5 h-5 mr-2" />
                      Iniciar Almuerzo
                    </Button>
                    <Button
                      onClick={() => handleAction("checked_out")}
                      variant="destructive"
                      className="w-full h-16 text-lg"
                    >
                      <LogOut className="w-6 h-6 mr-2" />
                      Check Out
                    </Button>
                  </>
                )}

                {status === "lunch_started" && (
                  <Button
                    onClick={() => handleAction("lunch_ended")}
                    className="w-full h-14 text-base bg-green-500 hover:bg-green-600 text-white"
                  >
                    <UtensilsCrossed className="w-5 h-5 mr-2" />
                    Terminar Almuerzo
                  </Button>
                )}

                {status === "lunch_ended" && (
                  <Button
                    onClick={() => handleAction("checked_out")}
                    variant="destructive"
                    className="w-full h-16 text-lg"
                  >
                    <LogOut className="w-6 h-6 mr-2" />
                    Check Out
                  </Button>
                )}

                {status === "checked_out" && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <LogOut className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Jornada Completada</h3>
                    <p className="text-muted-foreground">Has registrado tu salida exitosamente</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Estado Actual</h4>
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-3 h-3 rounded-full",
                        status === "checked_in" || status === "lunch_ended"
                          ? "bg-green-500"
                          : status === "lunch_started"
                            ? "bg-yellow-500"
                            : status === "checked_out"
                              ? "bg-gray-500"
                              : "bg-gray-300",
                      )}
                    />
                    <span className={cn("font-semibold text-lg", getStatusColor())}>{getStatusText()}</span>
                  </div>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Último Registro</h4>
                  <p className="font-semibold text-lg text-foreground">
                    {record.checkOut
                      ? `Salida: ${formatTimestamp(record.checkOut)}`
                      : record.lunchEnd
                        ? `Fin almuerzo: ${formatTimestamp(record.lunchEnd)}`
                        : record.lunchStart
                          ? `Inicio almuerzo: ${formatTimestamp(record.lunchStart)}`
                          : record.checkIn
                            ? `Entrada: ${formatTimestamp(record.checkIn)}`
                            : "--:--"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Hoy</h4>
              <p className="text-3xl font-bold text-foreground">{calculateDuration(record.checkIn, record.checkOut)}</p>
              <p className="text-xs text-muted-foreground mt-1">Horas trabajadas</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Esta Semana</h4>
              <p className="text-3xl font-bold text-foreground">--:--</p>
              <p className="text-xs text-muted-foreground mt-1">Horas totales</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Este Mes</h4>
              <p className="text-3xl font-bold text-foreground">--:--</p>
              <p className="text-xs text-muted-foreground mt-1">Horas totales</p>
            </div>
          </div>
        </div>
      </div>

      <PinDialog
        open={showPinDialog}
        onClose={() => {
          setShowPinDialog(false)
          setPendingAction(null)
        }}
        onSuccess={handlePinSuccess}
        correctPin={employee.pin}
        actionName={
          pendingAction === "checked_in"
            ? "Check In"
            : pendingAction === "lunch_started"
              ? "Iniciar Almuerzo"
              : pendingAction === "lunch_ended"
                ? "Terminar Almuerzo"
                : pendingAction === "checked_out"
                  ? "Check Out"
                  : ""
        }
      />
    </>
  )
}
