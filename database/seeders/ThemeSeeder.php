<?php

namespace Database\Seeders;

use App\Models\Theme;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ThemeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS = 0');
        Theme::truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS = 1');

        Theme::insert([
            [
                'name' => 'Default Theme',
                'classes' => 'from-[#D89FFE] to-[#A5D6FF]',
            ],
            [
                'name' => 'Radiant Red',
                'classes' => 'from-[#FFB3B3] to-[#B6472C]',
            ],
            [
                'name' => 'Outwit Orange',
                'classes' => 'from-[#FFC371] to-[#B36A00]',
            ],
            [
                'name' => 'Yes, I Can Yellow',
                'classes' => 'from-[#FDE68A] to-[#CA8A04]',
            ],
            [
                'name' => 'Genius Green',
                'classes' => 'from-[#34D399] to-[#059669]',
            ],
            [
                'name' => 'Prosperous Pink',
                'classes' => 'from-[#F9A8D4] to-[#DB2777]',
            ]
        ]);
    }
}
