<?php

namespace App\Http\Controllers\API;

use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;


class AuthController extends Controller
{
    // Registration API

    public function register(Request $request) {
        $data = $validator = Validator::make($request->only(['name', 'email', 'password']), [
            'name'        => 'required|string|max:255',
            'email' => 'required|string|email|unique:users',
            'password'    => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()
            ], 400);
        }

        $user = User::create([
        'name'     => $data->validated()['name'],
        'email'    => $data->validated()['email'],
        'password' => Hash::make($data->validated()['password']),   // <-- important
    ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user,
            'token' => $token
        ], 201);
    }


    // Login API
    public function login(Request $request)
    {
        $validator = Validator::make($request->only(['email', 'password']), [
            'email'    => 'required|string|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors(),
            ], 400);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Invalid Login Credentials',
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login Successfull',
            'user'    => $user,
            'token'   => $token,
        ], 200);
    }

    // Logout API

    public function logout (Request $request) {
        // Revoke the token that was used to authenticate the request

        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'message' => 'Logged out successfully' 
        ]);
    }

}
