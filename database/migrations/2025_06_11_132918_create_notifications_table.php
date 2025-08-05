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
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('sender_id')->nullable();
            $table->string('sender')->nullable();
            $table->unsignedBigInteger('receiver_id')->nullable();
            $table->string('receiver')->nullable();
            $table->unsignedBigInteger('message_id')->nullable();
            $table->timestamp('send_at')->nullable();
            $table->string('sent_count')->nullable();
            $table->boolean('is_sent')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
