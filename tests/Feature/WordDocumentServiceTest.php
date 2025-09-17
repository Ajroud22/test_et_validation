<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Services\WordDocumentService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class WordDocumentServiceTest extends TestCase
{
    use RefreshDatabase;

    private WordDocumentService $wordService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->wordService = new WordDocumentService();
        
        // Create temp directories
        Storage::makeDirectory('documents');
        Storage::makeDirectory('temp');
    }

    protected function tearDown(): void
    {
        // Clean up test files
        $this->wordService->cleanupTempFiles(0);
        parent::tearDown();
    }

    /** @test */
    public function it_can_store_word_file()
    {
        // Create a fake Word file
        $file = UploadedFile::fake()->create('test_document.docx', 100, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
        
        $result = $this->wordService->storeWordFile($file);
        
        $this->assertIsArray($result);
        $this->assertArrayHasKey('file_path', $result);
        $this->assertArrayHasKey('original_filename', $result);
        $this->assertArrayHasKey('file_size', $result);
        $this->assertArrayHasKey('mime_type', $result);
        $this->assertEquals('test_document.docx', $result['original_filename']);
    }

    /** @test */
    public function it_rejects_invalid_file_types()
    {
        $file = UploadedFile::fake()->create('test.txt', 100, 'text/plain');
        
        $this->expectException(\Exception::class);
        $this->expectExceptionMessage('Only Word documents (.doc, .docx) are allowed');
        
        $this->wordService->storeWordFile($file);
    }

    /** @test */
    public function it_rejects_oversized_files()
    {
        // Create a file larger than 50MB
        $file = UploadedFile::fake()->create('large_document.docx', 51 * 1024, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
        
        $this->expectException(\Exception::class);
        $this->expectExceptionMessage('File too large');
        
        $this->wordService->storeWordFile($file);
    }

    /** @test */
    public function it_can_create_sample_word_document_for_testing()
    {
        // This would create a real Word document for testing
        // In a real implementation, you might use PhpWord to create test documents
        $testDocPath = $this->createSampleWordDocument();
        
        $this->assertFileExists($testDocPath);
        
        // Clean up
        unlink($testDocPath);
    }

    /** @test */
    public function it_can_extract_variables_from_simple_content()
    {
        $testDocPath = $this->createSampleWordDocument([
            'content' => 'Hello {{name}}, your order total is {{total}}.'
        ]);
        
        $variables = $this->wordService->extractVariables($testDocPath);
        
        $this->assertIsArray($variables);
        $this->assertContains('name', $variables);
        $this->assertContains('total', $variables);
        $this->assertCount(2, $variables);
        
        unlink($testDocPath);
    }

    /** @test */
    public function it_can_replace_variables_in_document()
    {
        $testDocPath = $this->createSampleWordDocument([
            'content' => 'Hello {{name}}, your order total is {{total}}.'
        ]);
        
        $variables = [
            'name' => 'John Doe',
            'total' => '$150.00'
        ];
        
        $generatedPath = $this->wordService->replaceVariables($testDocPath, $variables);
        
        $this->assertFileExists($generatedPath);
        
        // Clean up
        unlink($testDocPath);
        unlink($generatedPath);
    }

    /** @test */
    public function it_can_analyze_document_complexity()
    {
        $testDocPath = $this->createComplexWordDocument();
        
        $analysis = $this->wordService->analyzeDocument($testDocPath);
        
        $this->assertIsArray($analysis);
        $this->assertArrayHasKey('sections_count', $analysis);
        $this->assertArrayHasKey('paragraphs_count', $analysis);
        $this->assertArrayHasKey('tables_count', $analysis);
        $this->assertArrayHasKey('images_count', $analysis);
        $this->assertArrayHasKey('variables_count', $analysis);
        $this->assertArrayHasKey('estimated_processing_time', $analysis);
        
        $this->assertGreaterThan(0, $analysis['estimated_processing_time']);
        
        unlink($testDocPath);
    }

    /** @test */
    public function it_can_process_complex_template()
    {
        $testDocPath = $this->createComplexWordDocument();
        
        $data = [
            'client_name' => 'Acme Corporation',
            'invoice_number' => 'INV-2024-001',
            'total_amount' => '$2,500.00',
            'date' => '2024-01-15'
        ];
        
        $options = [
            'generate_pdf' => false,
            'paper_size' => 'A4',
            'orientation' => 'portrait'
        ];
        
        $result = $this->wordService->processComplexTemplate($testDocPath, $data, $options);
        
        $this->assertIsArray($result);
        $this->assertArrayHasKey('word_path', $result);
        $this->assertArrayHasKey('pdf_path', $result);
        $this->assertArrayHasKey('processing_time', $result);
        
        $this->assertFileExists($result['word_path']);
        $this->assertNull($result['pdf_path']); // PDF not requested
        
        // Clean up
        unlink($testDocPath);
        unlink($result['word_path']);
    }

    /** @test */
    public function it_can_clean_up_temp_files()
    {
        // Create some test files in temp directory
        $tempDir = storage_path('app/temp');
        $testFile1 = $tempDir . '/test1_' . time() . '.docx';
        $testFile2 = $tempDir . '/test2_' . time() . '.pdf';
        
        file_put_contents($testFile1, 'test content 1');
        file_put_contents($testFile2, 'test content 2');
        
        // Set old modification time
        touch($testFile1, time() - 3600); // 1 hour ago
        touch($testFile2, time() - 7200); // 2 hours ago
        
        $cleaned = $this->wordService->cleanupTempFiles(0); // Clean files older than 0 hours
        
        $this->assertGreaterThanOrEqual(2, $cleaned);
        $this->assertFileDoesNotExist($testFile1);
        $this->assertFileDoesNotExist($testFile2);
    }

    /**
     * Create a sample Word document for testing
     */
    private function createSampleWordDocument(array $options = []): string
    {
        $phpWord = new \PhpOffice\PhpWord\PhpWord();
        
        // Add a section
        $section = $phpWord->addSection();
        
        // Add content
        $content = $options['content'] ?? 'Sample document with {{variable1}} and {{variable2}}.';
        $section->addText($content);
        
        // Save to temp file
        $tempPath = storage_path('app/temp/test_document_' . uniqid() . '.docx');
        $writer = \PhpOffice\PhpWord\IOFactory::createWriter($phpWord, 'Word2007');
        $writer->save($tempPath);
        
        return $tempPath;
    }

    /**
     * Create a complex Word document for testing
     */
    private function createComplexWordDocument(): string
    {
        $phpWord = new \PhpOffice\PhpWord\PhpWord();
        
        // Add a section with header and footer
        $section = $phpWord->addSection();
        
        // Add header
        $header = $section->addHeader();
        $header->addText('Document Header with {{company_name}}');
        
        // Add main content
        $section->addText('Invoice for {{client_name}}');
        $section->addText('Invoice Number: {{invoice_number}}');
        $section->addText('Date: {{date}}');
        
        // Add a table
        $table = $section->addTable();
        $table->addRow();
        $table->addCell(3000)->addText('Description');
        $table->addCell(2000)->addText('Amount');
        
        $table->addRow();
        $table->addCell(3000)->addText('Service {{service_type}}');
        $table->addCell(2000)->addText('{{total_amount}}');
        
        // Add footer
        $footer = $section->addFooter();
        $footer->addText('Total: {{total_amount}}');
        
        // Save to temp file
        $tempPath = storage_path('app/temp/complex_document_' . uniqid() . '.docx');
        $writer = \PhpOffice\PhpWord\IOFactory::createWriter($phpWord, 'Word2007');
        $writer->save($tempPath);
        
        return $tempPath;
    }
}