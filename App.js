import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EditItemScreen from './screens/EditItemScreen';

import HomeScreen from './screens/HomeScreen';
import ItemsScreen from './screens/ItemsScreen';
import DetailScreen from './screens/DetailScreen';
import AddItemScreen from './screens/AddItemScreen';

const Stack = createNativeStackNavigator();

export default function App() {

  const [tasks, setTasks] = useState([]);

  return (
    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Task Manager"
          component={HomeScreen}
        />

        <Stack.Screen name="Mis Tareas">
          {(props) => (
            <ItemsScreen
              {...props}
              tasks={tasks}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: 'Detalles de la Tarea' }}
        />
         <Stack.Screen
         name="Editar Item"
         component={EditItemScreen}
        />
        
        <Stack.Screen name="Nueva Tarea">
          {(props) => (
            <AddItemScreen
              {...props}
              tasks={tasks}
              setTasks={setTasks}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>

    </NavigationContainer>
  );
}