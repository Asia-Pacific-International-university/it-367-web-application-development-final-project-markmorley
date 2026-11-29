<?php

namespace Tests\Feature;

use App\Models\MemberProfile;
use App\Models\Payment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class MemberProfileApiTest extends TestCase
{
    use RefreshDatabase;

    private function actingAsAdmin(): User
    {
        $user = User::factory()->admin()->create();
        Sanctum::actingAs($user);

        return $user;
    }

    private function actingAsTreasurer(): User
    {
        $user = User::factory()->treasurer()->create();
        Sanctum::actingAs($user);

        return $user;
    }

    /** @return array{0: User, 1: MemberProfile} */
    private function actingAsMemberWithProfile(): array
    {
        $user = User::factory()->create();
        $profile = MemberProfile::factory()->for($user)->create();
        Sanctum::actingAs($user);

        return [$user, $profile];
    }

    public function test_guest_cannot_list_members(): void
    {
        $this->getJson('/api/members')->assertUnauthorized();
    }

    public function test_admin_and_treasurer_can_list_members(): void
    {
        MemberProfile::factory()->count(2)->create();

        $this->actingAsAdmin();
        $this->getJson('/api/members')->assertOk()->assertJsonCount(2, 'data');

        $this->actingAsTreasurer();
        $this->getJson('/api/members')->assertOk()->assertJsonCount(2, 'data');
    }

    public function test_member_list_has_ten_records_per_page_and_newest_first(): void
    {
        $this->actingAsAdmin();

        for ($i = 1; $i <= 12; $i++) {
            MemberProfile::factory()->create([
                'full_name' => "Member {$i}",
                'student_id' => "PAGE-{$i}",
                'created_at' => now()->subDays($i),
            ]);
        }

        $response = $this->getJson('/api/members')
            ->assertOk()
            ->assertJsonCount(10, 'data')
            ->assertJsonPath('meta.per_page', 10)
            ->assertJsonPath('meta.current_page', 1)
            ->assertJsonPath('meta.last_page', 2);

        $this->assertSame(
            'Member 1',
            $response->json('data.0.full_name')
        );

        $this->getJson('/api/members?page=2')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('meta.current_page', 2);
    }

    public function test_admin_can_search_members_by_full_name(): void
    {
        $this->actingAsAdmin();

        MemberProfile::factory()->create([
            'full_name' => 'Michael Santos',
            'student_id' => 'SEARCH-001',
        ]);

        MemberProfile::factory()->create([
            'full_name' => 'John Smith',
            'student_id' => 'SEARCH-002',
        ]);

        $this->getJson('/api/members?search=Michael')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.full_name', 'Michael Santos');
    }

    public function test_admin_can_search_members_by_student_id(): void
    {
        $this->actingAsAdmin();

        MemberProfile::factory()->create([
            'full_name' => 'Michael Santos',
            'student_id' => 'APIU-2026-001',
        ]);

        MemberProfile::factory()->create([
            'full_name' => 'John Smith',
            'student_id' => 'APIU-2026-002',
        ]);

        $this->getJson('/api/members?search=APIU-2026-001')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.student_id', 'APIU-2026-001');
    }

    public function test_member_cannot_list_all_members(): void
    {
        $this->actingAsMemberWithProfile();

        $this->getJson('/api/members')->assertForbidden();
    }

    public function test_guest_cannot_list_available_member_accounts(): void
    {
        $this->getJson('/api/member-accounts')->assertUnauthorized();
    }

    public function test_member_cannot_list_available_member_accounts(): void
    {
        $this->actingAsMemberWithProfile();

        $this->getJson('/api/member-accounts')->assertForbidden();
    }

    public function test_admin_and_treasurer_can_list_only_member_accounts_without_profiles(): void
    {
        $availableAccount = User::factory()->create([
            'name' => 'Available Member',
            'email' => 'available@example.com',
        ]);

        $profiledAccount = User::factory()->create([
            'name' => 'Profiled Member',
            'email' => 'profiled@example.com',
        ]);

        MemberProfile::factory()->for($profiledAccount)->create();

        User::factory()->admin()->create([
            'name' => 'Admin Account',
            'email' => 'admin@example.com',
        ]);

        $this->actingAsAdmin();

        $this->getJson('/api/member-accounts')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonFragment([
                'id' => $availableAccount->id,
                'name' => 'Available Member',
                'email' => 'available@example.com',
            ])
            ->assertJsonMissing([
                'id' => $profiledAccount->id,
            ]);

        $this->actingAsTreasurer();

        $this->getJson('/api/member-accounts')
            ->assertOk()
            ->assertJsonCount(1, 'data');
    }

    public function test_admin_can_create_a_member_account_and_profile(): void
    {
        $this->actingAsAdmin();

        $this->postJson('/api/members', [
            'full_name' => 'Test Member',
            'student_id' => 'TEST-001',
            'email' => 'testmember@example.com',
            'phone' => '0800000000',
            'password' => 'MemberPass123',
            'password_confirmation' => 'MemberPass123',
        ])
            ->assertCreated()
            ->assertJsonPath('data.full_name', 'Test Member')
            ->assertJsonPath('data.student_id', 'TEST-001');

        $user = User::where('email', 'testmember@example.com')->firstOrFail();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'email' => 'testmember@example.com',
            'role' => User::ROLE_MEMBER,
        ]);

        $this->assertDatabaseHas('member_profiles', [
            'user_id' => $user->id,
            'student_id' => 'TEST-001',
        ]);

        $this->assertTrue(Hash::check('MemberPass123', $user->password));
    }

    public function test_treasurer_can_create_a_member_account_and_profile(): void
    {
        $this->actingAsTreasurer();

        $this->postJson('/api/members', [
            'full_name' => 'Treasurer Created Member',
            'student_id' => 'TEST-002',
            'email' => 'treasurercreated@example.com',
            'phone' => '0800000001',
            'password' => 'MemberPass123',
            'password_confirmation' => 'MemberPass123',
        ])
            ->assertCreated()
            ->assertJsonPath('data.full_name', 'Treasurer Created Member');

        $this->assertDatabaseHas('users', [
            'email' => 'treasurercreated@example.com',
            'role' => User::ROLE_MEMBER,
        ]);

        $this->assertDatabaseHas('member_profiles', [
            'student_id' => 'TEST-002',
        ]);
    }

    public function test_member_cannot_create_a_profile(): void
    {
        $this->actingAsMemberWithProfile();

        $this->postJson('/api/members', [
            'full_name' => 'Another Profile',
            'student_id' => 'TEST-003',
            'email' => 'another@example.com',
            'password' => 'MemberPass123',
            'password_confirmation' => 'MemberPass123',
        ])->assertForbidden();
    }

    public function test_store_rejects_duplicate_email_and_student_id(): void
    {
        $this->actingAsAdmin();

        User::factory()->create([
            'email' => 'existing@example.com',
        ]);

        MemberProfile::factory()->create([
            'student_id' => 'EXISTING-001',
        ]);

        $this->postJson('/api/members', [
            'full_name' => 'Duplicate Email',
            'student_id' => 'NEW-001',
            'email' => 'existing@example.com',
            'password' => 'MemberPass123',
            'password_confirmation' => 'MemberPass123',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['email']);

        $this->postJson('/api/members', [
            'full_name' => 'Duplicate Student ID',
            'student_id' => 'EXISTING-001',
            'email' => 'newmember@example.com',
            'password' => 'MemberPass123',
            'password_confirmation' => 'MemberPass123',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['student_id']);
    }

    public function test_store_requires_password_confirmation(): void
    {
        $this->actingAsAdmin();

        $this->postJson('/api/members', [
            'full_name' => 'Password Test',
            'student_id' => 'TEST-004',
            'email' => 'passwordtest@example.com',
            'password' => 'MemberPass123',
            'password_confirmation' => 'DifferentPass123',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['password']);
    }

    public function test_member_can_view_their_own_profile_but_not_another_members(): void
    {
        [, $mine] = $this->actingAsMemberWithProfile();
        $theirs = MemberProfile::factory()->create();

        $this->getJson("/api/members/{$mine->id}")->assertOk();
        $this->getJson("/api/members/{$theirs->id}")->assertForbidden();
    }

    public function test_admin_can_update_and_delete_a_profile(): void
    {
        $this->actingAsAdmin();
        $member = MemberProfile::factory()->create();

        $this->patchJson("/api/members/{$member->id}", [
            'full_name' => 'Updated Name',
        ])->assertOk()->assertJsonPath('data.full_name', 'Updated Name');

        $this->deleteJson("/api/members/{$member->id}")->assertNoContent();

        $this->assertSoftDeleted('member_profiles', ['id' => $member->id]);
    }

    public function test_treasurer_can_update_but_cannot_delete_a_profile(): void
    {
        $this->actingAsTreasurer();
        $member = MemberProfile::factory()->create();

        $this->patchJson("/api/members/{$member->id}", [
            'full_name' => 'Treasurer Updated Name',
        ])
            ->assertOk()
            ->assertJsonPath('data.full_name', 'Treasurer Updated Name');

        $this->deleteJson("/api/members/{$member->id}")
            ->assertForbidden();

        $this->assertDatabaseHas('member_profiles', [
            'id' => $member->id,
            'full_name' => 'Treasurer Updated Name',
            'deleted_at' => null,
        ]);
    }

    public function test_member_can_view_their_own_payment_history_only(): void
    {
        [, $mine] = $this->actingAsMemberWithProfile();
        $theirs = MemberProfile::factory()->create();

        Payment::factory()->count(2)->create(['member_profile_id' => $mine->id]);
        Payment::factory()->create(['member_profile_id' => $theirs->id]);

        $this->getJson("/api/members/{$mine->id}/payments")
            ->assertOk()
            ->assertJsonCount(2, 'data');

        $this->getJson("/api/members/{$theirs->id}/payments")->assertForbidden();
    }

    public function test_admin_can_view_any_members_payment_history(): void
    {
        $this->actingAsAdmin();
        $member = MemberProfile::factory()->create();
        Payment::factory()->count(2)->create(['member_profile_id' => $member->id]);

        $this->getJson("/api/members/{$member->id}/payments")
            ->assertOk()
            ->assertJsonCount(2, 'data');
    }
}
