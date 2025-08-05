<?php

namespace Database\Seeders;

use App\Models\Admin;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Admin::truncate();
        Admin::updateOrCreate(
            ['id' => 1],
            [
            "name" => "Super Admin",
            "email" => "harshp@imaginovation.net",
            "phone_number" => "7698016281",
            "profile_image" => config('utility.app_url')."/images/avatar.png",
            "quote" => "Experienced educator with 15+ years of leadership in academic excellence.",
            "password" => Hash::make('12345678')
        ]);
    }
}
