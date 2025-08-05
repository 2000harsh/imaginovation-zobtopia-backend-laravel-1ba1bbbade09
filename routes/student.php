<?php

use App\Http\Controllers\Student\DashboardController;
use App\Http\Controllers\Student\StudentController;
use App\Http\Controllers\Student\ThemeController;
use App\Http\Controllers\Student\HelpController;
use App\Http\Controllers\FcmTokenController;
use App\Http\Controllers\Student\MissionController;
use App\Http\Controllers\CommonController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('student.dashboard');
})->name('home');

Route::middleware(['student.auth'])->prefix('student')->name('student.')->group(function () {
    Route::get('/dashboard', [ DashboardController::class, 'index'])->name('dashboard');
    Route::get('/web-notifications/unread-count', [CommonController::class, 'unreadWebNotificationCount'])->name('web-notifications.unread-count');
    Route::post('/fcm-token', [FcmTokenController::class, 'storeToken']);
    Route::get('/messages', [ DashboardController::class, 'getMessages'])->name('messages');
    Route::get('/messages/unread-count', [CommonController::class, 'unreadMessagesCount'])->name('messages.unread-count');

    //Theme
    Route::get('/edit-theme', [ThemeController::class, 'editTheme'])->name('profile.edit.theme');
    Route::post('/change-theme', [ThemeController::class, 'changeTheme'])->name('profile.change.theme');

    //Avatar
    Route::get('/edit-avatar', [ThemeController::class, 'editAvatar'])->name('profile.edit.avatar');
    Route::post('/save-avatar', [ThemeController::class, 'saveAvatar'])->name('profile.save.avatar');

    Route::controller(MissionController::class)->prefix('my-mission/')->name('my-mission.')->group(function () {
        Route::get('/',  'index')->name('index');
        Route::get('/start/{mission_id}', 'startMission')->name('start-mission');
        Route::post('/next/{mission_id}', 'nextQuestion')->name('next-question');
        Route::get('/review/{mission_id}', 'reviewMission')->name('review-mission');
        Route::get('/practice/{mission_id}', 'practiceMission')->name('practice-mission');
        Route::get('/practice/attempt/{mission_id}', 'attemptPracticeMission')->name('attempt-mission');
        Route::post('/practice/next/{mission_id}', 'nextPracticeQuestion')->name('practice.next-question');
        Route::get('/practice/review/{mission_id}', 'reviewPracticeMission')->name('practice.review-mission');
        Route::get('/mission-details/{mission_id}', 'missionDetailScreen')->name('mission.detail');

    });
     Route::controller(StudentController::class)->prefix('my-victory/')->name('my-victory.')->group(function () {
         Route::get('/', 'myVictory')->name('index');
     });


    //Help & Support Module
    Route::controller(HelpController::class)->prefix('help-support/')->name('help-support.')->group(function () {
        Route::get('/', 'index')->name('index');
        Route::get('/tutorials', 'getTutorialsByPrefix')->name('tutorials');
    });
    
});
