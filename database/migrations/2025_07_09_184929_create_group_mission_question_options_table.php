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
        Schema::create('group_mission_question_options', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('group_mission_question_id')->nullable();
            $table->string('option')->nullable();
            $table->unsignedBigInteger('option_id')->nullable();
            $table->integer('sort_order')->nullable();
            $table->boolean('is_correct')->default(0)->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_mission_question_id')->references('id')->on('group_mission_questions')->onDelete('cascade');
            $table->foreign('option_id')->references('id')->on('question_options')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_mission_question_options');
    }
};
