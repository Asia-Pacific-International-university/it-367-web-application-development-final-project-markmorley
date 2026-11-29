<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMemberProfileRequest;
use App\Http\Requests\UpdateMemberProfileRequest;
use App\Http\Resources\MemberProfileResource;
use App\Http\Resources\PaymentResource;
use App\Models\MemberProfile;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;

class MemberController extends Controller
{
    public function availableAccounts(): JsonResponse
    {
        Gate::authorize('viewAny', MemberProfile::class);

        $accounts = User::query()
            ->where('role', User::ROLE_MEMBER)
            ->whereDoesntHave('memberProfile')
            ->orderBy('name')
            ->get(['id', 'name', 'email']);

        return response()->json(['data' => $accounts]);
    }

    public function index()
    {
        Gate::authorize('viewAny', MemberProfile::class);

        $query = MemberProfile::query()
            ->latest();

        if ($search = request()->query('search')) {
            $query->where(function ($query) use ($search) {
                $query->where('full_name', 'like', "%{$search}%")
                    ->orWhere('student_id', 'like', "%{$search}%");
            });
        }

        return MemberProfileResource::collection(
            $query->paginate(10)
        );
    }

    public function store(StoreMemberProfileRequest $request)
    {
        $validated = $request->validated();

        $member = DB::transaction(function () use ($validated) {
            $user = User::create([
                'name' => $validated['full_name'],
                'email' => $validated['email'],
                'password' => $validated['password'],
                'role' => User::ROLE_MEMBER,
            ]);

            return MemberProfile::create([
                'user_id' => $user->id,
                'full_name' => $validated['full_name'],
                'student_id' => $validated['student_id'],
                'phone' => $validated['phone'] ?? null,
            ]);
        });

        return (new MemberProfileResource($member->load('user')))
            ->response()
            ->setStatusCode(201);
    }

    public function show(MemberProfile $member)
    {
        Gate::authorize('view', $member);

        return new MemberProfileResource($member);
    }

    public function update(
        UpdateMemberProfileRequest $request,
        MemberProfile $member
    ) {
        $member->update($request->validated());

        return new MemberProfileResource($member->refresh());
    }

    public function destroy(MemberProfile $member)
    {
        Gate::authorize('delete', $member);

        $member->delete();

        return response()->noContent();
    }

    public function payments(MemberProfile $member): AnonymousResourceCollection
    {
        Gate::authorize('view', $member);

        $payments = $member->payments()
            ->with(['memberProfile', 'recordedBy', 'monthlyDues', 'donation'])
            ->orderByDesc('payment_date')
            ->orderByDesc('id')
            ->paginate(10);

        return PaymentResource::collection($payments);
    }
}
