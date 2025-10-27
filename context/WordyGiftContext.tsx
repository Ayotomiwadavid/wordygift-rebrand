"use client"

import React, { createContext, useContext, useState, useCallback } from "react"

interface FormData {
  payeeName: string
  payeeEmail: string
  payeePhone: string
  payeeCountry: string
  recipientName: string
  recipientEmail: string
  recipientPhone: string
  recipientCountry: string
  recipientInterests: string
  recipientPersonality: string
}

interface Country {
  name: string
  code: string
}

interface WordyGiftContextType {
  formData: FormData
  countries: Country[]
  currentStep: number
  showModal: boolean
  isLoading: boolean
  error: string | null
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
  handleFormStep: (step: number) => void
  handleSubmit: () => Promise<void>
  handleModalVisibility: (visible: boolean) => void
  resetForm: () => void
}

const WordyGiftContext = createContext<WordyGiftContextType | undefined>(undefined)

const initialFormData: FormData = {
  payeeName: "",
  payeeEmail: "",
  payeePhone: "",
  payeeCountry: "",
  recipientName: "",
  recipientEmail: "",
  recipientPhone: "",
  recipientCountry: "",
  recipientInterests: "",
  recipientPersonality: "",
}

export function WordyGiftProvider({ children }: { children: React.ReactNode }) {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [countries, setCountries] = useState<Country[]>([])
  const [currentStep, setCurrentStep] = useState(1)
  const [showModal, setShowModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://server-ln5s.onrender.com/api/"

  // Fetch countries on mount
  React.useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all")
        const data = await response.json()
        const countryList = data
          .map((country: any) => ({
            name: country.name.common,
            code: country.cca2,
          }))
          .sort((a: Country, b: Country) => a.name.localeCompare(b.name))
        setCountries(countryList)
      } catch (err) {
        console.error("Failed to fetch countries:", err)
      }
    }
    fetchCountries()
  }, [])

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-+()]{10,}$/
    return phoneRegex.test(phone)
  }

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
      setError(null)
    },
    [],
  )

  const handleFormStep = useCallback(
    (step: number) => {
      // Validate current step before moving
      if (step > currentStep) {
        if (currentStep === 1) {
          if (!formData.payeeName || !formData.payeeEmail || !formData.payeePhone) {
            setError("Please fill in all payee details")
            return
          }
          if (!validateEmail(formData.payeeEmail)) {
            setError("Please enter a valid email address")
            return
          }
          if (!validatePhone(formData.payeePhone)) {
            setError("Please enter a valid phone number (at least 10 digits)")
            return
          }
        } else if (currentStep === 2) {
          if (!formData.recipientName || !formData.recipientEmail || !formData.recipientPhone) {
            setError("Please fill in all recipient details")
            return
          }
          if (!validateEmail(formData.recipientEmail)) {
            setError("Please enter a valid email address")
            return
          }
          if (!validatePhone(formData.recipientPhone)) {
            setError("Please enter a valid phone number (at least 10 digits)")
            return
          }
        }
      }
      setCurrentStep(step)
      setError(null)
    },
    [currentStep, formData],
  )

  const handleSubmit = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const saveMemberResponse = await fetch(`${baseUrl}save-member`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          payee: {
            name: formData.payeeName,
            email: formData.payeeEmail,
            phone: formData.payeePhone,
            country: formData.payeeCountry,
          },
          recipient: {
            name: formData.recipientName,
            email: formData.recipientEmail,
            phone: formData.recipientPhone,
            country: formData.recipientCountry,
            interests: formData.recipientInterests,
            personality: formData.recipientPersonality,
          },
        }),
      })

      if (!saveMemberResponse.ok) {
        const errorData = await saveMemberResponse.json().catch(() => ({}))
        throw new Error(errorData.message || "Failed to save member")
      }

      const subscribeUrl = `${baseUrl}subscribe`
      console.log("[v0] Redirecting to payment:", subscribeUrl)
      window.location.href = subscribeUrl
    } catch (err) {
      console.error("[v0] Error during submission:", err)
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  const handleModalVisibility = useCallback((visible: boolean) => {
    setShowModal(visible)
  }, [])

  const resetForm = useCallback(() => {
    setFormData(initialFormData)
    setCurrentStep(1)
    setShowModal(false)
    setError(null)
  }, [])

  return (
    <WordyGiftContext.Provider
      value={{
        formData,
        countries,
        currentStep,
        showModal,
        isLoading,
        error,
        handleChange,
        handleFormStep,
        handleSubmit,
        handleModalVisibility,
        resetForm,
      }}
    >
      {children}
    </WordyGiftContext.Provider>
  )
}

export function useWordyGift() {
  const context = useContext(WordyGiftContext)
  if (!context) {
    throw new Error("useWordyGift must be used within WordyGiftProvider")
  }
  return context
}
