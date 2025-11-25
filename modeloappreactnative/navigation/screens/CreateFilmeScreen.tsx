import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerParamList } from '../DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'CreateFilme'>;

const CreateFilmeScreen = ({ navigation }: Props) => {

  const [titulo, setTitulo] = useState('');
  const [sinopse, setSinopse] = useState('');
  const [duracao, setDuracao] = useState(''); 
  const [generos_selecionados, setGenerosSelecionados] = useState<number[]>([]);
  const [saving, setSaving] = useState(false);

  const [generos, setGeneros] = useState<any[]>([]);
  const [loadingGeneros, setLoadingGeneros] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setTitulo('');
      setSinopse('');
      setDuracao('');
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
  
  const toggleGenero = (id: number) => {
    setGenerosSelecionados(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch('http://localhost:8000/filmes/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, sinopse, duracao, genero: generos_selecionados }),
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
      <Text style={styles.label}>Gêneros</Text>
      <ScrollView style={styles.generosContainer}>
        {loadingGeneros ? (
          <ActivityIndicator size='large' color='#4B7BE5' />
        ) : (
          generos.map(gen => (
            <TouchableOpacity 
              key={gen.id}
              style={styles.checkboxRow}
              onPress={() => toggleGenero(gen.id)}
            >
              <Ionicons 
                name={generos_selecionados.includes(gen.id) ? 'checkbox' : 'checkbox-outline'} 
                size={24} 
                color={generos_selecionados.includes(gen.id) ? '#4B7BE5' : '#ccc'} 
              />
              <Text style={styles.checkboxLabel}>{gen.nome}</Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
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
  generosContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    height: 150,
    marginBottom: 12,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  checkboxLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
});

export default CreateFilmeScreen;