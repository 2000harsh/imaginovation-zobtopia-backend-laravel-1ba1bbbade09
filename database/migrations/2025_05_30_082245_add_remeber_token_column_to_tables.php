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
        Schema::table('principals', function (Blueprint $table) {
            $table->rememberToken()->after('password')->nullable();
            $table->string('profile_image')->nullable()->after('decrypted_password');
            $table->text('quote')->nullable()->after('profile_image');
        });

        Schema::table('teachers', function (Blueprint $table) {
            $table->rememberToken()->after('password')->nullable();
            $table->string('profile_image')->nullable()->after('decrypted_password');
            $table->text('quote')->nullable()->after('profile_image');
        });

        Schema::table('students', function (Blueprint $table) {
            $table->rememberToken()->after('password')->nullable();
            $table->string('profile_image')->nullable()->after('decrypted_password');
            $table->text('quote')->nullable()->after('profile_image');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('principals', function (Blueprint $table) {
            $table->dropColumn('remember_token');
            $table->dropColumn('profile_image');
            $table->dropColumn('quote');
        });

        Schema::table('teachers', function (Blueprint $table) {
            $table->dropColumn('remember_token');
            $table->dropColumn('profile_image');
            $table->dropColumn('quote');
        });

        Schema::table('students', function (Blueprint $table) {
            $table->dropColumn('remember_token');
            $table->dropColumn('profile_image');
            $table->dropColumn('quote');

        });
    }
};
