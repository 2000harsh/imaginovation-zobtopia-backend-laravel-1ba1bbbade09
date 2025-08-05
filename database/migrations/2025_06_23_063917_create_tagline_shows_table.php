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
        Schema::create('tagline_shows', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tagline_id');
            $table->date('shown_on');
            $table->timestamps();

            $table->foreign('tagline_id')->references('id')->on('student_taglines')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tagline_shows');
    }
};
