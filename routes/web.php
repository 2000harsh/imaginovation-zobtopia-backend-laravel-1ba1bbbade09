<?php
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Route;

Route::get('/run-storage-link', function () {
    if (!App::environment('local')) {
        abort(403, 'Unauthorized');
    }

    Artisan::call('storage:link');

    return 'Storage link created successfully!';
});
require __DIR__.'/admin.php';
require __DIR__.'/principal.php';
require __DIR__.'/teacher.php';
require __DIR__.'/student.php';
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

