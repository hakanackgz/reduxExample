import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/auth/login';
import { useSelector } from 'react-redux';
import DrawerNavigator from './drawerNavigator';
import { AUTHROUTES, NOTESROUTES } from '../utils/routes';
import UpdateNote from '../screens/notes/updateNote';
import APPCOLORS from '../theme/colors';
const RootNavigator: React.FC = () => {
  const Stack = createNativeStackNavigator();
  const { isLogin } = useSelector(state => state.auth);
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: APPCOLORS.BLACK,
        headerStyle: {
          backgroundColor: APPCOLORS.PRIMARY,
        },
        headerBackTitle: 'Back',
      }}
    >
      {isLogin ? (
        <Stack.Group>
          <Stack.Screen
            options={{
              headerShown: false,
            }}
            name={'Drawer'}
            component={DrawerNavigator}
          />
          <Stack.Screen name={NOTESROUTES.UPDATENOTE} component={UpdateNote} />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen name={AUTHROUTES.LOGIN} component={Login} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
