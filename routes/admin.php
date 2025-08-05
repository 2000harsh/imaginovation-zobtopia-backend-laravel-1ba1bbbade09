<?php

use App\Http\Controllers\ClassroomController;
use App\Http\Controllers\CmsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\GradeController;
use App\Http\Controllers\MissionController;
use App\Http\Controllers\PrincipalController;
use App\Http\Controllers\QuoteController;
use App\Http\Controllers\SchoolController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TeacherController;
use App\Http\Controllers\TutorialController;
use App\Http\Controllers\FcmTokenController;
use App\Http\Controllers\StandardController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Artisan;

Route::get('/', function () {
    return redirect()->route('admin.dashboard');
})->name('home');

Route::middleware(['admin.auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/migrate-fresh', function () {
        if (app()->environment('production')) {
            abort(403, 'Forbidden in production');
        }

        Artisan::call('migrate:fresh', [
            '--seed' => true,
            '--force' => true,
        ]);

        return nl2br(e(Artisan::output()));
    });
    Route::get('/logs', [\Rap2hpoutre\LaravelLogViewer\LogViewerController::class, 'index']);
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    //School Module
    Route::controller(SchoolController::class)->prefix('school/')->name('school.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
        Route::get('/export-report/{id}', 'exportReport')->name('export-report');
        Route::get('/print-report/{id}', 'printReport')->name('print-report');
    });
    Route::resource('school', SchoolController::class);

    //Principal Module
    Route::controller(PrincipalController::class)->prefix('principal/')->name('principal.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
    });
    Route::resource('principal', PrincipalController::class);

    //Grade Module
    Route::controller(GradeController::class)->prefix('grade/')->name('grade.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
        Route::get('/export-report/{id}', 'exportReport')->name('export-report');
        Route::get('/print-report/{id}', 'printReport')->name('print-report');
        Route::get('/by-school/{school}/{grade?}', 'getBySchool')->name('by-school');
    });
    Route::resource('grade', GradeController::class);

    //Teacher Module
    Route::controller(TeacherController::class)->prefix('teacher/')->name('teacher.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
        Route::get('/by-school/{school}', 'getBySchool')->name('by-school');
    });
    Route::resource('teacher', TeacherController::class);

    //Student Module
    Route::controller(StudentController::class)->prefix('student/')->name('student.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
    });
    Route::resource('student', StudentController::class);

    Route::controller(QuoteController::class)->prefix('quote/')->name('quote.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');
    });
    Route::resource('quote', QuoteController::class);

    Route::controller(TutorialController::class)->prefix('tutorial/')->name('tutorial.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
    });
    Route::resource('tutorial', TutorialController::class);

    Route::controller(FaqController::class)->prefix('faq/')->name('faq.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
    });
    Route::resource('faq', FaqController::class);

    Route::controller(CmsController::class)->prefix('cms/')->name('cms.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::get('{id}/contact-us', 'contactUs')->name('contact-us');
        Route::patch('{id}/contact-us-update', 'contactUsUpdate')->name('contact-us-update');
    });
    Route::resource('cms', CmsController::class);

    Route::controller(MissionController::class)->prefix('mission/')->name('mission.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
        Route::get('/create-multiple', 'createMultiple')->name('create-multiple');
        Route::post('/store-multiple', 'storeMultiple')->name('store-multiple');

        Route::post('/store-stage', 'storeStage')->name('store-stage');
        Route::patch('/update-stage/{id}', 'updateStage')->name('update-stage');
        Route::post('{id}/change-stage-status', 'changeStageStatus')->name('change-stage-status');
        Route::post('{id}/change-stage-archive', 'changeStageArchive')->name('change-stage-archive');
        Route::delete('/delete-stage/{id}', 'destroyStage')->name('delete-stage');

        Route::get('/mission-by-stage/{stage_id}', 'getMissionByStageId')->name('mission-by-stage');
        Route::post('/store-mission', 'storeMission')->name('store-mission');
        Route::patch('/update-mission/{id}', 'updateMission')->name('update-mission');
        Route::post('{id}/change-mission-status', 'changeMissionStatus')->name('change-mission-status');
        Route::post('{id}/change-mission-archive', 'changeMissionArchive')->name('change-mission-archive');
        Route::delete('/delete-mission/{id}', 'destroyMission')->name('delete-mission');
        Route::get('/view-mission/{id}', 'showMission')->name('view-mission');

        Route::get('/question-by-mission/{mission_id}', 'createQuestion')->name('question-by-mission');
        Route::get('/create-question/{mission_id}', 'createQuestion')->name('create-question');
        Route::post('/store-question', 'storeQuestion')->name('store-question');
        Route::patch('/update-question/{mission_id}', 'updateQuestion')->name('update-question');
        Route::delete('/delete-question/{mission_id}', 'destroyQuestion')->name('delete-question');

        Route::get('/practice-by-mission/{mission_id}', 'getPracticeByMission')->name('practice-by-mission');
        Route::post('/store-practice', 'storePractice')->name('store-practice');
        Route::patch('/update-practice/{id}', 'updatePractice')->name('update-practice');
        Route::delete('/delete-practice/{id}', 'destroyPractice')->name('delete-practice');
        Route::post('{id}/change-practice-mission-archive', 'changePracticeArchive')->name('change-practice-mission-archive');
        Route::post('{id}/change-practice-mission-status', 'changePracticeStatus')->name('change-practice-mission-status');
        Route::get('/view-practice/{id}', 'showPractice')->name('view-practice');
    });
    Route::resource('mission', MissionController::class);

    Route::controller(StandardController::class)->prefix('standard/')->name('standard.')->group(function () {
        Route::post('{id}/change-status', 'changeStatus')->name('change-status');
        Route::post('{id}/change-archive', 'changeArchive')->name('change-archive');
    });
    Route::resource('standard', StandardController::class);
});
