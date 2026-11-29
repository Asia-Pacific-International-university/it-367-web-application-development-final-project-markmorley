<?php

namespace Tests\Feature;

use App\Models\MemberProfile;
use App\Models\MonthlyDues;
use App\Models\Payment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class DashboardApiTest extends TestCase
{
    use RefreshDatabase;

    private function createPayment(
        MemberProfile $member,
        User $treasurer,
        string $date,
        float $amount
    ): Payment {
        return Payment::create([
            'member_profile_id' => $member->id,
            'recorded_by_user_id' => $treasurer->id,
            'amount' => $amount,
            'payment_date' => $date,
            'payment_method' => 'cash',
        ]);
    }

    private function assertClubDashboardTotals(User $user): void
    {
        $firstMember = MemberProfile::factory()->create();
        $secondMember = MemberProfile::factory()->create();

        // First member has paid THB 30 in dues.
        $paidDue = MonthlyDues::factory()->for($firstMember)->create([
            'month' => 11,
            'year' => 2026,
            'required_amount' => 30,
        ]);

        // Payment includes THB 20 extra, but only THB 30 is allocated to dues.
        $payment = $this->createPayment($firstMember, $user, '2026-11-25', 50);
        $payment->monthlyDues()->attach($paidDue->id, [
            'allocated_amount' => 30,
        ]);

        // Second member has paid THB 10 toward THB 30 in dues.
        $unpaidDue = MonthlyDues::factory()->for($secondMember)->create([
            'month' => 11,
            'year' => 2026,
            'required_amount' => 30,
        ]);

        $partialPayment = $this->createPayment(
            $secondMember,
            $user,
            '2026-11-26',
            10
        );

        $partialPayment->monthlyDues()->attach($unpaidDue->id, [
            'allocated_amount' => 10,
        ]);

        // A deleted member and their dues must not affect dashboard totals.
        $deletedMember = MemberProfile::factory()->create();

        MonthlyDues::factory()->for($deletedMember)->create([
            'month' => 11,
            'year' => 2026,
            'required_amount' => 30,
        ]);

        $deletedMember->delete();

        Sanctum::actingAs($user);

        $this->getJson('/api/dashboard')
            ->assertOk()
            ->assertJsonPath('members_count', 2)
            ->assertJsonPath('dues_collected', '40.00')
            ->assertJsonPath('outstanding_dues', '20.00');
    }

    public function test_guest_cannot_access_dashboard(): void
    {
        $this->getJson('/api/dashboard')->assertUnauthorized();
    }

    public function test_admin_sees_club_wide_dashboard_totals(): void
    {
        $admin = User::factory()->admin()->create();

        $this->assertClubDashboardTotals($admin);
    }

    public function test_treasurer_sees_club_wide_dashboard_totals(): void
    {
        $treasurer = User::factory()->treasurer()->create();

        $this->assertClubDashboardTotals($treasurer);
    }

    public function test_member_sees_only_their_own_dashboard_totals(): void
    {
        $treasurer = User::factory()->treasurer()->create();

        $member = MemberProfile::factory()->create();
        $otherMember = MemberProfile::factory()->create();

        $ownDue = MonthlyDues::factory()->for($member)->create([
            'month' => 11,
            'year' => 2026,
            'required_amount' => 30,
        ]);

        $ownPayment = $this->createPayment(
            $member,
            $treasurer,
            '2026-11-25',
            50
        );

        $ownPayment->monthlyDues()->attach($ownDue->id, [
            'allocated_amount' => 30,
        ]);

        MonthlyDues::factory()->for($otherMember)->create([
            'month' => 11,
            'year' => 2026,
            'required_amount' => 30,
        ]);

        Sanctum::actingAs($member->user);

        $this->getJson('/api/dashboard')
            ->assertOk()
            ->assertJsonPath('members_count', 1)
            ->assertJsonPath('dues_collected', '30.00')
            ->assertJsonPath('outstanding_dues', '0.00');
    }

    public function test_member_without_profile_sees_zero_dashboard_totals(): void
    {
        $member = User::factory()->create([
            'role' => User::ROLE_MEMBER,
        ]);

        Sanctum::actingAs($member);

        $this->getJson('/api/dashboard')
            ->assertOk()
            ->assertJsonPath('members_count', 0)
            ->assertJsonPath('dues_collected', '0.00')
            ->assertJsonPath('outstanding_dues', '0.00');
    }
}
