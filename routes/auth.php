<?php
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\Principal\PrincipalAuthController;
use App\Http\Controllers\Auth\Student\StudentAuthController;
use App\Http\Controllers\Auth\Teacher\TeacherAuthController;
use Illuminate\Support\Facades\Route;

// Admin Portal
Route::get('/admin', function () {
    return redirect()->route('admin.loginform');
});
Route::middleware('guest')->prefix('admin')->name('admin.')->group(function () {
    Route::get('login', [AuthenticatedSessionController::class, 'create'])->name('loginform');
    Route::post('login', [AuthenticatedSessionController::class, 'store'])->name('login');
    Route::get('/forgot-password', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('/forgot-password', [PasswordResetLinkController::class, 'store'])->name('password.email');
    Route::get('/reset-password/{token}', [NewPasswordController::class, 'create'])->name('password.reset');
    Route::post('/reset-password', [NewPasswordController::class, 'store'])->name('password.reset');
});

Route::middleware('auth:admin')->prefix('admin')->name('admin.')->group(function () {
    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');
});

// Principal Portal
Route::get('/principal', function () {
    return redirect()->route('principal.loginform');
});
Route::middleware('guest:principal')->prefix('principal')->name('principal.')->group(function () {    
    Route::get('login', [PrincipalAuthController::class, 'create'])->name('loginform');
    Route::post('login', [PrincipalAuthController::class, 'store'])->name('login');
    Route::get('/forgot-password', [PrincipalAuthController::class, 'forgotPassword'])->name('password.request');
    Route::post('/forgot-password', [PrincipalAuthController::class, 'sendOtp'])->name('password.email');
    Route::get('/verify-otp', [PrincipalAuthController::class, 'verifyOtpForm'])->name('otp.verify.form');
    Route::post('/verify-otp', [PrincipalAuthController::class, 'verifyOtp'])->name('otp.verify');
    Route::get('/reset-password/{token}', [PrincipalAuthController::class, 'showResetForm'])->where('token', '.*')->name('password.reset');
    Route::post('/reset-password', [PrincipalAuthController::class, 'resetPassword'])->name('password.update');
    Route::get('/google/redirect', [PrincipalAuthController::class, 'redirectGoogle'])->name('google-redirect');
    Route::get('/google/callback', [PrincipalAuthController::class, 'callbackGoogle'])->name('google-callback');
});

Route::middleware('auth:principal')->prefix('principal')->name('principal.')->group(function () {
    Route::post('logout', [PrincipalAuthController::class, 'destroy'])->name('logout');
});

// Teacher Portal
Route::get('/teacher', function () {
    return redirect()->route('teacher.loginform');
});
Route::middleware('guest:teacher')->prefix('teacher')->name('teacher.')->group(function () {    
    Route::get('login', [TeacherAuthController::class, 'create'])->name('loginform');
    Route::post('login', [TeacherAuthController::class, 'store'])->name('login');
    Route::get('/forgot-password', [TeacherAuthController::class, 'forgotPassword'])->name('password.request');
    Route::post('/forgot-password', [TeacherAuthController::class, 'sendOtp'])->name('password.email');
    Route::get('/verify-otp', [TeacherAuthController::class, 'verifyOtpForm'])->name('otp.verify.form');
    Route::post('/verify-otp', [TeacherAuthController::class, 'verifyOtp'])->name('otp.verify');
    Route::get('/reset-password/{token}', [TeacherAuthController::class, 'showResetForm'])->where('token', '.*')->name('password.reset');
    Route::post('/reset-password', [TeacherAuthController::class, 'resetPassword'])->name('password.update');
    Route::get('/google/redirect', [TeacherAuthController::class, 'redirectGoogle'])->name('google-redirect');
    Route::get('/google/callback', [TeacherAuthController::class, 'callbackGoogle'])->name('google-callback');
});

Route::middleware('auth:teacher')->prefix('teacher')->name('teacher.')->group(function () {
    Route::post('logout', [TeacherAuthController::class, 'destroy'])->name('logout');
});

// Student Portal
Route::get('/student', function () {
    return redirect()->route('student.loginform');
});
Route::middleware('guest:student')->prefix('student')->name('student.')->group(function () {    
    Route::get('login', [StudentAuthController::class, 'create'])->name('loginform');
    Route::post('login', [StudentAuthController::class, 'store'])->name('login');
    Route::get('/forgot-password', [StudentAuthController::class, 'forgotPassword'])->name('password.request');
    Route::post('/forgot-password', [StudentAuthController::class, 'sendOtp'])->name('password.email');
    Route::get('/verify-otp', [StudentAuthController::class, 'verifyOtpForm'])->name('otp.verify.form');
    Route::post('/verify-otp', [StudentAuthController::class, 'verifyOtp'])->name('otp.verify');
    Route::get('/reset-password/{token}', [StudentAuthController::class, 'showResetForm'])->where('token', '.*')->name('password.reset');
    Route::post('/reset-password', [StudentAuthController::class, 'resetPassword'])->name('password.update');
    Route::get('/google/redirect', [StudentAuthController::class, 'redirectGoogle'])->name('google-redirect');
    Route::get('/google/callback', [StudentAuthController::class, 'callbackGoogle'])->name('google-callback');
});

Route::middleware('auth:student')->prefix('student')->name('student.')->group(function () {
    Route::post('logout', [StudentAuthController::class, 'destroy'])->name('logout');
});
