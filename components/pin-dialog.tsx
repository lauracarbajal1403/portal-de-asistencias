"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { AlertCircle, Delete } from "lucide-react"

type PinDialogProps = {
  open: boolean
  onClose: () => void
  onSuccess: () => void
  correctPin: string
  actionName: string
}

export function PinDialog({ open, onClose, onSuccess, correctPin, actionName }: PinDialogProps) {
  const [pin, setPin] = useState("")
  const [error, setError] = useState(false)

  useEffect(() => {
    if (open) {
      setPin("")
      setError(false)
    }
  }, [open])

  const handleNumberClick = (num: string) => {
    if (pin.length < 6) {
      const newPin = pin + num
      setPin(newPin)
      setError(false)

      if (newPin.length === 6) {
        setTimeout(() => {
          if (newPin === correctPin) {
            onSuccess()
            setPin("")
          } else {
            setError(true)
            setTimeout(() => {
              setPin("")
              setError(false)
            }, 1000)
          }
        }, 100)
      }
    }
  }

  const handleDelete = () => {
    setPin(pin.slice(0, -1))
    setError(false)
  }

  const handleClear = () => {
    setPin("")
    setError(false)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">Ingresar PIN</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Confirma tu identidad para: <span className="font-semibold text-foreground">{actionName}</span>
            </p>

            {/* PIN Display */}
            <div className="flex justify-center gap-3 mb-2">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <div
                  key={index}
                  className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center text-2xl font-bold transition-colors ${
                    error
                      ? "border-red-500 bg-red-50 text-red-500"
                      : pin.length > index
                        ? "border-teal-500 bg-teal-50 text-teal-500"
                        : "border-border bg-muted"
                  }`}
                >
                  {pin.length > index ? "●" : ""}
                </div>
              ))}
            </div>

            {error && (
              <div className="flex items-center justify-center gap-2 text-red-500 text-sm mt-2">
                <AlertCircle className="w-4 h-4" />
                PIN incorrecto
              </div>
            )}
          </div>

          {/* Number Pad */}
          <div className="grid grid-cols-3 gap-3">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
              <Button
                key={num}
                onClick={() => handleNumberClick(num)}
                variant="outline"
                className="h-16 text-2xl font-semibold hover:bg-teal-50 hover:border-teal-500 hover:text-teal-600"
                disabled={pin.length >= 6}
              >
                {num}
              </Button>
            ))}

            <Button
              onClick={handleClear}
              variant="outline"
              className="h-16 text-sm font-medium hover:bg-red-50 hover:border-red-500 hover:text-red-600 bg-transparent"
            >
              Limpiar
            </Button>

            <Button
              onClick={() => handleNumberClick("0")}
              variant="outline"
              className="h-16 text-2xl font-semibold hover:bg-teal-50 hover:border-teal-500 hover:text-teal-600"
              disabled={pin.length >= 6}
            >
              0
            </Button>

            <Button
              onClick={handleDelete}
              variant="outline"
              className="h-16 hover:bg-red-50 hover:border-red-500 hover:text-red-600 bg-transparent"
            >
              <Delete className="w-5 h-5" />
            </Button>
          </div>

          <Button onClick={onClose} variant="ghost" className="w-full">
            Cancelar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
