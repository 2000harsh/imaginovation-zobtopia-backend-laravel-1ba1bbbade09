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
        Schema::create('web_notification_users', function (Blueprint $table) {
            $table->id();
            $table->foreignId('web_notification_id')->constrained()->onDelete('cascade');
            $table->string('receiver'); // 'student', 'teacher', 'principal'
            $table->unsignedBigInteger('receiver_id');
            $table->boolean('is_read')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('web_notification_users');
    }
};
