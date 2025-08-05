<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('quotes', function (Blueprint $table) {
            $table->id();
            $table->enum('assign_to',['principal', 'teacher', 'student']);
            $table->string('title', '255');
            $table->text('description')->nullable();
            $table->boolean('is_active')->default('1');
            $table->unsignedInteger('liked')->default(0);
            $table->unsignedInteger('hearted')->default(0);
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quotes');
    }
};
