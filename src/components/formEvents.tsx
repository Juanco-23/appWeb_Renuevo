'use client';

import { useState } from 'react';
import { createEventForm } from '@dataconnect/generated';
import { getDataConnectInstance } from '@/src/lib/conexion';

export default function FormCreateEvents({ onEventCreated }: { onEventCreated: () => void }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setimageUrl] = useState('');
    const [eventDate, seteventDate] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    async function sendFormEvent(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setMessage('');


        if (!name.trim() || !imageUrl.trim() || !eventDate) {
            setMessage('Por favor, complete todos los campos requeridos.');
            return;
         }
        
         try{

            setLoading(true);
            const dataConnect = getDataConnectInstance();
            await createEventForm(dataConnect,{
                idEvent: crypto.randomUUID(),
                name: name.trim(),
                imageUrl: imageUrl.trim(),
                description: description.trim(),
                eventDate: new Date(`${eventDate}:00-05:00`).toISOString(),
            });

            setMessage('Evento creado exitosamente.');
            setName('');
            setDescription('');
            setimageUrl('');
            seteventDate('');
            onEventCreated();

         }catch (error: any) {
            console.error(error?.message ?? error);
            setMessage('Error al crear el evento. Por favor, inténtelo de nuevo.');
         }finally {
            setLoading(false);
         }
        }
         return(
            <form onSubmit = {sendFormEvent}>
                <h2>Crear Evento</h2>
                 <input placeholder="Nombre del evento" value={name} onChange={(e) => setName(e.target.value)} required />
                 <input placeholder="URL de la imagen" value={imageUrl} onChange={(e) => setimageUrl(e.target.value)} required />
                    <textarea placeholder="Descripción del evento" value={description} onChange={(e) => setDescription(e.target.value)} />
                <input type="datetime-local" value={eventDate} onChange={(e) => seteventDate(e.target.value)} required />
                <button type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear Evento'}</button>
                {message && <p>{message}</p>}
            </form>
         );
    }

