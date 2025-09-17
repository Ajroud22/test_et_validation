import { useEffect, useState } from "react"

import { useNavigate, useParams } from "react-router-dom"

import axiosClient from "@/lib/axios"

import { useAutoRefresh } from "@/hooks/use-auto-refresh"

interface Variable {
  varId: number
  varKey: string
  variableType: "text" | "date" | "number" | "email" | "phone"
}

interface VariableAssignment {
  extractedVarName: string
  assignedVarId: number
  assignedVarType: "text" | "date" | "number" | "email" | "phone"
}

interface Document {
  docId: number
  docName: string
  variables: Variable[]
  content: string
  fileName?: string
  extractedVariables?: string[]
  variableAssignments?: VariableAssignment[]
}

export default function GenerateDocumentPage() {
  const { docId } = useParams<{ docId: string }>()
  const navigate = useNavigate()
  const { refreshAfterDelay } = useAutoRefresh()

  const [document, setDocument] = useState<Document | null>(null)
  const [formData, setFormData] = useState<{ [key: string]: string }>({})

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!docId) {
      setError("Aucun ID de document fourni.")
      setLoading(false)
      return
    }

    const fetchDocument = async () => {
      try {
        const res = await axiosClient.get(`/documents/${docId}`)
        setDocument(res.data)

        // Initialize form data with variable assignments
        const initFormData: { [key: string]: string } = {}

        // Check if backend returned form data instead of document structure
        const hasDocumentStructure =
          res.data.docName ||
          res.data.content ||
          res.data.variableAssignments ||
          res.data.extractedVariables ||
          res.data.variables

        if (!hasDocumentStructure && res.data.docId) {
          // Backend returned form submission data, use the keys as variables
          Object.keys(res.data).forEach((key) => {
            if (key !== "docId") {
              initFormData[key] = ""
            }
          })
        } else if (
          res.data.variableAssignments &&
          res.data.variableAssignments.length > 0
        ) {
          // Use the extracted variable names, not the assigned variable names
          res.data.variableAssignments.forEach(
            (assignment: VariableAssignment) => {
              initFormData[assignment.extractedVarName] = ""
            }
          )
        } else if (
          res.data.extractedVariables &&
          res.data.extractedVariables.length > 0
        ) {
          // Fallback for documents created before the new system
          res.data.extractedVariables.forEach((varName: string) => {
            initFormData[varName] = ""
          })
        } else if (res.data.variables && res.data.variables.length > 0) {
          // Last fallback to legacy system
          res.data.variables.forEach((variable: Variable) => {
            const key =
              variable.variableType === "date"
                ? "date"
                : variable.varKey.toLowerCase().trim().replace(/\s+/g, "_")
            initFormData[key] = ""
          })
        }
        setFormData(initFormData)
        setLoading(false)
      } catch (err) {
        setError("Échec du chargement du document.")
        setLoading(false)
      }
    }

    fetchDocument()
  }, [docId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await axiosClient.post("/generated-documents", {
        docId: Number(docId),
        ...formData,
      })

      alert("Document généré avec succès!")

      refreshAfterDelay(1000)
      navigate("/my-generated-documents")
    } catch (err: any) {
      if (err.response?.data?.message) {
        alert(err.response.data.message)
      } else {
        alert("Erreur lors de la génération du document.")
      }
    }
  }

  const renderPreview = () => {
    if (!document) return ""

    let preview = document.content

    // Replace variables with form values using variable assignments
    if (
      document.variableAssignments &&
      document.variableAssignments.length > 0
    ) {
      document.variableAssignments.forEach((assignment) => {
        const value =
          formData[assignment.extractedVarName] ||
          `{{${assignment.extractedVarName}}}`
        const regex = new RegExp(
          `\\{\\{\\s*${assignment.extractedVarName}\\s*\\}\\}`,
          "gi"
        )
        preview = preview.replace(regex, value)
      })
    } else if (
      document.extractedVariables &&
      document.extractedVariables.length > 0
    ) {
      // Fallback for documents created before the new system
      document.extractedVariables.forEach((varName) => {
        const value = formData[varName] || `{{${varName}}}`
        const regex = new RegExp(`\\{\\{\\s*${varName}\\s*\\}\\}`, "gi")
        preview = preview.replace(regex, value)
      })
    } else {
      // Emergency fallback: try to replace any variables found in formData
      Object.keys(formData).forEach((key) => {
        if (key !== "docId") {
          // Skip docId
          const value = formData[key] || `{{${key}}}`
          const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "gi")
          preview = preview.replace(regex, value)
        }
      })
    }

    return preview
  }

  const renderInput = (assignment: VariableAssignment) => {
    const key = assignment.extractedVarName
    const commonProps = {
      id: key,
      name: key,
      value: formData[key] || "",
      onChange: handleChange,
      required: true,
      placeholder: `Entrez ${assignment.extractedVarName.toLowerCase()}`,
      className:
        "w-full rounded border border-gray-300 bg-gray-50 px-4 py-2 text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500",
    }

    switch (assignment.assignedVarType) {
      case "number":
        return <input type="number" {...commonProps} />
      case "phone":
        return (
          <input
            type="tel"
            pattern="[0-9]{10,15}"
            title="Numéro de téléphone uniquement"
            {...commonProps}
          />
        )
      case "email":
        return <input type="email" {...commonProps} />
      case "date":
        return <input type="date" {...commonProps} />
      case "text":
      default:
        return <input type="text" {...commonProps} />
    }
  }

  // Fallback render function for extracted variables (without assignments)
  const renderExtractedVarInput = (varName: string) => {
    const commonProps = {
      id: varName,
      name: varName,
      value: formData[varName] || "",
      onChange: handleChange,
      required: true,
      placeholder: `Entrez ${varName.toLowerCase()}`,
      className:
        "w-full rounded border border-gray-300 bg-gray-50 px-4 py-2 text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500",
    }

    // Default to text input for extracted variables without type assignment
    return <input type="text" {...commonProps} />
  }

  // Legacy render function for old document variables
  const renderLegacyInput = (variable: Variable) => {
    const key =
      variable.variableType === "date"
        ? "date"
        : variable.varKey.toLowerCase().trim().replace(/\s+/g, "_")
    const commonProps = {
      id: key,
      name: key,
      value: formData[key] || "",
      onChange: handleChange,
      required: true,
      placeholder: `Entrez ${variable.varKey.toLowerCase()}`,
      className:
        "w-full rounded border border-gray-300 bg-gray-50 px-4 py-2 text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500",
    }

    switch (variable.variableType) {
      case "number":
        return <input type="number" {...commonProps} />
      case "phone":
        return (
          <input
            type="tel"
            pattern="[0-9]{10,15}"
            title="Numéro de téléphone uniquement"
            {...commonProps}
          />
        )
      case "email":
        return <input type="email" {...commonProps} />
      case "date":
        return <input type="date" {...commonProps} />
      case "text":
      default:
        return <input type="text" {...commonProps} />
    }
  }

  if (loading)
    return (
      <div className="flex h-[60vh] items-center justify-center text-lg font-semibold text-gray-600">
        Chargement...
      </div>
    )
  if (error)
    return (
      <div className="flex h-[60vh] items-center justify-center font-semibold text-red-600">
        {error}
      </div>
    )
  if (!document)
    return (
      <div className="flex h-[60vh] items-center justify-center font-semibold text-gray-600">
        Aucun document trouvé.
      </div>
    )

  return (
    <div className="container mx-auto max-w-6xl p-6">
      <h1 className="mb-8 text-3xl font-extrabold text-gray-900">
        Remplir les Variables:{" "}
        <span className="text-blue-600">{document.docName}</span>
      </h1>

      {/* Document Info */}
      {document.fileName && (
        <div className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
          <div className="flex items-center">
            <svg
              className="mr-2 h-5 w-5 text-gray-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium text-gray-700">
              Fichier source: {document.fileName}
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="max-h-[70vh] overflow-y-auto rounded-lg border border-gray-300 bg-white p-6 shadow-lg"
        >
          {!document.docName && document.docId ? (
            // Emergency mode: backend returned form data instead of document structure
            Object.keys(formData).map((varName, index) => (
              <div key={index} className="mb-6">
                <label
                  htmlFor={varName}
                  className="mb-2 block cursor-pointer text-lg font-semibold text-gray-700"
                >
                  {varName}
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    (text)
                  </span>
                </label>
                {renderExtractedVarInput(varName)}
              </div>
            ))
          ) : document.variableAssignments &&
            document.variableAssignments.length > 0 ? (
            // New system: render variable assignments
            document.variableAssignments.map((assignment, index) => (
              <div key={index} className="mb-6">
                <label
                  htmlFor={assignment.extractedVarName}
                  className="mb-2 block cursor-pointer text-lg font-semibold text-gray-700"
                >
                  {assignment.extractedVarName}
                  <span className="ml-2 text-sm font-normal capitalize text-gray-500">
                    ({assignment.assignedVarType})
                  </span>
                </label>
                {renderInput(assignment)}
              </div>
            ))
          ) : document.extractedVariables &&
            document.extractedVariables.length > 0 ? (
            // Fallback: render extracted variables without assignments
            document.extractedVariables.map((varName, index) => (
              <div key={index} className="mb-6">
                <label
                  htmlFor={varName}
                  className="mb-2 block cursor-pointer text-lg font-semibold text-gray-700"
                >
                  {varName}
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    (text - pas d'assignation)
                  </span>
                </label>
                {renderExtractedVarInput(varName)}
              </div>
            ))
          ) : document.variables && document.variables.length > 0 ? (
            // Legacy fallback: render document variables
            document.variables.map((variable, index) => (
              <div key={variable.varId} className="mb-6">
                <label
                  htmlFor={
                    variable.variableType === "date"
                      ? "date"
                      : variable.varKey
                          .toLowerCase()
                          .trim()
                          .replace(/\s+/g, "_")
                  }
                  className="mb-2 block cursor-pointer text-lg font-semibold text-gray-700"
                >
                  {variable.varKey}
                  <span className="ml-2 text-sm font-normal capitalize text-gray-500">
                    ({variable.variableType} - système legacy)
                  </span>
                </label>
                {renderLegacyInput(variable)}
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-gray-500">
              <svg
                className="mx-auto mb-4 h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p>Aucune variable assignée à ce document.</p>
              <p className="mt-2 text-sm">
                Assurez-vous d'assigner des variables extraites lors de la
                création/modification du document.
              </p>
            </div>
          )}

          {((!document.docName &&
            document.docId &&
            Object.keys(formData).length > 0) ||
            (document.variableAssignments &&
              document.variableAssignments.length > 0) ||
            (document.extractedVariables &&
              document.extractedVariables.length > 0) ||
            (document.variables && document.variables.length > 0)) && (
            <>
              <button
                type="submit"
                className="w-full rounded bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-md transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Générer le Document
              </button>
            </>
          )}
        </form>

        <div className="rounded-lg border border-gray-300 bg-gray-50 p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Aperçu en Direct
          </h2>
          <div className="max-h-96 overflow-y-auto rounded border bg-white p-4">
            {/* Render HTML content with formatting preserved */}
            <div
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: renderPreview() }}
            />
          </div>
          <div className="mt-2 text-xs text-gray-500">
            ✨ Le formatage original (police, couleurs, tableaux) est préservé
          </div>
        </div>
      </div>
    </div>
  )
}
