import { NavigationContainer } from "@react-navigation/native"
import RootNavigator from "./src/router/rootNavigator"
import { enableScreens } from 'react-native-screens';
enableScreens(false);


const App = () => {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>


  )
}

export default App;
