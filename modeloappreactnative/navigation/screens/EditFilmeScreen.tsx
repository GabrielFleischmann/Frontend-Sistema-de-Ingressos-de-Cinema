import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';
import { Ionicons } from '@expo/vector-icons';

type Props = DrawerScreenProps<DrawerParamList, 'EditFilme'>;

const EditFilmeScreen = ({ route, navigation }: Props) => {
  const { filme } = route.params;
  const [titulo, setTitulo] = useState(filme.titulo);
  const [sinopse, setSinopse] = useState(filme.sinopse);
  const [duracao, setDuracao] = useState(filme.duracao); 
  const [generos_selecionados, setGenerosSelecionados] = useState<number[]>([]); 
  const [saving, setSaving] = useState(false);

  const [generos, setGeneros] = useState<any[]>([]);
  const [loadingGeneros, setLoadingGeneros] = useState(true);

  useEffect(() => {
    setTitulo(filme.titulo);
    setSinopse(filme.sinopse);
    setDuracao(filme.duracao);
  }, [filme]);  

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
    const res = await fetch(
      `http://localhost:8000/filmes/${filme.id}/`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, sinopse, duracao, genero: generos_selecionados }),
      }
    );
    navigation.navigate('Filmes');        
    setSaving(false);  
  };

  return (
    <View style={styles.container}>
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
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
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
  label: { 
    fontWeight: 'bold', 
    marginTop: 12, 
    marginBottom: 4 },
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

export default EditFilmeScreen;