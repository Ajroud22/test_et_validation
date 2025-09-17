<?php

namespace App\Services;

use PhpOffice\PhpWord\IOFactory;
use PhpOffice\PhpWord\PhpWord;
use PhpOffice\PhpWord\TemplateProcessor;
use PhpOffice\PhpWord\Writer\PDF\DomPDF;
use PhpOffice\PhpWord\Settings;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;

class WordDocumentService
{
    private array $supportedFormats = ['doc', 'docx'];
    private string $tempDirectory;
    
    public function __construct()
    {
        $this->tempDirectory = storage_path('app/temp');
        $this->ensureDirectoryExists($this->tempDirectory);
        
        // Configure PhpWord settings for better compatibility
        Settings::setOutputEscapingEnabled(false);
        Settings::setZipClass(Settings::PCLZIP);
    }
    
    /**
     * Extract variables from Word document content
     * Variables are expected to be in format {{variableName}}
     * Enhanced to handle complex documents with tables, headers, footers
     */
    public function extractVariables(string $filePath): array
    {
        try {
            Log::info('Extracting variables from Word document', ['file_path' => $filePath]);
            
            // Load the Word document
            $phpWord = IOFactory::load($filePath);
            
            $variables = [];
            $textContent = '';
            
            // Extract text from all sections including headers and footers
            foreach ($phpWord->getSections() as $section) {
                // Extract from main content
                foreach ($section->getElements() as $element) {
                    $textContent .= $this->extractTextFromElement($element) . ' ';
                }
                
                // Extract from headers
                foreach ($section->getHeaders() as $header) {
                    foreach ($header->getElements() as $element) {
                        $textContent .= $this->extractTextFromElement($element) . ' ';
                    }
                }
                
                // Extract from footers
                foreach ($section->getFooters() as $footer) {
                    foreach ($footer->getElements() as $element) {
                        $textContent .= $this->extractTextFromElement($element) . ' ';
                    }
                }
            }
            
            // Find all variables in {{variableName}} format
            preg_match_all('/\{\{([^}]+)\}\}/', $textContent, $matches);
            
            if (!empty($matches[1])) {
                foreach ($matches[1] as $variable) {
                    $variable = trim($variable);
                    if (!in_array($variable, $variables)) {
                        $variables[] = $variable;
                    }
                }
            }
            
            Log::info('Variables extracted successfully', [
                'variables_count' => count($variables),
                'variables' => $variables
            ]);
            
            return $variables;
            
        } catch (\Exception $e) {
            Log::error('Error extracting variables from Word document', [
                'file_path' => $filePath,
                'error' => $e->getMessage()
            ]);
            throw new \Exception('Error extracting variables from Word document: ' . $e->getMessage());
        }
    }
    
    /**
     * Extract text content from document element
     * Enhanced to handle tables, text runs, and complex structures
     */
    private function extractTextFromElement($element): string
    {
        $text = '';
        
        try {
            // Handle different element types
            if (method_exists($element, 'getText')) {
                $text = $element->getText();
            } elseif (method_exists($element, 'getElements')) {
                // Handle containers like paragraphs, table cells
                foreach ($element->getElements() as $subElement) {
                    $text .= $this->extractTextFromElement($subElement) . ' ';
                }
            } elseif (method_exists($element, 'getRows')) {
                // Handle tables
                foreach ($element->getRows() as $row) {
                    foreach ($row->getCells() as $cell) {
                        foreach ($cell->getElements() as $cellElement) {
                            $text .= $this->extractTextFromElement($cellElement) . ' ';
                        }
                    }
                }
            } elseif (method_exists($element, 'getCells')) {
                // Handle table rows
                foreach ($element->getCells() as $cell) {
                    foreach ($cell->getElements() as $cellElement) {
                        $text .= $this->extractTextFromElement($cellElement) . ' ';
                    }
                }
            }
        } catch (\Exception $e) {
            Log::warning('Error extracting text from element', [
                'element_type' => get_class($element),
                'error' => $e->getMessage()
            ]);
        }
        
        return $text;
    }
    
    /**
     * Store uploaded Word file and return file information
     * Enhanced with better validation and security
     */
    public function storeWordFile(UploadedFile $file): array
    {
        try {
            // Enhanced validation
            $this->validateWordFile($file);
            
            // Generate secure unique filename
            $extension = $file->getClientOriginalExtension();
            $filename = uniqid('doc_' . time() . '_') . '.' . $extension;
            
            // Store file in documents directory
            $filePath = $file->storeAs('documents', $filename, 'local');
            
            $fileInfo = [
                'file_path' => $filePath,
                'original_filename' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'mime_type' => $file->getClientMimeType(),
                'extension' => $extension,
                'stored_filename' => $filename,
            ];
            
            Log::info('Word file stored successfully', $fileInfo);
            
            return $fileInfo;
            
        } catch (\Exception $e) {
            Log::error('Error storing Word file', [
                'original_filename' => $file->getClientOriginalName(),
                'error' => $e->getMessage()
            ]);
            throw $e;
        }
    }
    
    /**
     * Validate uploaded Word file
     */
    private function validateWordFile(UploadedFile $file): void
    {
        // Check file extension
        $extension = strtolower($file->getClientOriginalExtension());
        if (!in_array($extension, $this->supportedFormats)) {
            throw new \Exception('Only Word documents (.doc, .docx) are allowed. Uploaded: ' . $extension);
        }
        
        // Check MIME type
        $allowedMimeTypes = [
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/octet-stream' // Sometimes .docx files are detected as this
        ];
        
        if (!in_array($file->getClientMimeType(), $allowedMimeTypes)) {
            throw new \Exception('Invalid file type. Expected Word document, got: ' . $file->getClientMimeType());
        }
        
        // Check file size (max 50MB)
        $maxSize = 50 * 1024 * 1024; // 50MB in bytes
        if ($file->getSize() > $maxSize) {
            throw new \Exception('File too large. Maximum size: 50MB, uploaded: ' . round($file->getSize() / 1024 / 1024, 2) . 'MB');
        }
        
        // Basic file integrity check
        if (!$file->isValid()) {
            throw new \Exception('Uploaded file is corrupted or invalid');
        }
    }
    
    /**
     * Replace variables in Word document with provided values
     * Enhanced to handle complex templates with tables, images, and formatting
     */
    public function replaceVariables(string $filePath, array $variables): string
    {
        try {
            Log::info('Processing Word template', [
                'file_path' => $filePath,
                'variables_count' => count($variables)
            ]);
            
            $templateProcessor = new TemplateProcessor($filePath);
            
            // Get all variables in the template
            $templateVariables = $templateProcessor->getVariables();
            
            // Replace simple variables
            foreach ($variables as $variable => $value) {
                $templateProcessor->setValue($variable, $this->formatValueForTemplate($value));
            }
            
            // Handle table rows if needed (for repeating data)
            $this->handleTableRows($templateProcessor, $variables);
            
            // Generate output filename
            $outputPath = $this->tempDirectory . '/' . uniqid('generated_') . '_' . time() . '.docx';
            
            $templateProcessor->saveAs($outputPath);
            
            Log::info('Word template processed successfully', ['output_path' => $outputPath]);
            
            return $outputPath;
            
        } catch (\Exception $e) {
            Log::error('Error processing Word document template', [
                'file_path' => $filePath,
                'variables' => array_keys($variables),
                'error' => $e->getMessage()
            ]);
            throw new \Exception('Error processing Word document template: ' . $e->getMessage());
        }
    }
    
    /**
     * Format value for template replacement
     */
    private function formatValueForTemplate($value): string
    {
        if (is_null($value)) {
            return '';
        }
        
        if (is_bool($value)) {
            return $value ? 'Yes' : 'No';
        }
        
        if (is_array($value) || is_object($value)) {
            return json_encode($value);
        }
        
        // Preserve line breaks in Word documents
        return str_replace("\n", "\r\n", (string)$value);
    }
    
    /**
     * Handle table rows for repeating data
     */
    private function handleTableRows(TemplateProcessor $templateProcessor, array $variables): void
    {
        // Look for array variables that should be used for table rows
        foreach ($variables as $key => $value) {
            if (is_array($value) && !empty($value) && is_array($value[0])) {
                // This is a 2D array suitable for table rows
                try {
                    $templateProcessor->cloneRowAndSetValues($key, $value);
                } catch (\Exception $e) {
                    Log::warning('Could not process table rows for variable', [
                        'variable' => $key,
                        'error' => $e->getMessage()
                    ]);
                }
            }
        }
    }
    
    /**
     * Get full file path for stored document
     */
    public function getFullFilePath(string $relativePath): string
    {
        return Storage::path($relativePath);
    }
    
    /**
     * Convert Word document to PDF
     * Enhanced to preserve formatting, images, tables, etc.
     */
    public function convertToPdf(string $wordFilePath, array $options = []): string
    {
        try {
            Log::info('Converting Word document to PDF', ['word_file' => $wordFilePath]);
            
            // Load the Word document
            $phpWord = IOFactory::load($wordFilePath);
            
            // Configure PDF settings
            $this->configurePdfSettings($options);
            
            // Generate PDF output path
            $pdfPath = $this->tempDirectory . '/' . uniqid('pdf_') . '_' . time() . '.pdf';
            
            // Create PDF writer
            $pdfWriter = IOFactory::createWriter($phpWord, 'PDF');
            
            // Save as PDF
            $pdfWriter->save($pdfPath);
            
            Log::info('Word document converted to PDF successfully', ['pdf_path' => $pdfPath]);
            
            return $pdfPath;
            
        } catch (\Exception $e) {
            Log::error('Error converting Word document to PDF', [
                'word_file' => $wordFilePath,
                'error' => $e->getMessage()
            ]);
            throw new \Exception('Error converting Word document to PDF: ' . $e->getMessage());
        }
    }
    
    /**
     * Configure PDF settings for optimal output
     */
    private function configurePdfSettings(array $options): void
    {
        // Set PDF renderer
        $domPdfPath = base_path('vendor/dompdf/dompdf');
        Settings::setPdfRendererPath($domPdfPath);
        Settings::setPdfRenderer(Settings::PDF_RENDERER_DOMPDF);
        
        // Configure paper size and orientation
        $paperSize = $options['paper_size'] ?? 'A4';
        $orientation = $options['orientation'] ?? 'portrait';
        
        // Additional PDF settings
        if (isset($options['font_dir'])) {
            Settings::setTempDir($options['font_dir']);
        }
    }
    
    /**
     * Process complex Word template with advanced features
     */
    public function processComplexTemplate(string $filePath, array $data, array $options = []): array
    {
        try {
            Log::info('Processing complex Word template', [
                'file_path' => $filePath,
                'data_keys' => array_keys($data),
                'options' => $options
            ]);
            
            // Step 1: Replace variables
            $processedWordPath = $this->replaceVariables($filePath, $data);
            
            // Step 2: Handle images if provided
            if (!empty($data['images'])) {
                $processedWordPath = $this->replaceImages($processedWordPath, $data['images']);
            }
            
            // Step 3: Convert to PDF if requested
            $pdfPath = null;
            if ($options['generate_pdf'] ?? false) {
                $pdfPath = $this->convertToPdf($processedWordPath, $options);
            }
            
            $result = [
                'word_path' => $processedWordPath,
                'pdf_path' => $pdfPath,
                'processing_time' => microtime(true) - ($_SERVER['REQUEST_TIME_FLOAT'] ?? microtime(true)),
            ];
            
            Log::info('Complex template processed successfully', $result);
            
            return $result;
            
        } catch (\Exception $e) {
            Log::error('Error processing complex template', [
                'file_path' => $filePath,
                'error' => $e->getMessage()
            ]);
            throw $e;
        }
    }
    
    /**
     * Replace images in Word document
     */
    public function replaceImages(string $filePath, array $images): string
    {
        try {
            $templateProcessor = new TemplateProcessor($filePath);
            
            foreach ($images as $placeholder => $imagePath) {
                if (file_exists($imagePath)) {
                    $templateProcessor->setImageValue($placeholder, $imagePath);
                } else {
                    Log::warning('Image file not found for replacement', [
                        'placeholder' => $placeholder,
                        'image_path' => $imagePath
                    ]);
                }
            }
            
            $outputPath = $this->tempDirectory . '/' . uniqid('img_processed_') . '_' . time() . '.docx';
            $templateProcessor->saveAs($outputPath);
            
            return $outputPath;
            
        } catch (\Exception $e) {
            Log::error('Error replacing images in Word document', [
                'file_path' => $filePath,
                'error' => $e->getMessage()
            ]);
            throw new \Exception('Error replacing images: ' . $e->getMessage());
        }
    }
    
    /**
     * Analyze Word document structure and complexity
     */
    public function analyzeDocument(string $filePath): array
    {
        try {
            $phpWord = IOFactory::load($filePath);
            
            $analysis = [
                'sections_count' => 0,
                'paragraphs_count' => 0,
                'tables_count' => 0,
                'images_count' => 0,
                'variables_count' => 0,
                'has_headers' => false,
                'has_footers' => false,
                'has_complex_formatting' => false,
                'estimated_processing_time' => 0,
            ];
            
            $variables = [];
            
            foreach ($phpWord->getSections() as $section) {
                $analysis['sections_count']++;
                
                // Check headers and footers
                if (count($section->getHeaders()) > 0) {
                    $analysis['has_headers'] = true;
                }
                if (count($section->getFooters()) > 0) {
                    $analysis['has_footers'] = true;
                }
                
                // Analyze elements
                foreach ($section->getElements() as $element) {
                    $this->analyzeElement($element, $analysis, $variables);
                }
            }
            
            $analysis['variables_count'] = count($variables);
            $analysis['variables'] = $variables;
            
            // Estimate processing time based on complexity
            $analysis['estimated_processing_time'] = $this->estimateProcessingTime($analysis);
            
            return $analysis;
            
        } catch (\Exception $e) {
            Log::error('Error analyzing Word document', [
                'file_path' => $filePath,
                'error' => $e->getMessage()
            ]);
            throw new \Exception('Error analyzing document: ' . $e->getMessage());
        }
    }
    
    /**
     * Analyze individual document element
     */
    private function analyzeElement($element, array &$analysis, array &$variables): void
    {
        $elementType = get_class($element);
        
        if (strpos($elementType, 'TextRun') !== false || strpos($elementType, 'Paragraph') !== false) {
            $analysis['paragraphs_count']++;
            
            // Extract variables from text
            $text = $this->extractTextFromElement($element);
            preg_match_all('/\{\{([^}]+)\}\}/', $text, $matches);
            if (!empty($matches[1])) {
                foreach ($matches[1] as $variable) {
                    $variables[] = trim($variable);
                }
            }
        } elseif (strpos($elementType, 'Table') !== false) {
            $analysis['tables_count']++;
            $analysis['has_complex_formatting'] = true;
        } elseif (strpos($elementType, 'Image') !== false) {
            $analysis['images_count']++;
            $analysis['has_complex_formatting'] = true;
        }
    }
    
    /**
     * Estimate processing time based on document complexity
     */
    private function estimateProcessingTime(array $analysis): float
    {
        $baseTime = 1.0; // Base 1 second
        $baseTime += $analysis['sections_count'] * 0.5;
        $baseTime += $analysis['paragraphs_count'] * 0.1;
        $baseTime += $analysis['tables_count'] * 2.0;
        $baseTime += $analysis['images_count'] * 3.0;
        $baseTime += $analysis['variables_count'] * 0.2;
        
        if ($analysis['has_complex_formatting']) {
            $baseTime *= 1.5;
        }
        
        return round($baseTime, 2);
    }
    
    /**
     * Clean up temporary files
     */
    public function cleanupTempFiles(int $olderThanHours = 24): int
    {
        $cleaned = 0;
        $cutoffTime = time() - ($olderThanHours * 3600);
        
        try {
            $files = glob($this->tempDirectory . '/*');
            
            foreach ($files as $file) {
                if (is_file($file) && filemtime($file) < $cutoffTime) {
                    if (unlink($file)) {
                        $cleaned++;
                    }
                }
            }
            
            Log::info('Temporary files cleaned up', [
                'files_cleaned' => $cleaned,
                'older_than_hours' => $olderThanHours
            ]);
            
        } catch (\Exception $e) {
            Log::error('Error cleaning up temporary files', ['error' => $e->getMessage()]);
        }
        
        return $cleaned;
    }
    
    /**
     * Ensure directory exists
     */
    private function ensureDirectoryExists(string $directory): void
    {
        if (!is_dir($directory)) {
            mkdir($directory, 0755, true);
        }
    }
}