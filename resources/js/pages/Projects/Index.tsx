import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Project {
    id: number;
    name: string;
    description: string;
}

interface ProjectProps{
    projects: Project[];
}

function Proyecto({id, name, description}:Project){
    return (
        <div className='p-2'>
            <Card>
                <CardHeader>
                    <CardTitle>{name}</CardTitle>
                </CardHeader>
                <CardContent>{description}</CardContent>
                <CardContent className='text-sm'>{id}</CardContent>
            </Card>
        </div>
    )
}

export default function Index({projects}:ProjectProps){
    return (
        <div>
            <title>Proyectos</title>
            <h1 className='font-bold text-3xl p-3'>Proyectos</h1>
            {projects.map((project) =>
                (
                    <Proyecto id={project.id} name={project.name} description={project.description}/>
                ))}
        </div>
    )
}