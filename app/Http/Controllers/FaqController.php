<?php

namespace App\Http\Controllers;

use App\Http\Requests\ChangeStatusRequest;
use App\Http\Requests\Faq\AddFaqRequest;
use App\Http\Requests\Faq\UpdateFaqRequest;
use App\Interfaces\FaqInterface;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;
use Exception;
use Illuminate\Support\Str;

class FaqController extends Controller
{
    public function __construct(
        protected FaqInterface $faqInterface
    ) {}
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        try{
            $options = [
                'order_column' => $request->order_column ?? '',
                'order_by' => $request->order_by ?? '',
                'search_keyword' => $request->search_keyword ?? null,
                'pagination' => true,
                'assign_to' => $request->assign_to ?? null
            ];

            $roles = config('utility.roles_without_admin');
            array_push($roles, 'all');
            $faqs = $this->faqInterface->getAll($options);
            return Inertia::render('admin/faq/list', [
                'faqs' => $faqs,
                'roles' => $roles,
                'options' => $options,
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
            ]);
        }catch (Exception $e) {
            return Inertia::render('admin/faq/list', [
                'error' => $e->getMessage(),
                'uid' => (string) Str::uuid(),
            ]);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        try{
            $roles = config('utility.roles_without_admin');
            return Inertia::render('admin/faq/createOrUpdate', [
                'roles' => $roles,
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

    /**
     * Store a newly created resource in storage.
     */
    public function store(AddFaqRequest $request)
    {
        try{
            $this->faqInterface->createOrUpdate($request);

            return redirect()->route('admin.faq.index')->with([
                'success' => __('messages.created', ['entity' => 'FAQ']),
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
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try{
            $faq = $this->faqInterface->getOneById($id);
            if (! $faq) {
                return redirect()->route('admin.faq.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }

            return Inertia::render('admin/faq/view', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'faq' => $faq,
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
            $roles = config('utility.roles_without_admin');
            $faq = $this->faqInterface->getOneById($id);
            if (! $faq) {
                return redirect()->route('admin.faq.index')->with([
                    'error' => __('messages.access_denied'),
                    'uid' => Str::uuid(),
                ]);
            }
            return Inertia::render('admin/faq/createOrUpdate', [
                'success' => session('success'),
                'error' => session('error'),
                'uid' => session('uid'),
                'faq' => $faq,
                'roles' => $roles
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
    public function update(UpdateFaqRequest $request, string $id)
    {
        try{
            $this->faqInterface->createOrUpdate($request, $id);

            return redirect()->route('admin.faq.index')->with([
                'success' => __('messages.updated', ['entity' => 'FAQ']),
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
            $this->faqInterface->destroy($id);

            return redirect()->route('admin.faq.index')->with([
                'success' => __('messages.deleted', ['entity' => 'FAQ']),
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
     * Update the status.
     */
    public function changeStatus(ChangeStatusRequest $request, string $id)
    {
        try{
            $this->faqInterface->updateStatus($request, $id);

            return redirect()->route('admin.faq.index')->with([
                'success' => __('messages.stauts_updated', ['entity' => 'FAQ']),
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
