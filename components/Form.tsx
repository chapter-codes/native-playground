import React from 'react'
import { TextInput, View } from 'react-native'

export default function Form() {
  return (
    <View style={{borderColor:'#1cc1c'}}>
        <TextInput placeholder='Username' />
        <TextInput />
    </View>
  )
}
