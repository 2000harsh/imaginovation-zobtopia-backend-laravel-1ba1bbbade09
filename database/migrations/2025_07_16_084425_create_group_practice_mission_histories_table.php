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
        Schema::create('group_practice_mission_histories', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('group_practice_mission_id')->nullable();
            $table->unsignedBigInteger('student_id')->nullable();
            $table->unsignedBigInteger('group_practice_mission_question_id')->nullable();
            $table->unsignedBigInteger('group_practice_mission_question_option_id')->nullable();
            $table->boolean('is_correct')->default(0)->nullable();
            $table->timestamp('start_at')->nullable();
            $table->timestamp('end_at')->nullable();
            $table->enum('status', ['pending', 'in_progress', 'completed'])->default('pending')->nullable();
            $table->integer('number_attempts')->default(1)->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_practice_mission_id', 'gpmh_gpm_id_fk')
                ->references('id')->on('group_practice_missions')->onDelete('cascade');
            $table->foreign('student_id')->references('id')->on('students')->onDelete('cascade');
            $table->foreign('group_practice_mission_question_id', 'gpmg_gpmq_id_fk')->references('id')->on('group_practice_mission_questions')->onDelete('cascade');
            $table->foreign('group_practice_mission_question_option_id', 'gpmh_gpmqo_id_fk')->references('id')->on('group_practice_mission_question_options')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_practice_mission_histories');
    }
};
