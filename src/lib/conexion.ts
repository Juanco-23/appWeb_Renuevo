import {initializeApp, getApps} from 'firebase/app';
import {getDataConnect, connectDataConnectEmulator} from 'firebase/data-connect';
import {connectorConfig} from '@dataconnect/generated';
 
let emulatorConnected = false;

export function getDataConnectInstance() {

    // 1. Crear la app de Firebase
    if (!getApps().length) {
        initializeApp({projectId : 'appwebrenuevo'});
    }

    // 2. Obtener la conexión a SQL Connect
    const dataConnect = getDataConnect(connectorConfig);

    // 3. Conectar con el emulador si no se ha hecho ya
    if (!emulatorConnected) {
        connectDataConnectEmulator(dataConnect, '127.0.0.1', 9399);
        emulatorConnected = true;
    }

    return dataConnect;
}