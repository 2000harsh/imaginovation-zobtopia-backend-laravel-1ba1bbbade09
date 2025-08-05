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
        // Drop constraints and column BEFORE renaming the table
        Schema::table('classroom_teacher', function (Blueprint $table) {
            $table->unsignedBigInteger('classroom_id')->nullable()->change();
        });

        // Now rename the table
        Schema::rename('classroom_teacher', 'grade_teacher');

        // Add new column and constraints to the new table
        Schema::table('grade_teacher', function (Blueprint $table) {
            $table->dropColumn(['created_at', 'updated_at']);
            $table->unsignedBigInteger('grade_id')->after('teacher_id')->nullable();
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
            $table->unique(['teacher_id', 'grade_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Rename the table back first
        Schema::rename('grade_teacher', 'classroom_teacher');

        Schema::table('classroom_teacher', function (Blueprint $table) {
            $table->unsignedBigInteger('classroom_id')->nullable(false)->change();

            $table->dropForeign(['grade_id']);
            $table->dropColumn('grade_id');

            $table->dropUnique(['teacher_id', 'grade_id']);
            $table->unique(['teacher_id', 'classroom_id']);

            $table->timestamps();
        });
    }
};
