import { useCallback, useState } from "react"

import mammoth from "mammoth"

interface WordUploadComponentProps {
  onFileUpload: (content: string, variables: string[], fileName: string) => void
  uploadedFileName?: string
}

export default function WordUploadComponent({
  onFileUpload,
  uploadedFileName,
}: WordUploadComponentProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [extractedVariables, setExtractedVariables] = useState<string[]>([])

  const extractVariables = (text: string): string[] => {
    // More robust regex to handle various spacing and formatting
    const variableRegex = /\{\{\s*([^}]+?)\s*\}\}/g
    const variables = new Set<string>()
    let match

    // Extract from HTML content
    while ((match = variableRegex.exec(text)) !== null) {
      const variableName = match[1].trim()
      if (variableName) {
        variables.add(variableName)
      }
    }

    // Also try extracting from plain text version to catch any missed variables
    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = text
    const plainText = tempDiv.textContent || tempDiv.innerText || ""

    const plainTextRegex = /\{\{\s*([^}]+?)\s*\}\}/g
    let plainMatch
    while ((plainMatch = plainTextRegex.exec(plainText)) !== null) {
      const variableName = plainMatch[1].trim()
      if (variableName) {
        variables.add(variableName)
      }
    }

    return Array.from(variables)
  }

  const processWordFile = useCallback(
    async (file: File) => {
      if (!file.name.endsWith(".docx")) {
        alert("Veuillez sélectionner un fichier Word (.docx)")
        return
      }

      setIsProcessing(true)

      try {
        const arrayBuffer = await file.arrayBuffer()

        // Use convertToHtml to preserve formatting instead of extractRawText
        const result = await mammoth.convertToHtml({ arrayBuffer })
        const htmlContent = result.value

        // Extract variables from the HTML content
        const variables = extractVariables(htmlContent)

        setExtractedVariables(variables)
        onFileUpload(htmlContent, variables, file.name)
      } catch (error) {
        alert("Erreur lors du traitement du fichier Word")
      } finally {
        setIsProcessing(false)
      }
    },
    [onFileUpload]
  )

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      processWordFile(file)
    }
  }

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      setIsDragOver(false)

      const file = event.dataTransfer.files?.[0]
      if (file) {
        processWordFile(file)
      }
    },
    [processWordFile]
  )

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (event: React.DragEvent) => {
    event.preventDefault()
    setIsDragOver(false)
  }

  return (
    <div className="space-y-4">
      {/* File Upload Area */}
      <div
        className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          isDragOver
            ? "border-blue-400 bg-blue-50"
            : "border-gray-300 hover:border-gray-400"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {isProcessing ? (
          <div className="flex flex-col items-center">
            <div className="mb-4 h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
            <p className="text-gray-600">Traitement du fichier Word...</p>
            <p className="mt-1 text-sm text-gray-500">
              Préservation du formatage en cours...
            </p>
          </div>
        ) : (
          <>
            <svg
              className="mx-auto mb-4 h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mb-2 text-lg font-medium text-gray-900">
              Télécharger un document Word
            </p>
            <p className="mb-4 text-gray-600">
              Glissez-déposez votre fichier .docx ici ou cliquez pour
              sélectionner
            </p>
            <input
              type="file"
              accept=".docx"
              onChange={handleFileChange}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            <button
              type="button"
              className="rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
            >
              Sélectionner un fichier
            </button>
          </>
        )}
      </div>

      {/* Uploaded File Info */}
      {uploadedFileName && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4">
          <div className="flex items-center">
            <svg
              className="mr-2 h-5 w-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium text-green-800">
              {uploadedFileName}
            </span>
          </div>
        </div>
      )}

      {/* Extracted Variables */}
      {extractedVariables.length > 0 && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <h3 className="mb-2 font-medium text-blue-900">
            Variables détectées ({extractedVariables.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {extractedVariables.map((variable, index) => (
              <span
                key={index}
                className="rounded bg-blue-100 px-2 py-1 text-sm text-blue-800"
              >
                {`{{${variable}}}`}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <h3 className="mb-2 font-medium text-gray-900">Instructions</h3>
        <ul className="space-y-1 text-sm text-gray-600">
          <li>
            • Utilisez le format{" "}
            <code className="rounded bg-gray-200 px-1">{"{{variable}}"}</code>{" "}
            dans votre document Word
          </li>
          <li>
            • Exemple:{" "}
            <code className="rounded bg-gray-200 px-1">{"{{nom}}"}</code>,{" "}
            <code className="rounded bg-gray-200 px-1">{"{{prix}}"}</code>,{" "}
            <code className="rounded bg-gray-200 px-1">{"{{date}}"}</code>
          </li>
          <li>
            • Le formatage complet du document sera préservé dans le PDF généré
            (arrière-plan, polices, mise en page)
          </li>
          <li>
            • Les variables seront automatiquement détectées et affichées
            ci-dessus
          </li>
          <li>• Seuls les fichiers .docx sont supportés</li>
          <li>
            • <strong>Astuce:</strong> Si une variable n'est pas détectée,
            vérifiez qu'il n'y a pas d'espaces supplémentaires dans les
            accolades
          </li>
        </ul>
      </div>
    </div>
  )
}
