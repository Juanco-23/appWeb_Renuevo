# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateEventDefault, useCreateEvent, useUpdateEvent, useDeleteEvent, useCreateEventForm, useGetEvent, useListEventsInOrder } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateEventDefault();

const { data, isPending, isSuccess, isError, error } = useCreateEvent(createEventVars);

const { data, isPending, isSuccess, isError, error } = useUpdateEvent(updateEventVars);

const { data, isPending, isSuccess, isError, error } = useDeleteEvent(deleteEventVars);

const { data, isPending, isSuccess, isError, error } = useCreateEventForm(createEventFormVars);

const { data, isPending, isSuccess, isError, error } = useGetEvent(getEventVars);

const { data, isPending, isSuccess, isError, error } = useListEventsInOrder();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createEventDefault, createEvent, updateEvent, deleteEvent, createEventForm, getEvent, listEventsInOrder } from '@dataconnect/generated';


// Operation CreateEventDefault: 
const { data } = await CreateEventDefault(dataConnect);

// Operation createEvent:  For variables, look at type CreateEventVars in ../index.d.ts
const { data } = await CreateEvent(dataConnect, createEventVars);

// Operation updateEvent:  For variables, look at type UpdateEventVars in ../index.d.ts
const { data } = await UpdateEvent(dataConnect, updateEventVars);

// Operation deleteEvent:  For variables, look at type DeleteEventVars in ../index.d.ts
const { data } = await DeleteEvent(dataConnect, deleteEventVars);

// Operation createEventForm:  For variables, look at type CreateEventFormVars in ../index.d.ts
const { data } = await CreateEventForm(dataConnect, createEventFormVars);

// Operation GetEvent:  For variables, look at type GetEventVars in ../index.d.ts
const { data } = await GetEvent(dataConnect, getEventVars);

// Operation listEventsInOrder: 
const { data } = await ListEventsInOrder(dataConnect);


```