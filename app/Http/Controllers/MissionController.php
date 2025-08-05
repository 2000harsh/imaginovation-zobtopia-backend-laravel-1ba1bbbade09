<?php

namespace App\Http\Controllers;

use App\Http\Requests\ChangeStatusRequest;
use App\Http\Requests\ChangeArchiveStatusRequest;
use App\Http\Requests\Mission\AddMissionQuestionRequest;
use App\Http\Requests\Mission\AddMissionRequest;
use App\Http\Requests\Mission\AddMissionStageRequest;
use App\Http\Requests\Mission\AddMissionWorldRequest;
use App\Http\Requests\Mission\AddMultipleMissionWorldRequest;
use App\Http\Requests\Mission\AddPracticeMissionRequest;
use App\Http\Requests\Mission\UpdateMissionQuestionRequest;
use App\Http\Requests\Mission\UpdateMissionRequest;
use App\Http\Requests\Mission\UpdateMissionStageRequest;
use App\Http\Requests\Mission\UpdatePracticeMissionRequest;
use App\Interfaces\CommonInterface;
use App\Interfaces\MissionInterface;
use App\Models\Mission;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Exception;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class MissionController extends Controller
{
    public function __construct(
        protected MissionInterface $missionInterface,
        protected CommonInterface $commonInterface,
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
                'status' => $request->status ?? null,
            ];

            $missions = $this->missionInterface->getAllMissionWorld($options);
            $difficuly_levels = config('utility.difficulty_level') ?? [];
            $grades = $this->commonInterface->allGradesDropDown();

            return Inertia::render('admin/mission/list', [
                'missions' => $missions,
                'difficuly_levels' => $difficuly_levels,
                'grades' => $grades,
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
            return Inertia::render('admin/mission/createOrUpdate', [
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
            return Inertia::render('admin/mission/createMultiple', [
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
    public function store(AddMissionWorldRequest $request)
    {
        try {
            $this->missionInterface->createOrUpdateMissionWorld($request);
            return redirect()->route('admin.mission.index')->with(key: [
                'success' => __('messages.created', ['entity' => 'World']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function storeMultiple(AddMultipleMissionWorldRequest $request)
    {
        try {
            $path = Storage::disk('public')->putFileAs('admin/csv_uploads/missions', $request->file('csv_file'), uniqid() . 'missions.csv');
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
                    $this->missionInterface->storeMultipleMissionWorld($batch);
                    $batch = [];
                }
            }

            $storeMultiple = [];
            if (!empty($batch)) {
                $storeMultiple = $this->missionInterface->storeMultipleMissionWorld($batch);
            }
            fclose($handle);

            if (!empty($storeMultiple)) {
                $this->missionInterface->updateCsvWithErrors($storeMultiple['skipped'], $path);
            }

            return redirect()->back()->with([
                'success' => __('messages.created_multiple', ['created_count' => $storeMultiple['created_count'], 'skipped_count' => $storeMultiple['skipped_count'], 'entity' => 'Worlds']),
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
            $mission = $this->missionInterface->getOneMissionWorldById($id);
            $stages = $this->missionInterface->getStageByWorldId($id);
            $grades = $this->commonInterface->allGradesDropDown();
            $standards = $this->commonInterface->getAllStandards();
            if (!$mission) {
                return redirect()->route('admin.mission.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }
            return Inertia::render('admin/mission/view', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'mission' => $mission,
                'stages' => $stages,
                'grades' => $grades,
                'standards' => $standards,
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
            $mission = $this->missionInterface->getOneMissionWorldById($id);
            $standards = $this->commonInterface->getAllStandards();
            if (! $mission) {
                return redirect()->route('admin.mission.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }
            return Inertia::render('admin/mission/createOrUpdate', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'mission' => $mission,
                'standards' => $standards,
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
    public function update(Request $request, string $id)
    {
        try {
            $this->missionInterface->createOrUpdateMissionWorld($request, $id);

            return redirect()->route('admin.mission.index')->with(key: [
                'success' => __('messages.updated', ['entity' => 'World']),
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
            $this->missionInterface->destroyMissionWorld($id);

            return redirect()->route('admin.mission.index')->with([
                'success' => __('messages.deleted', ['entity' => 'World']),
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
            $this->missionInterface->updateStatusMissionWorld($request, $id);

            return redirect()->route('admin.mission.index')->with([
                'success' => __('messages.stauts_updated', ['entity' => 'World']),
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
     * Update the Archive status.
     */
    public function changeArchive(ChangeArchiveStatusRequest $request, string $id)
    {
        try {
            $this->missionInterface->updateStatusMissionWorld($request, $id, 'archive');

            return redirect()->route('admin.mission.index')->with([
                'success' => __('messages.stauts_updated', ['entity' => 'World archive']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function storeStage(AddMissionStageRequest $request)
    {
        try {
            $this->missionInterface->createOrUpdateMissionStage($request);
            return redirect()->route('admin.mission.show', ['mission' => $request->world_id])->with(key: [
                'success' => __('messages.created', ['entity' => 'Stage']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function updateStage(UpdateMissionStageRequest $request, string $id)
    {
        try {
            $this->missionInterface->createOrUpdateMissionStage($request, $id);
            return redirect()->route('admin.mission.show', ['mission' => $request->world_id])->with(key: [
                'success' => __('messages.updated', ['entity' => 'Stage']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function destroyStage(string $id)
    {
        try {
            $stage = $this->missionInterface->getStageById($id);
            $this->missionInterface->destroyMissionStage($id);

            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with([
                'success' => __('messages.deleted', ['entity' => 'Stage']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function changeStageArchive(ChangeArchiveStatusRequest $request, string $id)
    {
        try {
            $stage = $this->missionInterface->getStageById($id);
            $this->missionInterface->updateStatusMissionStage($request, $id, 'archive');

            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Stage archive']),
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
    public function changeStageStatus(ChangeStatusRequest $request, string $id)
    {
        try {
            $stage = $this->missionInterface->getStageById($id);
            $this->missionInterface->updateStatusMissionStage($request, $id);

            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Stage']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function getMissionByStageId(Request $request, string $stageId)
    {
        try {
            $missions = $this->missionInterface->getMissionByStageId($stageId);

            return response()->json(['missions' => $missions]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function storeMission(AddMissionRequest $request)
    {
        try {
            $stage = $this->missionInterface->getStageById($request->stage_id);
            if ($request->is_champion == "1" && Mission::where('stage_id', $stage->id)->where('is_champion', true)->exists()) {
                return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with(key: [
                    'error' => __('messages.champion_mission_already_exists'),
                    'uid' => Str::uuid(),
                ]);
            }
            $this->missionInterface->createOrUpdateMission($request);
            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with(key: [
                'success' => __('messages.created', ['entity' => 'Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function updateMission(UpdateMissionRequest $request, string $id)
    {
        try {
            $stage = $this->missionInterface->getStageById($request->stage_id);
            if ($request->is_champion == "1" && Mission::whereNot('id', $id)->where('stage_id', $stage->id)->where('is_champion', true)->exists()) {
                return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with(key: [
                    'error' => __('messages.champion_mission_already_exists'),
                    'uid' => Str::uuid(),
                ]);
            }
            $this->missionInterface->createOrUpdateMission($request, $id);
            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with(key: [
                'success' => __('messages.updated', ['entity' => 'Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function destroyMission(string $id)
    {
        try {
            $mission = $this->missionInterface->getMissionById($id);
            $stage = $this->missionInterface->getStageById($mission->stage_id);
            $this->missionInterface->destroyMission($id);

            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with([
                'success' => __('messages.deleted', ['entity' => 'Mission']),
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
    public function changeMissionStatus(ChangeStatusRequest $request, string $id)
    {
        try {
            $mission = $this->missionInterface->getMissionById($id);
            $stage = $this->missionInterface->getStageById($mission->stage_id);
            $this->missionInterface->updateStatusMission($request, $id);

            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function changeMissionArchive(ChangeArchiveStatusRequest $request, string $id)
    {
        try {
            $mission = $this->missionInterface->getMissionById($id);
            $stage = $this->missionInterface->getStageById($mission->stage_id);
            $this->missionInterface->updateStatusMission($request, $id, 'archive');

            return redirect()->route('admin.mission.show', ['mission' => $stage->world_id])->with([
                'success' => __('messages.stauts_updated', ['entity' => 'Mission archive']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function showMission(string $id)
    {
        try {
            $mission = $this->missionInterface->getMissionById($id);
            $grades = $this->commonInterface->allGradesDropDown();
            $questions = $this->missionInterface->getQuestionByMissionId($id);

            if (!$mission) {
                return redirect()->route('admin.mission.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }

            return Inertia::render('admin/mission/viewMission', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'mission' => $mission,
                'grades' => $grades,
                'questions' => $questions
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function createQuestion(string $mission_id, Request $request)
    {
        try {
            if (isset($request->is_practice) && $request->is_practice) {
                $mission = $this->missionInterface->getPracticeById($mission_id);
            } else {
                $mission = $this->missionInterface->getMissionById($mission_id);
            }
            if (!$mission) {
                return redirect()->route('admin.mission.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }

            return Inertia::render('admin/mission/questions/createOrUpdate', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'mission' => $mission
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function storeQuestion(AddMissionQuestionRequest $request)
    {
        try {
            $this->missionInterface->createOrUpdateQuestion($request);
            return redirect()->route(($request->is_practice ? 'admin.mission.view-practice'  : 'admin.mission.view-mission'), ['id' => $request->mission_id])->with(key: [
                'success' => __('messages.created', ['entity' => 'Questions']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            Log::info('error ->' . $e->getMessage());
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function updateQuestion(UpdateMissionQuestionRequest $request, string $mission_id)
    {
        try {
            $this->missionInterface->createOrUpdateQuestion($request);
            return redirect()->route(($request->is_practice ? 'admin.mission.view-practice'  : 'admin.mission.view-mission'), ['id' => $mission_id])->with(key: [
                'success' => __('messages.updated', ['entity' => 'Questions']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            Log::info('error ->' . $e->getMessage());
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function destroyQuestion(string $id)
    {
        try {
            $question = $this->missionInterface->getQuestionById($id);
            $mission = $this->missionInterface->getMissionById($question->mission_id);
            $this->missionInterface->destroyMission($id);

            return redirect()->route('admin.mission.create-question', ['mission' => $mission->id])->with([
                'success' => __('messages.deleted', ['entity' => 'Questions']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function storePractice(AddPracticeMissionRequest $request)
    {
        try {
            $this->missionInterface->createOrUpdatePractice($request);
            return redirect()->route('admin.mission.view-mission', ['id' => $request->mission_id])->with(key: [
                'success' => __('messages.created', ['entity' => 'Practice Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            Log::info('errors', [$e->getMessage()]);
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function showPractice(string $id)
    {
        try {
            $practice = $this->missionInterface->getPracticeById($id);
            if (!$practice) {
                return redirect()->route('admin.mission.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }

            return Inertia::render('admin/mission/practice/viewPractice', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'practice' => $practice
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function updatePractice(UpdatePracticeMissionRequest $request, string $id)
    {
        try {
            $this->missionInterface->createOrUpdatePractice($request, $id);
            return redirect()->route('admin.mission.view-mission', ['id' => $request->mission_id])->with(key: [
                'success' => __('messages.updated', ['entity' => 'Practice Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
    public function destroyPractice(string $id)
    {
        try {
            $practice = $this->missionInterface->getPracticeById($id);
            $this->missionInterface->destroyPractice($id);

            return redirect()->route('admin.mission.view-mission', ['id' => $practice->mission_id])->with([
                'success' => __('messages.deleted', ['entity' => 'Practice Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function changePracticeArchive(ChangeArchiveStatusRequest $request, string $id)
    {
        try {
            $practice = $this->missionInterface->getPracticeById($id);
            $this->missionInterface->updateStatusPractice($request, $id, 'archive');

            return redirect()->route('admin.mission.view-mission', ['id' => $practice->mission_id])->with(key: [
                'success' => __('messages.stauts_updated', ['entity' => 'Practice Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }

    public function changePracticeStatus(ChangeStatusRequest $request, string $id)
    {
        try {
            $practice = $this->missionInterface->getPracticeById($id);
            $this->missionInterface->updateStatusPractice($request, $id);

            return redirect()->route('admin.mission.view-mission', ['id' => $practice->mission_id])->with(key: [
                'success' => __('messages.stauts_updated', ['entity' => 'Practice Mission']),
                'uid' => Str::uuid(),
            ]);
        } catch (Exception $e) {
            return redirect()->back()->with([
                'error' => $e->getMessage(),
                'uid' => Str::uuid(),
            ]);
        }
    }
}
