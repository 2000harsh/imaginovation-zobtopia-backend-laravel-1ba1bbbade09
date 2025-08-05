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
        Schema::create('classroom_teacher', function (Blueprint $table) {
            $table->id();
            $table->foreignId('teacher_id')->constrained()->onDelete('cascade');
            $table->foreignId('classroom_id')->constrained()->onDelete('cascade');
            $table->timestamps();

            $table->unique(['teacher_id', 'classroom_id']);
        });

        Schema::table('teachers', function (Blueprint $table) {
            $table->dropForeign(['grade_id']);
            $table->dropForeign(['classroom_id']);
            $table->dropColumn(['grade_id', 'classroom_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('classroom_teacher');

        Schema::table('teachers', function (Blueprint $table) {
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->unsignedBigInteger('classroom_id')->nullable();

            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
            $table->foreign('classroom_id')->references('id')->on('classrooms')->onDelete('cascade');
        });
    }
};
