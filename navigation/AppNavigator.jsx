import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabNavigator from './BottomTabNavigator';
import DetalleMascotaScreen from '../screens/DetalleMascotaScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

    return (

        <Stack.Navigator>

            <Stack.Screen
                name="Principal"
                component={BottomTabNavigator}
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="Detalle"
                component={DetalleMascotaScreen}
                options={{
                    title: 'Detalle de la mascota',
                    headerStyle: {
                        backgroundColor: '#2563EB'
                    },
                    headerTintColor: '#FFF'
                }}
            />

        </Stack.Navigator>

    );

}
