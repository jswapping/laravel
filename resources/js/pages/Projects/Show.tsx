import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Project {
    id: number;
    name: string;
    description: string;
    status: string;
    startDate : string;
    endDate: string;
    createdAt: string;
    updatedAt: string;
}

interface ProjectProps{
    project: Project;
}

function ProyectoInfo({id, name, description, status, startDate, endDate, createdAt, updatedAt}:Project){
    return (
        <div className='p-2'>
            <Card>
                <CardHeader>
                    <CardTitle>{name}</CardTitle>
                </CardHeader>
                <CardContent>{description}</CardContent>
                <CardContent>{status}</CardContent>
                <CardContent>{startDate}</CardContent>
                <CardContent>{endDate}</CardContent>
                <CardContent>{createdAt}</CardContent>
                <CardContent>{updatedAt}</CardContent>
                <CardContent className='text-sm'>{id}</CardContent>
            </Card>
        </div>
    )
}

export default function Show({project}:ProjectProps){
    return (
        <div>
            <title>Proyectos</title>
            <h1 className='font-bold text-3xl p-3'>Proyectos</h1>
            <ProyectoInfo id={project.id} name={project.name} description={project.description} status={project.status} startDate={project.endDate} endDate={project.endDate} createdAt={project.createdAt} updatedAt={project.updatedAt}/>
            <Button className='m-2' onClick={() => window.open(`/projects`)}>Go back</Button>
        </div>
    )
}