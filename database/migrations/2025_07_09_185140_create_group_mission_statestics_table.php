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
        Schema::create('group_mission_statestics', function (Blueprint $table)
        {
            $table->id();
            $table->unsignedBigInteger('group_mission_id')->nullable();
            $table->unsignedBigInteger('student_id')->nullable();
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->float('reward_points', '20')->nullable();
            $table->time('time_spent')->nullable();
            $table->integer('correct_answers')->nullable();
            $table->integer('total_questions')->nullable();
            $table->integer('number_attempts')->default(1)->nullable();
            $table->enum('status', ['pending', 'in_progress', 'completed'])->default('pending')->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_mission_id')->references('id')->on('group_missions')->onDelete('cascade');
            $table->foreign('student_id')->references('id')->on('students')->onDelete('cascade');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_mission_statestics');
    }
};
