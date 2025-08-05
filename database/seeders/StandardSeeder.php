<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Standard;

class StandardSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Standard::truncate();
        $standards = [
            '1.G.1', '1.G.2', '1.G.3', '1.MD.1', '1.MD.2', '1.MD.3', '1.MD.4',
            '1.NBT.1', '1.NBT.2', '1.NBT.3', '1.NBT.4', '1.NBT.5', '1.NBT.6',
            '1.OA.1', '1.OA.2', '1.OA.3', '1.OA.4', '1.OA.5', '1.OA.6', '1.OA.7', '1.OA.8',
            '2.G.1', '2.G.2', '2.G.3', '2.MD.1', '2.MD.10', '2.MD.2', '2.MD.3', '2.MD.4',
            '2.MD.5', '2.MD.6', '2.MD.7', '2.MD.8', '2.MD.9',
            '2.NBT.1', '2.NBT.2', '2.NBT.3', '2.NBT.4', '2.NBT.5', '2.NBT.6', '2.NBT.7', '2.NBT.8', '2.NBT.9',
            '2.OA.1', '2.OA.2', '2.OA.3', '2.OA.4',
            '3.G.1', '3.G.2', '3.MD.1', '3.MD.2', '3.MD.3', '3.MD.4', '3.MD.5', '3.MD.6', '3.MD.7', '3.MD.8',
            '3.NBT.1', '3.NBT.2', '3.NBT.3', '3.NF.1', '3.NF.2', '3.NF.3',
            '3.OA.1', '3.OA.2', '3.OA.3', '3.OA.4', '3.OA.5', '3.OA.6', '3.OA.7', '3.OA.8', '3.OA.9',
            '4.G.1', '4.G.2', '4.G.3', '4.MD.1', '4.MD.2', '4.MD.3', '4.MD.4', '4.MD.5', '4.MD.6', '4.MD.7',
            '4.NBT.1', '4.NBT.2', '4.NBT.3', '4.NBT.4', '4.NBT.5', '4.NBT.6',
            '4.NF.1', '4.NF.2', '4.NF.3', '4.NF.4', '4.NF.5', '4.NF.6', '4.NF.7',
            '4.OA.1', '4.OA.2', '4.OA.3', '4.OA.4', '4.OA.5',
            '5.G.1', '5.G.2', '5.G.3', '5.G.4',
            '5.MD.1', '5.MD.2', '5.MD.3', '5.MD.4', '5.MD.5',
            '5.NBT.1', '5.NBT.2', '5.NBT.3', '5.NBT.4', '5.NBT.5', '5.NBT.6', '5.NBT.7',
            '5.NF.1', '5.NF.2', '5.NF.3', '5.NF.4', '5.NF.5', '5.NF.6', '5.NF.7',
            '5.OA.1', '5.OA.2', '5.OA.2.1', '5.OA.3',
            'K.CC.1', 'K.CC.2', 'K.CC.3', 'K.CC.4', 'K.CC.5', 'K.CC.6', 'K.CC.7',
            'K.G.1', 'K.G.2', 'K.G.3', 'K.G.4', 'K.G.5', 'K.G.6',
            'K.MD.1', 'K.MD.2', 'K.MD.3', 'K.MD1',
            'K.NBT.1',
            'K.OA.1', 'K.OA.2', 'K.OA.3', 'K.OA.4', 'K.OA.5',
        ];

        foreach ($standards as $name) {
            Standard::create([
                'name' => $name,
                'is_active' => 1
            ]);
        }
    }
}
