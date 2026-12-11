'use client';
 
import {useState} from 'react';
import ListaEvents from '@/src/components/listaEvents';
import FormCreateEvents from './formEvents';

export default function EventsPage() {
    const [version, setVersion] = useState(0);

    return (
        <>
        < FormCreateEvents onEventCreated= {() => setVersion(prev => prev + 1)} />
        <ListaEvents key={version} />
  </>
    )
}