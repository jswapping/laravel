import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import Bienvenida from './bienvenida';
import MiniTarjeta, { TarjetaTareas } from './tarjeta';


export default function Dashboard() {

    return (
        <>
            <Bienvenida nombre="Jose" destacado={true} tamano="large"/>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/*Dividimos en 2 si es movil y en 4 si es pc.*/}
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    <MiniTarjeta titulo='Total proyectos' texto='12'/>
                    <MiniTarjeta titulo='Tareas Pendientes' texto='8'/>
                    <MiniTarjeta titulo='Completadas' texto='12'/>
                    <MiniTarjeta titulo='Miembros' texto='8'/>
                </div>
                <div className='grid md:grid-cols-2 gap-4'>
                    <TarjetaTareas titulo='Proyectos recientes' tareas={['Scraper Python','Web Laravel','Bot de ventas']}/>
                    <TarjetaTareas titulo='Tareas urgentes' tareas={['Tender la ropa','Terminar deberes','Hacer Ejercicio']}/>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};