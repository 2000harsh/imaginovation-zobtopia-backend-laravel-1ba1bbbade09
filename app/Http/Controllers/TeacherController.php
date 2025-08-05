<?php

namespace App\Http\Controllers;

use App\Http\Requests\Teacher\AddMultipleTeacherRequest;
use App\Http\Requests\Teacher\AddTeacherRequest;
use App\Http\Requests\ChangeStatusRequest;
use App\Http\Requests\ChangeArchiveStatusRequest;
use App\Http\Requests\Teacher\UpdateTeacherRequest;
use App\Interfaces\CommonInterface;
use App\Interfaces\TeacherInterface;
use Inertia\Inertia;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class TeacherController extends Controller
{
    public function __construct(
        protected TeacherInterface $teacherInterface,
        protected CommonInterface $commonInterface
    ) {}
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        try {
            $options = [
                'order_column' => $request->order_column ?? '',
                'order_by' => $request->order_by ?? '',
                'search_keyword' => $request->search_keyword ?? null,
                'pagination' => true,
                'school_id' => $request->school_id ?? null,
            ];

            $teachers = $this->teacherInterface->getAll($options);
            $schools = $this->commonInterface->schoolDropDown('filter');

            return Inertia::render('admin/teacher/list', [
                'teachers' => $teachers,
                'schools'  => $schools,
                'options' => $options,
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
            ]);
        } catch (Exception $e) {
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
        try {
            $schools = $this->commonInterface->schoolDropDown('add');
            return Inertia::render('admin/teacher/createOrUpdate', [
                'schools' => $schools,
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function createMultiple()
    {
        try {
            return Inertia::render('admin/teacher/createMultiple', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'error_file_path' => session('error_file_path')
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AddTeacherRequest $request)
    {
        try {
            $this->teacherInterface->createOrUpdate($request);

            return redirect()->route('admin.teacher.index')->with([
                'success' => __('messages.created', ['entity' => 'Teacher']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function storeMultiple(AddMultipleTeacherRequest $request)
    {
        try {
            $path = Storage::disk('public')->putFileAs('admin/csv_uploads/teachers', $request->file('csv_file'), uniqid() . '_teachers.csv');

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
            $finalResults = [
                'created_count' => 0,
                'skipped_count' => 0,
                'skipped' => [],
            ];

            while (($row = fgetcsv($handle)) !== false) {
                if (count($row) !== count($header)) {
                    continue;
                }

                $batch[] = array_combine($header, $row);

                if (count($batch) === $chunkSize) {
                    $result = $this->teacherInterface->storeMultiple($batch);
                    $finalResults['created_count'] += $result['created_count'] ?? 0;
                    $finalResults['skipped_count'] += $result['skipped_count'] ?? 0;
                    $finalResults['skipped'] = array_merge($finalResults['skipped'], $result['skipped'] ?? []);
                    $batch = [];
                }
            }

            if (!empty($batch)) {
                $result = $this->teacherInterface->storeMultiple($batch);
                $finalResults['created_count'] += $result['created_count'] ?? 0;
                $finalResults['skipped_count'] += $result['skipped_count'] ?? 0;
                $finalResults['skipped'] = array_merge($finalResults['skipped'], $result['skipped'] ?? []);
            }

            fclose($handle);

            if (!empty($finalResults['skipped'])) {
                $this->teacherInterface->updateCsvWithErrors($finalResults['skipped'], $path);
            }

            return redirect()->back()->with([
                'success' => __('messages.created_multiple', [
                    'created_count' => $finalResults['created_count'],
                    'entity' => 'teacher',
                    'skipped_count' => $finalResults['skipped_count'],
                ]),
                'uid' => Str::uuid(),
                'error_file_path' => Storage::disk('public')->url($path)
            ]);
        } catch (Exception $e) {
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
        try {
            $teacher = $this->teacherInterface->getOneById($id);
            if (! $teacher) {
                return redirect()->route('admin.teacher.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }

            return Inertia::render('admin/teacher/view', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'teacher' => $teacher,
            ]);
        } catch (Exception $e) {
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
        try {
            $teacher = $this->teacherInterface->getOneById($id);
            if (! $teacher || $teacher->source!='Normal') {
                return redirect()->route('admin.teacher.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }
            $schools = $this->commonInterface->schoolDropDown('edit', $teacher->school_id);
            $grades = $this->commonInterface->gradesDropDown($teacher->school_id, $teacher->grades[0]->id ?? '');

            return Inertia::render('admin/teacher/createOrUpdate', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'teacher' => $teacher,
                'schools' => $schools,
                'grades' => $grades,
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTeacherRequest $request, string $id)
    {
        try {
            $this->teacherInterface->createOrUpdate($request, $id);

            return redirect()->route('admin.teacher.index')->with([
                'success' => __('messages.updated', ['entity' => 'Teacher']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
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
        try {
            $this->teacherInterface->destroy($id);

            return redirect()->route('admin.teacher.index')->with([
                'success' => __('messages.deleted', ['entity' => 'Teacher']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    /**
     * Update the status.
     */
    public function changeStatus(ChangeStatusRequest $request, string $id)
    {
        try {
            $this->teacherInterface->updateStatus($request, $id);

            return redirect()->route('admin.teacher.index')->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Teacher']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function getBySchool($school_id)
    {
        $teachers = $this->commonInterface->teacherDropDown($school_id);

        return response()->json(['teachers' => $teachers]);
    }

    /**
     * Update the Archive status.
     */
    public function changeArchive(ChangeArchiveStatusRequest $request, string $id)
    {
        try{
            $this->teacherInterface->updateStatus($request, $id, 'archive');

            return redirect()->route('admin.teacher.index')->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Teacher archive']),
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
