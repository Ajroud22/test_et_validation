
<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
public function up(): void
{
Schema::table('variables', function (Blueprint $table) {
$table->string('variableType')->default('text')->after('varDescription');
});
}

public function down(): void
{
Schema::table('variables', function (Blueprint $table) {
$table->dropColumn('variableType');
});
}
};
