<?php

use App\Http\Controllers\CommonController;
use App\Http\Controllers\Principal\DashboardController;
use App\Http\Controllers\Principal\FaqController;
use App\Http\Controllers\Principal\GroupController;
use App\Http\Controllers\Principal\StudentController;
use App\Http\Controllers\Principal\TeacherController;
use App\Http\Controllers\FcmTokenController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('principal.dashboard');
})->name('home');

Route::middleware(['principal.auth'])->prefix('principal')->name('principal.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/web-notifications/unread-count', [CommonController::class, 'unreadWebNotificationCount'])->name('web-notifications.unread-count');
    Route::post('/fcm-token', [FcmTokenController::class, 'storeToken']);

    Route::get('/send-message', [CommonController::class, 'sendMessage'])->name('send-message');
    Route::get('/send-praise', [CommonController::class, 'sendPraise'])->name('send-praise');
    Route::get('/send-encouragement', [CommonController::class, 'sendEncouragement'])->name('send-encouragement');

    Route::get('/get-teachers', [CommonController::class, 'getTeachers'])->name('get-teachers');
    Route::get('/get-praises', [CommonController::class, 'getPraises'])->name('get-praises');

    Route::post('/store-message', [CommonController::class, 'storeMessage'])->name('store-message');
    Route::post('/store-praise', [CommonController::class, 'storePraise'])->name('store-praise');
    Route::post('/store-encouragement', [CommonController::class, 'storeEncouragement'])->name('store-encouragement');

    Route::controller(CommonController::class)->prefix('common/')->name('common.')->group(function () {
        Route::get('/grade-by-school/{school}', 'getGradeBySchool')->name('grade-by-school');
    });

    Route::controller(StudentController::class)->prefix('student/')->name('student.')->group(function () {
        Route::get('/', 'studentIndex')->name('index');
        Route::get('/{student_id}', 'studentView')->name('view');
        Route::get('/{student_id}/{group_id}', 'studentShow')->name('show');
    });

    //Manage Intervention Module
    Route::controller(GroupController::class)->prefix('intervention/')->name('intervention.')->group(function () {
        Route::get('/students-by-grade', 'getStudentsByGradeId')->name('students-by-grade');
        Route::get('/search-mission/{group_id}', 'searchMissions')->name('search-mission');
        Route::post('/assign-mission', 'storeAssignMissions')->name('assign-mission');
        Route::get('/assign-mission/{group_id}', 'assignMissions')->name('get-assign-mission');
        Route::post('/update-assign-mission', 'updateAssignMissions')->name('update-assign-mission');
        Route::get('/mission-detail/{group_id}/{mission_id}', 'missionDetail')->name('mission-detail');
        Route::get('/mission-performance/{mission_id}', 'missionPerformance')->name('mission-performance');
        Route::get('/group-student/{group_id}', 'groupStudents')->name('group-student');
        Route::get('/review-mission/{student_id}/{mission_id}', 'reviewMission')->name('review-mission');
    });
    Route::resource('intervention', GroupController::class);

    //Manage Teacher Module
    Route::controller(TeacherController::class)->prefix('manage-teacher/')->name('manage-teacher.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
    });
    Route::resource('manage-teacher', TeacherController::class);

    //Manage Students Module
    Route::controller(StudentController::class)->prefix('manage-student/')->name('manage-student.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
    });
    Route::resource('manage-student', StudentController::class);

    //Help & Support Module
    Route::controller(FaqController::class)->prefix('help-support/')->name('help-support.')->group(function () {
        Route::get('/', 'index')->name('index');
        Route::get('/faqs', 'getFaqsByPrefix')->name('faqs');
        Route::get('/contacts', 'getContacts')->name('contacts');
        Route::get('/tutorials', 'getTutorialsByPrefix')->name('tutorials');
        Route::post('/store-feedback', 'storeFeedback')->name('store-feedback');
    });
});
