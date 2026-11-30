import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Notes from '../screens/notes';
import CreateNote from '../screens/notes/createNote';
import APPCOLORS from '../theme/colors';
import { DRAWERROUTES } from '../utils/routes';
import { Text } from 'react-native';
import DrawerIcon from '../components/router/drawerIcon';
import Settings from '../screens/settings';
import Help from '../screens/help';


const DrawerNavigator: React.FC = () => {
  const Drawer = createDrawerNavigator();
  return (
    <Drawer.Navigator
    screenOptions={({route})=>({
    headerTintColor:APPCOLORS.BLACK,
      headerStyle:{
        backgroundColor:APPCOLORS.PRIMARY
      },
      drawerActiveTintColor:"#5d5a5aff",
        drawerLabelStyle: {
        color: APPCOLORS.BLACK,
        fontSize:18
      },
      drawerItemStyle:{
        borderRadius:10
      },
      drawerIcon:({color,size,focused})=><DrawerIcon name={route.name}/>
    })}
    >
      <Drawer.Screen  name={DRAWERROUTES.NOTES} component={Notes} />
      <Drawer.Screen name={DRAWERROUTES.CREATENEW} component={CreateNote} />
      <Drawer.Screen name={DRAWERROUTES.SETTINGS} component={Settings} />
      <Drawer.Screen name={DRAWERROUTES.HELP} component={Help} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
