<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\WordDocumentService;

class CleanupTempFiles extends Command
{
    /**
     * The name and signature of the console command.
     */
    protected $signature = 'documents:cleanup-temp {--hours=24 : Files older than this many hours will be deleted}';

    /**
     * The console command description.
     */
    protected $description = 'Clean up temporary files generated during document processing';

    /**
     * Execute the console command.
     */
    public function handle(WordDocumentService $wordService): int
    {
        $hours = (int) $this->option('hours');
        
        $this->info("Cleaning up temporary files older than {$hours} hours...");
        
        try {
            $cleaned = $wordService->cleanupTempFiles($hours);
            
            $this->info("Successfully cleaned up {$cleaned} temporary files.");
            
            return Command::SUCCESS;
            
        } catch (\Exception $e) {
            $this->error("Error cleaning up temporary files: " . $e->getMessage());
            
            return Command::FAILURE;
        }
    }
}