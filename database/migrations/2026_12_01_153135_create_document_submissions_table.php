
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('document_submissions', function (Blueprint $table) {
            $table->id();

            // Requester
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            // Document details
            $table->string('document_type');
            $table->string('title', 200);
            $table->string('sender', 150);
            $table->string('recipient', 150)->nullable();
            $table->date('document_date');
            $table->string('office', 150);
            $table->text('description')->nullable();

            // Attachment
            $table->string('file_path');

            // Admin/Personnel review
            $table->string('status')->default('pending');
            $table->foreignId('reviewed_by')->nullable()
                ->constrained('users')->nullOnDelete();
            $table->text('review_notes')->nullable();
            $table->timestamp('reviewed_at')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('document_submissions');
    }
};
