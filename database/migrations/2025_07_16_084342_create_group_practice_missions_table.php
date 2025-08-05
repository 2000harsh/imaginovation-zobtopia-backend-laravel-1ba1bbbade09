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
        Schema::create('group_practice_missions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('group_mission_id')->nullable();
            $table->unsignedBigInteger('mission_id')->nullable();
            $table->string('mission_name', '255')->nullable();
            $table->string('image', '255')->nullable();
            $table->integer('number_attempts')->default(1)->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_mission_id')->references('id')->on('group_missions');
            $table->foreign('mission_id')->references('id')->on('practice_missions');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_practice_missions');
    }
};
