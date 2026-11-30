import React from 'react';
import { Provider, useSelector } from 'react-redux';
import store from './src/store';
import CounterExample from './src/screens/example/counterExample';
import TodoExample from './src/screens/example/todoExample';
import EcommerceExample from './src/screens/example/ecommerceExample';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/router/rootNavigator';
import DrawerNavigator from './src/router/drawerNavigator';

const App: React.FC= () => {
  return (
    <Provider store={store}>
      {/* <CounterExample /> */}
      {/* <TodoExample/> */}
      {/* <EcommerceExample/> */}
      <NavigationContainer>
      <RootNavigator/>
      </NavigationContainer>
    </Provider>
  );
};

export default App;
