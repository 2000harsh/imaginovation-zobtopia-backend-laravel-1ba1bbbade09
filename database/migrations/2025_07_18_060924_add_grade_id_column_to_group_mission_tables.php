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
        Schema::table('group_practice_missions', function (Blueprint $table) {
            $table->dropColumn('number_attempts');
        });

        Schema::table('group_mission_histories', function (Blueprint $table) {
            $table->unsignedBigInteger('grade_id')->nullable()->after('student_id');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
        });

        Schema::table('group_mission_statestics', function (Blueprint $table) {
            $table->unsignedBigInteger('grade_id')->nullable()->after('student_id');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
        });

        Schema::table('group_practice_mission_histories', function (Blueprint $table) {
            $table->unsignedBigInteger('grade_id')->nullable()->after('student_id');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
        });

        Schema::table('group_practice_mission_statistics', function (Blueprint $table) {
            $table->unsignedBigInteger('grade_id')->nullable()->after('student_id');
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('group_practice_missions', function (Blueprint $table) {
            $table->integer('number_attempts')->default(1)->nullable();
        });

        Schema::table('group_mission_histories', function (Blueprint $table) {
            $table->dropColumn('grade_id');
        });

        Schema::table('group_mission_statestics', function (Blueprint $table) {
            $table->dropColumn('grade_id');
        });

        Schema::table('group_practice_mission_histories', function (Blueprint $table) {
            $table->dropColumn('grade_id');
        });

        Schema::table('group_practice_mission_statistics', function (Blueprint $table) {
            $table->dropColumn('grade_id');
        });
    }
};
