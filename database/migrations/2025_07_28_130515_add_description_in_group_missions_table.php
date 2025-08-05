<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('group_missions', function (Blueprint $table) {
            $table->text('mission_description')->after('mission_name');
        });

        // Update existing records to set a default value for mission_description
        DB::table('group_missions')->update(['mission_description' => 'Learn the basics of multiplication with step-by-step tasks designed to build your confidence.']);        
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('group_missions', function (Blueprint $table) {
            $table->dropColumn('mission_description');
        });
    }
};
