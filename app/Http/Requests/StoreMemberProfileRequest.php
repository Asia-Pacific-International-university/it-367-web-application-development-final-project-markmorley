<?php

namespace App\Http\Requests;

use App\Models\MemberProfile;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class StoreMemberProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return Gate::allows('create', MemberProfile::class);
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:255'],
            'student_id' => [
                'required',
                'string',
                'max:255',
                'unique:member_profiles,student_id',
            ],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users', 'email'),
            ],
            'phone' => ['nullable', 'string', 'max:30'],
            'password' => [
                'required',
                'confirmed',
                Password::min(8),
            ],
        ];
    }
}
