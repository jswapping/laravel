<?php

namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::all();

        return Inertia::render('Projects/Index', [
            'projects' => $projects
        ]);

        // return view('projects.index', compact('projects'));
    }


    public function show($id)
    {
        $project = Project::findOrFail($id);
        return view('projects.project', compact('project'));
    }

}
