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
        Schema::create('group_missions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('group_id')->nullable();
            $table->unsignedBigInteger('mission_id')->nullable();
            $table->string('world_name', '255')->nullable();
            $table->string('stage_name', '255')->nullable();
            $table->string('mission_name', '255')->nullable();
            $table->string('difficulty_level', '50')->nullable();
            $table->string('image', '255')->nullable();
            $table->float('reward_points', '20')->nullable();
            $table->timestamp('assigned_at')->nullable();
            $table->time('task_time')->nullable();
            $table->date('due_date')->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->foreign('group_id')->references('id')->on('groups')->onDelete('cascade');
            $table->foreign('mission_id')->references('id')->on('missions')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('group_missions');
    }
};
