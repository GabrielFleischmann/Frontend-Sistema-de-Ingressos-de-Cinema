import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';
import { Picker } from '@react-native-picker/picker';

type Props = DrawerScreenProps<DrawerParamList, 'CreateFilme'>;

const CreateFilmeScreen = ({ navigation }: Props) => {

  const [titulo, setTitulo] = useState('');
  const [sinopse, setSinopse] = useState('');
  const [duracao, setDuracao] = useState(''); 
  const [genero, setGenero] = useState(''); 
  const [saving, setSaving] = useState(false);

  const [generos, setGeneros] = useState<any[]>([]);
  const [loadingGeneros, setLoadingGeneros] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setTitulo('');
      setSinopse('');
      setDuracao('');
      setGenero('');
    }, [])
  );

  useEffect(() => {
      const fetchGeneros = async () => {
        try {
          const res = await fetch('http://localhost:8000/generos/');
          const data = await res.json();
          setGeneros(data);
        } catch (err) {
          console.log("Erro ao buscar gêneros:", err);
        } finally {
          setLoadingGeneros(false);
        }
      };
  
      fetchGeneros();
    }, []);
  

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch('http://localhost:8000/filmes/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, sinopse, duracao, genero }),
    });
    navigation.navigate('Filmes');  
    setSaving(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Filme</Text>
      <Text style={styles.label}>Título</Text>
      <TextInput
        value={titulo}
        onChangeText={setTitulo}
        style={styles.input}
      />
      <Text style={styles.label}>Sinopse</Text>
      <TextInput
        value={sinopse}
        onChangeText={setSinopse}
        style={[styles.input, { height: 100 }]}
      />
      <Text style={styles.label}>Duração</Text>
      <TextInput
        value={duracao}
        onChangeText={setDuracao}
        keyboardType = 'numeric'
        style={styles.input}
      />
      <Text style={styles.label}>Gênero</Text>
      <Picker
        selectedValue={genero}
        onValueChange={setGenero}
        style={styles.input}
        >
        {generos.map(genero => (
            <Picker.Item key={genero.id} label={genero.nome} value={String(genero.id)} />
        ))}
      </Picker>
      {saving
        ? <ActivityIndicator size="large" color="#4B7BE5" />
        : <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Filmes')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: '#fff' 
  },
  title: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginBottom: 12, 
    alignSelf: 'center' },
  label: { 
    fontWeight: '600', 
    marginTop: 12, 
    marginBottom: 4 
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
});

export default CreateFilmeScreen;