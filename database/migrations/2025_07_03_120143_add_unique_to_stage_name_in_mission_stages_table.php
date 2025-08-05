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
        Schema::table('mission_stages', function (Blueprint $table) {
            $table->unique(['stage_name', 'world_id'], 'stage_name_world_id_unique');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('mission_stages', function (Blueprint $table) {
            $table->dropUnique('stage_name_world_id_unique');
        });
    }
};
