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
        Schema::create('mission_stages', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('world_id')->nullable();
            $table->foreign('world_id')->references('id')->on('mission_worlds');
            $table->string('stage_name', '255');
            $table->boolean('is_active')->default('1');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mission_stages');
    }
};
