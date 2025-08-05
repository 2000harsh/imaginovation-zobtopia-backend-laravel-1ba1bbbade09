<?php

use App\Http\Controllers\Settings\PasswordController;
use App\Http\Controllers\Settings\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware(['admin.auth','verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::redirect('settings', 'settings/profile')->name('profile.view');

    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('settings/password', [PasswordController::class, 'edit'])->name('password.edit');
    Route::post('settings/password', [PasswordController::class, 'update'])->name('password.change');

    Route::get('settings/appearance', function () {
        return Inertia::render('settings/appearance');
    })->name('appearance');
});

Route::middleware(['principal.auth'])->prefix('principal')->name('principal.')->group(function () {
    Route::redirect('settings', 'settings/profile')->name('profile.view');

    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('settings/password', [PasswordController::class, 'edit'])->name('password.edit');
    Route::post('settings/password', [PasswordController::class, 'update'])->name('password.change');

    Route::get('settings/appearance', function () {
        return Inertia::render('settings/appearance');
    })->name('appearance');
});

Route::middleware(['teacher.auth'])->prefix('teacher')->name('teacher.')->group(function () {
    Route::redirect('settings', 'settings/profile')->name('profile.view');

    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('settings/password', [PasswordController::class, 'edit'])->name('password.edit');
    Route::post('settings/password', [PasswordController::class, 'update'])->name('password.change');

    Route::get('settings/appearance', function () {
        return Inertia::render('settings/appearance');
    })->name('appearance');
});

Route::middleware(['student.auth'])->prefix('student')->name('student.')->group(function () {
    Route::redirect('settings', 'settings/profile')->name('profile.view');

    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
});
