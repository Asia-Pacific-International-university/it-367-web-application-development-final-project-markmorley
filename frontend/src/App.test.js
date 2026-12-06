import { mount, flushPromises } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.vue';
import api from './api';

vi.mock('./api', () => ({
    default: {
        get: vi.fn(),
        post: vi.fn(),
        put: vi.fn(),
        delete: vi.fn(),
    },
}));

describe('Authentication', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        api.get.mockResolvedValue({ data: { data: [] } });
    });

    it('shows login only and directs new users to an administrator', async () => {
        const wrapper = mount(App);

        expect(wrapper.find('header').exists()).toBe(false);
        expect(wrapper.find('nav[aria-label="Main navigation"]').exists()).toBe(false);
        expect(wrapper.find('footer').exists()).toBe(false);

        expect(wrapper.get('h2').text()).toBe('Log in');
        expect(wrapper.find('input#email').exists()).toBe(true);
        expect(wrapper.find('input#password').exists()).toBe(true);
        expect(wrapper.text()).toContain('Contact an administrator if you need an account.');
        expect(wrapper.text()).not.toContain('Create a member account');
        expect(wrapper.find('input#name').exists()).toBe(false);
        expect(wrapper.find('input#password-confirmation').exists()).toBe(false);
    });

    it('stores the token and displays the user after successful login', async () => {
        api.post.mockResolvedValue({
            data: {
                token: 'test-token',
                user: {
                    id: 1,
                    name: 'Test Member',
                    email: 'member@example.com',
                    role: 'member',
                },
            },
        });

        const wrapper = mount(App);

        await wrapper.get('input#email').setValue('member@example.com');
        await wrapper.get('input#password').setValue('password123');
        await wrapper.get('form').trigger('submit');
        await flushPromises();

        expect(api.post).toHaveBeenCalledWith('/login', {
            email: 'member@example.com',
            password: 'password123',
        });
        expect(sessionStorage.getItem('auth_token')).toBe('test-token');
        expect(wrapper.text()).toContain('Welcome back, Test Member!');
        expect(wrapper.text()).toContain('Signed in as');
        expect(wrapper.get('header').text()).toContain('Member');
        expect(wrapper.get('nav[aria-label="Main navigation"]').exists()).toBe(true);
        expect(wrapper.get('footer').text()).toContain('Filipino Club');

        const navigation = wrapper.get('nav').text();

        expect(navigation).toContain('Dashboard');
        expect(navigation).toContain('Announcements');
        expect(navigation).toContain('Monthly Dues');
        expect(navigation).toContain('Payments');

        expect(navigation).not.toContain('Members');
        expect(navigation).not.toContain('Create Dues');
        expect(navigation).not.toContain('Record Payment');
    });
});

describe('Payment history', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        sessionStorage.setItem('auth_token', 'test-token');
        api.get.mockResolvedValue({ data: { data: [] } });
    });

    it('loads only the member payment history', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Test Member',
                            email: 'member@example.com',
                            role: 'member',
                        },
                    },
                };
            }

            if (endpoint === '/my/payments') {
                return {
                    data: {
                        data: [{
                            id: 10,
                            amount: '30.00',
                            payment_date: '2026-11-29',
                            payment_method: 'cash',
                            monthly_dues: [],
                            donation: null,
                        }],
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/my/payments');
        expect(wrapper.text()).toContain('My Payment History');
        expect(wrapper.text()).toContain('Payment #10');
        expect(wrapper.text()).not.toContain('Record a Payment');
    });

    it('shows payment records and the payment form to a treasurer', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 2,
                            name: 'Test Treasurer',
                            email: 'treasurer@example.com',
                            role: 'treasurer',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'Test Member',
                            student_id: 'STU001',
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/payments');
        expect(wrapper.text()).toContain('Payment Records');
        expect(wrapper.text()).toContain('Record a Payment');
        expect(wrapper.find('#payment-member').exists()).toBe(true);
        expect(wrapper.find('#payment-student-id').exists()).toBe(false);
    });

    it('submits a payment with the expected API fields', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 2,
                            name: 'Test Treasurer',
                            email: 'treasurer@example.com',
                            role: 'treasurer',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'Test Member',
                            student_id: 'STU001',
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            if (endpoint === '/monthly-dues') {
                return {
                    data: {
                        data: [{
                            id: 20,
                            month: 11,
                            year: 2026,
                            required_amount: '30.00',
                            allocated_total: '0.00',
                        }],
                    },
                };
            }

            return { data: { data: [] } };
        });

        api.post.mockResolvedValue({ data: { data: { id: 50 } } });

        const wrapper = mount(App);
        await flushPromises();

        await wrapper.get('#payment-member').setValue('5');
        await flushPromises();

        expect(wrapper.text()).toContain('Selected member:');
        expect(wrapper.text()).toContain('Test Member');

        await wrapper.get('#payment-amount').setValue('30');
        await wrapper.get('#payment-method').setValue('cash');
        await wrapper.get('input[type="checkbox"]').setValue(true);

        wrapper.get('#payment-form-heading').element.closest('section')
            .querySelector('form')
            .dispatchEvent(new Event('submit', { bubbles: true }));

        await flushPromises();

        expect(api.post).toHaveBeenCalledWith('/payments', {
            member_profile_id: 5,
            amount: 30,
            payment_date: expect.any(String),
            payment_method: 'cash',
            monthly_dues_ids: [20],
        });

        expect(wrapper.text()).toContain('Payment recorded successfully.');
    });
});

describe('Member management', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        sessionStorage.setItem('auth_token', 'test-token');
    });

    it('loads the member list for an admin', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'Michael Santos',
                            student_id: 'APIU-2026-001',
                        }],
                        meta: {
                            current_page: 1,
                            last_page: 1,
                        },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/members', {
            params: {
                search: undefined,
                page: 1,
            },
        });
        expect(wrapper.text()).toContain('Michael Santos');
        expect(wrapper.text()).toContain('APIU-2026-001');
    });

    it('searches members by name or student ID', async () => {
        api.get.mockImplementation(async (endpoint, config) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'Michael Santos',
                            student_id: 'APIU-2026-001',
                        }],
                        meta: {
                            current_page: config.params.page,
                            last_page: 2,
                        },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        const searchForm = wrapper.findAll('form').find((form) =>
            form.find('input[aria-label="Search members by name or Student ID"]').exists()
        );

        await searchForm.get('input[aria-label="Search members by name or Student ID"]')
            .setValue('Michael');

        await searchForm.trigger('submit');
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/members', {
            params: {
                search: 'Michael',
                page: 1,
            },
        });
        expect(wrapper.text()).toContain('Michael Santos');
    });

    it('loads the next member page', async () => {
        api.get.mockImplementation(async (endpoint, config) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                const page = config.params.page;

                return {
                    data: {
                        data: [{
                            id: page,
                            full_name: `Member ${page}`,
                            student_id: `STU00${page}`,
                        }],
                        meta: {
                            current_page: page,
                            last_page: 2,
                        },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(wrapper.text()).toContain('Member 1');

        const nextButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Next');
        expect(nextButton).toBeDefined();
        await nextButton.trigger('click');
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/members', {
            params: {
                search: undefined,
                page: 2,
            },
        });
        expect(wrapper.text()).toContain('Member 2');
    });

    it('includes members from later pages in the payment dropdown', async () => {
        api.get.mockImplementation(async (endpoint, config) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 2,
                            name: 'Test Treasurer',
                            email: 'treasurer@example.com',
                            role: 'treasurer',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                const page = config?.params?.page ?? 1;

                if (page === 2) {
                    return {
                        data: {
                            data: [{
                                id: 9,
                                full_name: 'Another Member',
                                student_id: 'STU009',
                            }],
                            meta: {
                                current_page: 2,
                                last_page: 2,
                            },
                        },
                    };
                }

                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'First Page Member',
                            student_id: 'STU005',
                        }],
                        meta: {
                            current_page: 1,
                            last_page: 2,
                        },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        const paymentDropdown = wrapper.get('#payment-member');

        expect(paymentDropdown.text()).toContain('First Page Member — STU005');
        expect(paymentDropdown.text()).toContain('Another Member — STU009');

        await paymentDropdown.setValue('9');
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/monthly-dues', {
            params: {
                member_id: '9',
                status: 'unpaid',
            },
        });
    });
});

describe('Member creation', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        sessionStorage.setItem('auth_token', 'test-token');

        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });
    });

    it('allows an admin to create a member with the expected API fields', async () => {
        api.post.mockResolvedValue({ data: { data: { id: 10 } } });

        const wrapper = mount(App);
        await flushPromises();

        expect(wrapper.find('#new-member-name').exists()).toBe(true);

        await wrapper.get('#new-member-name').setValue('John Santos');
        await wrapper.get('#new-member-student-id').setValue('APIU-2026-010');
        await wrapper.get('#new-member-email').setValue('john@example.com');
        await wrapper.get('#new-member-phone').setValue('0812345678');
        await wrapper.get('#new-member-password').setValue('password123');
        await wrapper.get('#new-member-password-confirmation').setValue('password123');

        const memberForm = wrapper.findAll('form').find((form) =>
            form.find('#new-member-name').exists()
        );

        await memberForm.trigger('submit');
        await flushPromises();

        expect(api.post).toHaveBeenCalledWith('/members', {
            full_name: 'John Santos',
            student_id: 'APIU-2026-010',
            email: 'john@example.com',
            phone: '0812345678',
            password: 'password123',
            password_confirmation: 'password123',
        });

        expect(wrapper.text()).toContain('Member created successfully.');
    });

    it('displays API validation errors when member creation fails', async () => {
        api.post.mockRejectedValue({
            response: {
                data: {
                    errors: {
                        email: ['The email has already been taken.'],
                    },
                },
            },
        });

        const wrapper = mount(App);
        await flushPromises();

        await wrapper.get('#new-member-name').setValue('John Santos');
        await wrapper.get('#new-member-student-id').setValue('APIU-2026-010');
        await wrapper.get('#new-member-email').setValue('john@example.com');
        await wrapper.get('#new-member-password').setValue('password123');
        await wrapper.get('#new-member-password-confirmation').setValue('password123');

        const memberForm = wrapper.findAll('form').find((form) =>
            form.find('#new-member-name').exists()
        );

        await memberForm.trigger('submit');
        await flushPromises();

        expect(wrapper.text()).toContain('The email has already been taken.');
    });

    it('does not show the Add Member form to a regular member', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 3,
                            name: 'Regular Member',
                            email: 'member@example.com',
                            role: 'member',
                        },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(wrapper.find('#new-member-name').exists()).toBe(false);
    });
});

describe('Member editing', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        sessionStorage.setItem('auth_token', 'test-token');

        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'Michael Santos',
                            student_id: 'APIU-2026-001',
                            phone: '0812345678',
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });
    });

    it('opens the edit form with the existing member information', async () => {
        const wrapper = mount(App);
        await flushPromises();

        const editButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Edit');

        expect(editButton).toBeDefined();

        await editButton.trigger('click');

        expect(wrapper.get('#edit-name-5').element.value).toBe('Michael Santos');
        expect(wrapper.get('#edit-student-id-5').element.value).toBe('APIU-2026-001');
        expect(wrapper.get('#edit-phone-5').element.value).toBe('0812345678');
    });

    it('updates a member with the expected API fields', async () => {
        api.put.mockResolvedValue({ data: { data: { id: 5 } } });

        const wrapper = mount(App);
        await flushPromises();

        const editButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Edit');

        await editButton.trigger('click');

        await wrapper.get('#edit-name-5').setValue('Michael Updated');
        await wrapper.get('#edit-student-id-5').setValue('APIU-2026-099');
        await wrapper.get('#edit-phone-5').setValue('0899999999');

        const editForm = wrapper.findAll('form').find((form) =>
            form.find('#edit-name-5').exists()
        );

        await editForm.trigger('submit');
        await flushPromises();

        expect(api.put).toHaveBeenCalledWith('/members/5', {
            full_name: 'Michael Updated',
            student_id: 'APIU-2026-099',
            phone: '0899999999',
        });

        expect(wrapper.text()).toContain('Member updated successfully.');
    });

    it('displays validation errors when updating a member fails', async () => {
        api.put.mockRejectedValue({
            response: {
                data: {
                    errors: {
                        student_id: ['The student ID has already been taken.'],
                    },
                },
            },
        });

        const wrapper = mount(App);
        await flushPromises();

        const editButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Edit');

        await editButton.trigger('click');

        await wrapper.get('#edit-name-5').setValue('Michael Updated');
        await wrapper.get('#edit-student-id-5').setValue('DUPLICATE-ID');

        const editForm = wrapper.findAll('form').find((form) =>
            form.find('#edit-name-5').exists()
        );

        await editForm.trigger('submit');
        await flushPromises();

        expect(wrapper.text()).toContain('The student ID has already been taken.');
    });

    it('closes the edit form when cancelled', async () => {
        const wrapper = mount(App);
        await flushPromises();

        const editButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Edit');

        await editButton.trigger('click');

        expect(wrapper.find('#edit-name-5').exists()).toBe(true);

        const cancelButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Cancel');

        await cancelButton.trigger('click');

        expect(wrapper.find('#edit-name-5').exists()).toBe(false);
    });
});

describe('Member deletion', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        sessionStorage.setItem('auth_token', 'test-token');

        vi.stubGlobal('confirm', vi.fn(() => true));

        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'Michael Santos',
                            student_id: 'APIU-2026-001',
                            phone: '0812345678',
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });
    });

    it('deletes a member after confirmation', async () => {
        api.delete.mockResolvedValue({ data: null });

        const wrapper = mount(App);
        await flushPromises();

        const deleteButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Delete');

        expect(deleteButton).toBeDefined();

        await deleteButton.trigger('click');
        await flushPromises();

        expect(window.confirm).toHaveBeenCalledWith(
            'Are you sure you want to delete Michael Santos?'
        );
        expect(api.delete).toHaveBeenCalledWith('/members/5');
        expect(wrapper.text()).toContain('Michael Santos was deleted successfully.');
    });

    it('does not delete a member when confirmation is cancelled', async () => {
        vi.stubGlobal('confirm', vi.fn(() => false));

        const wrapper = mount(App);
        await flushPromises();

        const deleteButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Delete');

        await deleteButton.trigger('click');
        await flushPromises();

        expect(window.confirm).toHaveBeenCalled();
        expect(api.delete).not.toHaveBeenCalled();
    });

    it('displays an error when the API cannot delete a member', async () => {
        api.delete.mockRejectedValue({
            response: {
                data: {
                    message: 'You are not authorized to delete this member.',
                },
            },
        });

        const wrapper = mount(App);
        await flushPromises();

        const deleteButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Delete');

        await deleteButton.trigger('click');
        await flushPromises();

        expect(api.delete).toHaveBeenCalledWith('/members/5');
        expect(wrapper.text()).toContain(
            'You are not authorized to delete this member.'
        );
    });

    it('does not show the Delete button to a treasurer', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 2,
                            name: 'Treasurer User',
                            email: 'treasurer@example.com',
                            role: 'treasurer',
                        },
                    },
                };
            }

            if (endpoint === '/members') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            full_name: 'Michael Santos',
                            student_id: 'APIU-2026-001',
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        const deleteButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Delete');

        expect(deleteButton).toBeUndefined();
        expect(wrapper.text()).toContain('Edit');
    });
});

describe('Dashboard summary', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        sessionStorage.setItem('auth_token', 'test-token');
    });

    it('loads and displays club-wide dashboard figures for an admin', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/dashboard') {
                return {
                    data: {
                        members_count: 12,
                        dues_collected: '1500.00',
                        outstanding_dues: '300.00',
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/dashboard');
        expect(wrapper.text()).toContain('12');
        expect(wrapper.text()).toContain('฿1,500.00');
        expect(wrapper.text()).toContain('฿300.00');
        expect(wrapper.text()).toContain('Active member profiles');
    });

    it('loads and displays only the dashboard figures returned for a member', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 2,
                            name: 'Test Member',
                            email: 'member@example.com',
                            role: 'member',
                        },
                    },
                };
            }

            if (endpoint === '/dashboard') {
                return {
                    data: {
                        members_count: 1,
                        dues_collected: '30.00',
                        outstanding_dues: '0.00',
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/dashboard');
        expect(wrapper.text()).toContain('1');
        expect(wrapper.text()).toContain('฿30.00');
        expect(wrapper.text()).toContain('฿0.00');
    });
});

describe('Announcements', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        sessionStorage.setItem('auth_token', 'test-token');
    });

    it('loads and displays published announcements for a member', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 2,
                            name: 'Test Member',
                            email: 'member@example.com',
                            role: 'member',
                        },
                    },
                };
            }

            if (endpoint === '/announcements') {
                return {
                    data: {
                        data: [{
                            id: 1,
                            title: 'Club Meeting',
                            message: 'Our next meeting is on Friday.',
                            published_at: '2026-11-28T10:00:00+07:00',
                            is_draft: false,
                            author: { name: 'Admin User' },
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(api.get).toHaveBeenCalledWith('/announcements', {
            params: { page: 1 },
        });
        expect(wrapper.text()).toContain('Club Meeting');
        expect(wrapper.text()).toContain('Our next meeting is on Friday.');
        expect(wrapper.find('#announcement-title').exists()).toBe(false);
        expect(wrapper.text()).not.toContain('Edit Announcement');
    });

    it('shows announcement management controls to an admin', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/announcements') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            title: 'Draft Notice',
                            message: 'This is a draft.',
                            published_at: null,
                            is_draft: true,
                            author: { name: 'Admin User' },
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(wrapper.find('#announcement-title').exists()).toBe(true);
        expect(wrapper.find('#announcement-message').exists()).toBe(true);
        expect(wrapper.text()).toContain('Draft Notice');
        expect(wrapper.text()).toContain('Draft');
        expect(wrapper.text()).toContain('Edit');
        expect(wrapper.text()).toContain('Delete');
    });

    it('allows an admin to create an announcement', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            return {
                data: {
                    data: [],
                    meta: { current_page: 1, last_page: 1 },
                },
            };
        });

        api.post.mockResolvedValue({
            data: {
                data: {
                    id: 10,
                    title: 'New Club Event',
                    message: 'Join us this Friday.',
                },
            },
        });

        const wrapper = mount(App);
        await flushPromises();

        await wrapper.get('#announcement-title').setValue('New Club Event');
        await wrapper.get('#announcement-message').setValue('Join us this Friday.');

        await wrapper.get('#announcement-title')
            .element.form
            .requestSubmit();

        await flushPromises();

        expect(api.post).toHaveBeenCalledWith('/announcements', {
            title: 'New Club Event',
            message: 'Join us this Friday.',
            published_at: null,
        });

        expect(wrapper.text()).toContain('Announcement created successfully.');
    });

    it('allows an admin to edit an announcement', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/announcements') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            title: 'Old Announcement',
                            message: 'Old message.',
                            published_at: null,
                            is_draft: true,
                            author: { name: 'Admin User' },
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });

        api.put.mockResolvedValue({
            data: {
                data: {
                    id: 5,
                    title: 'Updated Announcement',
                    message: 'Updated message.',
                },
            },
        });

        const wrapper = mount(App);
        await flushPromises();

        const editButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Edit');

        expect(editButton).toBeDefined();

        await editButton.trigger('click');

        expect(wrapper.find('#announcement-title').element.value)
            .toBe('Old Announcement');

        await wrapper.get('#announcement-title').setValue('Updated Announcement');
        await wrapper.get('#announcement-message').setValue('Updated message.');

        await wrapper.get('#announcement-title')
            .element.form
            .requestSubmit();

        await flushPromises();

        expect(api.put).toHaveBeenCalledWith('/announcements/5', {
            title: 'Updated Announcement',
            message: 'Updated message.',
            published_at: null,
        });

        expect(wrapper.text()).toContain('Announcement updated successfully.');
    });

    it('allows an admin to delete an announcement after confirmation', async () => {
        vi.stubGlobal('confirm', vi.fn(() => true));

        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/announcements') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            title: 'Announcement to Delete',
                            message: 'This announcement will be deleted.',
                            published_at: null,
                            is_draft: true,
                            author: { name: 'Admin User' },
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });

        api.delete.mockResolvedValue({ data: null });

        const wrapper = mount(App);
        await flushPromises();

        const deleteButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Delete');

        expect(deleteButton).toBeDefined();

        await deleteButton.trigger('click');
        await flushPromises();

        expect(window.confirm).toHaveBeenCalledWith(
            'Are you sure you want to delete "Announcement to Delete"?',
        );
        expect(api.delete).toHaveBeenCalledWith('/announcements/5');
    });

    it('does not delete an announcement when confirmation is cancelled', async () => {
        vi.stubGlobal('confirm', vi.fn(() => false));

        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 1,
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                };
            }

            if (endpoint === '/announcements') {
                return {
                    data: {
                        data: [{
                            id: 5,
                            title: 'Keep This Announcement',
                            message: 'This should remain.',
                            published_at: null,
                            is_draft: true,
                            author: { name: 'Admin User' },
                        }],
                        meta: { current_page: 1, last_page: 1 },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        const deleteButton = wrapper.findAll('button')
            .find((button) => button.text() === 'Delete');

        await deleteButton.trigger('click');
        await flushPromises();

        expect(window.confirm).toHaveBeenCalled();
        expect(api.delete).not.toHaveBeenCalled();
        expect(wrapper.text()).toContain('Keep This Announcement');
    });

    it('displays an error when announcements cannot be loaded', async () => {
        api.get.mockImplementation(async (endpoint) => {
            if (endpoint === '/user') {
                return {
                    data: {
                        data: {
                            id: 2,
                            name: 'Test Member',
                            email: 'member@example.com',
                            role: 'member',
                        },
                    },
                };
            }

            if (endpoint === '/announcements') {
                throw {
                    response: {
                        data: {
                            message: 'Unable to retrieve announcements.',
                        },
                    },
                };
            }

            return { data: { data: [] } };
        });

        const wrapper = mount(App);
        await flushPromises();

        expect(wrapper.text()).toContain(
            'Unable to retrieve announcements.',
        );
    });
});
