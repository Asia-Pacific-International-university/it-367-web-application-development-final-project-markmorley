import { mount, flushPromises } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.vue';
import api from './api';

vi.mock('./api', () => ({
    default: {
        get: vi.fn(),
        post: vi.fn(),
    },
}));

describe('Authentication', () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.clearAllMocks();
        api.get.mockResolvedValue({ data: { data: [] } });
    });

    it('shows the login form and allows switching to registration', async () => {
        const wrapper = mount(App);

        expect(wrapper.get('h2').text()).toBe('Log in');
        expect(wrapper.find('input#email').exists()).toBe(true);
        expect(wrapper.find('input#password').exists()).toBe(true);

        await wrapper.get('button.underline').trigger('click');

        expect(wrapper.get('h2').text()).toBe('Create a member account');
        expect(wrapper.find('input#name').exists()).toBe(true);
        expect(wrapper.find('input#password-confirmation').exists()).toBe(true);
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
        expect(wrapper.text()).toContain('Welcome, Test Member');
        expect(wrapper.text()).toContain('Role: member');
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
        expect(wrapper.find('#payment-student-id').exists()).toBe(true);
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

        await wrapper.get('#payment-student-id').setValue('STU001');
        await flushPromises();

        expect(wrapper.text()).toContain('Verified member: Test Member');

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
