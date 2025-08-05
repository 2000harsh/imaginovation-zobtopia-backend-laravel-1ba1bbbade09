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
        Schema::create('group_mission_histories', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('group_mission_id')->nullable();
            $table->unsignedBigInteger('student_id')->nullable();
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->unsignedBigInteger('group_mission_question_id')->nullable();
            $table->unsignedBigInteger('group_mission_question_option_id')->nullable();
            $table->boolean('is_correct')->default(0)->nullable();
            $table->timestamp('start_at')->nullable();
            $table->timestamp('end_at')->nullable();
            $table->enum('status', ['pending', 'in_progress', 'completed'])->default('pending')->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_mission_id')->references('id')->on('group_missions')->onDelete('cascade');
            $table->foreign('student_id')->references('id')->on('students')->onDelete('cascade');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
            $table->foreign('group_mission_question_id')->references('id')->on('group_mission_questions')->onDelete('cascade');
            $table->foreign('group_mission_question_option_id')->references('id')->on('group_mission_question_options')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_mission_histories');
    }
};
