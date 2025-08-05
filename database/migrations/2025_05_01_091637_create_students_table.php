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
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('student_id', '100')->unique();
            $table->string('student_first_name', '100');
            $table->string('student_last_name', '100')->nullable();
            $table->string('student_email', '50')->nullable();
            $table->string('login_email', '50')->unique()->nullable();
            $table->string('password')->nullable();
            $table->string('decrypted_password')->nullable();
            $table->string('student_phone_number', '50')->nullable();
            $table->unsignedBigInteger('school_id')->nullable();
            $table->foreign('school_id')->references('id')->on('schools')->onDelete('cascade');
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->foreign('grade_id')->references('id')->on('grades')->onDelete('cascade');
            $table->unsignedBigInteger('classroom_id')->nullable();
            $table->foreign('classroom_id')->references('id')->on('classrooms')->onDelete('cascade');
            $table->boolean('is_allowed_to_change_password')->default('1');
            $table->boolean('is_active')->default('1');
            $table->string('parent_first_name', '100')->nullable();
            $table->string('parent_last_name', '100')->nullable();
            $table->string('parent_email', '50')->nullable();
            $table->string('parent_phone_number', '50')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
