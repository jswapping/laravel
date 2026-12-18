import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface MiniTarjetaProps{
    titulo: string;
    texto: string;
}

interface TarjetaTareasProps{
    titulo: string;
    tareas: string[];
}

export default function MiniTarjeta({titulo, texto}: MiniTarjetaProps){
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>{titulo}</CardTitle>
                </CardHeader>
                <CardContent>{texto}</CardContent>
            </Card>
        </div>
    )
}

export function TarjetaTareas({titulo, tareas}:TarjetaTareasProps){
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-medium">{titulo}</CardTitle>
                <Badge className="bg-green-100 text-green-800">
                    Total: {tareas.length}
                </Badge>
            </CardHeader>   
            <div className={cn("p-2")}>
                <Card className="p-4 m-2">{tareas[0]}</Card>
                <Card className="p-4 m-2">{tareas[1]}</Card>
                <Card className="p-4 m-2">{tareas[2]}</Card>
            </div>
        </Card>
    )
}