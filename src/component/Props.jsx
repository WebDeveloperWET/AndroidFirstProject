import { View, Text } from 'react-native'
import React from 'react'
import Child from './Child'

const Props = () => {
    let name = 'Sabir Pathan';
  return (
    <View style = {{width: '95%', height: 400, margin: 40, justifyContent:'center', alignItems: 'center',backgroundColor: 'rgba(108, 166, 175, 0.93)', borderRadius: 10}}>
      <Text style= {{bottom: 115, color: '#07092c', fontSize: 33,fontWeight: 'bold', textDecorationLine: 'underline',
         backgroundColor:'#a9eed7',borderRadius: 10,padding: 10}}>-:Props:-</Text>
      <Text style= {{color: '#fff', fontSize: 12,fontWeight: 'small', textAlign: 'start', bottom: 110, padding:1}}>write something unique - move on .....</Text>
      <Child data={name}/>
    </View>
  )
}

export default Props