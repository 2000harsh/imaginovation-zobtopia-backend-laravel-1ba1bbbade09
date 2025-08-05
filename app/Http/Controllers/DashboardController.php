<?php

namespace App\Http\Controllers;

use App\Interfaces\CommonInterface;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Exception;
use Illuminate\Support\Str;

class DashboardController extends Controller
{
    public function __construct(
        protected CommonInterface $commonInterface
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        try{
            $totalSchools = $this->commonInterface->totalSchools();
            $totalTeachers = $this->commonInterface->totalTeachers();
            $totalStudents = $this->commonInterface->totalStudents();
            $totalQuestions = $this->commonInterface->totalQuestions();
            $totalMissions = $this->commonInterface->totalMissions();
            $totalGroups = $this->commonInterface->totalGroups();

            $barChartData = $this->commonInterface->getSchoolPerformanceBarChart();
           
            $dashboard = [
                'totalSchools'  => $totalSchools ?? 0,
                'totalTeachers' => $totalTeachers ?? 0,
                'totalStudents' => $totalStudents ?? 0,
                'totalQuestions'=> $totalQuestions ?? 0,
                'totalMissions' => $totalMissions ?? 0,
                'totalGroups'   => $totalGroups ?? 0,
                'barChartData'    => $barChartData ?? [],
            ];

            $options = [
                'order_column' => $request->order_column ?? '',
                'order_by' => $request->order_by ?? '',
                'search_keyword' => $request->search_keyword ?? null,
                'pagination' => true,
            ];

            $schools = $this->commonInterface->recentlyAddedSchool($options);
            return Inertia::render('dashboard', [
                'dashboard' => $dashboard,
                'options' => $options,
                'schools' => $schools,
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
            ]);

        }catch (Exception $e) {
            return Inertia::render('admin/school/list', [
                'error' => $e->getMessage(),
                'uid' => (string) Str::uuid(),
            ]);
        }
    }
}
