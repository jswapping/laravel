import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from '@/components/ui/card';

export default function Create() {
    const { data, setData, post, processing } = useForm({
        name: '',
        description: '',
        status: 'pending',
        start_date: '',
        end_date: '',
    });

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        post('/projects');
    }

    return (
        <div className="mx-auto max-w-2xl p-6">
            <Head title="Crear proyecto" />

            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">
                        Nuevo proyecto
                    </CardTitle>

                    <CardDescription>
                        Introduce los datos del proyecto.
                    </CardDescription>
                </CardHeader>

                <form onSubmit={submit}>
                    <CardContent className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                Nombre del proyecto
                            </label>

                            <input
                                type="text"
                                required
                                placeholder="Nombre del proyecto"
                                className="w-full rounded-md border bg-background p-2"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                Descripción
                            </label>

                            <textarea
                                rows={4}
                                placeholder="Describe el proyecto..."
                                className="w-full rounded-md border bg-background p-2"
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                Estado
                            </label>

                            <select
                                className="w-full rounded-md border bg-background p-2"
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                            >
                                <option value="pending">Pending</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Fecha de inicio
                                </label>

                                <input
                                    type="date"
                                    className="w-full rounded-md border bg-background p-2"
                                    value={data.start_date}
                                    onChange={(e) =>
                                        setData('start_date', e.target.value)
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Fecha de fin
                                </label>

                                <input
                                    type="date"
                                    className="w-full rounded-md border bg-background p-2"
                                    value={data.end_date}
                                    onChange={(e) =>
                                        setData('end_date', e.target.value)
                                    }
                                />
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="mt-6 justify-end gap-3">
                        <Button variant="outline" asChild>
                            <Link href="/projects">Cancelar</Link>
                        </Button>

                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creando...' : 'Crear proyecto'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}