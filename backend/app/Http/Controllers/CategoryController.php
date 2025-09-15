<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request -> validate([
        'name' => 'required|string|max:255',

        ]);
        $category = Categories::create($validated);

        return response()->json([
             'message'=>'Task Create Successfully',
            'data'=>$task->load('categories'),
        ],201);
    }
}
