import React from 'react';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Users from "../screens/Users";
import { USER } from '../utils/routes';


const Stack = createNativeStackNavigator();

const RootNavigator: React.FC = () => {

    return (
        <Stack.Navigator>
            <Stack.Screen name={USER} component={Users} />
        </Stack.Navigator>
    );
};

export default RootNavigator;












