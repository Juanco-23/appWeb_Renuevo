'use client';

import {useEffect, useState} from 'react';
import {listEventsInOrder} from '@dataconnect/generated';
import {ListEventsInOrderData} from '@dataconnect/generated';
import {getDataConnectInstance} from '@/src/lib/conexion';

type Event = ListEventsInOrderData['events'][number];

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleString('es-CO', {
        dateStyle: 'full',
        timeStyle: 'short',
        timeZone: 'America/Bogota',
    });
}


export default function ListEvents({version= 0}: {version?:number}){

    const [events, setEvents] = useState<Event[]>([]);
    const [Loading, setLoading] = useState<boolean>(true);
    const [error, setError] =  useState<string | null>(null);

    useEffect(() => {
        async function fetchEvents(){

            try {
                const dataConnect = getDataConnectInstance();
                const {data} = await listEventsInOrder(dataConnect);
                console.log('Data received:', data.events);
            

            // Muestra solo eventos de las últimas 24 h en adelante
            const limit = Date.now() - 24 * 60 * 60 * 1000;

            setEvents(data.events.filter(event => new Date(event.eventDate).getTime() >= limit));
        } catch (e: any) {
    console.error('Mensaje:', e?.message);
    console.error('Código:', e?.code);
    console.error('Completo:', JSON.stringify(e, Object.getOwnPropertyNames(e ?? {})));
    setError('Error fetching events');
} finally {
            setLoading(false);
        } 
    }
    fetchEvents();
}, [version]);

    if (Loading) { return <div>Cargando eventos...</div>; }
    if (error) { return <div>{error}</div>; }
    if (events.length === 0) { return <div>No hay eventos recientes.</div>; }
    
    
    return (
        <ul>
            {events.map((event) => (
                <li key={event.idEvent} className="mb-4 p-4 border rounded shadow hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                    <h2 className="text-xl font-bold">{event.name}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{formatDate(event.eventDate)}</p>
                    {event.description && <p className="mt-2 text-gray-700 dark:text-gray-300">{event.description}</p>}
                </li>
            ))}
        </ul>
    );
}