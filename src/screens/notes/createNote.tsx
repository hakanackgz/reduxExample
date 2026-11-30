import React, { useState } from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import CustomInput from '../../components/ui/customInput';
import CustomButton from '../../components/ui/customButton';
import APPCOLORS from '../../theme/colors';
import { useDispatch } from 'react-redux';
import { addNewNote } from '../../store/actions/notesActions';

type Props = RouteType<'createNote'>;

const CreateNote: React.FC<Props> = ({ navigation, route }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const dispatch=useDispatch()
  const hadleAddNote=()=>{
    const form={
        id:Date.now(),
        title,
        description
    }
    dispatch(addNewNote(form))
    setDescription("")
    setTitle("")
  }
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <CustomInput
        onChangeText={(text)=>setTitle(text)}
         value={title} 
         label="Title" 
         placeholder="Enter title" 
         />
        <CustomInput
        onChangeText={(text)=>setDescription(text)}
          value={description}
          label="Description"
          placeholder="Enter description"
        />
        <CustomButton onPress={hadleAddNote} title="Add Note" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APPCOLORS.WHITE,
  },
});

export default CreateNote;
