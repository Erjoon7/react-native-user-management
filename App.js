import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import UsersListScreen from './screens/UsersListScreen';
import UserDetailsScreen from './screens/UserDetailsScreen';
import AddUserScreen from './screens/AddUserScreen';
import { UsersProvider } from './context/UsersContext';

export default function App() {
  const Stack = createNativeStackNavigator();
  return (
    <UsersProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Users" component={UsersListScreen} />
          <Stack.Screen name="UserDetails" component={UserDetailsScreen} options={{ title: 'User Details' }} />
          <Stack.Screen name="AddUser" component={AddUserScreen} options={{ title: 'Add User' }} />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </UsersProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
