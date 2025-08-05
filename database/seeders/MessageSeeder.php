<?php

namespace Database\Seeders;

use App\Models\Message;
use Illuminate\Database\Seeder;

class MessageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Message::truncate();

        Message::insert([
            [
                "message_type" => "Effort-Based Praise",
                "message" => "Your hard work and patience are making a real difference!",
                "portal" => "principal",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Effort-Based Praise",
                "message" => "Your dedication to student success is inspiring! Well done!",
                "portal" => "principal",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Performance Praise",
                "message" => "Great job keeping students engaged and motivated!!",
                "portal" => "principal",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Performance Praise",
                "message" => "Your positive impact in the classroom is truly inspiring!",
                "portal" => "principal",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Milestone Achievements Praise",
                "message" => "Congratulations on this achievement! Your work matters!",
                "portal" => "principal",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Milestone Achievements Praise",
                "message" => "Your dedication over the years is truly appreciated! Thank you!",
                "portal" => "principal",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Your are doing great, don't give up!",
                "portal" => "principal",
                "emoji" => "Encouragement.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Math is challenging. but you've got this!",
                "portal" => "principal",
                "emoji" => "Encouragement.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Challanges are just opportunities in disguise. Keep it up!",
                "portal" => "principal",
                "emoji" => "Encouragement.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Keep pushing forward-you are capable of amazing things!",
                "portal" => "principal",
                "emoji" => "Encouragement.png",
            ],
            [
                "message_type" => "Effort-Based Praise",
                "message" => "Your hard work on Multiplication Practice has been paid off! Fantastic job!",
                "portal" => "teacher",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Effort-Based Praise",
                "message" => "Well done on mastering Fractions Practice! You're a star!",
                "portal" => "teacher",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Performance Praise",
                "message" => "Outstanding score on the Algebra test! You've truly excelled!",
                "portal" => "teacher",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Performance Praise",
                "message" => "Perfect performance in Measurement tasks! Proud of you!",
                "portal" => "teacher",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Milestone Achievements Praise",
                "message" => "Congratulations on completing 5 challenges this week! You're on fire!",
                "portal" => "teacher",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Milestone Achievements Praise",
                "message" => "Reaching 100 points in the leaderboard is incredible! Way to go!",
                "portal" => "teacher",
                "emoji" => "Praise.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Your are doing great, don't give up!",
                "portal" => "teacher",
                "emoji" => "Encouragement.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Math is challenging. but you've got this!",
                "portal" => "teacher",
                "emoji" => "Encouragement.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Challanges are just opportunities in disguise. Keep it up!",
                "portal" => "teacher",
                "emoji" => "Encouragement.png",
            ],
            [
                "message_type" => "Effort-Based Encouragement",
                "message" => "Keep pushing forward-you are capable of amazing things!",
                "portal" => "teacher",
                "emoji" => "Encouragement.png",
            ],
        ]);
    }
}
