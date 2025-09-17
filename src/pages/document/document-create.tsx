"use client"

import { useEffect, useState } from "react"

import { useNavigate } from "react-router-dom"

import { Company } from "@/types/models/company"
import { DocumentPayload, VariableAssignment } from "@/types/models/document"
import { Language } from "@/types/models/language"
import { Type } from "@/types/models/type"
import { Variable } from "@/types/models/variable"

import axiosClient from "@/lib/axios.ts"

import { useAutoRefresh } from "@/hooks/use-auto-refresh"

import WordUploadComponent from "@/components/document/WordUploadComponent"

export default function DocumentCreatePage() {
  const navigate = useNavigate()
  const { refreshAfterDelay } = useAutoRefresh()
  const [docName, setDocName] = useState("")
  const [typeId, setTypeId] = useState<number | "">("")
  const [langId, setLangId] = useState<number | "">("")
  const [companyId, setCompanyId] = useState<number | "">("")
  const [variables, setVariables] = useState<number[]>([])
  const [content, setContent] = useState<string>("")
  const [fileName, setFileName] = useState<string>("")
  const [extractedVariables, setExtractedVariables] = useState<string[]>([])
  const [variableAssignments, setVariableAssignments] = useState<
    VariableAssignment[]
  >([])

  const [isValidated, setIsValidated] = useState(true)
  const [isActivated, setIsActivated] = useState(true)

  const [types, setTypes] = useState<Type[]>([])
  const [languages, setLanguages] = useState<Language[]>([])
  const [companies, setCompanies] = useState<Company[]>([])
  const [allVariables, setAllVariables] = useState<Variable[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const [typesRes, langsRes, companiesRes, varsRes] = await Promise.all([
        axiosClient.get("/types"),
        axiosClient.get("/languages"),
        axiosClient.get("/companies"),
        axiosClient.get("/variables"),
      ])
      setTypes(typesRes.data)
      setLanguages(langsRes.data)
      setCompanies(companiesRes.data)
      setAllVariables(varsRes.data)
    }
    fetchData()
  }, [])

  // Initialize variable assignments when extracted variables are available
  useEffect(() => {
    if (extractedVariables.length > 0) {
      const assignments: VariableAssignment[] = extractedVariables.map(
        (extractedVar) => ({
          extractedVarName: extractedVar,
          assignedVarId: 0, // No assignment initially
          assignedVarType: "text", // Default type
        })
      )
      setVariableAssignments(assignments)
    }
  }, [extractedVariables])

  const handleFileUpload = (
    fileContent: string,
    variables: string[],
    uploadedFileName: string
  ) => {
    setContent(fileContent)
    setExtractedVariables(variables)
    setFileName(uploadedFileName)

    // Auto-set document name from file name if not already set
    if (!docName && uploadedFileName) {
      setDocName(uploadedFileName.replace(".docx", ""))
    }
  }

  const handleVariableAssignment = (
    extractedVarName: string,
    assignedVarId: number
  ) => {
    const assignedVariable = allVariables.find((v) => v.varId === assignedVarId)

    setVariableAssignments((prev) => {
      const updated = prev.map((assignment) =>
        assignment.extractedVarName === extractedVarName
          ? {
              ...assignment,
              assignedVarId,
              // Only take the type from the assigned variable, keep the original extracted name
              assignedVarType: assignedVariable?.variableType || "text",
            }
          : assignment
      )

      // Update variables array with all assigned variable IDs
      const assignedVarIds = updated
        .filter((a) => a.assignedVarId > 0)
        .map((a) => a.assignedVarId)
        .filter((id, index, arr) => arr.indexOf(id) === index) // Remove duplicates
      setVariables(assignedVarIds)

      return updated
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!docName || !typeId || !langId || !companyId) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }

    if (!content || !fileName) {
      alert("Veuillez télécharger un document Word")
      return
    }

    const payload: DocumentPayload = {
      docName: docName.trim(),
      typeId: Number(typeId),
      langId: Number(langId),
      companyId: Number(companyId),
      variables,
      content,
      fileName,
      extractedVariables,
      variableAssignments,
      isValidated,
      isActivated,
    }

    try {
      await axiosClient.post("/documents", payload)
      alert("Document créé avec succès ✅")
      refreshAfterDelay(1000)
      navigate("/my-documents")
    } catch (error) {
      alert("Erreur lors de la création du document ❌")
    }
  }

  return (
    <div className="mx-auto max-w-6xl p-8">
      <h1 className="mb-8 text-3xl font-extrabold text-gray-900">
        Créer un Document
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nom du Document */}
        <div>
          <label
            htmlFor="docName"
            className="mb-2 block text-lg font-semibold text-gray-700"
          >
            Nom du Document
          </label>
          <input
            id="docName"
            type="text"
            value={docName}
            onChange={(e) => setDocName(e.target.value)}
            required
            placeholder="Entrez le nom du document"
            className="w-full rounded border border-gray-300 bg-gray-50 px-4 py-2"
          />
        </div>

        {/* Type */}
        <div>
          <label
            htmlFor="typeId"
            className="mb-2 block text-lg font-semibold text-gray-700"
          >
            Type
          </label>
          <select
            id="typeId"
            value={typeId}
            onChange={(e) => setTypeId(Number(e.target.value))}
            required
            className="w-full rounded border border-gray-300 bg-gray-50 px-4 py-2"
          >
            <option value="">Sélectionnez le Type</option>
            {types.map((type) => (
              <option key={type.typeId} value={type.typeId}>
                {type.typeName}
              </option>
            ))}
          </select>
        </div>

        {/* Langue */}
        <div>
          <label
            htmlFor="langId"
            className="mb-2 block text-lg font-semibold text-gray-700"
          >
            Langue
          </label>
          <select
            id="langId"
            value={langId}
            onChange={(e) => setLangId(Number(e.target.value))}
            required
            className="w-full rounded border border-gray-300 bg-gray-50 px-4 py-2"
          >
            <option value="">Sélectionnez la Langue</option>
            {languages.map((lang) => (
              <option key={lang.langId} value={lang.langId}>
                {lang.langName}
              </option>
            ))}
          </select>
        </div>

        {/* Entreprise */}
        <div>
          <label
            htmlFor="companyId"
            className="mb-2 block text-lg font-semibold text-gray-700"
          >
            Entreprise
          </label>
          <select
            id="companyId"
            value={companyId}
            onChange={(e) => setCompanyId(Number(e.target.value))}
            required
            className="w-full rounded border border-gray-300 bg-gray-50 px-4 py-2"
          >
            <option value="">Sélectionnez l'Entreprise</option>
            {companies.map((c) => (
              <option key={c.companyId} value={c.companyId}>
                {c.companyName}
              </option>
            ))}
          </select>
        </div>

        {/* Word File Upload */}
        <div>
          <label className="mb-4 block text-lg font-semibold text-gray-700">
            Document Word
          </label>
          <WordUploadComponent
            onFileUpload={handleFileUpload}
            uploadedFileName={fileName}
          />
        </div>

        {/* Variable Assignments */}
        {extractedVariables.length > 0 && (
          <div>
            <label className="mb-2 block text-lg font-semibold text-gray-700">
              Attribution des Variables
            </label>
            <div className="space-y-4 rounded border border-gray-300 bg-gray-50 p-4">
              <p className="mb-4 text-sm text-gray-600">
                Assignez chaque variable extraite du document à une variable de
                votre liste pour définir son type. Le nom de la variable
                extraite sera utilisé dans le formulaire de génération.
              </p>

              {variableAssignments.map((assignment, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 bg-white p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <label className="mb-1 block text-sm font-medium text-gray-700">
                        Variable extraite du document:
                      </label>
                      <div className="rounded border bg-blue-50 px-3 py-2">
                        <span className="font-mono font-medium text-blue-800">
                          {"{{" + assignment.extractedVarName + "}}"}
                        </span>
                      </div>
                    </div>

                    <div className="text-2xl text-gray-400">→</div>

                    <div className="flex-1">
                      <label className="mb-1 block text-sm font-medium text-gray-700">
                        Assigner à la variable:
                      </label>
                      <select
                        value={assignment.assignedVarId}
                        onChange={(e) =>
                          handleVariableAssignment(
                            assignment.extractedVarName,
                            Number(e.target.value)
                          )
                        }
                        className="w-full rounded border border-gray-300 bg-white px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value={0}>Sélectionner une variable...</option>
                        {allVariables.map((variable) => (
                          <option key={variable.varId} value={variable.varId}>
                            {variable.varKey} ({variable.variableType})
                          </option>
                        ))}
                      </select>
                    </div>

                    {assignment.assignedVarId > 0 && (
                      <div className="flex-shrink-0">
                        <div className="mb-1 text-xs text-gray-500">Type:</div>
                        <span className="inline-flex items-center rounded bg-green-100 px-2 py-1 text-xs font-medium capitalize text-green-800">
                          {assignment.assignedVarType}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3">
                <div className="flex items-start gap-2">
                  <svg
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="text-sm text-blue-800">
                    <p className="mb-1 font-medium">Comment ça fonctionne :</p>
                    <ul className="space-y-1 text-xs">
                      <li>
                        • Chaque variable extraite garde son nom original pour
                        le formulaire
                      </li>
                      <li>
                        • Le type de la variable assignée définit le type de
                        champ dans le formulaire
                      </li>
                      <li>
                        • Vous pouvez assigner plusieurs variables extraites à
                        la même variable de liste
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Validation & Activation */}
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isValidated}
              onChange={(e) => setIsValidated(e.target.checked)}
            />
            <span>Valider</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isActivated}
              onChange={(e) => setIsActivated(e.target.checked)}
            />
            <span>Activer</span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded bg-blue-600 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Enregistrer le Document
        </button>
      </form>
    </div>
  )
}
