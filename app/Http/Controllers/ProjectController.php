<?php

namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Project;
use App\Http\Requests\StoreProjectRequest;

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
        return Inertia::render('Projects/Show', [
            'project' => $project
        ]);
        //return view('projects.project', compact('project'));
    }

    public function create(){
        return Inertia::render('Projects/Create');
    }

    public function store(StoreProjectRequest $request)
    {

        $data = $request->validated();
        Project::create($data);

        return redirect('/projects');
    }
}
