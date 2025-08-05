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
        Schema::create('group_practice_mission_questions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('group_practice_mission_id')->nullable();
            $table->unsignedBigInteger('student_id')->nullable();
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->unsignedBigInteger('practice_mission_id')->nullable();
            $table->unsignedBigInteger('question_id')->nullable();
            $table->string('question_image', '255')->nullable();
            $table->text('question')->nullable();
            $table->integer('sort_order')->nullable();
            $table->integer('number_attempts')->default(1)->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_practice_mission_id', 'gpmq_gpm_id_fk')
            ->references('id')->on('group_practice_missions')->onDelete('cascade');
            $table->foreign('student_id')->references('id')->on('students')->onDelete('cascade');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
            $table->foreign('practice_mission_id')->references('id')->on('practice_missions')->onDelete('cascade');
            $table->foreign('question_id')->references('id')->on('mission_questions')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_practice_mission_questions');
    }
};
