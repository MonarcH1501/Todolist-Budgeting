<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Task::all();
    }

    public function store(Request $request)
    {
        $validated = $request ->validate([
            'name' => 'required|string|max:255',
            'description'   => 'nullable|string',
            'category_id'   => 'nullable|exists:categories,id',
            'priority'      => 'required|in:low,medium,high',
            'status'        => 'required|in:pending,in_progress,completed,overdue',
            'due_date'      => 'nullable|date',
            'reminder_at'   => 'nullable|date',
            'estimated_cost'=> 'nullable|numeric|min:0',
            'actual_cost'   => 'nullable|numeric|min:0',
        ]);
         
        $task = Task::create($validated);

        return response()->json([
            'message'=>'Task Create Successfully',
            'data'=>$task->load('categories'),
        ],201);
    }


    public function show(task $task)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(task $task)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, task $task)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(task $task)
    {
        //
    }
}
