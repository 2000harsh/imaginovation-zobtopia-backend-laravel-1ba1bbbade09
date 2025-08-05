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
        Schema::table('mission_worlds', function (Blueprint $table) {
            $table->boolean('is_archived')->after('is_active')->default('0')->comment('0 = Not Archived, 1 = Archived');
        });

        Schema::table('mission_stages', function (Blueprint $table) {
            $table->boolean('is_archived')->after('is_active')->default('0')->comment('0 = Not Archived, 1 = Archived');
        });

        Schema::table('missions', function (Blueprint $table) {
            $table->boolean('is_archived')->after('is_active')->default('0')->comment('0 = Not Archived, 1 = Archived');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('mission_worlds', function (Blueprint $table) {
            $table->dropColumn('is_archived');
        });

        Schema::table('mission_stages', function (Blueprint $table) {
            $table->dropColumn('is_archived');
        });

        Schema::table('missions', function (Blueprint $table) {
            $table->dropColumn('is_archived');
        });
    }
};
