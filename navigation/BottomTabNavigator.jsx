import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import MascotasScreen from '../screens/MascotasScreen';
import RegistroMascotaScreen from '../screens/RegistroMascotaScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {

    return (

        <Tab.Navigator

            screenOptions={({ route }) => ({

                headerShown: false,

                tabBarActiveTintColor: '#2563EB',

                tabBarInactiveTintColor: 'gray',

                tabBarStyle: {
                    height: 65,
                    paddingBottom: 8,
                    paddingTop: 5
                },

                tabBarIcon: ({ color, size }) => {

                    let iconName;

                    if (route.name === 'Inicio') {

                        iconName = 'home';

                    } else if (route.name === 'Mascotas') {

                        iconName = 'paw';

                    } else if (route.name === 'Reportar') {

                        iconName = 'plus-circle';

                    }

                    return (
                        <MaterialCommunityIcons
                            name={iconName}
                            size={size}
                            color={color}
                        />
                    );

                }

            })}

        >

            <Tab.Screen
                name="Inicio"
                component={HomeScreen}
            />

            <Tab.Screen
                name="Mascotas"
                component={MascotasScreen}
            />

            <Tab.Screen
                name="Reportar"
                component={RegistroMascotaScreen}
            />

        </Tab.Navigator>

    );

}
