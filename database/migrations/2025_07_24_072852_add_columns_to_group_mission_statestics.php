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
        Schema::table('group_mission_statestics', function (Blueprint $table) {
            $table->dropColumn('status');
            $table->decimal('percentage', 5, 2)->nullable()->after('total_questions');
            $table->integer('skip_questions')->nullable()->after('percentage');
        });

        Schema::table('group_practice_mission_statistics', function (Blueprint $table) {
            $table->decimal('percentage', 5, 2)->nullable()->after('total_questions');
            $table->integer('skip_questions')->nullable()->after('percentage');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('group_mission_statestics', function (Blueprint $table) {
            $table->enum('status', ['pending', 'in_progress', 'completed'])->default('pending')->nullable();
            $table->dropColumn('percentage');
            $table->dropColumn('skip_questions');
        });

        Schema::table('group_practice_mission_statistics', function (Blueprint $table) {
             $table->dropColumn('percentage');
            $table->dropColumn('skip_questions');
        });
    }
};
