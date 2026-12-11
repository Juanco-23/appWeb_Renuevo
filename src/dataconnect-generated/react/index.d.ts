import { CreateEventDefaultData, CreateEventData, CreateEventVariables, UpdateEventData, UpdateEventVariables, DeleteEventData, DeleteEventVariables, CreateEventFormData, CreateEventFormVariables, GetEventData, GetEventVariables, ListEventsInOrderData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateEventDefault(options?: useDataConnectMutationOptions<CreateEventDefaultData, FirebaseError, void>): UseDataConnectMutationResult<CreateEventDefaultData, undefined>;
export function useCreateEventDefault(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEventDefaultData, FirebaseError, void>): UseDataConnectMutationResult<CreateEventDefaultData, undefined>;

export function useCreateEvent(options?: useDataConnectMutationOptions<CreateEventData, FirebaseError, CreateEventVariables>): UseDataConnectMutationResult<CreateEventData, CreateEventVariables>;
export function useCreateEvent(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEventData, FirebaseError, CreateEventVariables>): UseDataConnectMutationResult<CreateEventData, CreateEventVariables>;

export function useUpdateEvent(options?: useDataConnectMutationOptions<UpdateEventData, FirebaseError, UpdateEventVariables>): UseDataConnectMutationResult<UpdateEventData, UpdateEventVariables>;
export function useUpdateEvent(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateEventData, FirebaseError, UpdateEventVariables>): UseDataConnectMutationResult<UpdateEventData, UpdateEventVariables>;

export function useDeleteEvent(options?: useDataConnectMutationOptions<DeleteEventData, FirebaseError, DeleteEventVariables>): UseDataConnectMutationResult<DeleteEventData, DeleteEventVariables>;
export function useDeleteEvent(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteEventData, FirebaseError, DeleteEventVariables>): UseDataConnectMutationResult<DeleteEventData, DeleteEventVariables>;

export function useCreateEventForm(options?: useDataConnectMutationOptions<CreateEventFormData, FirebaseError, CreateEventFormVariables>): UseDataConnectMutationResult<CreateEventFormData, CreateEventFormVariables>;
export function useCreateEventForm(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEventFormData, FirebaseError, CreateEventFormVariables>): UseDataConnectMutationResult<CreateEventFormData, CreateEventFormVariables>;

export function useGetEvent(vars: GetEventVariables, options?: useDataConnectQueryOptions<GetEventData>): UseDataConnectQueryResult<GetEventData, GetEventVariables>;
export function useGetEvent(dc: DataConnect, vars: GetEventVariables, options?: useDataConnectQueryOptions<GetEventData>): UseDataConnectQueryResult<GetEventData, GetEventVariables>;

export function useListEventsInOrder(options?: useDataConnectQueryOptions<ListEventsInOrderData>): UseDataConnectQueryResult<ListEventsInOrderData, undefined>;
export function useListEventsInOrder(dc: DataConnect, options?: useDataConnectQueryOptions<ListEventsInOrderData>): UseDataConnectQueryResult<ListEventsInOrderData, undefined>;
