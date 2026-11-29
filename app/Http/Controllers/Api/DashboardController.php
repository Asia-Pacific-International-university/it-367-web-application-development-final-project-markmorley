<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MemberProfile;
use App\Models\MonthlyDues;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $user = $request->user();

        abort_unless(
            $user->hasRole('admin', 'treasurer', 'member'),
            403
        );

        $isMember = $user->hasRole('member');

        $membersCount = $isMember
            ? (int) MemberProfile::where('user_id', $user->id)->exists()
            : MemberProfile::count();

        $duesQuery = MonthlyDues::query()
            ->whereHas('memberProfile');

        if ($isMember) {
            $duesQuery->whereHas('memberProfile', function ($query) use ($user) {
                $query->where('user_id', $user->id);
            });
        }

        $dues = $duesQuery
            ->withSum(
                'payments as allocated_total',
                'payment_monthly_dues.allocated_amount'
            )
            ->get();

        $duesCollected = $dues->sum(
            fn ($due) => (float) ($due->allocated_total ?? 0)
        );

        $outstandingDues = $dues->sum(function ($due) {
            $allocated = (float) ($due->allocated_total ?? 0);
            $required = (float) $due->required_amount;

            return max($required - $allocated, 0);
        });

        return response()->json([
            'members_count' => $membersCount,
            'dues_collected' => number_format($duesCollected, 2, '.', ''),
            'outstanding_dues' => number_format($outstandingDues, 2, '.', ''),
        ]);
    }
}
