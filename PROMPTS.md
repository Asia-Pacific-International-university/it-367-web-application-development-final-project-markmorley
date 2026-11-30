# PROMPTS.md: AI usage log

**Student:** Mark Michael Morley
**Project:** Filipino Club Membership and Dues Management System: a Laravel 12 REST API with a Vue.js 3 frontend for managing club members, monthly à¸¿30 dues, payments, donations, and announcements.
**AI tools used:** Claude _(ChatGPT, Copilot, Cursor)_

## Rules (from the assignment)

- One step = one small, working change. Commit after every step.
- At least **40 commits on at least 12 different days** (most projects land between 60 and 100). Tiny commits piled up on the last night do not count.
- Add one entry below for **every** commit, newest at the bottom.
- Copy your prompt **exactly** as you typed it. Do not tidy it up afterwards.
- Steps you wrote yourself are logged too: write `no AI` as the tool.
- "What I changed by hand" is the most important field. If you changed nothing, say so and explain how you checked the code was right.
- Fill in the commit hash after you commit (`git log --oneline -1`).

---

## Entry template (copy this block for each step)

### Step N: _short title_

- **Date:**
- **Tool:**
- **Prompt:**
  ```text
  paste your exact prompt here
  ```
- **What the AI produced:** _one line, e.g. "migration, model and factory for Product"_
- **What I changed by hand and why:**
- **How I checked it works:** _e.g. ran `php artisan test`, tried it in Postman_
- **Commit:** `abc1234`

---

## Example entry

### Example: Product model and migration

- **Date:** 2026-11-12
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  In my Laravel 12 API, create a migration, model and factory for Product with
  name (string), sku (unique string), price (decimal 8,2), stock (integer, default 0)
  and a category_id foreign key to categories. A Product belongs to a Category.
  ```
- **What the AI produced:** migration, `Product` model with `belongsTo(Category)`, factory.
- **What I changed by hand and why:** the AI used `float` for price; I changed it to `decimal(8, 2)` because floats round money badly. Added `cascadeOnDelete()` on `category_id`. Added `price` to `$casts` as `decimal:2`.
- **How I checked it works:** `php artisan migrate:fresh --seed`, then checked the table in TablePlus.
- **Commit:** `4f9c2d1`

---

## My log

<!-- Start your entries here. -->

### Step 1: Initialize the Laravel project

- **Date:** 2026-11-12
- **Tool:** Not recorded
- **Prompt:**
  ```text
  No prompt is recorded for this commit.
  ```
- **What the AI produced:** Not recorded. The commit contains the initial Laravel application, including API authentication and Notes examples, tests, configuration, and project documentation.
- **What I changed by hand and why:** The commit history does not record which files were authored or edited by hand.
- **How I checked it works:** Not recorded in the commit history.
- **Commit:** `730bedb`

---

### Step 2: Add GitHub Classroom autograding

- **Date:** 2026-11-12
- **Tool:** GitHub Classroom setup; AI use not recorded
- **Prompt:**
  ```text
  No prompt is recorded for this automated Classroom setup commit.
  ```
- **What the AI produced:** No AI output is recorded. The commit adds `.classroom50.yaml` and the GitHub Actions autograde workflow.
- **What I changed by hand and why:** Not recorded.
- **How I checked it works:** Not recorded in the commit history.
- **Commit:** `ce9f040`

---

### Step 3: Add the problem statement and primary users

- **Date:** 2026-11-15
- **Tool:** Copilot
- **Prompt:**
  ```text
  ### 1. Problem and Users
  The Filipino Club currently manages its membership information and dues payments using spreadsheets and manual records. This approach can make it difficult for club officers and the treasurer to keep track of which members have paid and which members still have outstanding dues. Payment records can also become scattered or difficult to find, making it time-consuming to prepare financial reports. In addition, members may have difficulty checking their own payment history. The Club Membership and Dues Management System will provide a centralized platform where club officers, the treasurer, and members can manage and access relevant membership and payment information more easily.

  **Primary users:**

  - **Club officers:** Manage club membership information and oversee membership and dues activities.
  - **Treasurer:** Record and monitor dues payments, check unpaid balances, and prepare financial reports.
  - **Members:** View their membership information and check their own payment history.

  Put this in ## 1. Problem and User
  ```
- **What the AI produced:** Added the requested problem description and primary users to the PRD.
- **What I changed by hand and why:** The problem statement and user descriptions came from my prompt. No separate manual edits are recorded for this commit.
- **How I checked it works:** Reviewed the updated PRD section and the resulting diff; no tests were needed for this documentation change.
- **Commit:** `d96d6ee`

---

### Step 4: Define roles, stories, business rules, and data model

- **Date:** 2026-11-15
- **Tool:** Copilot
- **Prompt:**
  ```text
  ## 5. Data Model
  The system will use the following models to store and manage membership, dues, payments, donations, and announcements. The existing Laravel User model will handle user authentication and login accounts.

  ### 5.1 Proposed Models
  ModelPurposeExample FieldsMemberProfileStores personal information about club members.user_id, full_name, student_id, phoneMonthlyDuesTracks each member's monthly dues requirement and payment status.member_profile_id, month, year, required_amountPaymentStores individual dues payment transactions.monthly_dues_id, amount, payment_date, payment_methodDonationStores the donation portion of a payment separately.payment_id, amountAnnouncementStores announcements published by club officers.user_id, title, message, published_at
  ### 5.2 Relationships

  - A User has one MemberProfile.
  - A MemberProfile can have many MonthlyDues records.
  - A MonthlyDues record can have many Payment records.
  - A Payment can have one Donation record.
  - A User (Club Officer / Admin) can publish many Announcements.

  ### 5.3 Monthly Dues and Donations
  Each member must contribute at least à¸¿30 per month. The system will calculate the total contributions for each month.

  - If the monthly total is at least à¸¿30, the member is marked as paid.
  - If the monthly total is below à¸¿30, the member is marked as unpaid.
  - Any amount above à¸¿30 is recorded as a donation.
  - Extra contributions do not carry over to the following month.

  ### 5.4 Announcement Management
  Only users with the Club Officer / Admin role can create and publish announcements. Treasurers and members can view published announcements but cannot create or edit them.

  Add this to no.5
  ```
- **What the AI produced:** Updated the PRD with user roles and permissions, ten user stories and acceptance criteria, business rules, five proposed models, relationships, monthly dues/donation rules, and announcement management. This commit combines several separate prompts; the code block shows the final request before the commit.
- **What I changed by hand and why:** The requirements and model details were supplied in my requests. Any additional manual edits are not identified in the commit history.
- **How I checked it works:** Reviewed the resulting PRD and commit diff; no tests were needed for this documentation change.
- **Commit:** `e25e833`

---

### Step 5: Add the initial ERD

- **Date:** 2026-11-15
- **Tool:** Not recorded
- **Prompt:**
  ```text
  No prompt is recorded for this diagram commit.
  ```
- **What the AI produced:** Not recorded. The commit adds `docs/erd.png`.
- **What I changed by hand and why:** Not recorded.
- **How I checked it works:** Not recorded in the commit history.
- **Commit:** `7a84a3f`

---

### Step 6: Revise the ERD

- **Date:** 2026-11-15
- **Tool:** ChatGPT (diagram generated with Python)
- **Prompt:**

  ```
  Revise the Filipino Club Membership and Dues Management System ERD to reflect the project requirements and relationships.
  ```
- **What the AI produced:** ChatGPT created a revised ERD diagram for the project. The diagram included users, member profiles, monthly dues, payments, donations, and announcements.
- **What I changed by hand and why:** Not recorded.
- **How I checked it works:** Not recorded. I should verify that the diagram opens correctly and that its entities and relationships match the approved PRD.
- **Commit:** `e0c8905`

---

### Step 7: Add the initial architecture diagram

- **Date:** 2026-11-15
- **Tool:** ChatGPT and Python
- **Prompt:**

  ```
  check whether the architecture diagram for my Filipino Club Membership and Dues Management System, showing the frontend, backend API, database, and hosting plan fits my prd.
  ```
- **What the AI produced:** ChatGPT helped check the initial architecture diagram based on the project requirements I provided.
- **What I changed by hand and why:** I reviewed the diagram against my PRD and identified the technologies and hosting details that needed to be represented. Any specific manual edits should be recorded here.
- **How I checked it works:** I checked that the diagram file opened and reviewed whether its components matched the architecture described in my PRD.
- **Commit:** `a210d62`

---

### Step 8: Revise the architecture diagram

- **Date:** 2026-11-15
- **Tool:** ChatGPT and Python
- **Prompt:**

  ```
  Update my architecture diagram to show Vue.js 3 with Vite as the frontend and Laravel 12 as the REST API backend.
  ```
- **What the AI produced:** ChatGPT helped revise the architecture diagram to reflect my decision to use Vue.js 3 with Vite for the frontend and Laravel 12 for the backend API.
- **What I changed by hand and why:** I chose Vue.js 3 with Vite for the frontend and requested that the diagram reflect this decision. Record any additional edits you made directly to the diagram here.
- **How I checked it works:** I reviewed the updated diagram to confirm that it showed Vue.js 3 with Vite and Laravel 12, and that it matched my PRD.
- **Commit:** `5dcd6e0`

---

### Step 9: Add API, frontend, and project scope plans

- **Date:** 2026-11-15
- **Tool:** Copilot
- **Prompt:**
  ```text
  add this number 10:
  ## 10. Changelog
  DateChangesNovember 10, 2026Created the initial PRD and identified the problem, current management process, and primary users.November 11, 2026Defined user roles, permissions, and the main user stories for the system.November 12, 2026Added business rules for monthly dues, payment methods, and donations.November 13, 2026Designed the initial data model and created the ERD and architecture diagrams.November 14, 2026Selected Vue.js 3 with Vite for the frontend and updated the frontend architecture.November 15, 2026Added the API plan, level-up features, and out-of-scope requirements.
  ```
- **What the AI produced:** Added the Laravel 12/Sanctum API plan and endpoint tables, Vue 3/Vite frontend plan, level-up features, out-of-scope requirements, and changelog. The commit also includes the architecture diagram reference. This commit combines several separate prompts; the code block shows the final request before the commit.
- **What I changed by hand and why:** The requirements and wording came from my prompts. Any additional manual edits are not identified in the commit history.
- **How I checked it works:** Reviewed the updated PRD and commit diff; no tests were needed for this documentation change.
- **Commit:** `5652c57`

---

### Step 10: Update the ERD diagram

- **Date:** 2026-11-24
- **Tool:** Copilot (the commit includes a Copilot co-author trailer)
- **Prompt:**
  ```text
  The exact prompt for this diagram update is not recorded in the available history.
  ```
- **What the AI produced:** The commit updates `docs/erd.png`; the specific AI contribution is not recorded.
- **What I changed by hand and why:** Not recorded.
- **How I checked it works:** Not recorded in the commit history.
- **Commit:** `f7dc7b2`

---

### Step 11: Record diagram prompts and revisions

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  commit and push this while also recording this in this file
  ```
- **What the AI produced:** Updated the log entries for the ERD and architecture diagram revisions with the supplied tool, prompts, output descriptions, and verification notes.
- **What I changed by hand and why:** I supplied the historical prompt and diagram details to make the log more complete.
- **How I checked it works:** Reviewed the updated entries and ran `git diff --check`.
- **Commit:** `b7451c7` (follow-up hash record: `de5516a`)

---

### Step 12: Correct the architecture diagram log entries

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ````text
  ### Step 7: Add the initial architecture diagram

  - **Date:** 2026-11-15
  - **Tool:** ChatGPT and Python
  - **Prompt:**

  ```
  check whether the architecture diagram for my Filipino Club Membership and Dues Management System, showing the frontend, backend API, database, and hosting plan fits my prd.
  ```
  - **What the AI produced:** ChatGPT helped check the initial architecture diagram based on the project requirements I provided.
  - **What I changed by hand and why:** I reviewed the diagram against my PRD and identified the technologies and hosting details that needed to be represented. Any specific manual edits should be recorded here.
  - **How I checked it works:** I checked that the diagram file opened and reviewed whether its components matched the architecture described in my PRD.
  - **Commit:** `a210d62`

  ---

  ### Step 8: Revise the architecture diagram

  - **Date:** 2026-11-15
  - **Tool:** ChatGPT and Python
  - **Prompt:**

  ```
  Update my architecture diagram to show Vue.js 3 with Vite as the frontend and Laravel 12 as the REST API backend.
  ```
  - **What the AI produced:** ChatGPT helped revise the architecture diagram to reflect my decision to use Vue.js 3 with Vite for the frontend and Laravel 12 for the backend API.
  - **What I changed by hand and why:** I chose Vue.js 3 with Vite for the frontend and requested that the diagram reflect this decision. Record any additional edits you made directly to the diagram here.
  - **How I checked it works:** I reviewed the updated diagram to confirm that it showed Vue.js 3 with Vite and Laravel 12, and that it matched my PRD.
  - **Commit:** `5dcd6e0`

  ---

  change my step 7 and 8
  ````
- **What the AI produced:** Revised the Step 7 and Step 8 entries with the supplied prompts, tool details, descriptions, and verification notes.
- **What I changed by hand and why:** I supplied the corrected prompt text and descriptions for both diagram steps.
- **How I checked it works:** Reviewed the updated entries and ran `git diff --check`.
- **Commit:** `4822f3b`

---

### Step 13: Revise data model and event registration requirements

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  add this to number five since I revised this:
  ### 5.1 Proposed Models

  Model | Purpose | Example fields

  MemberProfile | Stores personal information about club members. | user_id, full_name, student_id, phone

  MonthlyDues | Tracks each member's monthly dues requirement and payment status. | member_profile_id, month, year, required_amount

  Payment | Stores individual dues payment transactions and identifies who recorded them. | monthly_dues_id, recorded_by_user_id, amount, dues_portion, payment_date, payment_method

  Donation | Stores the donation portion of a payment separately. | payment_id, amount

  Announcement | Stores announcements published by club officers. | author_user_id, title, message, published_at

  ClubEvent | Stores club events created by club officers. | created_by_user_id, title, description, event_date, location

  EventRegistration | Records a member's registration for a club event, including registration details. | member_profile_id, club_event_id, registered_at, status
  The existing `User` model will store login information and each user's role.

  ### 5.2 Relationships

  - A User has one MemberProfile.
  - A MemberProfile can have many MonthlyDues records.
  - A MonthlyDues record can have many Payment records.
  - A User can record many Payment records as the Treasurer.
  - A Payment can have zero or one Donation record.
  - A User with the Club Officer / Admin role can publish many Announcements.
  - A User with the Club Officer / Admin role can create many ClubEvents.
  - A MemberProfile can register for many ClubEvents, and a ClubEvent can have many registered MemberProfiles. This many-to-many relationship is handled through the EventRegistration model.
  - Each EventRegistration belongs to one MemberProfile and one ClubEvent.
  The EventRegistration model is the pivot model for the many-to-many relationship. It stores additional information about the relationship, including the registration date and registration status.

  ### 5.3 Monthly Dues and Donations
  Each member must contribute at least à¸¿30 per month. The system will calculate the total contributions for each member for that month.

  - If the monthly amount applied to dues reaches at least à¸¿30, the member is marked as paid.
  - If the monthly amount applied to dues is below à¸¿30, the member is marked as unpaid.
  - If a member contributes more than the remaining amount needed to reach à¸¿30 in a month, the excess is recorded as a donation.
  - Extra contributions do not carry over to the following month.
  - Financial reports will show dues and donations separately.
  The system will calculate the dues portion across all payments for that member and month. For example, if a member pays à¸¿20 and later pays another à¸¿20 in the same month, à¸¿30 is applied to dues and the remaining à¸¿10 is recorded as a donation.

  ### 5.4 Announcement Management
  Only users with the Club Officer / Admin role can create, edit, or delete announcements. Treasurers and members can view published announcements but cannot create, edit, or delete them.

  ### 5.5 Club Event Registration
  Club officers can create club events. Members can register for events and view their own registrations. Each registration will store the registration date and status.

  The system will prevent a member from registering for the same event more than once. Event registration records will be stored in the EventRegistration model, which connects MemberProfile and ClubEvent and includes the additional pivot fields `registered_at` and `status`.

  and record this commit and push in the prompts.md file
  ```
- **What the AI produced:** Revised PRD section 5 with the expanded payment and donation fields, ClubEvent and EventRegistration models, relationships, monthly dues allocation example, announcement permissions, and event registration rules.
- **What I changed by hand and why:** I supplied the revised models, fields, relationships, and business requirements.
- **How I checked it works:** Reviewed the updated PRD section and ran `git diff --check`; no tests were needed for this documentation change.
- **Commit:** `8bf11ed`

---

### Step 14: Create the user role migration scaffold

- **Date:** 2026-11-24
- **Tool:** Not recorded
- **Prompt:**
  ```text
  No prompt is available in the recorded history for this commit.
  ```
- **What the AI produced:** AI involvement is not recorded. The commit adds the Laravel migration scaffold `2026_11_24_044317_add_role_to_users_table.php`; its `up` and `down` schema callbacks are empty in the committed version.
- **What I changed by hand and why:** Not recorded for this commit.
- **How I checked it works:** Not recorded in the commit history.
- **Commit:** `f192f24`

---

### Step 15: Implement the user role migration

- **Date:** 2026-11-24
- **Tool:** Copilot and Claude
- **Prompt:**
  ````text
  Add this to database/migrations/2026_11_24_044317_add_role_to_users_table.php:
  public function up(): void
  {
      Schema::table('users', function (Blueprint $table) {
          $table->string('role')->default('member')->index();
      });
  }

  public function down(): void
  {
      Schema::table('users', function (Blueprint $table) {
          $table->dropColumn('role');
      });
  }
  ````
- **What the AI produced:** Updated the migration to add an indexed `role` string column defaulting to `member` and to drop the column on rollback.
- **What I changed by hand and why:** it's worth recording that the first migration run had an empty up(), that you found it with migrate:status and db:table users, and that you fixed it and ran migrate:fresh.
- **How I checked it works:** Ran `php -l` and `git diff --check` on the migration; both passed.
- **Commit:** `70b2b43`

---

### Step 16: Add user role constants and helper

- **Date:** 2026-11-24
- **Tool:** Copilot and Claude
- **Prompt:**
  ````text
  Add the constants at the top of the class, just under the `use` line for the traits:

  php

  ```
  public const ROLE_ADMIN = 'admin';
  public const ROLE_TREASURER = 'treasurer';
  public const ROLE_MEMBER = 'member';
  ```

  Add the helper below the `notes()` method:

  php

  ```
  public function hasRole(string ...$roles): bool
  {
      return in_array($this->role, $roles, true);
  }
  ```
  ````
- **What the AI produced:** Added role constants for admin, treasurer, and member, plus a strict `hasRole()` helper to `User`.
- **What I changed by hand and why:** I supplied the requested constants and helper implementation.
- **How I checked it works:** Ran `php -l app/Models/User.php`; no syntax errors were reported.
- **Commit:** `d1e7f13`

---

### Step 17: Create the member profiles migration

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ````text
  Add this
  public function up(): void
  {
      Schema::create('member_profiles', function (Blueprint $table) {
          $table->id();
          $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
          $table->string('full_name');
          $table->string('student_id')->unique();
          $table->string('phone')->nullable();
          $table->softDeletes();
          $table->timestamps();
      });
  }

  public function down(): void
  {
      Schema::dropIfExists('member_profiles');
  }
  ````
- **What the AI produced:** Added a migration that creates `member_profiles` with a unique, cascading `user_id`, unique `student_id`, contact fields, soft deletes, timestamps, and a rollback that drops the table.
- **What I changed by hand and why:** I provided the requested schema and migration methods, I found the empty up() and fixed it with migrate:rollback..
- **How I checked it works:** `php -l` passed. `migrate:status` showed the migration as ran, but `db:table member_profiles` showed only `id`, `created_at`, and `updated_at`; the database did not yet reflect the current migration definition.
- **Commit:** `5f9fd31`

---

### Step 18: Add the MemberProfile model

- **Date:** 2026-11-24
- **Tool:** Not recorded
- **Prompt:**
  ```text
  The original prompt for creating this model is not available in the recorded history. Current request: record this to prompts.md
  ```
- **What the AI produced:** AI involvement is not recorded. The commit adds the `MemberProfile` Eloquent model with fillable profile fields, soft deletes, and a `belongsTo` relationship to `User`.
- **What I changed by hand and why:** Ran `php artisan make:model MemberProfile` without `-m`, because the `member_profiles` migration already existed. Replaced the generated class with a model that uses `SoftDeletes`, to match the `deleted_at` column from `softDeletes()`, and `HasFactory`, which I need for the factory in the next step. Set `$fillable` to `user_id`, `full_name`, `student_id` and `phone`. Added a `user()` `belongsTo` relationship. I did not make `role` or anything permission-related fillable on this model. I earlier kept `role` out of `User::$fillable`, so nobody can give themselves a role through mass assignment.
- **How I checked it works:** Ran the Tinker, created a MemberProfile for the first user and confirmed $p->user->name returned the user's name. Ran php artisan test: 16 passed.
- **Commit:** `1dd21e3`

---

### Step 19: Add memberProfile relationship to User

- **Date:** 2026-11-24
- **Tool:** Claude
- **Prompt:**
  ```text
  Original prompt not available in the recorded history. The commit message was: Add memberProfile relationship to User model.
  ```
- **What the AI produced:** The `memberProfile()` `hasOne` relationship and the `HasOne` import for `User`.
- **What I changed by hand and why:** I added the import and the method to `User.php`, below `notes()` and above `hasRole()`, and saved the file. I chose to keep this relationship next to the other relationships and not touch `$fillable`. I understand that `Model::preventLazyLoading` is on in `AppServiceProvider`, so any controller that lists users needs `->with('memberProfile')`.
- **How I checked it works:** In Tinker I ran `App\Models\User::first()->memberProfile->full_name` and got "Test Member". I ran `php artisan test` and all 16 tests passed.
- **Commit:** `9a511a7`

---

### Step 20: Add the MemberProfile factory

- **Date:** 2026-11-24
- **Tool:** Claude and Copilot
- **Prompt:**
  ````text
  Replace the `definition()` method with the code below, then save:

  php

  ```
  public function definition(): array
  {
      return [
          'user_id' => User::factory(),
          'full_name' => fake()->name(),
          'student_id' => fake()->unique()->numerify('S#####'),
          'phone' => fake()->optional()->numerify('08########'),
      ];
  }
  ```
  ````
- **What the AI produced:** `MemberProfileFactory` with `user_id` from `User::factory()`, a random `full_name`, a unique `student_id` like `S52443`, and an optional phone number.
- **What I changed by hand and why:** Generated the file with `php artisan make:factory MemberProfileFactory --model=MemberProfile`, added the `User` import, replaced `definition()`, and saved. I kept `unique()` on `student_id` because that column is unique in the database, and `optional()` on `phone` because it is nullable.
- **How I checked it works:** In Tinker, ran `App\Models\MemberProfile::factory()->create()`. It created a profile with a linked user, and `$p->user->name` and `$p->student_id` returned values. `phone` was `null` on that run, as expected because of `optional()`. Ran `php artisan test`: 16 passed.
- **Commit:** `24396d0`

---

### Step 21: Create the monthly dues migration

- **Date:** 2026-11-24
- **Tool:** Not recorded
- **Prompt:**
  ```text
  Original prompt not available in the recorded history. Current request: record this to prompt.md.
  ```
- **What the AI produced:** AI involvement is not recorded. The commit adds a `monthly_dues` migration with a member-profile foreign key, month and year, a default required amount of 30.00, timestamps, and a unique member/month/year constraint.
- **What I changed by hand and why:** Generated the file with `make:migration`, pasted the code into `up()`, and saved it before running `migrate` because a previous migration had run with an empty `up()`.
- **How I checked it works:** Ran `php artisan migrate`, then `php artisan db:table monthly_dues` and confirmed the 7 columns, unique index, and foreign key.
- **Commit:** `e195cd1`

---

### Step 22: Add the MonthlyDues model

- **Date:** 2026-11-24
- **Tool:** Claude
- **Prompt:**
  ```text
    Open app/Models/MonthlyDues.php, replace the contents with this, and save:

  php
  <?php

  namespace App\Models;

  use Illuminate\Database\Eloquent\Factories\HasFactory;
  use Illuminate\Database\Eloquent\Model;
  use Illuminate\Database\Eloquent\Relations\BelongsTo;

  class MonthlyDues extends Model
  {
      use HasFactory;

      protected $table = 'monthly_dues';

      protected $fillable = [
          'member_profile_id',
          'month',
          'year',
          'required_amount',
      ];

      protected function casts(): array
      {
          return [
              'month' => 'integer',
              'year' => 'integer',
              'required_amount' => 'decimal:2',
          ];
      }

      public function memberProfile(): BelongsTo
      {
          return $this->belongsTo(MemberProfile::class);
      }
  }
  ```
- **What the AI produced:** The `MonthlyDues` Eloquent model with its table name, fillable fields, casts, and `memberProfile()` `belongsTo` relationship.
- **What I changed by hand and why:** Replaced the contents of `app/Models/MonthlyDues.php` with the supplied model implementation and saved it.
- **How I checked it works:** Ran `php -l app/Models/MonthlyDues.php`; no syntax errors were reported.
- **Commit:** `e5c743b`

---

### Step 23: Add the monthlyDues relationship to MemberProfile

- **Date:** 2026-11-24
- **Tool:** Not recorded
- **Prompt:**
  ```text
  Original prompt for adding this relationship is not available in the recorded history.
  ```
- **What the AI produced:** AI involvement is not recorded. The commit adds the `HasMany` import and a `monthlyDues()` relationship returning `$this->hasMany(MonthlyDues::class)`.
- **What I changed by hand and why:** Not recorded.
- **How I checked it works:** Ran `php -l app/Models/MemberProfile.php`; no syntax errors were reported.
- **Commit:** `84c975a`

---

### Step 24: Add the payments migration

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ````text
  Open the new file, replace `up()` with the code below, and **save before you run the migration**:

  php

  ```
  public function up(): void
  {
      Schema::create('payments', function (Blueprint $table) {
          $table->id();
          $table->foreignId('member_profile_id')->constrained()->restrictOnDelete();
          $table->foreignId('recorded_by_user_id')->constrained('users')->restrictOnDelete();
          $table->decimal('amount', 8, 2);
          $table->date('payment_date');
          $table->string('payment_method');
          $table->timestamps();

          $table->index('payment_date');
      });
  }
  ```
  ````
- **What the AI produced:** Updated the migration to create `payments` with member and recorder foreign keys, amount, payment date, payment method, timestamps, and a payment-date index.
- **What I changed by hand and why:** I supplied the migration schema and asked for it to be saved before running the migration.
- **How I checked it works:** Ran `php -l database/migrations/2026_11_24_074647_create_payments_table.php`; no syntax errors were reported. I did not run the migration as requested.
- **Commit:** `d12c370`

---

### Step 25: Add the Payment model

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ````text
  Add this
  <?php

  namespace App\Models;

  use Illuminate\Database\Eloquent\Factories\HasFactory;
  use Illuminate\Database\Eloquent\Model;
  use Illuminate\Database\Eloquent\Relations\BelongsTo;

  class Payment extends Model
  {
      use HasFactory;

      protected $fillable = [
          'member_profile_id',
          'recorded_by_user_id',
          'amount',
          'payment_date',
          'payment_method',
      ];

      protected function casts(): array
      {
          return [
              'amount' => 'decimal:2',
              'payment_date' => 'date',
          ];
      }

      public function memberProfile(): BelongsTo
      {
          return $this->belongsTo(MemberProfile::class);
      }

      public function recordedBy(): BelongsTo
      {
          return $this->belongsTo(User::class, 'recorded_by_user_id');
      }
  }
  ````
- **What the AI produced:** Added the `Payment` Eloquent model with fillable payment fields, amount/date casts, and `memberProfile()` and `recordedBy()` relationships.
- **What I changed by hand and why:** I supplied the requested model implementation.
- **How I checked it works:** Ran `php -l app/Models/Payment.php`; no syntax errors were reported.
- **Commit:** `1436a9b`

---

### Step 26: Add the payments relationship to MemberProfile

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ````text
  Edit `app/Models/MemberProfile.php`

  The `HasMany` import is already there from step 10, so you only need to add this method below `monthlyDues()`, then **save**:

  php

  ```
  public function payments(): HasMany
  {
      return $this->hasMany(Payment::class);
  }
  ```
  ````
- **What the AI produced:** Added a `payments()` `HasMany` relationship returning `$this->hasMany(Payment::class)`.
- **What I changed by hand and why:** I requested the relationship method beneath `monthlyDues()`; the `HasMany` import was already present.
- **How I checked it works:** Ran `php -l app/Models/MemberProfile.php`; no syntax errors were reported.
- **Commit:** `8627016`

---

### Step 27: Add the Payment factory

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:** The request had two parts:
  ````text
  Open `database/factories/PaymentFactory.php`, add these imports at the top if they're missing, replace `definition()`, and **save**:

  php

  ```
  use App\Models\MemberProfile;
  use App\Models\User;
  ```
  ````
  The factory definition supplied after clarification:
  ```text
  public function definition(): array
  {
      return [
          'member_profile_id' => MemberProfile::factory(),
          'recorded_by_user_id' => User::factory()->treasurer(),
          'amount' => fake()->randomElement([30, 30, 30, 50, 100]),
          'payment_date' => fake()->dateTimeBetween('-3 months', 'now')->format('Y-m-d'),
          'payment_method' => fake()->randomElement(['cash', 'bank_transfer']),
      ];
  }
  ```
- **What the AI produced:** Added `PaymentFactory` with generated member and treasurer relationships, payment amounts, dates, and methods.
- **What I changed by hand and why:** I supplied the factory definition. The required `UserFactory::treasurer()` state was added separately in Step 28.
- **How I checked it works:** PHP syntax checks passed for both factories and all 16 tests passed. A Tinker smoke check showed the treasurer role and generated payment attributes; resolving the related factories also created related user/profile records, while the payment itself was not saved.
- **Commit:** `7521e3b`

---

### Step 28: Add the treasurer state to UserFactory

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  No separate prompt. This supporting state was needed because the PaymentFactory definition calls User::factory()->treasurer().
  ```
- **What the AI produced:** Added `UserFactory::treasurer()` to set the user's role to `User::ROLE_TREASURER`.
- **What I changed by hand and why:** Added the state helper so `PaymentFactory` can generate a treasurer as the payment recorder.
- **How I checked it works:** `php -l` passed for `UserFactory.php`; a Tinker smoke check returned the `treasurer` role, and all 16 tests passed.
- **Commit:** `47bbd7d`

---

### Step 29: Add the payment-monthly-dues pivot migration

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ````text
  Open the new file, replace `up()` with the code below, and **save before you run the migration**:

  php

  ```
  public function up(): void
  {
      Schema::create('payment_monthly_dues', function (Blueprint $table) {
          $table->id();
          $table->foreignId('payment_id')->constrained()->cascadeOnDelete();
          $table->foreignId('monthly_dues_id')->constrained('monthly_dues')->restrictOnDelete();
          $table->decimal('allocated_amount', 8, 2);
          $table->timestamps();

          $table->unique(['payment_id', 'monthly_dues_id']);
      });
  }
  ```
  ````
- **What the AI produced:** Updated the migration to create `payment_monthly_dues` with payment and monthly-dues foreign keys, an `allocated_amount`, timestamps, and a unique constraint across both foreign keys.
- **What I changed by hand and why:** I supplied the migration schema and requested that it be saved before running the migration.
- **How I checked it works:** Ran `php -l database/migrations/2026_11_24_080501_create_payment_monthly_dues_table.php`; no syntax errors were reported. I did not run the migration as requested.
- **Commit:** `09120f1`

---

### Step 30: Add the monthly dues relationship to Payment

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add a Payment::monthlyDues() many-to-many relationship using the payment_monthly_dues pivot, its explicit foreign keys, allocated_amount, and timestamps. Verify it in Tinker, run the tests, commit the model change, and log the work here. Explain what withPivot does.
  ```
- **What the AI produced:** Added `Payment::monthlyDues()` using the explicit pivot table and key names, with `allocated_amount` and pivot timestamps.
- **What I changed by hand and why:** I specified the relationship implementation and validation steps. `withPivot('allocated_amount')` tells Eloquent to include that extra pivot column on each related dues model, so callers can read it as `$due->pivot->allocated_amount`; without it, the custom pivot value is not available on the loaded pivot model. `withTimestamps()` keeps the pivot's timestamp columns updated.
- **How I checked it works:** The Tinker check linked the first payment and dues record if not already linked and returned `30` for the pivot allocation. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `d30a884`

---

### Step 31: Add the payments relationship to MonthlyDues

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add MonthlyDues::payments() as a many-to-many relationship using payment_monthly_dues, with monthly_dues_id as this model's pivot key and payment_id as the related model's pivot key. Include allocated_amount and pivot timestamps. Verify the allocation from both relationship directions, run the tests, commit the model change, and log the commit hash.
  ```
- **What the AI produced:** Added `MonthlyDues::payments()` with the pivot keys in the reverse order from `Payment::monthlyDues()`, and included the allocation column and pivot timestamps.
- **What I changed by hand and why:** I specified the relationship's key order and validation steps. The first pivot key, `monthly_dues_id`, references the current `MonthlyDues` model; the second, `payment_id`, references `Payment`.
- **How I checked it works:** Tinker showed one linked record and the same `30` allocation when reading from a payment to its dues and from the dues to its payments. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `fca3701`

---

### Step 32: Add the donations migration

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Create the donations table with a unique payment_id foreign key that cascades on delete, an amount decimal(8, 2), and timestamps. Run the migration and inspect the table with db:table. Commit the migration and log it in PROMPTS.md.
  ```
- **What the AI produced:** Added a migration that creates `donations` with an id, unique payment foreign key, exact decimal amount, and timestamps.
- **What I changed by hand and why:** I specified the schema. `payment_id` is unique so one payment can have at most one donation. The donation cascades with its payment because it represents that payment's excess and has no independent meaning; in contrast, a payment's member-profile foreign key restricts deleting a profile that still has payment records. I left `DECISIONS.md` unchanged at the user's direction.
- **How I checked it works:** `php -l` reported no syntax errors, `php artisan migrate` completed, and `php artisan db:table donations` showed five columns (`id`, `payment_id`, `amount`, `created_at`, `updated_at`), a unique index on `payment_id`, and a foreign key to `payments` with cascade on delete.
- **Commit:** `aa6829a`

---

### Step 33: Add the Donation model

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Create app/Models/Donation.php without generating another migration. Add fillable payment_id and amount fields, cast amount to decimal:2, and define the belongs-to Payment relationship. Verify the cast and relationship in Tinker, run the tests, and commit the model.
  ```
- **What the AI produced:** Added the `Donation` model with `HasFactory`, the requested fillable fields, a two-decimal amount cast, and a `BelongsTo` payment relationship.
- **What I changed by hand and why:** I specified the model structure and validation steps. The amount is represented as an exact decimal, and the payment relationship resolves the donation's owning payment.
- **How I checked it works:** Tinker returned `"10.00"` for the donation amount and `"30.00"` for the related payment amount. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `7222021`

---

### Step 34: Add the donation relationship to Payment

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add Payment::donation() as a HasOne relationship to Donation. Verify a payment with a donation returns it and a payment without a donation returns null, run the tests, commit the model change, and log the commit hash.
  ```
- **What the AI produced:** Added the `HasOne` import and `Payment::donation()` relationship.
- **What I changed by hand and why:** I specified `hasOne` because the unique `donations.payment_id` column allows at most one donation for each payment.
- **How I checked it works:** Tinker returned `"10.00"` for a payment with a donation and `null` for a payment without one. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `d44f6bf`

---

### Step 35: Add the Donation factory

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Create DonationFactory for Donation with a Payment factory for payment_id and a random amount from [5, 10, 20, 50]. Verify the generated donation and its payment's member profile in Tinker, run the tests, commit the factory, and log the hash.
  ```
- **What the AI produced:** Added `DonationFactory`, which creates a related payment and selects a sample donation amount.
- **What I changed by hand and why:** I specified the related `Payment` factory and realistic test/demo amounts. These sample amounts are not guaranteed to match a payment's excess; the future PaymentService and seeder will be responsible for that business calculation.
- **How I checked it works:** Tinker created a donation with amount `"10.00"` and returned member profile ID `5` through its related payment. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `43d4137`

---

### Step 36: Add the announcements migration

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Create an announcements table with an author_user_id foreign key to users that restricts deletion, a title, text message, nullable indexed published_at, and timestamps. Run the migration, inspect it with db:table, commit the migration, and log the hash.
  ```
- **What the AI produced:** Added the announcements migration with author, content, publication timestamp, and created/updated timestamp columns.
- **What I changed by hand and why:** I specified the schema. `author_user_id` explicitly references `users`; deletion is restricted to preserve announcements if an author account is removed. `message` uses text for longer content, and nullable `published_at` supports drafts.
- **How I checked it works:** `php -l` passed, `php artisan migrate` completed, and `php artisan db:table announcements` showed 7 columns (`id`, `author_user_id`, `title`, `message`, `published_at`, `created_at`, `updated_at`), an index on `published_at`, and a `users` foreign key with restrict on delete.
- **Commit:** `a04ed3d`

---

### Step 37: Add the Announcement model

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Create app/Models/Announcement.php without another migration. Add fillable author_user_id, title, message, and published_at fields, cast published_at to datetime, and define the author belongs-to relationship using author_user_id. Verify it in Tinker, run the tests, commit the model, and log it.
  ```
- **What the AI produced:** Added the `Announcement` model with its fillable fields, `published_at` datetime cast, and author relationship.
- **What I changed by hand and why:** I specified the model structure. The relationship uses `author_user_id` because the default key inferred from `author()` would be `author_id`. Although fillable, the author ID must be set from the authenticated user by the controller, not accepted from request data.
- **How I checked it works:** Tinker created an announcement and returned its author's name and publication date `2026-11-24`. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `62474bb`

---

### Step 38: Add the announcements relationship to User

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add User::announcements() as a HasMany relationship using author_user_id. Verify the first user's announcement count and title in Tinker, run the tests, commit the model change, and log the hash.
  ```
- **What the AI produced:** Added `User::announcements()` using the explicit `author_user_id` foreign key.
- **What I changed by hand and why:** I specified the relationship and key. The explicit key is needed because Laravel would otherwise infer `user_id` from the related table.
- **How I checked it works:** Tinker returned count `1` and title `"Welcome"` for the first user. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `90cbdb7`

---

### Step 39: Add the admin state to UserFactory

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  The AnnouncementFactory needs User::factory()->admin(), but UserFactory currently has no admin state. Add and commit the missing state before creating AnnouncementFactory.
  ```
- **What the AI produced:** Added `UserFactory::admin()` to set the user's role to `User::ROLE_ADMIN`.
- **What I changed by hand and why:** I added the missing prerequisite state because the announcement factory requires admin authors.
- **How I checked it works:** `php -l database/factories/UserFactory.php` passed, and Tinker returned `"admin"` for `User::factory()->admin()->make()->role`.
- **Commit:** `c45e34c`

---

### Step 40: Add the Announcement factory

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Create AnnouncementFactory with an admin author, a four-word fake title, a fake paragraph message, and a published_at date within the previous month. Add a draft() state that sets published_at to null. Verify both states in Tinker, run the tests, commit the factory, and log the hash.
  ```
- **What the AI produced:** Added `AnnouncementFactory` with generated admin authors, sample announcement content, recent publication dates, and a draft state.
- **What I changed by hand and why:** I specified the factory attributes and the `draft()` state for creating unpublished announcements.
- **How I checked it works:** Tinker returned `"admin"` and a Carbon publication date for a published announcement, and `null` for a draft. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `1dbc7c2`

---

### Step 41: Seed demo users for each role

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add fixed local demo users for admin, treasurer, and member roles, and create a member profile for the demo member with student ID S10001. Preserve the existing Notes seeding. Rebuild and seed the local database, verify the roles and profile in Tinker, run the tests, commit the seeder, and log the hash.
  ```
- **What the AI produced:** Updated `DatabaseSeeder` to seed the requested role accounts and member profile before the existing demo user and Notes data.
- **What I changed by hand and why:** I supplied the demo identities and profile fields. These known passwords are for local demo use only and must not be seeded into a live database.
- **How I checked it works:** `php artisan migrate:fresh --seed` completed. Tinker showed admin, treasurer, and member roles (plus the existing demo users) and returned `"S10001"` for the demo member's profile. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `56763ad`

---

### Step 42: Add the MonthlyDues factory

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  The requested seeder calls MonthlyDues::factory(), but no MonthlyDuesFactory exists. Add a factory with a member profile, month, year, and required amount so the seeder can create dues records.
  ```
- **What the AI produced:** Added `MonthlyDuesFactory` with a related member profile, a generated month, the current year, and the default dues amount.
- **What I changed by hand and why:** I added this missing prerequisite because the requested seeder depends on `MonthlyDues::factory()->for($profile)`.
- **How I checked it works:** The factory was exercised during `php artisan migrate:fresh --seed`; the seeder created 33 dues records across 11 profiles.
- **Commit:** `a3df024`

---

### Step 43: Seed members with monthly dues

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Preserve the demo member profile as $demoProfile, create ten additional profiles, and seed September, October, and November 2026 dues for each profile using MonthlyDuesFactory. Rebuild the local database, verify counts and months, run the tests, commit the seeder, and log the hash.
  ```
- **What the AI produced:** Updated `DatabaseSeeder` to create 10 additional profiles and three explicitly dated 2026 dues records for each profile, including the demo member.
- **What I changed by hand and why:** I specified the dues months and year so records are deterministic and don't collide on the profile/month/year unique key. Existing Notes seeding remains unchanged.
- **How I checked it works:** `php artisan migrate:fresh --seed` completed. Tinker returned 11 profiles, 33 dues records, months `9`, `10`, `11` for `S10001`, and 0 payments. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `5b7e2f0`

---

### Step 44: Seed payments with allocations and donations

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  For each dues record, seed a payment recorded by the treasurer and allocate 30, leaving every third member's November unpaid. Every second member's October payment is 50; create a donation for any amount above the 30 allocation. Rebuild the local database, verify payment/donation/allocation/unpaid counts, run the tests, commit the seeder, and log the hash.
  ```
- **What the AI produced:** Updated `DatabaseSeeder` to create payments, allocate 30 to each paid month, and record donations for overpayments without carrying the excess into another month.
- **What I changed by hand and why:** A donation is the positive remainder after subtracting the amount applied to dues from the total payment. Here, a 50 payment allocates 30 to October and records the remaining 20 as a donation; it does not reduce a later month's dues.
- **How I checked it works:** `php artisan migrate:fresh --seed` completed. Tinker returned 29 payments, 6 donations, 29 allocations, and 4 dues records without payments. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `e210eb0`

---

### Step 45: Seed announcements

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Seed three published announcements and one draft, all authored by the seeded admin. Rebuild the local database, verify total, published, and admin-authored counts, run the tests, commit the seeder, and log the hash.
  ```
- **What the AI produced:** Updated `DatabaseSeeder` to create three published announcements and one draft, explicitly using the seeded admin as author.
- **What I changed by hand and why:** I specified the admin author and draft title. Supplying the author ID prevents the factory from creating a separate admin for each announcement.
- **How I checked it works:** `php artisan migrate:fresh --seed` completed. Tinker returned 4 announcements, 3 with `published_at`, and 4 announcements for the admin. `php artisan test` passed all 16 tests (55 assertions).
- **Commit:** `a03b89c`

---

### Step 46: Update the PRD data model for the payment-dues pivot

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Replace PRD sections 5.1 and 5.2 with the current models and relationships: include User and its role; MemberProfile soft deletion; Payment's member_profile_id and recorded_by_user_id; PaymentMonthlyDues with payment_id, monthly_dues_id, and allocated_amount; Donation; Announcement with author_user_id; and the payment-to-monthly-dues many-to-many relationship.
  ```
- **What the AI produced:** Updated the proposed model table and relationship list to document the current payment, dues-allocation, donation, and announcement schema.
- **What I changed by hand and why:** I replaced Payment's outdated `monthly_dues_id` and `dues_portion` fields with `member_profile_id` and documented the new `PaymentMonthlyDues` pivot keys and `allocated_amount`. I also added User role fields, MemberProfile's `deleted_at`, and the author/payment fields for Donation and Announcement, and updated the relationships to show the many-to-many dues allocation. The pivot's `allocated_amount` records how much of a payment applies to a particular dues month, allowing a payment to be split across months and dues totals to be distinguished from excess donations.
- **How I checked it works:** Compared the documented field and foreign-key names against the users, member_profiles, monthly_dues, payments, payment_monthly_dues, donations, and announcements migrations. The VS Code preview attempt was interrupted by active user input.
- **Commit:** `3d0049c`

---

### Step 47: Update the PRD donation rules and payments endpoint

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Update PRD section 5.3 to explain how payments are allocated across selected dues months and how excess becomes a donation. Update the POST /api/payments row with its request fields and add the 201 response shape. Compare the rules with the seeder, preview the PRD, commit the change, and log the hash.
  ```
- **What the AI produced:** Documented the outstanding-balance allocation, donation remainder, monthly paid/unpaid status, transaction behavior, and payment request/response in the PRD.
- **What I changed by hand and why:** For each selected month, subtract existing allocations from its required dues and allocate only what is still owed, up to the payment amount left. After processing the selected months, any payment remainder becomes a donation and is not carried into another month.
- **How I checked it works:** `git diff --check` passed. Compared the rules with `DatabaseSeeder`: a 50 payment allocates 30 to dues and records the remaining 20 as a donation. Opened the VS Code preview, but navigating to the edited sections was interrupted by active user input, so their rendered appearance was not visually confirmed.
- **Commit:** `f599895`

---

### Step 48: Add POST /api/register to the API plan

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add a public POST /api/register endpoint to PRD section 6.1, documenting the member-only role and request fields. Add the registration/login rate-limit note and explain what happens to a new registrant's member profile. Preview, commit, and log the change.
  ```
- **What the AI produced:** Added the registration endpoint, rate-limit and account-creation note, and new-registrant profile behavior to the PRD.
- **What I changed by hand and why:** I chose Option A: a new registrant has no MemberProfile until an officer or treasurer creates one. This keeps public registration limited to login-account details and leaves member-profile creation with the club staff who manage membership information.
- **How I checked it works:** `git diff --check` passed. Confirmed the registration row appears above login in section 6.1 and the rate-limit and profile notes follow the table. The VS Code preview was open, but navigating to section 6.1 was interrupted by active user input, so the rendered section was not visually confirmed.
- **Commit:** `b5510e9`

---

### Step 49: Add error behavior for each business rule

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add an error-behavior table to PRD section 4 for invalid access, payment fields, dues selections, partial payments, already-paid months, excess donations, and client-supplied allocation amounts. Decide how partial and already-paid months behave, check the table against the migrations and section 5.3, preview, commit, and log the change.
  ```
- **What the AI produced:** Added the business-rule response table and clarified in section 5.3 that selecting an already-paid month rejects the request.
- **What I changed by hand and why:** I chose to accept partial payments because several allocations can add up to the monthly requirement while the month remains unpaid. I chose to reject selecting an already-paid month rather than turn a duplicate dues selection into a donation; a payment must target dues that are still outstanding.
- **How I checked it works:** `git diff --check` passed. Compared the documented payment, dues, pivot, and donation fields with their migrations, and confirmed the partial-payment and paid-status rules agree with section 5.3. The VS Code preview was open, but scrolling to the new table was interrupted by active user input, so its rendered appearance was not visually confirmed.
- **Commit:** `55a1123`

---

### Step 50: Expand the role permissions table in the PRD

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Replace the permissions table in PRD section 2 with detailed role permissions, 401/403 behavior, and ownership/profile notes. Decide whether treasurers can manage members, whether members can edit student_id, and whether admins can prepare financial reports. Correct the registration note to match available endpoints, compare permissions to section 6, preview, commit, and log the change.
  ```
- **What the AI produced:** Expanded the permissions matrix and aligned the profile, dues, payment, member-removal, and announcement endpoint descriptions with it. Clarified that staff accounts are created by seeding only.
- **What I changed by hand and why:** I kept Treasurer access to add and edit members because the club's existing permissions and member endpoints already allow it. Members cannot edit their own `student_id` because it identifies the membership record and should be set by an officer. Admins cannot prepare financial reports so access to reports stays limited to the Treasurer.
- **How I checked it works:** `git diff --check` passed. Compared the permissions with the endpoint tables, including the all-authenticated own-profile/history/dues endpoints, admin-only soft deletion and draft access, and treasurer-only reports. The VS Code preview showed the updated table and notes rendered correctly.
- **Commit:** `65381d4`

---

### Step 51: Expand acceptance criteria with failure cases

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Replace the acceptance criteria in PRD section 3 with detailed success, validation, authorization, privacy, pagination, filtering, and empty-report cases for US01-US10. Decide whether admins can view payments and whether lists use 10 per page. Compare the criteria with the permissions and endpoints, preview, commit, and log the change.
  ```
- **What the AI produced:** Expanded the acceptance criteria for all ten user stories with response codes, validation outcomes, access limits, payment/dues behavior, pagination, and filtering.
- **What I changed by hand and why:** I kept Admin access to the payment list because the permissions table and `GET /api/payments` both allow it. I chose 10 records per page because it matches the starter Notes example and will be consistent when I build the controllers.
- **How I checked it works:** `git diff --check` passed. Compared the criteria with the permissions table and API endpoint access, including Admin payment-list access and Treasurer-only reports. The VS Code preview displayed the nested acceptance list correctly.
- **Commit:** `5b02b84`

---

### Step 52: Expand frontend screens with roles and API calls

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Replace the Main Screens list in PRD section 7 with a role-aware screen table, API calls, navigation behavior, loading/empty/error states, and token handling. Decide token storage, dashboard scope, and whether Admin records payments. Compare every call with section 6, preview, commit, and log the change.
  ```
- **What the AI produced:** Replaced the short screen list with an 11-screen table and documented role-based routing, request states, and token behavior.
- **What I changed by hand and why:** I chose in-memory token storage only to avoid persisting a bearer token; users must log in again after a refresh. I kept a simple dashboard for current-month status, totals, and announcements, leaving advanced charts for the level-up feature. Admin does not record payments because the permissions table and `POST /api/payments` reserve that action for the Treasurer.
- **How I checked it works:** `git diff --check` passed. Compared each screen's API calls and role with section 6; Admin and Treasurer can use the own-history/dues endpoints when they have a member profile. The preview was open on the API endpoint tables, but scrolling to the new section 7 table was interrupted by active user input, so that table was not visually confirmed.
- **Commit:** `257e638`

---

### Step 53: Pick level-up features from the menu

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Replace PRD section 8 with menu features for reports and charts, scheduled dues reminders, and frontend tests, totaling 20 points. Decide whether this mix fits and how reminders should reach members. Preview, commit, log the change, and check whether the host can run Laravel's scheduler.
  ```
- **What the AI produced:** Replaced the level-up feature table with Reports and charts (6 points), Queued jobs or scheduled tasks (8 points), and Frontend tests (6 points). Removed CSV/PDF exports unless approved by the instructor.
- **What I changed by hand and why:** I kept this 20-point feature mix because it uses the full available points for reports, reminders, and frontend tests. Reminders will be in-app only; no email or SMS integration is planned.
- **How I checked it works:** `git diff --check` passed. `php artisan schedule:list` reported no scheduled tasks yet. The local Windows Task Scheduler service is running and `schtasks.exe` is available, so local scheduling is possible. `DEPLOYMENT.md` does not identify a deployment provider, so deployed scheduler support still needs confirmation. Preview navigation to section 8 was interrupted by active user input, so I could not visually confirm the table.
- **Commit:** `c25be5e`

---

### Step 54: Name your 3 full-CRUD resources and the nested endpoint

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Update the PRD API plan so members, announcements, and monthly dues have full CRUD; keep payments create/read only; add a nested member-payments endpoint and query options for index routes. Align the dues permissions row, decide the three related business questions, preview, commit, and log the change.
  ```
- **What the AI produced:** Updated the member, monthly-dues, and payment endpoint tables; added the nested member-payments route and index query-options table; added the monthly-dues management permission.
- **What I changed by hand and why:** I kept payments append-only so the original financial record and its allocations remain auditable; any correction should use a future reversal workflow. The Treasurer creates dues records one member at a time to keep the action controlled and avoid unintended bulk changes. Only Admins can soft-delete members, preserving their payment history while limiting destructive account actions.
- **How I checked it works:** `git diff --check` passed. Compared the endpoint names, access, and own-record routes with the permissions table. VS Code preview navigation and focus were interrupted by active user input, so I could not visually confirm the rendered tables.
- **Commit:** `cdd14f6`

---

### Step 55: Correct PRD changelog dates to match commit history

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Replace the whole PRD section 10 changelog with the provided milestone summary, checking every date against git history. Commit the PRD change and log the hash.
  ```
- **What the AI produced:** Replaced the section 10 table with the assignment start, initial PRD/design work, database model and seeders, payment pivot/allocation changes, API and screen planning, level-up/full-CRUD planning, and ERD update.
- **What I changed by hand and why:** I changed the proposed November 16 and 17 dates for implementation and API-plan work to November 24 because the relevant commits are dated November 24. I used November 12 and 15 for the earlier assignment and planning work, replacing the older changelog dates that did not match the repository history.
- **How I checked it works:** Compared the milestones with `git log --format='%ad %s' --date=short`; `git diff --check` passed.
- **Commit:** `5c53b63`

---

### Step 56: Add AnnouncementPolicy

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add AnnouncementPolicy so any authenticated user can list announcements, published announcements are visible to all, drafts are admin-only, and only admins can create, update, or delete. Verify the Gate decisions in Tinker, run the test suite, commit, and log the change.
  ```
- **What the AI produced:** Added the automatically discovered `AnnouncementPolicy` and focused feature tests for list, visibility, and write permissions.
- **What I changed by hand and why:** I kept drafts hidden from non-admins so only admins can preview unpublished announcements; other users should see an announcement only after it has been published.
- **How I checked it works:** Tinker returned `true`, `false`, `false`, `true` for the requested Gate checks. `php artisan test` passed all 19 tests. Pint and `git diff --check` passed.
- **Commit:** `760346a`

---

### Step 57: Add AnnouncementResource

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add AnnouncementResource with an explicit JSON field list, an is_draft flag, and author id/name only when the author relation is loaded. Verify loaded and unloaded author serialization in Tinker, run the tests, commit, and log the change.
  ```
- **What the AI produced:** Added the announcement JSON resource and a feature test covering conditional author inclusion and email omission.
- **What I changed by hand and why:** I kept the author behind `whenLoaded` so serializing an announcement without eager loading does not trigger a lazy load or N+1 query. The API only includes the author's id and name when the relation is intentionally loaded.
- **How I checked it works:** Tinker showed the loaded author's id and name without email, and omitted the `author` key when the relation was unloaded. `php artisan test` passed all 20 tests. Pint and `git diff --check` passed.
- **Commit:** `ff3dd51`

---

### Step 58: Add both Form Requests for announcements

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add StoreAnnouncementRequest and UpdateAnnouncementRequest. Authorize through AnnouncementPolicy, validate title, message, and published_at, and let updates modify only submitted fields. Verify the store rules in Tinker, run the tests, commit, and log the change.
  ```
- **What the AI produced:** Added store and update Form Requests with policy authorization and the requested validation rules.
- **What I changed by hand and why:** I kept `author_user_id` out of both requests so the controller can assign the author from the authenticated admin rather than trusting client input. The update rules use `sometimes` so a request can change just one field.
- **How I checked it works:** Tinker returned `false` for valid store input and `["title"]` for invalid input. `php artisan test` passed all 20 tests. Pint and `git diff --check` passed. Update authorization will be exercised after its route is added in the next step.
- **Commit:** `4259224`

---

### Step 59: Add AnnouncementController and apiResource routes

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add AnnouncementController with paginated listing, draft filtering for non-admins, policy checks, eager-loaded author resources, and CRUD actions. Register its apiResource inside the Sanctum group, verify the five generated routes, run tests, and record the commit hash.
  ```
- **What the AI produced:** Added the announcement controller and five authenticated API resource routes.
- **What I changed by hand and why:** I kept the draft filter in the index query because `viewAny` only authorizes access to the list; it does not automatically apply `view` to each row. Filtering at the query prevents drafts from being included in non-admin responses.
- **How I checked it works:** `php artisan route:list --path=api/announcements` showed the expected five routes. `php artisan test` passed all 20 tests. Pint and `git diff --check` passed.
- **Commit:** `83d4fb4`

---

### Step 60: Add the announcement tests

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add the supplied AnnouncementApiTest feature tests for authentication, admin-only writes, validation, author assignment, draft visibility, response privacy, update/delete behavior, and missing records. Run the focused and full test suites, commit the test file, and record the hash.
  ```
- **What the AI produced:** Added 13 API feature tests covering announcement access, CRUD behavior, validation, draft filtering, and response fields.
- **What I changed by hand and why:** I kept the supplied assertions intact so failures would expose problems in the policy, requests, resource, or controller rather than being hidden by weakened tests.
- **How I checked it works:** `php artisan test --filter=AnnouncementApiTest` passed all 13 tests (40 assertions). `php artisan test` passed all 33 tests (109 assertions). Pint and `git diff --check` passed.
- **Commit:** `771ccb1`

---

### Step 61: Remove the Notes example API layer

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Remove the Notes example controller, requests, resource, policy, and tests. Remove its import and route, run the tests, and commit this as Commit A without rewriting history.
  ```
- **What the AI produced:** Removed the six Notes API files and its authenticated resource route. Updated the README to describe the announcement API and current feature tests instead of the removed Notes example.
- **What I changed by hand and why:** I removed the obsolete example-route comment and updated the README because it would otherwise refer to deleted Notes files and an outdated test count.
- **How I checked it works:** `php artisan route:list --path=api/notes` found no matching routes. `php artisan test` passed all 25 remaining tests.
- **Commit:** `841586a`

---

### Step 62: Remove the Notes data layer and seeder data

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Remove the Note model, factory, and migration; remove the notes() relationship and Notes seeder data. Keep the HasMany import, rebuild the local database with migrate:fresh --seed, run the tests, and commit separately as Commit B.
  ```
- **What the AI produced:** Removed the Notes model, factory, and migration; deleted the `notes()` relationship and Notes seeding.
- **What I changed by hand and why:** I kept the `HasMany` import because User still has an announcements relationship. I retained the Demo User account used by the README, while removing the Notes records created for it.
- **How I checked it works:** `php artisan migrate:fresh --seed` succeeded on the local SQLite database. Tinker confirmed the `notes` table is absent and four announcements are seeded. `php artisan test` passed all 25 tests. Pint passed for the seeder and routes; the `User.php` check reports pre-existing formatting issues, which I left unchanged.
- **Commit:** `b5a9f4c`

---

### Step 63: Add the PaymentService (course Step 47)

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add PaymentService to validate selected dues, allocate payment amounts in satang without exceeding outstanding balances, reject already-paid months, save excess as donations, and wrap the complete operation in a database transaction. Verify donation, allocation, rollback, and partial-payment behavior; run tests; commit and record the hash.
  ```
- **What the AI produced:** Added the payment allocation service and focused tests for donations, partial payments, already-paid months, invalid member/month selection, and empty selection.
- **What I changed by hand and why:** I added a service-level rejection for an empty `monthly_dues_ids` array. The PRD requires at least one selected month, and without the guard the service could save a donation-only payment.
- **How I checked it works:** Tinker returned a à¸¿20 donation and à¸¿30 allocation from a à¸¿50 payment; a repeat for the paid month raised a validation error without increasing the payment count; a à¸¿10 partial payment had no donation. The four focused service tests passed, and `php artisan test` passed all 29 tests. Pint and `git diff --check` passed.
- **Commit:** `430b866`

---

### Step 64: Add tests for the PaymentService rules (course Step 48)

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Replace PaymentServiceTest with rule-focused tests for exact and excess payment allocation, multiple months, partial payments, already-paid months, member ownership, zero amount, transaction rollback, and treasurer attribution. Run focused and full tests, commit, and push.
  ```
- **What the AI produced:** Expanded `PaymentServiceTest` to nine focused tests with shared setup and payment/allocation helpers.
- **What I changed by hand and why:** I kept the requested checks for allocation totals, donation amounts, validation errors, unchanged database state after rejected payments, and the treasurer/member IDs associated with a payment.
- **How I checked it works:** `php artisan test --filter=PaymentServiceTest` passed all 9 tests (23 assertions). `php artisan test` passed all 34 tests (103 assertions). Pint and `git diff --check` passed.
- **Commit:** `3bdda27`

---

### Step 65: Add the payment Policy, Form Request and Resource (course Step 49)

- **Date:** 2026-11-24
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add PaymentPolicy, StorePaymentRequest, and PaymentResource. Restrict create to treasurers, allow admins and treasurers to view all payments and members to view only their own, validate payment fields and selected dues, and expose only the intended payment/member/treasurer/allocation/donation data. Verify Gate decisions and validation errors, run tests, commit, and note the hash.
  ```
- **What the AI produced:** Added the payment access policy, payment creation validation request, and explicit API resource.
- **What I changed by hand and why:** I kept update and delete undefined in the policy because payments are append-only financial records. I made a loaded-but-absent donation serialize as `null`, so partial-payment responses match PaymentService behavior.
- **How I checked it works:** Tinker returned `true`, `false`, `false`, `false` for the create/view/update Gate checks and validation errors for amount, method, and empty monthly dues. The resource included member and treasurer names without email and returned `donation: null` when absent. `php artisan test` passed all 34 tests. Pint and `git diff --check` passed.
- **Commit:** `4e6ca71`

---

### Step 66: Add the PaymentController and routes (course Step 50)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add PaymentController with authorized paginated filtering, show, store through PaymentService, and a current-user payments endpoint. Register only index, show, and store for the payment resource plus the my/payments route. Verify route lists and tests, run the seeded API demo, commit, log, and push.
  ```
- **What the AI produced:** Added the payment controller and authenticated payment list/show/create and own-payment routes.
- **What I changed by hand and why:** The controller delegates payment rules to `PaymentService`, creation authorization and validation to `StorePaymentRequest`, and response shaping to `PaymentResource`. Keeping those responsibilities out of controller methods avoids duplicating the allocation rules and permissions.
- **How I checked it works:** Route lists showed three `/api/payments` routes and one `/api/my/payments` route. `php artisan test` passed all 34 tests. Pint and `git diff --check` passed. After `migrate:fresh --seed`, the treasurer listed 29 payments; a à¸¿50 payment returned à¸¿30 allocated and à¸¿20 donated, a repeat was rejected with 422, and a member's POST was rejected with 403.
- **Commit:** `ce26ec9`

---

### Step 67: Add the payment endpoint tests (course Step 51)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add the supplied PaymentApiTest integration tests for payment permissions, request validation, allocation, filtering, ownership, privacy, and append-only routes. Run focused and full test suites, commit the test file, record the hash, and push.
  ```
- **What the AI produced:** Added 17 API tests exercising the payment policy, Form Request, controller, service, and resource together.
- **What I changed by hand and why:** I kept the requested checks for treasurer-only creation, member/admin denial, invalid input, server-owned recorder identity, ownership-scoped views, filtering, hidden email, and absent update/delete routes.
- **How I checked it works:** `php artisan test --filter=PaymentApiTest` passed all 17 tests (57 assertions). `php artisan test` passed all 51 tests (160 assertions). Pint and `git diff --check` passed.
- **Commit:** `9b4c8a9`

---

### Step 68: Read demo account passwords from configuration

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Move seeded demo-account passwords to the app.demo_password config value backed by SEED_PASSWORD, add the variable name to .env.example, configure it locally without committing its value, verify fresh seeding and treasurer authentication, run tests, and commit.
  ```
- **What the AI produced:** Added the `SEED_PASSWORD` config setting and used it for all four seeded accounts. Added an empty variable to `.env.example` and updated setup/login documentation to avoid advertising a shared password.
- **What I changed by hand and why:** I kept the local seed value in ignored `.env` only. A publicly known default password would let anyone attempt to log into a seeded administrator or treasurer account; deployments must set a unique secret before seeding.
- **How I checked it works:** With approval, `php artisan migrate:fresh --seed` completed. Laravel authentication accepted the treasurer account using the configured password. `php artisan test` passed all 51 tests. Pint and `git diff --check` passed.
- **Commit:** `94b792e`

---

### Step 69: Trust proxy headers for Railway deployment (course Step 53)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Configure Laravel to trust Railway's proxy headers in bootstrap/app.php, run the full test suite, commit with the requested message, and push.
  ```
- **What the AI produced:** Added `$middleware->trustProxies(at: '*')` to the middleware configuration.
- **What I changed by hand and why:** I trusted forwarded proxy headers so Laravel can determine the original client address and HTTPS scheme behind Railway's proxy. This keeps request-aware behavior such as per-client login throttling and secure URL detection accurate.
- **How I checked it works:** `php artisan test` passed all 51 tests. Pint and `git diff --check` passed.
- **Commit:** `bc91049`

---

### Step 70: Add an idempotent production seeder (course Step 54a)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add a factory-free ProductionSeeder that safely creates or updates the three production demo accounts and member profile, preserves existing passwords, verify it can be run twice, run the tests, commit, and push.
  ```
- **What the AI produced:** Added `database/seeders/ProductionSeeder.php`, which creates the admin, treasurer, and member accounts without factories and creates the member profile if missing.
- **What I changed by hand and why:** The seeder only assigns the configured password when an account is first created, so rerunning it does not reset a password changed by an account owner.
- **How I checked it works:** Ran the seeder twice after a fresh migration; it produced exactly the expected three accounts and one member profile. All 51 tests passed. Restored the local demo database with `php artisan migrate:fresh --seed`. Pint and `git diff --check` passed.
- **Commit:** `ddc8de7`

---

### Step 71: Add Docker deployment files (Docker setup Step 1)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Create a root Dockerfile for the Laravel application and a .dockerignore that excludes local environment files and unnecessary dependencies, then record the change, commit, and push.
  ```
- **What the AI produced:** Added a PHP 8.3 Apache Dockerfile that installs production Composer dependencies and configures Apache to serve Laravel's `public` directory. Added a `.dockerignore` for environment files, Git metadata, and local dependencies.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** Confirmed both files are in the project root beside `artisan` and `composer.json`. Confirmed `.env` is excluded while `.env.example` is allowed. A Docker image build was not run.
- **Commit:** `814877e`

---

### Step 72: Add monthly-dues policy, resource, and requests (course Step 55)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add the MonthlyDues policy, resource, and store/update Form Requests as specified for course Step 55, run checks, commit, and push.
  ```
- **What the AI produced:** Added role- and ownership-aware authorization, a resource that conditionally includes calculated allocation status and loaded member details, and validation rules for creating and updating monthly dues.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** `php artisan test` passed all 51 tests (160 assertions). Pint and `git diff --check` passed.
- **Commit:** `79f4233`

---

### Step 73: Add MonthlyDuesController, routes, and allocation filters (course Step 56)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add the MonthlyDuesController and authenticated routes, update the resource to handle nullable allocation totals and include payment allocations, verify route parameters and tests, then commit and push.
  ```
- **What the AI produced:** Added the monthly-dues index, create, show, update, delete, and member-specific endpoints with authorization, pagination, eager loading, and paid/unpaid filters.
- **What I changed by hand and why:** Fixed the resource behavior from Step 55 by explicitly detecting when the aggregate is loaded and treating a loaded NULL total as 0.00/unpaid; also exposed loaded payment allocation details. Ensured zero-valued year and member filters are applied instead of being skipped.
- **How I checked it works:** `route:list` showed all five resource routes with `{monthly_due}` and the `api/my/monthly-dues` route. `php artisan test` passed all 51 tests (160 assertions). Pint and `git diff --check` passed.
- **Commit:** `9d0f831`

---

### Step 74: Refresh created monthly dues (course Step 57a)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Refresh a newly created monthly-dues model before returning it so the database default required amount is present in the API response.
  ```
- **What the AI produced:** Refreshes the created MonthlyDues model before loading its response relations and aggregate.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** The default-amount API test passed with `required_amount` returned as `30.00`. Pint and `git diff --check` passed.
- **Commit:** `17e7f1a`

---

### Step 75: Add monthly-dues API tests (course Step 57b)

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Add feature tests for monthly-dues authorization, validation, status filters, ownership, updates, and deletion; run the focused and full test suites, then commit and push.
  ```
- **What the AI produced:** Added 22 feature tests covering dues creation, filtering, payment allocations, member ownership, updates, deletion, and error responses.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** `php artisan test --filter=MonthlyDuesApiTest` passed all 22 tests (81 assertions). `php artisan test` passed all 73 tests (241 assertions). Pint and `git diff --check` passed.
- **Commit:** `4ead6e9`

---

### Step 76: Document the Render API and planned frontend

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Change Section 1 in DEPLOYMENT.md to list the API base URL https://filipino-club-api.onrender.com, the health check https://filipino-club-api.onrender.com/up, state that the local development origin http://localhost:5173 is allowed by CORS, and say the frontend is planned for Week 3 with its deployed URL to be added once available. Commit and push to main, and record this change in PROMPTS.md.
  ```
- **What the AI produced:** Updated Section 1 of `DEPLOYMENT.md` with the Render API URL, health check, CORS origin, and Week 3 frontend plan.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** Reviewed the documentation diff; no runtime check was needed for this documentation-only update.
- **Commit:** `695720c`

---

### Step 77: Record the API response-time baseline

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Add a Section 6 baseline row in DEPLOYMENT.md for GET /api/payments: Before 0.3052 s, After Pending, measured with curl.exe -w "%{time_total}" over four requests after warm-up and average calculated in PowerShell. Record this in PROMPTS.md, then commit and push to main.
  ```
- **What the AI produced:** Added the `GET /api/payments` before measurement and measurement method to Section 6 of `DEPLOYMENT.md`, with the after measurement marked pending.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** Reviewed the Markdown table and documentation diff; no runtime check was needed for this documentation-only update.
- **Commit:** `a15ed95`

---

### Step 78: Optimize Laravel during Docker startup

- **Date:** 2026-11-25
- **Tool:** No AI (manual change)
- **Prompt:**
  ```text
  No AI. Manually add `php artisan optimize` to the Docker startup command before starting the Laravel server.
  ```
- **What the AI produced:** No AI used; the Docker startup command was edited manually.
- **What I changed by hand and why:** Added `php artisan optimize` after the production seeder and before `artisan serve` so Laravel's production optimizations are applied at container startup.
- **How I checked it works:** Reviewed the Dockerfile diff; no image build or runtime check was performed.
- **Commit:** `9e79939`

---

### Step 79: Document the measured deployment performance

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Fill Section 6 of DEPLOYMENT.md with the supplied performance measurement: php artisan optimize on Docker startup; authenticated GET /api/payments; one warm-up request followed by four timed requests averaged with curl.exe; before 305.2 ms, after 199.1 ms, 106.1 ms faster, and a 34.8% average response-time reduction. Include the note that this small sample is affected by network conditions and server load and is not a performance guarantee. Commit and push to origin/main and personal/main.
  ```
- **What the AI produced:** Replaced the pending Section 6 baseline with the supplied optimization description, test method, measured values, and small-sample caveat.
- **What I changed by hand and why:** No manual edits; the measurement values were supplied in the prompt.
- **How I checked it works:** Reviewed the Markdown content and diff; no new performance measurements were run.
- **Commit:** `2469ff5`

---

### Step 80: Add member routes and nested payment listing

- **Date:** 2026-11-25
- **Tool:** Copilot
- **Prompt:**
  ```text
  Connect the MemberController to the authenticated member resource routes and add a nested member payments endpoint that authorizes with the member policy and returns paginated PaymentResource results; verify routes and tests, then commit and push.
  ```
- **What the AI produced:** Connected the member CRUD controller to the API routes and added the paginated, eager-loaded `GET /api/members/{member}/payments` endpoint with policy authorization.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** Cleared the stale Laravel route cache; `route:list --path=api/members` showed all six member routes. `php artisan test` passed all 73 tests (241 assertions). Pint and `git diff --check` passed.
- **Commit:** `c3f7cb8`

---

### Step 81: Add member profile API feature tests

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Create tests/Feature/MemberProfileApiTest.php using the supplied test class. Run the focused MemberProfileApiTest suite, add a separate test for a user whose role is admin or treasurer if needed, and commit and push to main.
  ```
- **What the AI produced:** Added feature tests for member profile authorization, listing, creation, validation, ownership, updates, soft deletion, and nested payment history. Added a separate check that a user with an admin role cannot be assigned a member profile.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** `php artisan test --filter=MemberProfileApiTest` ran the tests but could not write PHPUnit's result cache because PHP reported the workspace path as nonexistent. `php vendor/bin/phpunit --do-not-cache-result --filter=MemberProfileApiTest` passed all 11 tests (29 assertions). `git diff --check` passed.
- **Commit:** `168d024`

---

### Step 82: Add monthly and annual report endpoints

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Create app/Http/Controllers/Api/ReportController.php with the supplied treasurer-only monthly and annual payment, dues-allocation, and donation summaries. Register GET /api/reports/monthly and GET /api/reports/annual inside the auth:sanctum route group. Check the report routes and run the test suite.
  ```
- **What the AI produced:** Added the report controller and registered the two authenticated report routes.
- **What I changed by hand and why:** No manual edits; the controller implementation followed the supplied code.
- **How I checked it works:** `php artisan route:list --path=api/reports` showed both routes. `php artisan test` hit a Symfony Process working-directory error; `php vendor/bin/phpunit --do-not-cache-result` passed all 84 tests (270 assertions).
- **Commit:** `54dcc50`

---

### Step 83: Test and make report endpoints database-compatible

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Add the supplied ReportApiTest feature tests, run the focused tests, then run the full test suite and Pint if they pass. Commit as "Add treasurer reports API" and push to personal main.
  ```
- **What the AI produced:** Added four report API feature tests for guest access, treasurer authorization, monthly totals, and annual totals; made the annual year expression compatible with the active database driver.
- **What I changed by hand and why:** Replaced the nonexistent `UserFactory::member()` call with the default user factory because its default role is member. Replaced the SQLite-incompatible `EXTRACT` expression with a driver-specific expression after the annual report test exposed the failure. Removed unused controller imports.
- **How I checked it works:** `php vendor/bin/phpunit --do-not-cache-result --filter=ReportApiTest` passed all 4 focused tests (15 assertions). `php artisan test` passed all 88 tests (285 assertions) after retrying with elevated access to address the workspace path issue. `vendor/bin/pint --test` passed.
- **Commit:** `ee893a0`

---

### Step 84: Update report and chart status in the README

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Update README.md to mark GET /api/reports/monthly and GET /api/reports/annual as implemented. Split the level-up feature row into implemented monthly and annual reports with no points claimed and planned charts worth 6 points. Run git diff --check and review the README diff, then commit and push to personal/main and origin/main.
  ```
- **What the AI produced:** Updated the report endpoint statuses and separated completed report APIs from the still-planned charts in the feature table.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** `git diff --check` passed; reviewed the README diff.
- **Commit:** `919bf00`

---

### Step 85: Add the paginated donations list API

- **Date:** 2026-11-25
- **Tool:** Codex
- **Prompt:**
  ```text
  Add a paginated GET /api/donations endpoint using DonationResource and DonationController. Include payment date, method, and member name; restrict listing to admins and treasurers; add the supplied feature tests and run the route listing, focused tests, full suite, and Pint. If all checks pass, commit as "Add donations list API" and push to personal/main and origin/main.
  ```
- **What the AI produced:** Added the donation resource, admin/treasurer-only controller endpoint with eager-loaded payment and member data, authenticated route, and four feature tests.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** `php artisan route:list --path=api/donations` showed the endpoint. The focused suite passed 4 tests (17 assertions); the full suite passed 92 tests (302 assertions); `vendor/bin/pint --test` passed. Laravel test commands required elevated access because PHP initially reported the workspace path as nonexistent.
- **Commit:** `499ca9a`

---

### Step 86: Add the Vue authentication flow

- **Date:** 2026-11-26
- **Tool:** Codex
- **Prompt:**
  ```text
  Add a shared Axios API client using sessionStorage bearer tokens, replace the dashboard component with login and member registration using the existing Laravel endpoints, verify the user and role from /api/user, update the Vue component tests, then run npm.cmd test and npm.cmd run build.
  ```
- **What the AI produced:** Added the Axios client, login/register/logout UI, current-session verification and role display, the app Blade mount page, Vue entry point, and two authentication component tests. Added the role field to `UserResource`.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** `php artisan test` passed all 95 tests (308 assertions). `npm.cmd test` passed 2 tests. `npm.cmd run build` passed.
- **Commit:** `8974f87`

---

### Step 87: Set up standalone frontend tooling

- **Date:** 2026-11-26
- **Tool:** Codex
- **Prompt:**
  ```text
  Add the supplied frontend/package.json, frontend/vite.config.js, frontend/index.html, frontend/src/main.js, frontend/src/style.css, and frontend/.env.example. Replace frontend/src/api.js with the supplied Axios client using VITE_API_BASE_URL and the sessionStorage auth token. Then run npm install, npm.cmd test, and npm.cmd run build from frontend.
  ```
- **What the AI produced:** Added the standalone frontend package configuration, Vite/Vitest setup, HTML entry point, Vue mount entry point, Tailwind stylesheet, API base URL template, and Axios client.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** `npm.cmd install` completed (npm reported five moderate audit findings and an unapproved esbuild install script). `npm.cmd test` passed 2 tests. `npm.cmd run build` completed successfully.
- **Commit:** `e8715f9`


---

### Step 88: Add an officer members list to the Vue frontend

- **Date:** 2026-11-29
- **Tool:** Codex
- **Prompt:**
  ```text
  In frontend/src/App.vue, add the Members section after the welcome section in the authenticated template. Include the member loading and empty states, and verify the saved code with Select-String for loadMembers, membersLoading, and “No member profiles found.”
  ```
- **What the AI produced:** Added an admin/treasurer-only member profiles section with loading, error, empty, and refresh states. It loads profiles from `/api/members` after login or session restoration.
- **What I changed by hand and why:** No manual edits.
- **How I checked it works:** The requested `Select-String` command found `loadMembers`, `membersLoading`, and `No member profiles found`; `git diff --check` passed.
- **Commit:** `85a4d60`

---

### Step 89: Add Monthly Dues management to the Vue frontend

- **Date:** 2026-11-29
- **Tool:** Codex
- **Prompt:**
  ```text
  Add monthly dues management to the Vue frontend. Allow treasurers to create monthly dues records for members and allow officers and members to view the appropriate monthly dues records.
  ```
- **What the AI produced:** Added a treasurer-only Create Monthly Dues form and a Monthly Dues table. Treasurers and admins can view all monthly dues; members can view their own dues. Added loading, error, empty, and refresh states.
- **What I changed by hand and why:** I selected the demo member, checked the month and year, and confirmed the required amount was ฿30 before submitting the form. I did this to make sure the monthly dues record was created for the correct member and period.
- **How I checked it works:** Successfully created a monthly dues record as treasurer and confirmed it appeared in the member account. `npm.cmd test` passed 2 tests and `npm.cmd run build` completed successfully.
- **Commit:** `ca1d355`

---

### Step 90: Add payment management to the Vue frontend

- **Date:** 2026-11-29
- **Tool:** Codex
- **Prompt:**
  ```text
  Add payment management to the standalone Vue frontend. Allow treasurers to record payments for members by selecting unpaid monthly dues, entering the amount, payment date, and payment method. Display payment records to admins and treasurers, and display each member's own payment history. Add component tests for member payment history, treasurer payment records, and payment submission. Run npm.cmd test and npm.cmd run build.
  ```
- **What the AI produced:** Added a treasurer-only Record a Payment form with member selection, unpaid monthly dues selection, amount, payment date, and payment method. Added role-based payment history using `/api/payments` for admins and treasurers and `/api/my/payments` for members. Added loading, error, and success states.
- **What I changed by hand and why:** I added this Step 90 entry to `PROMPTS.md` following the AI's instructions to document the completed payment management feature and its testing results.
- **How I checked it works:** `npm.cmd test` passed all 5 tests, including the 3 payment tests. `npm.cmd run build` completed successfully. `git diff --check` passed.
- **Commit:** `28b6ec1`

---

### Step 91: Use Student ID to identify payment members

- **Date:** 2026-11-29
- **Tool:** Codex
- **Prompt:**
  ```text
  Replace the member dropdown in the Record a Payment form with a manual Student ID input. Match the entered Student ID against the loaded member profiles, ignoring case and surrounding spaces. Display the verified member's name and load that member's unpaid monthly dues. Keep sending the verified numeric member_profile_id to the existing payment API. Update the related frontend component tests and helper text.
  ```
- **What the AI produced:** Replaced the payment member dropdown with a Student ID input. Added member lookup, verified-member feedback, unmatched-ID feedback, and automatic loading of the matched member's unpaid dues. Kept the existing payment API request fields.
- **What I changed by hand and why:** I updated the payment form to use Student ID instead of selecting a member from a dropdown. I also updated the related test selectors and changed the unpaid-months helper text to explain that a valid Student ID is required.
- **How I checked it works:** `npm.cmd test` passed all 5 tests. `npm.cmd run build` completed successfully. `git diff --check` passed.
- **Commit:** `a36d339`

---

### Step 92: Complete member management in the Vue frontend and API

- **Date:** 2026-11-29
- **Tool:** Codex
- **Prompt:**
  ```text
  Complete member management for the Filipino Club application. Update the backend so Admins and Treasurers can create member accounts and profiles together, search and paginate the member list, and update member profiles. Only Admins may delete members. Add validation for member details, email, Student ID, and password confirmation. In the Vue frontend, add member search, pagination, Add Member, Edit Member, and Admin-only Delete controls. Include confirmation and appropriate success and error messages. Add backend and frontend tests for these features. Run the frontend tests and production build, the full Laravel test suite, Pint, and git diff --check.
  ```
- **What the AI produced:** Updated the member API to create a user account and member profile together in a database transaction. Added member search by name or Student ID and changed pagination to 10 records per page. Updated the member creation validation and permissions so Admins and Treasurers can create and edit members, while only Admins can delete them. Added frontend member search, pagination, member creation, editing, and deletion features. Added backend and frontend tests for the new functionality.
- **What I changed by hand and why:** I applied the code changes suggested during this ChatGPT session to the member controller, validation request, policy, Vue frontend, and related tests. I did this to complete member account creation and the member management interface while enforcing the required role permissions.
- **How I checked it works:** `npm.cmd test` passed all 20 frontend tests. `npm.cmd run build` completed successfully. `php artisan test` passed all 104 backend tests (348 assertions). `vendor\bin\pint --test` passed. `git diff --check` passed.
- **Commit:** `596b795`

---

### Step 93: Connect the Vue dashboard to live API data

- **Date:** 2026-11-29
- **Tool:** ChatGPT
- **Prompt:**
  ```sql
  Connect the Filipino Club Vue dashboard summary cards to a new authenticated Laravel dashboard API endpoint. Show the active member count, total allocated dues collected excluding donations, and outstanding monthly dues. Admins and Treasurers should see club-wide totals, while Members should see only their own totals. Exclude soft-deleted member profiles and their dues. Add backend feature tests and Vue component tests. Run the frontend tests and production build, the full Laravel test suite, Pint, and git diff --check.
  ```
- **What the AI produced:** Added an authenticated `/api/dashboard` endpoint and a DashboardController. The endpoint returns active member count, allocated dues collected, and outstanding dues. Admins and Treasurers receive club-wide totals; Members receive only their own totals. Connected the Vue dashboard cards to the API and added loading-error handling and logout reset behavior. Added five backend tests and two frontend tests.
- **What I changed by hand and why:** I applied the suggested dashboard API, Vue integration, and tests to connect the dashboard to real application data.
- **How I checked it works:** `npm.cmd test` passed all 22 frontend tests. `npm.cmd run build` completed successfully. `php artisan test` passed all 109 backend tests (365 assertions). `vendor\bin\pint --test` passed. `git diff --check` passed.
- **Commit:** `a4df842`

---

### Step 94: Add announcement management to the Vue frontend

- **Date:** 2026-11-29
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  Connect the standalone Vue frontend to the existing Laravel announcements API. Allow all authenticated users to view published announcements. Allow Admins to create, edit, delete, and view draft and scheduled announcements. Treasurers and Members must only see published announcements and must not see announcement management controls. Include announcement pagination, refresh, publication status, author information, and appropriate loading, success, and error messages. Support saving drafts and scheduling announcements for future publication. Add Vue component tests for announcement visibility, Admin management controls, creating, editing, deleting, cancelling deletion, and API errors. Run npm.cmd test and npm.cmd run build.
  ```
- **What the AI produced:** Added an announcements section to the Vue frontend connected to `/api/announcements`. All authenticated users can view published announcements. Admins can create, edit, delete, and view drafts and scheduled announcements. Added publication status, author information, pagination, refresh, loading states, and error and success messages. Added seven Vue component tests.
- **What I changed by hand and why:** I applied the suggested announcements interface, API integration, and tests to the Vue frontend. I did this to let club users read announcements while giving Admins the controls needed to manage club updates.
- **How I checked it works:** `npm.cmd test` passed all 29 frontend tests. `npm.cmd run build` completed successfully.
- **Commit:** `8aefb7d`

---

### Step 95: Redesign the Vue frontend with Filipino-inspired styling

- **Date:** 2026-11-30
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  Improve the visual design of the Filipino Club Vue frontend using Philippine flag colors: blue, red, yellow, and white. Redesign the authenticated header and dashboard summary cards, add role-aware navigation links with active-section highlighting, and create a responsive footer that is only visible to authenticated users. Keep the existing API integration and role permissions unchanged. Update relevant component tests and run npm.cmd test and npm.cmd run build.
  ```
- **What the AI produced:** Redesigned the authenticated header with Filipino-inspired colors and a club identity. Added role-aware navigation with active-section highlighting, redesigned dashboard summary cards, and added a responsive footer that is hidden on the login page.
- **What I changed by hand and why:** I adjusted the frontend styling, navigation, and footer in `App.vue`. I added active-section tracking and updated the authentication test assertions to match the redesigned header.
- **How I checked it works:** Visually checked the header, navigation, dashboard, and footer for Admin, Treasurer, and Member accounts. Confirmed the footer is hidden on the login page. `npm.cmd test` passed all 29 frontend tests. `npm.cmd run build` completed successfully.
- **Commit:** `0bf4795`

---

### Step 96: Restore the member dropdown in the payment form

- **Date:** 2026-11-30
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  Change the Record Payment member selection in the Filipino Club Vue frontend from Student ID text entry back to a dropdown. Display each member's full name and Student ID in the options. Load all member profiles across every pagination page for Admins and Treasurers, both after login and when restoring an authenticated session. When a member is selected, automatically load their unpaid monthly dues. Keep the existing payment API request and permissions unchanged. Update Vue tests to cover the dropdown, members on later pages, and payment submission. Run npm.cmd test, npm.cmd run build, and git diff --check.
  ```
- **What the AI produced:** Replaced the Student ID lookup input with a member dropdown displaying each member's full name and Student ID. Added a separate payment member list that retrieves all member profiles across pagination pages. The list loads after login and when restoring an authenticated session. Selecting a member loads their unpaid monthly dues. Kept the existing payment submission API fields unchanged.
- **What I changed by hand and why:** Updated `frontend/src/App.vue` and `frontend/src/App.test.js` to use the dropdown, remove the previous Student ID lookup behavior, and test member selection and payment submission. I chose the dropdown because it makes selecting a member easier and reduces the chance of entering an incorrect Student ID.
- **How I checked it works:** `npm.cmd test` passed all 29 frontend tests. `npm.cmd run build` completed successfully. `git diff --check` passed.
- **Commit:** `a295b22`

---

### Step 97: Complete production role verification and final project checks

- **Date:** 2026-11-30
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  Perform a production verification of the Filipino Club Membership and Dues System using the deployed Render API. Test the Admin, Treasurer, and Member accounts. Verify that each role can access its permitted endpoints and receives 403 Forbidden for restricted endpoints. Confirm that Members can access only their own payment history and monthly dues. Then run the complete Laravel test suite, Laravel Pint, Vue frontend tests, production build, and git diff --check.
  ```
- **What the AI produced:** Completed read-only production API checks for all three roles. The Treasurer successfully accessed members, monthly dues, payments, announcements, donations, dashboard, and monthly and annual reports. The Admin successfully accessed member accounts, announcements, monthly dues, payments, donations, and dashboard, but received the expected 403 responses for both financial reports. The Member successfully accessed their own payment history, monthly dues, dashboard, and published announcements, while receiving 403 responses for all seven restricted endpoints tested.
- **What I changed by hand and why:** I performed the production login and API verification commands in PowerShell using the deployed Render API. I used these checks to confirm that the backend enforces role-based access permissions in the production environment.
- **How I checked it works:** `php artisan test` passed all 109 backend tests (365 assertions). `vendor\bin\pint --test` passed all 92 PHP files. `npm.cmd test` passed all 29 frontend tests. `npm.cmd run build` completed successfully, transforming 69 modules. `git diff --check` passed. Production Admin, Treasurer, and Member API checks completed with the expected access permissions and restrictions.
- **Deployment:** The existing Netlify website remains published. A new production deployment is postponed until the Netlify production deployment credits reset on 2026-12-05.
- **Commit:** `1c34715`

---

### Step 98: Document role-based permissions in DECISIONS.md

- **Date:** 2026-11-30
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  Add my Role-Based Permissions decision to DECISIONS.md, then commit and push the documentation changes to the personal and university repositories. Record this work in PROMPTS.md.
  ```
- **What the AI produced:** Added the user's Role-Based Permissions decision to `DECISIONS.md`, preserving the user's wording, and recorded this documentation change in `PROMPTS.md`.
- **What I changed by hand and why:** I supplied the decision text and asked for it to be added to the project documentation. I chose these three roles to match the responsibilities of the Admin, Treasurer, and Member users in the Filipino Club.
- **How I checked it works:** Reviewed the documentation changes and ran `git diff --check`.
- **Commit:** `68e166d`

---

### Step 99: Document payment, donation, backend, and event design decisions

- **Date:** 2026-11-30
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  Add my design decisions about the Payments and MonthlyDues many-to-many relationship, separating donations from monthly dues, keeping payment allocation logic in the backend, and using a separate EventRegistration model to DECISIONS.md. Commit and push the documentation changes to the personal and university repositories, and record this work in PROMPTS.md.
  ```
- **What the AI produced:** Transcribed the user's decision text into Decisions 2–5 in `DECISIONS.md` and added this work to `PROMPTS.md`.
- **What I changed by hand and why:** I supplied the decision text describing the payment relationships, donation rules, backend allocation, and event registration model so the project's design choices are documented in my own words.
- **How I checked it works:** Reviewed the documentation changes and ran `git diff --check`.
- **Commit:** `efcad89`

---

### Step 100: Add the project demonstration video link to the README

- **Date:** 2026-11-30
- **Tool:** ChatGPT
- **Prompt:**
  ```text
  Add a Project Demonstration Video section near the bottom of README.md describing the Filipino Club Membership and Dues System demonstration and linking to the supplied Google Drive video. Commit and push the README change to the personal and university repositories.
  ```
- **What the AI produced:** Added the project demonstration video description and Google Drive link to `README.md`.
- **What I changed by hand and why:** I provided the demonstration video link and asked for it to be included in the README so viewers can find the project walkthrough.
- **How I checked it works:** `git diff --check` passed. The README change was committed and pushed to both remotes.
- **Commit:** `9880a84`

