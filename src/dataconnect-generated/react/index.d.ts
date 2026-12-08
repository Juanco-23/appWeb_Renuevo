import { CreateEventDefaultData, GetEventData, GetEventVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateEventDefault(options?: useDataConnectMutationOptions<CreateEventDefaultData, FirebaseError, void>): UseDataConnectMutationResult<CreateEventDefaultData, undefined>;
export function useCreateEventDefault(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEventDefaultData, FirebaseError, void>): UseDataConnectMutationResult<CreateEventDefaultData, undefined>;

export function useGetEvent(vars: GetEventVariables, options?: useDataConnectQueryOptions<GetEventData>): UseDataConnectQueryResult<GetEventData, GetEventVariables>;
export function useGetEvent(dc: DataConnect, vars: GetEventVariables, options?: useDataConnectQueryOptions<GetEventData>): UseDataConnectQueryResult<GetEventData, GetEventVariables>;
