import React from 'react';
import { View, Text } from 'react-native';
// import { TextInput } from 'react-native';


import Props from './src/component/Props';
// import UseStateHook from './src/component/UseStateHooks';
// import FirstComponent from './src/component/FirstComponent';
// import JSX from './src/component/JSX';

const App = () => {
  return (
    <View style={{flex:1, justifyContent: 'center', alignItems: 'center'}}>
      {/* <Text style={{fontSize: 20,fontWeight: 'bold', }}>Sabir Pathan</Text>
      <Text style={{fontSize: 30,fontFamily: 'Arial'}}>Sabir Pathan</Text>
      <Text style={{fontSize: 40,fontFamily: 'Arial'}}>Sabir Pathan</Text>
      <Text style={{fontSize: 50,fontFamily: 'Arial'}}>Sabir Pathan</Text>
      <FirstComponent />
      <FirstComponent />
      <FirstComponent />
      <JSX /> */}
      {/* <UseStateHook /> */}
      <Props />

    </View>
  );
};

export default App;