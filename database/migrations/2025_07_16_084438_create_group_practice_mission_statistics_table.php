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
        Schema::create('group_practice_mission_statistics', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('group_practice_mission_id')->nullable();
            $table->unsignedBigInteger('student_id')->nullable();
            $table->float('reward_points', '20')->nullable();
            $table->time('time_spent')->nullable();
            $table->integer('correct_answers')->nullable();
            $table->integer('total_questions')->nullable();
            $table->integer('number_attempts')->default(1)->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_practice_mission_id', 'gpms_gpm_id_fk')
            ->references('id')->on('group_practice_missions')->onDelete('cascade');
            $table->foreign('student_id')->references('id')->on('students')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_practice_mission_statistics');
    }
};
