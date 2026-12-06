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
                <section class="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 class="text-xl font-semibold">Welcome, {{ user.name }}</h2>
                    <p class="mt-2 text-gray-600">{{ user.email }}</p>
                    <p class="mt-1 text-sm text-gray-500">Role: {{ user.role }}</p>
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
import { onMounted, reactive, ref } from 'vue';
import api from './api';

const user = ref(null);
const loading = ref(false);
const showPassword = ref(false);
const errorMessage = ref('');

const form = reactive({
    email: '',
    password: '',
});

const summaryItems = [
    { label: 'Members', value: '—', note: 'Dashboard data not connected yet' },
    { label: 'Dues collected', value: '—', note: 'Dashboard data not connected yet' },
    { label: 'Outstanding dues', value: '—', note: 'Dashboard data not connected yet' },
];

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
    clearForm();
}

onMounted(async () => {
    if (!sessionStorage.getItem('auth_token')) return;

    try {
        const response = await api.get('/user');
        user.value = response.data.data ?? response.data;
    } catch {
        sessionStorage.removeItem('auth_token');
    }
});
</script>
