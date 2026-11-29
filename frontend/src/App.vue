<template>
    <main class="min-h-screen bg-gray-100 p-6 text-gray-900 sm:p-8">
        <div class="mx-auto max-w-6xl">
            <header class="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p class="text-sm font-semibold uppercase tracking-wide text-blue-700">
                        Filipino Club
                    </p>
                    <h1 class="mt-2 text-3xl font-bold">Dues Tracker</h1>
                    <p class="mt-2 text-gray-600">
                        Manage members, dues, and payment records.
                    </p>
                </div>

                <button
                    v-if="user"
                    class="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-medium"
                    type="button"
                    @click="logout"
                >
                    Log out
                </button>
            </header>

            <section
                v-if="!user"
                class="max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
                <h2 class="text-xl font-semibold">
                    {{ isRegistering ? 'Create a member account' : 'Log in' }}
                </h2>
                <p class="mt-2 text-sm text-gray-600">
                    New accounts are registered with the member role.
                </p>

                <form class="mt-6 space-y-4" @submit.prevent="submitAuth">
                    <div v-if="isRegistering">
                        <label class="mb-1 block text-sm font-medium" for="name">Name</label>
                        <input
                            id="name"
                            v-model.trim="form.name"
                            autocomplete="name"
                            required
                            class="w-full rounded border border-gray-300 px-3 py-2"
                        >
                    </div>

                    <div>
                        <label class="mb-1 block text-sm font-medium" for="email">Email</label>
                        <input
                            id="email"
                            v-model.trim="form.email"
                            type="email"
                            autocomplete="email"
                            required
                            class="w-full rounded border border-gray-300 px-3 py-2"
                        >
                    </div>

                    <div>
                        <label class="mb-1 block text-sm font-medium" for="password">
                            Password
                        </label>
                        <input
                            id="password"
                            v-model="form.password"
                            type="password"
                            :autocomplete="isRegistering ? 'new-password' : 'current-password'"
                            required
                            minlength="8"
                            class="w-full rounded border border-gray-300 px-3 py-2"
                        >
                    </div>

                    <div v-if="isRegistering">
                        <label class="mb-1 block text-sm font-medium" for="password-confirmation">
                            Confirm password
                        </label>
                        <input
                            id="password-confirmation"
                            v-model="form.password_confirmation"
                            type="password"
                            autocomplete="new-password"
                            required
                            minlength="8"
                            class="w-full rounded border border-gray-300 px-3 py-2"
                        >
                    </div>

                    <p v-if="errorMessage" role="alert" class="text-sm text-red-700">
                        {{ errorMessage }}
                    </p>

                    <button
                        type="submit"
                        :disabled="loading"
                        class="w-full rounded bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-60"
                    >
                        {{ loading ? 'Please wait…' : (isRegistering ? 'Register' : 'Log in') }}
                    </button>
                </form>

                <button
                    class="mt-4 text-sm font-medium text-blue-700 underline"
                    type="button"
                    @click="toggleAuthMode"
                >
                    {{ isRegistering ? 'Already have an account? Log in' : 'Create a member account' }}
                </button>
            </section>

            <template v-else>
                <section class="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 class="text-xl font-semibold">Welcome, {{ user.name }}</h2>
                    <p class="mt-2 text-gray-600">{{ user.email }}</p>
                    <p class="mt-1 text-sm text-gray-500">Role: {{ user.role }}</p>
                </section>

                <section
                    v-if="canManageMembers"
                    class="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    aria-labelledby="members-heading"
                >
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 id="members-heading" class="text-xl font-semibold">Members</h2>
                            <p class="mt-1 text-sm text-gray-600">Member profiles in the club.</p>
                        </div>
                        <button
                            type="button"
                            class="rounded border border-gray-300 bg-white px-3 py-2 text-sm font-medium"
                            :disabled="membersLoading"
                            @click="loadMembers"
                        >
                            {{ membersLoading ? 'Loading…' : 'Refresh members' }}
                        </button>
                    </div>

                    <p v-if="membersLoading" class="mt-4 text-sm text-gray-600" role="status">
                        Loading members…
                    </p>
                    <p v-else-if="membersError" class="mt-4 text-sm text-red-700" role="alert">
                        {{ membersError }}
                    </p>
                    <p v-else-if="members.length === 0" class="mt-4 text-sm text-gray-600">
                        No member profiles found.
                    </p>
                    <ul v-else class="mt-4 divide-y divide-gray-200">
                        <li
                            v-for="member in members"
                            :key="member.id"
                            class="flex flex-wrap justify-between gap-2 py-3"
                        >
                            <div>
                                <p class="font-medium">{{ member.full_name }}</p>
                                <p class="text-sm text-gray-600">Student ID: {{ member.student_id }}</p>
                            </div>
                            <p v-if="member.phone" class="text-sm text-gray-600">
                                {{ member.phone }}
                            </p>
                        </li>
                    </ul>
                </section>

                <section
                    v-if="user.role === 'treasurer'"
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

                <section aria-label="Dashboard summary" class="grid gap-4 sm:grid-cols-3">
                    <article
                        v-for="item in summaryItems"
                        :key="item.label"
                        class="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
                    >
                        <h2 class="text-sm font-medium text-gray-600">{{ item.label }}</h2>
                        <p class="mt-3 text-2xl font-bold">{{ item.value }}</p>
                        <p class="mt-1 text-sm text-gray-500">{{ item.note }}</p>
                    </article>
                </section>

                <section class="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 class="text-xl font-semibold">Recent payments</h2>
                    <p class="mt-3 text-gray-600">
                        Payment history will appear here once the dashboard data is connected.
                    </p>
                </section>
            </template>
        </div>
    </main>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import api from './api';

const user = ref(null);
const members = ref([]);
const monthlyDues = ref([]);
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

const isRegistering = ref(false);
const loading = ref(false);
const membersLoading = ref(false);
const duesLoading = ref(false);
const errorMessage = ref('');
const membersError = ref('');
const duesError = ref('');
const canManageMembers = computed(() =>
    ['admin', 'treasurer'].includes(user.value?.role),
);

const form = reactive({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
});

const summaryItems = [
    { label: 'Members', value: '—', note: 'Dashboard data not connected yet' },
    { label: 'Dues collected', value: '—', note: 'Dashboard data not connected yet' },
    { label: 'Outstanding dues', value: '—', note: 'Dashboard data not connected yet' },
];

function clearForm() {
    form.name = '';
    form.email = '';
    form.password = '';
    form.password_confirmation = '';
    errorMessage.value = '';
}

function toggleAuthMode() {
    isRegistering.value = !isRegistering.value;
    clearForm();
}

async function submitAuth() {
    loading.value = true;
    errorMessage.value = '';

    try {
        const endpoint = isRegistering.value ? '/register' : '/login';
        const payload = isRegistering.value
            ? { ...form }
            : { email: form.email, password: form.password };

        const response = await api.post(endpoint, payload);
        sessionStorage.setItem('auth_token', response.data.token);
        user.value = response.data.user;
        if (canManageMembers.value) await loadMembers();
        await loadMonthlyDues();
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
    isRegistering.value = false;
    clearForm();
}

async function loadMembers() {
    membersLoading.value = true;
    membersError.value = '';

    try {
        const response = await api.get('/members');
        members.value = response.data.data;
    } catch (error) {
        membersError.value =
            error.response?.data?.message ?? 'Unable to load member profiles. Please try again.';
    } finally {
        membersLoading.value = false;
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

async function loadMonthlyDues() {
    duesLoading.value = true;
    duesError.value = '';

    try {
        const endpoint = canManageMembers.value
            ? '/monthly-dues'
            : '/my/monthly-dues';

        const response = await api.get(endpoint);
        monthlyDues.value = response.data.data;
    } catch (error) {
        duesError.value =
            error.response?.data?.message
            ?? 'Unable to load monthly dues. Please try again.';
    } finally {
        duesLoading.value = false;
    }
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

onMounted(async () => {
    if (!sessionStorage.getItem('auth_token')) return;

    try {
        const response = await api.get('/user');
        user.value = response.data.data ?? response.data;
        if (canManageMembers.value) await loadMembers();
        await loadMonthlyDues();
    } catch {
        sessionStorage.removeItem('auth_token');
    }
});
</script>
