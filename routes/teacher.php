<?php

use App\Http\Controllers\CommonController;
use App\Http\Controllers\Teacher\AssignMissionController;
use App\Http\Controllers\Teacher\ClassProgressController;
use App\Http\Controllers\Teacher\DashboardController;
use App\Http\Controllers\Teacher\FaqController;
use App\Http\Controllers\FcmTokenController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('teacher.dashboard');
})->name('home');

Route::middleware(['teacher.auth'])->prefix('teacher')->name('teacher.')->group(function () {
    Route::get('/dashboard', [ DashboardController::class, 'index'])->name('dashboard');
    Route::get('/web-notifications/unread-count', [CommonController::class, 'unreadWebNotificationCount'])->name('web-notifications.unread-count');
    Route::post('/fcm-token', [FcmTokenController::class, 'storeToken']);
    Route::get('/messages', [ DashboardController::class, 'getMessages'])->name('messages');
    Route::post('/quote/{quote}/toggle-like', [DashboardController::class, 'toggleQuoteLike'])->name('quote.like.toggle');

    //Help & Support Module
    Route::controller(FaqController::class)->prefix('help-support/')->name('help-support.')->group(function () {
        Route::get('/', 'index')->name('index');
        Route::get('/faqs', 'getFaqsByPrefix')->name('faqs');
        Route::get('/contacts', 'getContacts')->name('contacts');
        Route::get('/tutorials', 'getTutorialsByPrefix')->name('tutorials');
        Route::post('/store-feedback', 'storeFeedback')->name('store-feedback');
    });

    Route::controller(CommonController::class)->group(function () {
        // For messages
        Route::get('/send-message', 'sendMessage')->name('send-message');
        Route::get('/send-praise', 'sendPraise')->name('send-praise');
        Route::get('/send-encouragement', 'sendEncouragement')->name('send-encouragement');
        Route::get('/get-students', 'getStudents')->name('get-students');
        Route::get('/student/{student}', 'showStudent')->name('student.show');
        Route::get('/get-praises', 'getPraises')->name('get-praises');
        Route::post('/store-message', 'storeMessage')->name('store-message');
        Route::post('/store-praise', 'storePraise')->name('store-praise');
        Route::post('/store-encouragement', 'storeEncouragement')->name('store-encouragement');
        Route::get('/messages/unread-count', 'unreadMessagesCount')->name('messages.unread-count');
    });

    Route::controller(AssignMissionController::class)->prefix('assign-mission/')->name('assign-mission.')->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/store', 'store')->name('store');
        Route::get('/assign-student', 'getStudentsByGradeId')->name('assign-student');
        Route::post('/store-student', 'assignStudents')->name('store-student');
    });

    Route::controller(ClassProgressController::class)->prefix('class-progress/')->name('class-progress.')->group(function () {
        Route::get('/', 'classProgress')->name('index');
        Route::get('/mission-progress', 'missionProgress')->name('misison-progress');
        Route::get('/view/{mission_id}', 'view')->name('show');
        Route::get('/edit/{mission_id}', 'edit')->name('edit');
        Route::post('/update/{mission_id}', 'updateAssignStudents')->name('update');
        Route::get('/view-task/{mission_id}', 'viewTasks')->name('show-task');
        Route::get('/group-student/{mission_id}', 'groupStudents')->name('group-student');
        Route::get('/class-students', 'classStudents')->name('class-students');
        Route::get('/class-students/view/{student_id}', 'studentsDetail')->name('class-students.show');
        Route::get('/fetch-stage-missions', 'fetchStageMissions')->name('fetch-stage-missions');
        Route::get('/review-mission/{student_id}/{mission_id}', 'reviewMission')->name('review-mission');
        Route::get('/graph', 'missionGraphDetail')->name('graph');
    });
});
