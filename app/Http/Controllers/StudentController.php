<?php

namespace App\Http\Controllers;

use App\Http\Requests\Student\AddMultipleStudentRequest;
use App\Http\Requests\Student\AddStudentRequest;
use App\Http\Requests\ChangeStatusRequest;
use App\Http\Requests\ChangeArchiveStatusRequest;
use App\Http\Requests\Student\UpdateStudentRequest;
use App\Interfaces\CommonInterface;
use App\Interfaces\StudentInterface;
use Inertia\Inertia;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class StudentController extends Controller
{
    public function __construct(
        protected StudentInterface $studentInterface,
        protected CommonInterface $commonInterface
    ) {}
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        try{
            $options = [
                'order_column' => $request->order_column ?? '',
                'order_by' => $request->order_by ?? '',
                'search_keyword' => $request->search_keyword ?? null,
                'pagination' => true,
                'school_id' => $request->school_id ?? null,
                'grade_name' => $request->grade_name ?? null,
            ];

            $students = $this->studentInterface->getAll($options);
            $schools = $this->commonInterface->schoolDropDown('filter');
            $grades = $this->commonInterface->allGradesDropDown('','filter');
            return Inertia::render('admin/student/list', [
                'schools' => $schools,
                'grades' => $grades,
                'students' => $students,
                'options' => $options,
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
            ]);
        }catch(Exception $e){
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        try{
            $schools = $this->commonInterface->schoolDropDown('add');
            return Inertia::render('admin/student/createOrUpdate', [
                'schools' => $schools,
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function createMultiple()
    {
        try{
            return Inertia::render('admin/student/createMultiple', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'error_file_path' => session('error_file_path')
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AddStudentRequest $request)
    {
        try{
            $this->studentInterface->createOrUpdate($request);

            return redirect()->route('admin.student.index')->with([
                'success' => __('messages.created', ['entity' => 'Student']),
                'uid' => Str::uuid(),
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function storeMultiple(AddMultipleStudentRequest $request)
    {
        try{
            $path = Storage::disk('public')->putFileAs('admin/csv_uploads/students', $request->file('csv_file'), uniqid() . '_students.csv');
            if (!Storage::disk('public')->exists($path)) {
                return back()->with('error', 'File was not stored correctly: ' . $path);
            }
            $fullPath = storage_path('app/public/' . $path);
            $handle = fopen($fullPath, 'r');
            if (!$handle) {
                return back()->with('error', 'Unable to open file.');
            }

            $rawHeader = fgetcsv($handle);
            if (!$rawHeader) {
                return back()->with('error', 'CSV file is empty or invalid.');
            }

            $header = array_map(function ($col) {
                return strtolower(str_replace(' ', '_', trim($col)));
            }, $rawHeader);
            $chunkSize = 100;
            $batch = [];

            while (($row = fgetcsv($handle)) !== false) {
                if (count($row) !== count($header)) {
                    continue;
                }

                $batch[] = array_combine($header, $row);

                if (count($batch) === $chunkSize) {
                    $this->studentInterface->storeMultiple($batch);
                    $batch = [];
                }
            }

            $storeMultiple = [];
            if (!empty($batch)) {
                $storeMultiple = $this->studentInterface->storeMultiple($batch);
            }

            fclose($handle);

            if (!empty($storeMultiple)) {
                $this->studentInterface->updateCsvWithErrors($storeMultiple['skipped'], $path);
            }

            return redirect()->back()->with([
                'success' => __('messages.created_multiple', ['created_count' => $storeMultiple['created_count'],'entity' => 'student', 'skipped_count' => $storeMultiple['skipped_count']]),
                'uid' => Str::uuid(),
                'error_file_path' => Storage::disk('public')->url($path)
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try{
            $student = $this->studentInterface->getOneById($id);
            if (! $student) {
                return redirect()->route('admin.student.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }
            $student->profile_image_url = $student->profile_image 
                ? Storage::url($student->profile_image) 
                : null;
            
            return Inertia::render('admin/student/view', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'student' => $student,
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        try{
            $student = $this->studentInterface->getOneById($id);
            if (! $student || $student->source!='Normal') {
                return redirect()->route('admin.student.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }
            $schools = $this->commonInterface->schoolDropDown('edit', $student->school_id);
            $grades = $this->commonInterface->gradesDropDown($student->school_id, $student->grade_id ?? '');

            return Inertia::render('admin/student/createOrUpdate', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'student' => $student,
                'schools' => $schools,
                'grades' => $grades,
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateStudentRequest $request, string $id)
    {
        try{
            $this->studentInterface->createOrUpdate($request, $id);

            return redirect()->route('admin.student.index')->with([
                'success' => __('messages.updated', ['entity' => 'Student']),
                'uid' => Str::uuid(),
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try{
            $this->studentInterface->destroy($id);

            return redirect()->route('admin.student.index')->with([
                'success' => __('messages.deleted', ['entity' => 'Student']),
                'uid' => Str::uuid(),
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function changeStatus(ChangeStatusRequest $request, string $id)
    {
        try{
            $this->studentInterface->updateStatus($request, $id);

            return redirect()->route('admin.student.index')->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Student']),
                'uid' => Str::uuid(),
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Update the Archive status.
     */
    public function changeArchive(ChangeArchiveStatusRequest $request, string $id)
    {
        try{
            $this->studentInterface->updateStatus($request, $id, 'archive');

            return redirect()->route('admin.student.index')->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Student archive']),
                'uid' => Str::uuid(),
            ]);
        }catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
}
