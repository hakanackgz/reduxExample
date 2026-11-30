import React, { useState } from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import CustomInput from '../../components/ui/customInput';
import CustomButton from '../../components/ui/customButton';
import APPCOLORS from '../../theme/colors';
import { useDispatch } from 'react-redux';
import { addNewNote, updateNote } from '../../store/actions/notesActions';

type Props = RouteType<'UpdateNote'>;

const UpdateNote: React.FC<Props> = ({ route }) => {
    const note=route.params.note
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);
  const dispatch=useDispatch()
  const hadleUpdateNote=()=>{
    const form={
        id:Date.now(),
        title,
        description
    }
    dispatch(updateNote(form))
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
        <CustomButton onPress={hadleUpdateNote} title="Update Note" />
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

export default UpdateNote;
