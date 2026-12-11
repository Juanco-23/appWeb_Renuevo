import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateEventData {
  event_insert: Event_Key;
}

export interface CreateEventDefaultData {
  evento1: Event_Key;
  evento2: Event_Key;
  evento3: Event_Key;
  evento4: Event_Key;
  evento5: Event_Key;
  evento6: Event_Key;
}

export interface CreateEventFormData {
  event_insert: Event_Key;
}

export interface CreateEventFormVariables {
  idEvent: string;
  name: string;
  imageUrl: string;
  description: string;
  eventDate: TimestampString;
}

export interface CreateEventVariables {
  idEvent: string;
  name: string;
  imageUrl: string;
  description: string;
  eventDate: TimestampString;
}

export interface DeleteEventData {
  event_delete?: Event_Key | null;
}

export interface DeleteEventVariables {
  idEvent: string;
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

export interface ListEventsInOrderData {
  events: ({
    idEvent: string;
    name: string;
    imageUrl: string;
    description?: string | null;
    eventDate: TimestampString;
  } & Event_Key)[];
}

export interface UpdateEventData {
  event_update?: Event_Key | null;
}

export interface UpdateEventVariables {
  idEvent: string;
  name?: string | null;
  imageUrl?: string | null;
  description?: string | null;
  eventDate: TimestampString;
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

interface CreateEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  operationName: string;
}
export const createEventRef: CreateEventRef;

export function createEvent(vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;
export function createEvent(dc: DataConnect, vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface UpdateEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEventVariables): MutationRef<UpdateEventData, UpdateEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateEventVariables): MutationRef<UpdateEventData, UpdateEventVariables>;
  operationName: string;
}
export const updateEventRef: UpdateEventRef;

export function updateEvent(vars: UpdateEventVariables): MutationPromise<UpdateEventData, UpdateEventVariables>;
export function updateEvent(dc: DataConnect, vars: UpdateEventVariables): MutationPromise<UpdateEventData, UpdateEventVariables>;

interface DeleteEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteEventVariables): MutationRef<DeleteEventData, DeleteEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteEventVariables): MutationRef<DeleteEventData, DeleteEventVariables>;
  operationName: string;
}
export const deleteEventRef: DeleteEventRef;

export function deleteEvent(vars: DeleteEventVariables): MutationPromise<DeleteEventData, DeleteEventVariables>;
export function deleteEvent(dc: DataConnect, vars: DeleteEventVariables): MutationPromise<DeleteEventData, DeleteEventVariables>;

interface CreateEventFormRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEventFormVariables): MutationRef<CreateEventFormData, CreateEventFormVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEventFormVariables): MutationRef<CreateEventFormData, CreateEventFormVariables>;
  operationName: string;
}
export const createEventFormRef: CreateEventFormRef;

export function createEventForm(vars: CreateEventFormVariables): MutationPromise<CreateEventFormData, CreateEventFormVariables>;
export function createEventForm(dc: DataConnect, vars: CreateEventFormVariables): MutationPromise<CreateEventFormData, CreateEventFormVariables>;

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

interface ListEventsInOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEventsInOrderData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListEventsInOrderData, undefined>;
  operationName: string;
}
export const listEventsInOrderRef: ListEventsInOrderRef;

export function listEventsInOrder(options?: ExecuteQueryOptions): QueryPromise<ListEventsInOrderData, undefined>;
export function listEventsInOrder(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListEventsInOrderData, undefined>;

