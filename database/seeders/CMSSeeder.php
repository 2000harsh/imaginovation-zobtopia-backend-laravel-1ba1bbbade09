<?php

namespace Database\Seeders;

use App\Models\Cms;
use Illuminate\Database\Seeder;

class CMSSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Cms::truncate();
        $data = [
            ['page_name' => 'About Us', 'page_content' => '<p><strong>About Our App:</strong><br>Lorem ipsum dolor sit amet consectetur. Scelerisque amet lobortis tincidunt ut. Sollicitudin in purus sollicitudin dui purus viverra porta volutpat. Ut volutpat cursus velit volutpat volutpat proin.</p>
<p><br><strong>Our Mission:</strong><br>Lorem ipsum dolor sit amet consectetur. <br>Risus augue nunc lectus tristique. <br>Ut pharetra dapibus vitae sollicitudin in amet porttitor. <br>Imperdiet id eget viverra ridiculus elementum et.</p>
<p><br><strong>Our Values:</strong><br>Lorem ipsum dolor sit amet consectetur. <br>Risus augue nunc lectus tristique. <br>Ut pharetra dapibus vitae sollicitudin in amet porttitor. <br>Imperdiet id eget viverra ridiculus elementum et.</p>'],

            ['page_name' => 'Privacy Policy', 'page_content' => '<p><strong>Privacy Policy:</strong><br>Lorem ipsum dolor sit amet consectetur. Scelerisque amet lobortis tincidunt ut. Sollicitudin in purus sollicitudin dui purus viverra porta volutpat. Ut volutpat cursus velit volutpat volutpat proin.</p>
<p><br><strong>Our Mission:</strong><br>Lorem ipsum dolor sit amet consectetur. <br>Risus augue nunc lectus tristique. <br>Ut pharetra dapibus vitae sollicitudin in amet porttitor. <br>Imperdiet id eget viverra ridiculus elementum et.</p>
<p><br><strong>Our Values:</strong><br>Lorem ipsum dolor sit amet consectetur. <br>Risus augue nunc lectus tristique. <br>Ut pharetra dapibus vitae sollicitudin in amet porttitor. <br>Imperdiet id eget viverra ridiculus elementum et.</p>'],

            ['page_name' => 'Terms & Conditions', 'page_content' => '<p><strong>Terms and condition:</strong><br>Lorem ipsum dolor sit amet consectetur. Scelerisque amet lobortis tincidunt ut. Sollicitudin in purus sollicitudin dui purus viverra porta volutpat. Ut volutpat cursus velit volutpat volutpat proin.</p>
<p><br><strong>Our Mission:</strong><br>Lorem ipsum dolor sit amet consectetur. <br>Risus augue nunc lectus tristique. <br>Ut pharetra dapibus vitae sollicitudin in amet porttitor. <br>Imperdiet id eget viverra ridiculus elementum et.</p>
<p><br><strong>Our Values:</strong><br>Lorem ipsum dolor sit amet consectetur. <br>Risus augue nunc lectus tristique. <br>Ut pharetra dapibus vitae sollicitudin in amet porttitor. <br>Imperdiet id eget viverra ridiculus elementum et.</p>'],

            ['page_name' => 'Contact Us', 'page_content' => '{"mobile_number":"(1-123-789-1234)","question":"support@zobtopia.com","answer":"8502 Preston Rd. Inglewood, Maine 98380"}'],
        ];

        Cms::insert($data);
    }
}
