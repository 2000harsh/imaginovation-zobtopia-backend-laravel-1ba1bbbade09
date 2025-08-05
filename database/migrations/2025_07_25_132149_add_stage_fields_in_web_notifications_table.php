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
        Schema::table('web_notifications', function (Blueprint $table) {
            $table->unsignedBigInteger('stage_id')->nullable()->after('sender');
            $table->integer('mission_count')->nullable()->after('stage_id');

            $table->foreign('stage_id')->references('id')->on('mission_stages')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('web_notifications', function (Blueprint $table) {
            $table->dropColumn('stage_id');
            $table->dropColumn('mission_count');
        });
    }
};
