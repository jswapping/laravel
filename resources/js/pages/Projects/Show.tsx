import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Project {
    id: number;
    name: string;
    description: string | null;
    status: string;
    start_date: string | null;
    end_date: string | null;
    created_at: string;
    updated_at: string;
}

interface ProjectProps{
    project: Project;
}

function ProyectoInfo({id, name, description, status, start_date, end_date, created_at, updated_at}:Project){
    return (
        <div className='p-2'>
            <Card>
                <CardHeader>
                    <CardTitle className='text-xl'>{name}</CardTitle>
                </CardHeader>
                <CardContent><b>Descripcion:</b> {description ?? "Sin definir"}</CardContent>
                <CardContent><b>Estado:</b> {status ?? "Sin definir"}</CardContent>
                <CardContent><b>Fecha de inicio:</b> {start_date ?? "Sin definir"}</CardContent>
                <CardContent><b>Fecha de fin:</b> {end_date ?? "Sin definir"}</CardContent>
                <CardContent><b>Creado:</b> {created_at ?? "Sin definir"}</CardContent>
                <CardContent><b>Actualizado:</b> {updated_at ?? "Sin definir"}</CardContent>
                <CardContent className='text-sm'><b>Id: </b>{id}</CardContent>
            </Card>
        </div>
    )
}

export default function Show({project}:ProjectProps){
    console.log(project);

    return (
        <div>
            <title>Proyectos</title>
            <h1 className='font-bold text-3xl p-3'>Proyectos</h1>
            <ProyectoInfo id={project.id} name={project.name} description={project.description} status={project.status} start_date={project.start_date} end_date={project.end_date} created_at={project.created_at} updated_at={project.updated_at}/>
            <Button className='m-2' onClick={() => window.open(`/projects`)}>Go back</Button>
        </div>
    )
}