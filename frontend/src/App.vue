<template>
    <main class="min-h-screen scroll-smooth bg-gray-100 p-6 text-gray-900 sm:p-8">
        <div class="mx-auto max-w-6xl">
            <header
                v-if="user"
                class="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-blue-800 to-blue-700 text-white shadow-xl"
            >
                <div class="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8">
                    <div class="flex items-center gap-4">
                        <div
                            class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-4xl text-yellow-500 shadow-md"
                            aria-label="Filipino sun emblem"
                        >
                            FC
                        </div>

                        <div>
                            <p class="text-sm font-bold uppercase tracking-widest text-yellow-300">
                                Filipino Club
                            </p>
                            <h1 class="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                                Membership &amp; Dues System
                            </h1>
                            <p class="mt-2 text-sm text-blue-100">
                                Welcome back, {{ user.name }}!
                            </p>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        <div class="rounded-xl border border-yellow-300/50 bg-yellow-400/15 px-4 py-2">
                            <p class="text-xs text-yellow-200">Signed in as</p>
                            <p class="font-bold capitalize text-white">
                                {{ user.role === 'admin' ? 'Administrator' : user.role === 'treasurer' ? 'Treasurer' : 'Member' }}
                            </p>
                        </div>

                        <button
                            class="rounded-xl border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                            type="button"
                            @click="logout"
                        >
                            Log out
                        </button>
                    </div>
                </div>

                <div class="h-2 bg-gradient-to-r from-red-600 via-yellow-400 to-red-600"></div>
            </header>

            <nav
                v-if="user"
                aria-label="Main navigation"
                class="mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
            >
                <button
                    type="button"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold transition"
                    :class="activePage === 'dashboard' ? 'bg-blue-800 text-white shadow-sm' : 'text-gray-700 hover:bg-yellow-100 hover:text-blue-900'"
                    :aria-current="activePage === 'dashboard' ? 'page' : undefined"
                    @click="activePage = 'dashboard'"
                >Dashboard</button>

                <button
                    type="button"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold transition"
                    :class="activePage === 'announcements' ? 'bg-blue-800 text-white shadow-sm' : 'text-gray-700 hover:bg-yellow-100 hover:text-blue-900'"
                    :aria-current="activePage === 'announcements' ? 'page' : undefined"
                    @click="activePage = 'announcements'"
                >Announcements</button>

                <button
                    v-if="canManageMembers"
                    type="button"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold transition"
                    :class="activePage === 'members' ? 'bg-blue-800 text-white shadow-sm' : 'text-gray-700 hover:bg-yellow-100 hover:text-blue-900'"
                    :aria-current="activePage === 'members' ? 'page' : undefined"
                    @click="activePage = 'members'"
                >Members</button>

                <button
                    type="button"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold transition"
                    :class="activePage === 'dues' ? 'bg-blue-800 text-white shadow-sm' : 'text-gray-700 hover:bg-yellow-100 hover:text-blue-900'"
                    :aria-current="activePage === 'dues' ? 'page' : undefined"
                    @click="activePage = 'dues'"
                >Monthly Dues</button>

                <button
                    type="button"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold transition"
                    :class="activePage === 'payments' ? 'bg-blue-800 text-white shadow-sm' : 'text-gray-700 hover:bg-yellow-100 hover:text-blue-900'"
                    :aria-current="activePage === 'payments' ? 'page' : undefined"
                    @click="activePage = 'payments'"
                >Payments</button>
            </nav>

            <section
                v-if="!user"
                class="mx-auto max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/15"
            >
                <div class="h-1.5 bg-gradient-to-r from-blue-950 via-blue-700 to-yellow-400"></div>
                <div class="p-7 sm:p-9">
                    <div class="mb-7 flex items-center gap-4">
                        <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 font-black tracking-wide text-blue-800 ring-1 ring-blue-100">FC</div>
                        <div>
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Filipino Club Portal</p>
                            <h2 class="mt-1 text-2xl font-bold tracking-tight text-slate-900">Log in</h2>
                        </div>
                    </div>
                    <p class="mb-7 text-sm leading-6 text-slate-600">
                        Welcome back. Enter your account details to continue.
                        <span class="mt-1 block text-slate-500">Need an account? Contact an administrator.</span>
                    </p>

                    <form class="space-y-5" @submit.prevent="submitAuth">
                    <div class="space-y-2">
                        <label class="block text-sm font-semibold text-slate-700" for="email">Email address</label>
                        <input
                            id="email"
                            v-model.trim="form.email"
                            type="email"
                            autocomplete="email"
                            required
                            placeholder="you@example.com"
                            class="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                        >
                    </div>

                    <div class="space-y-2">
                        <label class="block text-sm font-semibold text-slate-700" for="password">
                            Password
                        </label>
                        <div class="relative">
                            <input
                                id="password"
                                v-model="form.password"
                                :type="showPassword ? 'text' : 'password'"
                                autocomplete="current-password"
                                required
                                minlength="8"
                                placeholder="Enter your password"
                                class="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 pr-20 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            >
                            <button type="button" class="absolute inset-y-0 right-3 my-auto rounded-lg px-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-400" :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword">
                                {{ showPassword ? 'Hide' : 'Show' }}
                            </button>
                        </div>
                    </div>

                    <p v-if="errorMessage" role="alert" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {{ errorMessage }}
                    </p>

                    <button
                        type="submit"
                        :disabled="loading"
                        class="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-800 to-blue-600 px-4 py-3.5 font-bold text-white shadow-lg shadow-blue-900/20 transition duration-200 hover:-translate-y-0.5 hover:from-blue-900 hover:to-blue-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70"
                    >
                        <svg v-if="loading" class="mr-2 h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                            <path class="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        {{ loading ? 'Please wait…' : 'Log in' }}
                    </button>
                    </form>
                </div>
            </section>

            <template v-else>
                <!-- Announcements -->
                <section
                    v-show="activePage === 'announcements'"
                    class="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    aria-labelledby="announcements-heading"
                >
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 id="announcements-heading" class="text-xl font-semibold">
                                Announcements
                            </h2>
                            <p class="mt-1 text-sm text-gray-600">
                                Club news and important updates.
                            </p>
                        </div>

                        <button
                            type="button"
                            class="rounded border border-gray-300 px-3 py-2 text-sm font-medium"
                            :disabled="announcementsLoading"
                            @click="loadAnnouncements(announcementCurrentPage)"
                        >
                            Refresh
                        </button>
                    </div>

                    <!-- Admin announcement form -->
                    <div
                        v-if="user.role === 'admin'"
                        class="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                        <h3 class="font-semibold">
                            {{ editingAnnouncementId ? 'Edit Announcement' : 'Create Announcement' }}
                        </h3>

                        <form class="mt-4 space-y-4" @submit.prevent="submitAnnouncement">
                            <div>
                                <label for="announcement-title" class="mb-1 block text-sm font-medium">
                                    Title
                                </label>
                                <input
                                    id="announcement-title"
                                    v-model.trim="announcementForm.title"
                                    type="text"
                                    maxlength="150"
                                    required
                                    class="w-full rounded border border-gray-300 px-3 py-2"
                                >
                            </div>

                            <div>
                                <label for="announcement-message" class="mb-1 block text-sm font-medium">
                                    Message
                                </label>
                                <textarea
                                    id="announcement-message"
                                    v-model.trim="announcementForm.message"
                                    maxlength="5000"
                                    rows="4"
                                    required
                                    class="w-full rounded border border-gray-300 px-3 py-2"
                                ></textarea>
                            </div>

                            <div>
                                <label for="announcement-published-at" class="mb-1 block text-sm font-medium">
                                    Schedule publication (optional)
                                </label>
                                <input
                                    id="announcement-published-at"
                                    v-model="announcementForm.published_at"
                                    type="datetime-local"
                                    class="w-full rounded border border-gray-300 px-3 py-2"
                                >
                                <p class="mt-1 text-xs text-gray-500">
                                    Leave empty to save as a draft. Choose a future date and time to schedule it.
                                </p>
                            </div>

                            <p v-if="announcementFormError" role="alert" class="text-sm text-red-700">
                                {{ announcementFormError }}
                            </p>

                            <p v-if="announcementFormSuccess" role="status" class="text-sm text-green-700">
                                {{ announcementFormSuccess }}
                            </p>

                            <div class="flex flex-wrap gap-2">
                                <button
                                    type="submit"
                                    :disabled="savingAnnouncement"
                                    class="rounded bg-blue-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                                >
                                    {{ savingAnnouncement ? 'Saving...' : 'Save Announcement' }}
                                </button>

                                <button
                                    v-if="editingAnnouncementId"
                                    type="button"
                                    class="rounded border border-gray-300 px-4 py-2 text-sm"
                                    @click="cancelEditingAnnouncement"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>

                    <p v-if="announcementsError" role="alert" class="mt-4 text-sm text-red-700">
                        {{ announcementsError }}
                    </p>

                    <p v-if="announcementsLoading" class="mt-4 text-sm text-gray-600">
                        Loading announcements...
                    </p>

                    <div v-else-if="announcements.length" class="mt-6 space-y-4">
                        <article
                            v-for="announcement in announcements"
                            :key="announcement.id"
                            class="rounded-lg border border-gray-200 p-4"
                        >
                            <div class="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h3 class="font-semibold">{{ announcement.title }}</h3>
                                    <p class="mt-1 text-xs text-gray-500">
                                        By {{ announcement.author?.name ?? 'Club Admin' }}
                                        <span aria-hidden="true"> · </span>
                                        {{ formatAnnouncementDate(announcement.published_at) }}
                                    </p>
                                </div>

                                <span
                                    v-if="user.role === 'admin'"
                                    class="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700"
                                >
                                    {{ announcementStatus(announcement) }}
                                </span>
                            </div>

                            <p class="mt-3 whitespace-pre-line text-sm text-gray-700">
                                {{ announcement.message }}
                            </p>

                            <div v-if="user.role === 'admin'" class="mt-4 flex gap-2">
                                <button
                                    type="button"
                                    class="rounded border border-gray-300 px-3 py-1.5 text-sm"
                                    @click="startEditingAnnouncement(announcement)"
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    class="rounded border border-red-300 px-3 py-1.5 text-sm text-red-700"
                                    :disabled="deletingAnnouncementId === announcement.id"
                                    @click="deleteAnnouncement(announcement)"
                                >
                                    {{ deletingAnnouncementId === announcement.id ? 'Deleting...' : 'Delete' }}
                                </button>
                            </div>
                        </article>
                    </div>

                    <p
                        v-else-if="!announcementsLoading && !announcementsError"
                        class="mt-4 text-sm text-gray-600"
                    >
                        No announcements are available.
                    </p>

                    <div
                        v-if="announcementLastPage > 1"
                        class="mt-6 flex items-center justify-between"
                    >
                        <button
                            type="button"
                            class="rounded border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
                            :disabled="announcementCurrentPage <= 1 || announcementsLoading"
                            @click="loadAnnouncements(announcementCurrentPage - 1)"
                        >
                            Previous
                        </button>

                        <span class="text-sm text-gray-600">
                            Page {{ announcementCurrentPage }} of {{ announcementLastPage }}
                        </span>

                        <button
                            type="button"
                            class="rounded border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
                            :disabled="announcementCurrentPage >= announcementLastPage || announcementsLoading"
                            @click="loadAnnouncements(announcementCurrentPage + 1)"
                        >
                            Next
                        </button>
                    </div>
                </section>

                <section
                    v-if="canManageMembers"
                    v-show="activePage === 'members'"
                    class="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    aria-labelledby="members-heading"
                >
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 id="members-heading" class="text-xl font-semibold">Members</h2>
                            <p class="mt-1 text-sm text-gray-600">
                                Search and manage club member profiles.
                            </p>
                        </div>

                        <button
                            type="button"
                            class="rounded border border-gray-300 bg-white px-3 py-2 text-sm font-medium"
                            :disabled="membersLoading"
                            @click="loadMembers(memberCurrentPage)"
                        >
                            {{ membersLoading ? 'Loading...' : 'Refresh members' }}
                        </button>
                    </div>

                    <form
                        v-if="user.role === 'admin'"
                        class="mt-5 grid gap-4 rounded-lg border border-gray-200 bg-gray-50 p-4 sm:grid-cols-2"
                        @submit.prevent="createMember"
                    >
                        <h3 class="text-lg font-semibold sm:col-span-2">Add New Member</h3>

                        <div>
                            <label for="new-member-name" class="mb-1 block text-sm font-medium">
                                Full Name
                            </label>
                            <input
                                id="new-member-name"
                                v-model="memberForm.full_name"
                                type="text"
                                required
                                maxlength="255"
                                autocomplete="name"
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div>
                            <label for="new-member-student-id" class="mb-1 block text-sm font-medium">
                                Student ID
                            </label>
                            <input
                                id="new-member-student-id"
                                v-model="memberForm.student_id"
                                type="text"
                                required
                                maxlength="255"
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div>
                            <label for="new-member-email" class="mb-1 block text-sm font-medium">
                                Email
                            </label>
                            <input
                                id="new-member-email"
                                v-model="memberForm.email"
                                type="email"
                                required
                                maxlength="255"
                                autocomplete="email"
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div>
                            <label for="new-member-phone" class="mb-1 block text-sm font-medium">
                                Phone (optional)
                            </label>
                            <input
                                id="new-member-phone"
                                v-model="memberForm.phone"
                                type="tel"
                                maxlength="30"
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div>
                            <label for="new-member-password" class="mb-1 block text-sm font-medium">
                                Initial Password
                            </label>
                            <input
                                id="new-member-password"
                                v-model="memberForm.password"
                                type="password"
                                required
                                minlength="8"
                                autocomplete="new-password"
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div>
                            <label
                                for="new-member-password-confirmation"
                                class="mb-1 block text-sm font-medium"
                            >
                                Confirm Password
                            </label>
                            <input
                                id="new-member-password-confirmation"
                                v-model="memberForm.password_confirmation"
                                type="password"
                                required
                                minlength="8"
                                autocomplete="new-password"
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <p
                            v-if="memberFormError"
                            class="text-sm text-red-700 sm:col-span-2"
                            role="alert"
                        >
                            {{ memberFormError }}
                        </p>

                        <p
                            v-if="memberFormSuccess"
                            class="text-sm text-green-700 sm:col-span-2"
                            role="status"
                        >
                            {{ memberFormSuccess }}
                        </p>

                        <div class="sm:col-span-2">
                            <button
                                type="submit"
                                :disabled="creatingMember"
                                class="rounded bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-60"
                            >
                                {{ creatingMember ? 'Creating Member...' : 'Add Member' }}
                            </button>
                        </div>
                    </form>

                    <form class="mt-4 flex flex-wrap gap-2" @submit.prevent="searchMembers">
                        <input
                            v-model="memberSearch"
                            type="search"
                            placeholder="Search name or Student ID"
                            aria-label="Search members by name or Student ID"
                            class="min-w-0 flex-1 rounded border border-gray-300 px-3 py-2"
                        >

                        <button
                            type="submit"
                            :disabled="membersLoading"
                            class="rounded bg-blue-700 px-4 py-2 font-medium text-white disabled:opacity-60"
                        >
                            Search
                        </button>

                        <button
                            type="button"
                            :disabled="membersLoading || !memberSearch"
                            class="rounded border border-gray-300 px-4 py-2 font-medium disabled:opacity-60"
                            @click="clearMemberSearch"
                        >
                            Clear
                        </button>
                    </form>

                    <p v-if="membersLoading" class="mt-4 text-sm text-gray-600" role="status">
                        Loading members...
                    </p>

                    <p v-else-if="membersError" class="mt-4 text-sm text-red-700" role="alert">
                        {{ membersError }}
                    </p>

                    <p v-if="editMemberSuccess" class="mt-4 text-sm text-green-700" role="status">
                        {{ editMemberSuccess }}
                    </p>

                    <p v-if="deleteMemberSuccess" class="mt-2 text-sm text-green-700" role="status">
                        {{ deleteMemberSuccess }}
                    </p>

                    <p v-if="deleteMemberError" class="mt-2 text-sm text-red-700" role="alert">
                        {{ deleteMemberError }}
                    </p>

                    <p
                        v-if="!membersLoading && !membersError && members.length === 0"
                        class="mt-4 text-sm text-gray-600"
                    >
                        No member profiles found.
                    </p>

                    <ul
                        v-if="!membersLoading && !membersError && members.length > 0"
                        class="mt-4 divide-y divide-gray-200"
                    >
                        <li
                            v-for="member in members"
                            :key="member.id"
                            class="flex flex-wrap justify-between gap-2 py-3"
                        >
                            <div class="min-w-0 flex-1">
                                <p class="font-medium">{{ member.full_name }}</p>
                                <p class="text-sm text-gray-600">
                                    Student ID: {{ member.student_id }}
                                </p>

                                <form
                                    v-if="editingMemberId === member.id"
                                    class="mt-3 grid gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3"
                                    @submit.prevent="updateMember"
                                >
                                    <div>
                                        <label
                                            :for="`edit-name-${member.id}`"
                                            class="mb-1 block text-sm font-medium"
                                        >
                                            Full Name
                                        </label>
                                        <input
                                            :id="`edit-name-${member.id}`"
                                            v-model="editMemberForm.full_name"
                                            required
                                            maxlength="255"
                                            class="w-full rounded border border-gray-300 px-3 py-2"
                                        >
                                    </div>

                                    <div>
                                        <label
                                            :for="`edit-student-id-${member.id}`"
                                            class="mb-1 block text-sm font-medium"
                                        >
                                            Student ID
                                        </label>
                                        <input
                                            :id="`edit-student-id-${member.id}`"
                                            v-model="editMemberForm.student_id"
                                            required
                                            maxlength="255"
                                            class="w-full rounded border border-gray-300 px-3 py-2"
                                        >
                                    </div>

                                    <div>
                                        <label
                                            :for="`edit-phone-${member.id}`"
                                            class="mb-1 block text-sm font-medium"
                                        >
                                            Phone
                                        </label>
                                        <input
                                            :id="`edit-phone-${member.id}`"
                                            v-model="editMemberForm.phone"
                                            maxlength="30"
                                            class="w-full rounded border border-gray-300 px-3 py-2"
                                        >
                                    </div>

                                    <p v-if="editMemberError" class="text-sm text-red-700" role="alert">
                                        {{ editMemberError }}
                                    </p>

                                    <div class="flex flex-wrap gap-2">
                                        <button
                                            type="submit"
                                            :disabled="editingMember"
                                            class="rounded bg-blue-700 px-3 py-2 text-sm font-semibold text-white disabled:opacity-60"
                                        >
                                            {{ editingMember ? 'Saving...' : 'Save Changes' }}
                                        </button>

                                        <button
                                            type="button"
                                            class="rounded border border-gray-300 px-3 py-2 text-sm"
                                            @click="cancelEditingMember"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div class="flex items-center gap-2">
                                <p v-if="member.phone" class="text-sm text-gray-600">
                                    {{ member.phone }}
                                </p>

                                <button
                                    v-if="editingMemberId !== member.id"
                                    type="button"
                                    class="rounded border border-blue-700 px-3 py-1 text-sm font-medium text-blue-700"
                                    @click="startEditingMember(member)"
                                >
                                    Edit
                                </button>

                                <button
                                    v-if="user.role === 'admin' && editingMemberId !== member.id"
                                    type="button"
                                    :disabled="deletingMemberId === member.id"
                                    class="rounded border border-red-700 px-3 py-1 text-sm font-medium text-red-700 disabled:opacity-50"
                                    @click="deleteMember(member)"
                                >
                                    {{ deletingMemberId === member.id ? 'Deleting...' : 'Delete' }}
                                </button>
                            </div>
                        </li>
                    </ul>

                    <div
                        v-if="memberLastPage > 1"
                        class="mt-4 flex items-center justify-between"
                    >
                        <button
                            type="button"
                            :disabled="membersLoading || memberCurrentPage <= 1"
                            class="rounded border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
                            @click="loadMembers(memberCurrentPage - 1)"
                        >
                            Previous
                        </button>

                        <p class="text-sm text-gray-600">
                            Page {{ memberCurrentPage }} of {{ memberLastPage }}
                        </p>

                        <button
                            type="button"
                            :disabled="membersLoading || memberCurrentPage >= memberLastPage"
                            class="rounded border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
                            @click="loadMembers(memberCurrentPage + 1)"
                        >
                            Next
                        </button>
                    </div>
                </section>

                <section
                    v-if="user.role === 'treasurer'"
                    v-show="activePage === 'dues'"
                    class="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    aria-labelledby="create-dues-heading"
                >
                    <h2 id="create-dues-heading" class="text-xl font-semibold">
                        Create Monthly Dues
                    </h2>

                    <p class="mt-1 text-sm text-gray-600">
                        Create a monthly dues record for a club member.
                    </p>

                    <form class="mt-5 grid gap-4 sm:grid-cols-2" @submit.prevent="createMonthlyDue">
                        <div class="sm:col-span-2">
                            <label for="due-member" class="mb-1 block text-sm font-medium">
                                Member
                            </label>
                            <select
                                id="due-member"
                                v-model="dueForm.member_profile_id"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                                <option value="" disabled>Select a member</option>
                                <option
                                    v-for="member in members"
                                    :key="member.id"
                                    :value="String(member.id)"
                                >
                                    {{ member.full_name }} ({{ member.student_id }})
                                </option>
                            </select>
                        </div>

                        <div>
                            <label for="due-month" class="mb-1 block text-sm font-medium">
                                Month
                            </label>
                            <select
                                id="due-month"
                                v-model.number="dueForm.month"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                                <option v-for="month in 12" :key="month" :value="month">
                                    {{ monthName(month) }}
                                </option>
                            </select>
                        </div>

                        <div>
                            <label for="due-year" class="mb-1 block text-sm font-medium">
                                Year
                            </label>
                            <input
                                id="due-year"
                                v-model.number="dueForm.year"
                                type="number"
                                min="2020"
                                max="2100"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div>
                            <label for="due-amount" class="mb-1 block text-sm font-medium">
                                Required amount (฿)
                            </label>
                            <input
                                id="due-amount"
                                v-model.number="dueForm.required_amount"
                                type="number"
                                min="30"
                                max="999999.99"
                                step="0.01"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div class="flex items-end">
                            <button
                                type="submit"
                                :disabled="creatingDue || members.length === 0"
                                class="w-full rounded bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-60"
                            >
                                {{ creatingDue ? 'Creating...' : 'Create Monthly Due' }}
                            </button>
                        </div>

                        <p v-if="dueFormError" class="text-sm text-red-700 sm:col-span-2" role="alert">
                            {{ dueFormError }}
                        </p>

                        <p v-if="dueFormSuccess" class="text-sm text-green-700 sm:col-span-2" role="status">
                            {{ dueFormSuccess }}
                        </p>
                    </form>
                </section>

                <section
                    v-show="activePage === 'dues'"
                    class="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    aria-labelledby="dues-heading"
                >
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 id="dues-heading" class="text-xl font-semibold">
                                {{ canManageMembers ? 'Monthly Dues' : 'My Monthly Dues' }}
                            </h2>
                            <p class="mt-1 text-sm text-gray-600">
                                View monthly dues and payment status.
                            </p>
                        </div>

                        <button
                            type="button"
                            class="rounded border border-gray-300 bg-white px-3 py-2 text-sm font-medium"
                            :disabled="duesLoading"
                            @click="loadMonthlyDues"
                        >
                            {{ duesLoading ? 'Loading...' : 'Refresh dues' }}
                        </button>
                    </div>

                    <form
                        class="mt-5 grid gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-4"
                        @submit.prevent="loadMonthlyDues"
                    >
                        <div>
                            <label for="dues-filter-month" class="mb-1 block text-sm font-medium text-gray-700">
                                Month
                            </label>
                            <select
                                id="dues-filter-month"
                                v-model="duesFilters.month"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                            >
                                <option value="">All months</option>
                                <option v-for="month in 12" :key="month" :value="String(month)">
                                    {{ monthName(month) }}
                                </option>
                            </select>
                        </div>

                        <div>
                            <label for="dues-filter-year" class="mb-1 block text-sm font-medium text-gray-700">
                                Year
                            </label>
                            <input
                                id="dues-filter-year"
                                v-model="duesFilters.year"
                                type="number"
                                min="2000"
                                max="2100"
                                placeholder="Any year"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                            >
                        </div>

                        <div v-if="canManageMembers">
                            <label for="dues-filter-member" class="mb-1 block text-sm font-medium text-gray-700">
                                Member
                            </label>
                            <input
                                id="dues-filter-member"
                                v-model.trim="duesFilters.search"
                                type="search"
                                placeholder="Name or student ID"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                            >
                        </div>

                        <div class="flex items-end gap-2">
                            <button
                                type="submit"
                                :disabled="duesLoading"
                                class="rounded-lg bg-blue-800 px-4 py-2 font-semibold text-white transition hover:bg-blue-900 disabled:opacity-60"
                            >
                                {{ duesLoading ? 'Searching...' : 'Search' }}
                            </button>
                            <button
                                type="button"
                                :disabled="duesLoading"
                                class="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-60"
                                @click="clearDuesFilters"
                            >
                                Clear
                            </button>
                        </div>
                    </form>

                    <p v-if="duesLoading" class="mt-4 text-sm text-gray-600" role="status">
                        Loading monthly dues...
                    </p>

                    <p v-else-if="duesError" class="mt-4 text-sm text-red-700" role="alert">
                        {{ duesError }}
                    </p>

                    <p v-else-if="monthlyDues.length === 0" class="mt-4 text-sm text-gray-600">
                        No monthly dues records found.
                    </p>

                    <div v-else class="mt-4 overflow-x-auto">
                        <table class="w-full text-left text-sm">
                            <thead class="border-b border-gray-200 text-gray-600">
                                <tr>
                                    <th class="px-3 py-3">Month</th>
                                    <th v-if="canManageMembers" class="px-3 py-3">Member</th>
                                    <th class="px-3 py-3">Required</th>
                                    <th class="px-3 py-3">Allocated</th>
                                    <th class="px-3 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200">
                                <tr v-for="due in monthlyDues" :key="due.id">
                                    <td class="px-3 py-3">
                                        {{ monthName(due.month) }} {{ due.year }}
                                    </td>
                                    <td v-if="canManageMembers" class="px-3 py-3">
                                        {{ due.member?.full_name ?? 'Unknown member' }}
                                    </td>
                                    <td class="px-3 py-3">
                                        {{ formatMoney(due.required_amount) }}
                                    </td>
                                    <td class="px-3 py-3">
                                        {{ formatMoney(due.allocated_total) }}
                                    </td>
                                    <td class="px-3 py-3">
                                        <span
                                            class="rounded px-2 py-1 text-xs font-semibold"
                                            :class="due.status === 'paid'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-yellow-100 text-yellow-800'"
                                        >
                                            {{ due.status }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <div v-show="activePage === 'dashboard'" class="mb-5">
                    <h2 class="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h2>
                    <p class="mt-1 text-sm text-gray-600">
                        {{ user.role === 'admin' ? 'Club membership and financial overview.' : user.role === 'treasurer' ? 'Dues collection and outstanding balance overview.' : 'Your club membership and dues overview.' }}
                    </p>
                </div>

                <section
                    v-show="activePage === 'dashboard'"
                    id="dashboard-summary"
                    aria-label="Dashboard summary"
                    class="grid gap-5 sm:grid-cols-2"
                    :class="canManageMembers ? 'lg:grid-cols-3' : 'lg:grid-cols-2'"
                >
                    <article
                        v-for="item in summaryItems"
                        :key="item.label"
                        class="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                        <div
                            class="absolute left-0 top-0 h-full w-1.5"
                            :class="{
                                'bg-blue-700': item.label === 'Members',
                                'bg-yellow-400': item.label === 'Dues collected',
                                'bg-red-600': item.label === 'Outstanding dues'
                            }"
                        ></div>

                        <div class="flex items-center justify-between gap-3">
                            <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-500">
                                {{ item.label }}
                            </h2>

                            <span
                                class="rounded-full px-3 py-1 text-xs font-bold"
                                :class="{
                                    'bg-blue-100 text-blue-800': item.label === 'Members',
                                    'bg-yellow-100 text-yellow-800': item.label === 'Dues collected',
                                    'bg-red-100 text-red-800': item.label === 'Outstanding dues'
                                }"
                            >
                                {{ item.label === 'Members' ? 'CLUB' : item.label === 'Dues collected' ? 'INCOME' : 'UNPAID' }}
                            </span>
                        </div>

                        <p class="mt-5 text-3xl font-extrabold tracking-tight text-gray-900">
                            {{ item.value }}
                        </p>

                        <p class="mt-2 text-sm text-gray-500">
                            {{ item.note }}
                        </p>
                    </article>
                </section>

                <!-- Treasurer: Record a payment -->
                <section
                    v-if="user.role === 'treasurer'"
                    v-show="activePage === 'payments'"
                    class="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    aria-labelledby="payment-form-heading"
                >
                    <h2 id="payment-form-heading" class="text-xl font-semibold">
                        Record a Payment
                    </h2>
                    <p class="mt-1 text-sm text-gray-600">
                        Record a member's payment and allocate it to outstanding monthly dues.
                        Any excess will automatically become a donation.
                    </p>

                    <form class="mt-5 grid gap-4 sm:grid-cols-2" @submit.prevent="createPayment">
                        <div class="sm:col-span-2">
                            <label for="payment-member" class="mb-1 block text-sm font-medium">
                                Select Member
                            </label>

                            <select
                                id="payment-member"
                                v-model="paymentForm.member_profile_id"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                                :disabled="paymentMembersLoading || paymentMembers.length === 0"
                                @change="loadMemberUnpaidDues"
                            >
                                <option value="" disabled>
                                    {{
                                        paymentMembersLoading
                                            ? 'Loading members...'
                                            : 'Choose a member'
                                    }}
                                </option>

                                <option
                                    v-for="member in paymentMembers"
                                    :key="member.id"
                                    :value="String(member.id)"
                                >
                                    {{ member.full_name }} — {{ member.student_id }}
                                </option>
                            </select>

                            <p
                                v-if="paymentMembersLoading"
                                class="mt-2 text-sm text-gray-600"
                                role="status"
                            >
                                Loading members...
                            </p>

                            <p
                                v-else-if="paymentMembersError"
                                class="mt-2 text-sm text-red-700"
                                role="alert"
                            >
                                {{ paymentMembersError }}
                            </p>

                            <p
                                v-else-if="paymentMembers.length === 0"
                                class="mt-2 text-sm text-gray-500"
                            >
                                No members are available for payment.
                            </p>

                            <p
                                v-else-if="paymentForm.member_profile_id"
                                class="mt-2 text-sm text-green-700"
                                role="status"
                            >
                                Selected member:
                                {{
                                    paymentMembers.find(
                                        (member) => String(member.id) === paymentForm.member_profile_id,
                                    )?.full_name
                                }}
                            </p>
                        </div>

                        <div class="sm:col-span-2">
                            <p class="mb-2 text-sm font-medium">Unpaid monthly dues</p>

                            <p v-if="memberDuesLoading" class="text-sm text-gray-600" role="status">
                                Loading unpaid months...
                            </p>

                            <p v-else-if="memberDuesError" class="text-sm text-red-700" role="alert">
                                {{ memberDuesError }}
                            </p>

                            <p
                                v-else-if="!paymentForm.member_profile_id"
                                class="text-sm text-gray-500"
                            >
                                Select a member to see their unpaid monthly dues.
                            </p>

                            <p
                                v-else-if="memberUnpaidDues.length === 0"
                                class="text-sm text-gray-500"
                            >
                                This member has no outstanding monthly dues.
                            </p>

                            <div v-else class="space-y-2">
                                <label
                                    v-for="due in memberUnpaidDues"
                                    :key="due.id"
                                    class="flex items-center justify-between gap-3 rounded border border-gray-200 p-3"
                                >
                                    <span class="flex items-center gap-2">
                                        <input
                                            v-model="paymentForm.monthly_dues_ids"
                                            type="checkbox"
                                            :value="due.id"
                                        >
                                        <span>
                                            {{ monthName(due.month) }} {{ due.year }}
                                        </span>
                                    </span>
                                    <span class="text-sm font-medium">
                                        Outstanding: {{ formatMoney(outstandingAmount(due)) }}
                                    </span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label for="payment-amount" class="mb-1 block text-sm font-medium">
                                Total payment (฿)
                            </label>
                            <input
                                id="payment-amount"
                                v-model="paymentForm.amount"
                                type="number"
                                min="0.01"
                                max="999999.99"
                                step="0.01"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div>
                            <label for="payment-date" class="mb-1 block text-sm font-medium">
                                Payment date
                            </label>
                            <input
                                id="payment-date"
                                v-model="paymentForm.payment_date"
                                type="date"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                        </div>

                        <div class="sm:col-span-2">
                            <label for="payment-method" class="mb-1 block text-sm font-medium">
                                Payment method
                            </label>
                            <select
                                id="payment-method"
                                v-model="paymentForm.payment_method"
                                required
                                class="w-full rounded border border-gray-300 px-3 py-2"
                            >
                                <option value="cash">Cash</option>
                                <option value="bank_transfer">Bank transfer</option>
                            </select>
                        </div>

                        <p v-if="paymentFormError" class="text-sm text-red-700 sm:col-span-2" role="alert">
                            {{ paymentFormError }}
                        </p>

                        <p v-if="paymentFormSuccess" class="text-sm text-green-700 sm:col-span-2" role="status">
                            {{ paymentFormSuccess }}
                        </p>

                        <div class="sm:col-span-2">
                            <button
                                type="submit"
                                :disabled="creatingPayment
                                    || memberDuesLoading
                                    || !paymentForm.member_profile_id
                                    || memberUnpaidDues.length === 0
                                    || paymentForm.monthly_dues_ids.length === 0"
                                class="rounded bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-60"
                            >
                                {{ creatingPayment ? 'Recording...' : 'Record Payment' }}
                            </button>
                        </div>
                    </form>
                </section>

                <!-- Payment history -->
                <section
                    v-show="activePage === 'payments'"
                    class="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    aria-labelledby="payments-heading"
                >
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 id="payments-heading" class="text-xl font-semibold">
                                {{ canManageMembers ? 'Payment Records' : 'My Payment History' }}
                            </h2>
                            <p class="mt-1 text-sm text-gray-600">
                                Each record shows who paid, when and how they paid, and how the amount was split between dues and donations.
                            </p>
                        </div>

                        <button
                            type="button"
                            class="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-100"
                            :disabled="paymentsLoading"
                            @click="loadPayments"
                        >
                            {{ paymentsLoading ? 'Loading...' : 'Refresh payments' }}
                        </button>
                    </div>

                    <p v-if="paymentsLoading" class="mt-6 rounded-xl bg-blue-50 px-4 py-5 text-sm font-medium text-blue-800" role="status">
                        Loading payment history...
                    </p>

                    <p v-else-if="paymentsError" class="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-5 text-sm font-medium text-red-700" role="alert">
                        {{ paymentsError }}
                    </p>

                    <p v-else-if="payments.length === 0" class="mt-6 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-8 text-center text-sm text-gray-600">
                        No payments yet. Payment records will appear here after a payment is recorded.
                    </p>

                    <div v-else class="mt-6 space-y-4">
                        <article
                            v-for="payment in payments"
                            :key="payment.id"
                            class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
                        >
                            <div class="h-1 bg-gradient-to-r from-blue-800 via-blue-600 to-yellow-400"></div>
                            <div class="p-5 sm:p-6">
                            <div class="flex flex-wrap justify-between gap-2">
                                <div>
                                    <p class="text-xs font-bold uppercase tracking-wider text-gray-500">Total payment</p>
                                    <p class="text-3xl font-extrabold tracking-tight text-gray-900">
                                        {{ formatMoney(payment.amount) }}
                                    </p>
                                    <p class="text-sm text-gray-600">
                                        {{ formatPaymentDate(payment.payment_date) }}
                                        ·
                                        {{ payment.payment_method === 'bank_transfer'
                                            ? 'Bank transfer'
                                            : 'Cash' }}
                                    </p>
                                    <p
                                        v-if="canManageMembers"
                                        class="mt-2 text-sm text-gray-700"
                                    >
                                        <span class="font-semibold">Member:</span>
                                        {{ payment.member?.full_name ?? 'Unknown member' }}
                                    </p>
                                </div>
                                <p class="self-start rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
                                    Payment #{{ payment.id }}
                                </p>
                            </div>

                            <div class="mt-5 grid gap-4 border-t border-gray-100 pt-5 lg:grid-cols-[minmax(0,1fr)_220px]">
                            <div class="rounded-xl border border-gray-200 p-4">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <p class="font-bold text-gray-900">Monthly dues</p>
                                    <p class="text-sm font-bold text-gray-900">
                                        Allocated: {{ formatMoney(paymentAllocationTotal(payment)) }}
                                    </p>
                                </div>

                                <ul
                                    v-if="payment.monthly_dues?.length"
                                    class="mt-2 divide-y divide-gray-100 text-sm text-gray-600"
                                >
                                    <li
                                        v-for="due in payment.monthly_dues"
                                        :key="due.id"
                                        class="flex justify-between gap-2 py-2"
                                    >
                                        <span>{{ monthName(due.month) }} {{ due.year }}</span>
                                        <span>{{ formatMoney(due.allocated_amount) }}</span>
                                    </li>
                                </ul>

                                <p v-else class="mt-2 text-sm text-gray-500">
                                    No dues allocation was recorded.
                                </p>
                            </div>

                                <div class="flex flex-col justify-center rounded-xl border border-amber-200 bg-amber-50 px-4 py-4">
                                    <p class="text-xs font-bold uppercase tracking-wide text-amber-800">Donation</p>
                                    <p class="mt-1 text-xl font-extrabold text-amber-950">
                                        {{ formatMoney(payment.donation?.amount ?? 0) }}
                                    </p>
                                    <p class="mt-1 text-xs text-amber-800">
                                        {{ Number(payment.donation?.amount ?? 0) > 0 ? 'Extra amount saved as a donation' : 'No extra donation' }}
                                    </p>
                                </div>
                            </div>
                            </div>
                        </article>
                    </div>
                </section>
            </template>

            <footer
                v-if="user"
                class="mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white shadow-lg"
            >
                <div class="h-1.5 bg-gradient-to-r from-red-600 via-yellow-400 to-red-600"></div>

                <div class="flex flex-col items-center justify-between gap-4 p-6 text-center sm:flex-row sm:text-left">
                    <div>
                        <p class="text-lg font-extrabold tracking-wide">
                            Filipino Club
                        </p>
                        <p class="mt-1 text-sm text-blue-200">
                            Membership &amp; Dues System
                        </p>
                    </div>

                    <p class="text-sm text-blue-200">
                        © {{ new Date().getFullYear() }} Filipino Club.
                        All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    </main>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import api from './api';

const user = ref(null);
const activePage = ref('dashboard');
const members = ref([]);
const paymentMembers = ref([]);
const paymentMembersLoading = ref(false);
const paymentMembersError = ref('');
const monthlyDues = ref([]);
const payments = ref([]);
const announcements = ref([]);
const announcementsLoading = ref(false);
const announcementsError = ref('');
const announcementCurrentPage = ref(1);
const announcementLastPage = ref(1);

const savingAnnouncement = ref(false);
const deletingAnnouncementId = ref(null);
const editingAnnouncementId = ref(null);
const announcementFormError = ref('');
const announcementFormSuccess = ref('');

const announcementForm = reactive({
    title: '',
    message: '',
    published_at: '',
});
const dashboardSummary = ref({
    members_count: 0,
    dues_collected: '0.00',
    outstanding_dues: '0.00',
});
const dashboardError = ref('');
const paymentsLoading = ref(false);
const paymentsError = ref('');

const memberUnpaidDues = ref([]);
const memberDuesLoading = ref(false);
const memberDuesError = ref('');

const creatingPayment = ref(false);
const paymentFormError = ref('');
const paymentFormSuccess = ref('');

const paymentForm = reactive({
    member_profile_id: '',
    amount: '',
    payment_date: new Date().getFullYear()
        + '-'
        + String(new Date().getMonth() + 1).padStart(2, '0')
        + '-'
        + String(new Date().getDate()).padStart(2, '0'),
    payment_method: 'cash',
    monthly_dues_ids: [],
});

const creatingDue = ref(false);
const dueFormError = ref('');
const dueFormSuccess = ref('');

const today = new Date();

const dueForm = reactive({
    member_profile_id: '',
    month: today.getMonth() + 1,
    year: today.getFullYear(),
    required_amount: 30,
});

const loading = ref(false);
const showPassword = ref(false);
const membersLoading = ref(false);
const duesLoading = ref(false);
const duesFilters = reactive({
    month: '',
    year: '',
    search: '',
});
const errorMessage = ref('');
const membersError = ref('');
const duesError = ref('');
const canManageMembers = computed(() =>
    ['admin', 'treasurer'].includes(user.value?.role),
);
const memberSearch = ref('');
const memberCurrentPage = ref(1);
const memberLastPage = ref(1);
const creatingMember = ref(false);
const editingMember = ref(false);
const editingMemberId = ref(null);
const deletingMemberId = ref(null);
const deleteMemberError = ref('');
const deleteMemberSuccess = ref('');
const editMemberError = ref('');
const editMemberSuccess = ref('');

const editMemberForm = reactive({
    full_name: '',
    student_id: '',
    phone: '',
});

const memberFormError = ref('');
const memberFormSuccess = ref('');

const memberForm = reactive({
    full_name: '',
    student_id: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
});

const form = reactive({
    email: '',
    password: '',
});

const summaryItems = computed(() => [
    {
        label: 'Members',
        value: String(dashboardSummary.value.members_count),
        note: dashboardError.value || 'Active member profiles',
    },
    {
        label: 'Dues collected',
        value: `฿${Number(dashboardSummary.value.dues_collected).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`,
        note: dashboardError.value || 'Allocated to monthly dues (donations excluded)',
    },
    {
        label: 'Outstanding dues',
        value: `฿${Number(dashboardSummary.value.outstanding_dues).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`,
        note: dashboardError.value || 'Remaining unpaid monthly dues',
    },
].filter((item) => canManageMembers.value || item.label !== 'Members'));

async function loadDashboard() {
    dashboardError.value = '';

    try {
        const response = await api.get('/dashboard');
        dashboardSummary.value = response.data;
    } catch (error) {
        dashboardError.value =
            error.response?.data?.message ?? 'Unable to load dashboard data.';

        dashboardSummary.value = {
            members_count: 0,
            dues_collected: '0.00',
            outstanding_dues: '0.00',
        };
    }
}

async function loadAnnouncements(page = 1) {
    announcementsLoading.value = true;
    announcementsError.value = '';

    try {
        const response = await api.get('/announcements', {
            params: { page },
        });

        announcements.value = response.data.data;
        announcementCurrentPage.value =
            response.data.meta?.current_page ?? page;
        announcementLastPage.value =
            response.data.meta?.last_page ?? 1;
    } catch (error) {
        announcementsError.value =
            error.response?.data?.message ??
            'Unable to load announcements. Please try again.';
    } finally {
        announcementsLoading.value = false;
    }
}

function announcementStatus(announcement) {
    if (!announcement.published_at) {
        return 'Draft';
    }

    return announcement.is_draft ? 'Scheduled' : 'Published';
}

function formatAnnouncementDate(publishedAt) {
    if (!publishedAt) {
        return 'Not published';
    }

    return new Date(publishedAt).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
    });
}

function resetAnnouncementForm() {
    announcementForm.title = '';
    announcementForm.message = '';
    announcementForm.published_at = '';
    announcementFormError.value = '';
}

function cancelEditingAnnouncement() {
    editingAnnouncementId.value = null;
    resetAnnouncementForm();
    announcementFormSuccess.value = '';
}

function startEditingAnnouncement(announcement) {
    editingAnnouncementId.value = announcement.id;
    announcementForm.title = announcement.title;
    announcementForm.message = announcement.message;
    announcementForm.published_at = announcement.published_at
        ? toDateTimeLocal(announcement.published_at)
        : '';

    announcementFormError.value = '';
    announcementFormSuccess.value = '';
}

function toDateTimeLocal(value) {
    const date = new Date(value);
    const offset = date.getTimezoneOffset();

    return new Date(date.getTime() - offset * 60000)
        .toISOString()
        .slice(0, 16);
}

async function submitAnnouncement() {
    savingAnnouncement.value = true;
    announcementFormError.value = '';
    announcementFormSuccess.value = '';

    const isEditing = editingAnnouncementId.value !== null;

    const payload = {
        title: announcementForm.title,
        message: announcementForm.message,
        published_at: announcementForm.published_at || null,
    };

    try {
        if (isEditing) {
            await api.put(
                `/announcements/${editingAnnouncementId.value}`,
                payload,
            );
        } else {
            await api.post('/announcements', payload);
        }

        announcementFormSuccess.value = isEditing
            ? 'Announcement updated successfully.'
            : 'Announcement created successfully.';

        editingAnnouncementId.value = null;
        resetAnnouncementForm();

        await loadAnnouncements(
            isEditing ? announcementCurrentPage.value : 1,
        );
    } catch (error) {
        announcementFormError.value =
            Object.values(error.response?.data?.errors ?? {}).flat()[0] ??
            error.response?.data?.message ??
            'Unable to save the announcement. Please try again.';
    } finally {
        savingAnnouncement.value = false;
    }
}

async function deleteAnnouncement(announcement) {
    const confirmed = window.confirm(
        `Are you sure you want to delete "${announcement.title}"?`,
    );

    if (!confirmed) {
        return;
    }

    deletingAnnouncementId.value = announcement.id;
    announcementsError.value = '';

    try {
        await api.delete(`/announcements/${announcement.id}`);

        await loadAnnouncements(announcementCurrentPage.value);
    } catch (error) {
        announcementsError.value =
            error.response?.data?.message ??
            'Unable to delete the announcement. Please try again.';
    } finally {
        deletingAnnouncementId.value = null;
    }
}

function clearForm() {
    form.email = '';
    form.password = '';
    errorMessage.value = '';
}

async function submitAuth() {
    loading.value = true;
    errorMessage.value = '';

    try {
        const response = await api.post('/login', {
            email: form.email,
            password: form.password,
        });
        sessionStorage.setItem('auth_token', response.data.token);
        user.value = response.data.user;
        activePage.value = 'dashboard';

        if (canManageMembers.value) {
            await Promise.all([
                loadMembers(),
                loadPaymentMembers(),
            ]);
        }

        await Promise.all([
            loadMonthlyDues(),
            loadPayments(),
            loadDashboard(),
            loadAnnouncements(),
        ]);

        clearForm();
    } catch (error) {
        errorMessage.value =
            error.response?.data?.message
            ?? Object.values(error.response?.data?.errors ?? {}).flat()[0]
            ?? 'Unable to sign in. Please try again.';
    } finally {
        loading.value = false;
    }
}

async function logout() {
    try {
        await api.post('/logout');
    } catch {
        // Clear the local session even if the API request fails.
    }

    sessionStorage.removeItem('auth_token');
    user.value = null;
    activePage.value = 'dashboard';
    dashboardSummary.value = {
        members_count: 0,
        dues_collected: '0.00',
        outstanding_dues: '0.00',
    };
    dashboardError.value = '';
    announcements.value = [];
    announcementsLoading.value = false;
    announcementsError.value = '';
    announcementCurrentPage.value = 1;
    announcementLastPage.value = 1;

    editingAnnouncementId.value = null;
    deletingAnnouncementId.value = null;
    savingAnnouncement.value = false;
    announcementFormSuccess.value = '';
    resetAnnouncementForm();
    clearForm();
}

async function loadMembers(page = 1) {
    membersLoading.value = true;
    membersError.value = '';

    try {
        const response = await api.get('/members', {
            params: {
                search: memberSearch.value.trim() || undefined,
                page,
            },
        });

        members.value = response.data.data;
        memberCurrentPage.value = response.data.meta.current_page;
        memberLastPage.value = response.data.meta.last_page;
    } catch (error) {
        membersError.value =
            error.response?.data?.message ?? 'Unable to load member profiles. Please try again.';
    } finally {
        membersLoading.value = false;
    }
}

async function loadPaymentMembers() {
    paymentMembersLoading.value = true;
    paymentMembersError.value = '';

    try {
        const firstResponse = await api.get('/members', {
            params: { page: 1 },
        });

        const allMembers = [...firstResponse.data.data];
        const lastPage = firstResponse.data.meta.last_page;

        if (lastPage > 1) {
            const remainingPages = await Promise.all(
                Array.from({ length: lastPage - 1 }, (_, index) =>
                    api.get('/members', {
                        params: { page: index + 2 },
                    }),
                ),
            );

            remainingPages.forEach((response) => {
                allMembers.push(...response.data.data);
            });
        }

        paymentMembers.value = allMembers;
    } catch {
        paymentMembersError.value =
            'Unable to load members for payment selection. Please try again.';
    } finally {
        paymentMembersLoading.value = false;
    }
}

function searchMembers() {
    loadMembers(1);
}

function clearMemberSearch() {
    memberSearch.value = '';
    loadMembers(1);
}

function clearMemberForm() {
    memberForm.full_name = '';
    memberForm.student_id = '';
    memberForm.email = '';
    memberForm.phone = '';
    memberForm.password = '';
    memberForm.password_confirmation = '';
    memberFormError.value = '';
}

async function createMember() {
    creatingMember.value = true;
    memberFormError.value = '';
    memberFormSuccess.value = '';

    try {
        await api.post('/members', {
            full_name: memberForm.full_name,
            student_id: memberForm.student_id,
            email: memberForm.email,
            phone: memberForm.phone || null,
            password: memberForm.password,
            password_confirmation: memberForm.password_confirmation,
        });

        memberFormSuccess.value = 'Member created successfully.';
        clearMemberForm();
        memberSearch.value = '';
        await loadMembers(1);
    } catch (error) {
        memberFormError.value =
            Object.values(error.response?.data?.errors ?? {}).flat()[0]
            ?? error.response?.data?.message
            ?? 'Unable to create member. Please try again.';
    } finally {
        creatingMember.value = false;
    }
}

function startEditingMember(member) {
    editingMemberId.value = member.id;
    editMemberForm.full_name = member.full_name;
    editMemberForm.student_id = member.student_id;
    editMemberForm.phone = member.phone ?? '';
    editMemberError.value = '';
    editMemberSuccess.value = '';
}

function cancelEditingMember() {
    editingMemberId.value = null;
    editMemberForm.full_name = '';
    editMemberForm.student_id = '';
    editMemberForm.phone = '';
    editMemberError.value = '';
}

async function updateMember() {
    editingMember.value = true;
    editMemberError.value = '';
    editMemberSuccess.value = '';

    try {
        await api.put(`/members/${editingMemberId.value}`, {
            full_name: editMemberForm.full_name,
            student_id: editMemberForm.student_id,
            phone: editMemberForm.phone || null,
        });

        editMemberSuccess.value = 'Member updated successfully.';
        editingMemberId.value = null;

        await loadMembers(memberCurrentPage.value);
    } catch (error) {
        editMemberError.value =
            Object.values(error.response?.data?.errors ?? {}).flat()[0]
            ?? error.response?.data?.message
            ?? 'Unable to update member. Please try again.';
    } finally {
        editingMember.value = false;
    }
}

async function deleteMember(member) {
    const confirmed = window.confirm(
        `Are you sure you want to delete ${member.full_name}?`
    );

    if (!confirmed) {
        return;
    }

    deletingMemberId.value = member.id;
    deleteMemberError.value = '';
    deleteMemberSuccess.value = '';

    try {
        await api.delete(`/members/${member.id}`);

        deleteMemberSuccess.value = `${member.full_name} was deleted successfully.`;

        if (editingMemberId.value === member.id) {
            cancelEditingMember();
        }

        await loadMembers(memberCurrentPage.value);

        if (members.value.length === 0 && memberCurrentPage.value > 1) {
            await loadMembers(memberCurrentPage.value - 1);
        }
    } catch (error) {
        deleteMemberError.value =
            error.response?.data?.message
            ?? 'Unable to delete member. Please try again.';
    } finally {
        deletingMemberId.value = null;
    }
}

function monthName(month) {
    return new Date(2000, Number(month) - 1).toLocaleString('en-US', {
        month: 'long',
    });
}

function formatMoney(amount) {
    return `฿${Number(amount ?? 0).toFixed(2)}`;
}

function formatPaymentDate(paymentDate) {
    if (!paymentDate) return 'Date unavailable';

    return new Date(`${paymentDate}T00:00:00`).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

function paymentAllocationTotal(payment) {
    return (payment.monthly_dues ?? []).reduce(
        (total, due) => total + Number(due.allocated_amount ?? 0),
        0,
    );
}

async function loadMonthlyDues() {
    duesLoading.value = true;
    duesError.value = '';

    try {
        const endpoint = canManageMembers.value
            ? '/monthly-dues'
            : '/my/monthly-dues';
        const params = {};

        if (duesFilters.month) params.month = Number(duesFilters.month);
        if (duesFilters.year) params.year = Number(duesFilters.year);
        if (canManageMembers.value && duesFilters.search) {
            params.search = duesFilters.search;
        }

        const response = await api.get(endpoint, { params });
        monthlyDues.value = response.data.data;
    } catch (error) {
        duesError.value =
            error.response?.data?.message
            ?? 'Unable to load monthly dues. Please try again.';
    } finally {
        duesLoading.value = false;
    }
}

async function clearDuesFilters() {
    duesFilters.month = '';
    duesFilters.year = '';
    duesFilters.search = '';

    await loadMonthlyDues();
}

async function createMonthlyDue() {
    creatingDue.value = true;
    dueFormError.value = '';
    dueFormSuccess.value = '';

    try {
        await api.post('/monthly-dues', {
            member_profile_id: Number(dueForm.member_profile_id),
            month: dueForm.month,
            year: dueForm.year,
            required_amount: dueForm.required_amount,
        });

        dueFormSuccess.value = 'Monthly dues record created successfully.';

        dueForm.member_profile_id = '';
        await loadMonthlyDues();
    } catch (error) {
        dueFormError.value =
            Object.values(error.response?.data?.errors ?? {}).flat()[0]
            ?? error.response?.data?.message
            ?? 'Unable to create monthly dues. Please try again.';
    } finally {
        creatingDue.value = false;
    }
}

function outstandingAmount(due) {
    return Math.max(
        0,
        Number(due.required_amount ?? 0) - Number(due.allocated_total ?? 0),
    );
}

async function loadMemberUnpaidDues() {
    memberUnpaidDues.value = [];
    memberDuesError.value = '';
    paymentForm.monthly_dues_ids = [];

    if (!paymentForm.member_profile_id) return;

    memberDuesLoading.value = true;

    try {
        const response = await api.get('/monthly-dues', {
            params: {
                member_id: paymentForm.member_profile_id,
                status: 'unpaid',
            },
        });

        memberUnpaidDues.value = response.data.data;
    } catch (error) {
        memberDuesError.value =
            error.response?.data?.message
            ?? 'Unable to load this member’s unpaid dues.';
    } finally {
        memberDuesLoading.value = false;
    }
}

async function loadPayments() {
    paymentsLoading.value = true;
    paymentsError.value = '';

    try {
        const endpoint = canManageMembers.value
            ? '/payments'
            : '/my/payments';

        const response = await api.get(endpoint);
        payments.value = response.data.data;
    } catch (error) {
        paymentsError.value =
            error.response?.data?.message
            ?? 'Unable to load payment history.';
    } finally {
        paymentsLoading.value = false;
    }
}

async function createPayment() {
    creatingPayment.value = true;
    paymentFormError.value = '';
    paymentFormSuccess.value = '';

    try {
        await api.post('/payments', {
            member_profile_id: Number(paymentForm.member_profile_id),
            amount: paymentForm.amount,
            payment_date: paymentForm.payment_date,
            payment_method: paymentForm.payment_method,
            monthly_dues_ids: paymentForm.monthly_dues_ids.map(Number),
        });

        paymentFormSuccess.value = 'Payment recorded successfully.';

        paymentForm.amount = '';
        paymentForm.monthly_dues_ids = [];

        await Promise.all([
            loadMemberUnpaidDues(),
            loadPayments(),
            loadMonthlyDues(),
        ]);
    } catch (error) {
        paymentFormError.value =
            Object.values(error.response?.data?.errors ?? {}).flat()[0]
            ?? error.response?.data?.message
            ?? 'Unable to record payment. Please try again.';
    } finally {
        creatingPayment.value = false;
    }
}

onMounted(async () => {
    if (!sessionStorage.getItem('auth_token')) return;

    try {
        const response = await api.get('/user');
        user.value = response.data.data ?? response.data;

        if (canManageMembers.value) {
            await Promise.all([
                loadMembers(),
                loadPaymentMembers(),
            ]);
        }

        await Promise.all([
            loadMonthlyDues(),
            loadPayments(),
            loadDashboard(),
            loadAnnouncements(),
        ]);
    } catch {
        sessionStorage.removeItem('auth_token');
    }
});
</script>
