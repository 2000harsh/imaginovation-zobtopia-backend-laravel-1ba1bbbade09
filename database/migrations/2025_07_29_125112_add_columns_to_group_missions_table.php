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
        Schema::table('group_missions', function (Blueprint $table) {
            $table->unsignedBigInteger('world_id')->nullable()->after('mission_id');
            $table->unsignedBigInteger('stage_id')->nullable()->after('world_name');

            $table->foreign('world_id')->references('id')->on('mission_worlds')->onDelete('cascade');
            $table->foreign('stage_id')->references('id')->on('mission_stages')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('group_missions', function (Blueprint $table) {
            $table->dropColumn('world_id');
            $table->dropColumn('stage_id');
        });
    }
};
