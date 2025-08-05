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
        Schema::create('achievement_details', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('achievement_id')->nullable();
            $table->unsignedBigInteger('student_id')->nullable();
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->unsignedBigInteger('group_mission_id')->nullable();
            $table->unsignedBigInteger('group_practice_mission_id')->nullable();
            $table->string('message_title', '255')->nullable();
            $table->string('message_desc', '255')->nullable();
            $table->string('value', '255')->nullable();
            $table->timestamps();

            $table->foreign('achievement_id')->references('id')->on('achievements')->onDelete('cascade');
            $table->foreign('student_id')->references('id')->on('students')->onDelete('cascade');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
            $table->foreign('group_mission_id')->references('id')->on('group_missions')->onDelete('cascade');
            $table->foreign('group_practice_mission_id')
            ->references('id')->on('group_practice_missions')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('achievement_details');
    }
};
