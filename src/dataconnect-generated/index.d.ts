import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateEventDefaultData {
  event_insert: Event_Key;
}

export interface Event_Key {
  idEvent: string;
  __typename?: 'Event_Key';
}

export interface GetEventData {
  event?: {
    idEvent: string;
    name: string;
    imageUrl: string;
    description?: string | null;
    eventDate: TimestampString;
  } & Event_Key;
}

export interface GetEventVariables {
  idEvent: string;
}

interface CreateEventDefaultRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateEventDefaultData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateEventDefaultData, undefined>;
  operationName: string;
}
export const createEventDefaultRef: CreateEventDefaultRef;

export function createEventDefault(): MutationPromise<CreateEventDefaultData, undefined>;
export function createEventDefault(dc: DataConnect): MutationPromise<CreateEventDefaultData, undefined>;

interface GetEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEventVariables): QueryRef<GetEventData, GetEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetEventVariables): QueryRef<GetEventData, GetEventVariables>;
  operationName: string;
}
export const getEventRef: GetEventRef;

export function getEvent(vars: GetEventVariables, options?: ExecuteQueryOptions): QueryPromise<GetEventData, GetEventVariables>;
export function getEvent(dc: DataConnect, vars: GetEventVariables, options?: ExecuteQueryOptions): QueryPromise<GetEventData, GetEventVariables>;

