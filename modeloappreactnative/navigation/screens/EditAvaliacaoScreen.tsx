import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';
import { Picker } from '@react-native-picker/picker';

type Props = DrawerScreenProps<DrawerParamList, 'EditAvaliacao'>;

const EditAvaliacaoScreen = ({ route, navigation }: Props) => {
  const { avaliacao } = route.params;
  const [nota, setNota] = useState(String(avaliacao.nota));
  const [descricao, setDescricao] = useState(avaliacao.descricao);
  const [filme, setFilme] = useState(String(avaliacao.filme)); 
  const [cliente, setCliente] = useState(String(avaliacao.cliente)); 
  const [saving, setSaving] = useState(false);

  const [filmes, setFilmes] = useState<any[]>([]);
  const [loadingFilmes, setLoadingFilmes] = useState(true);

  const [clientes, setClientes] = useState<any[]>([]);
  const [loadingClientes, setLoadingClientes] = useState(true);

  useEffect(() => {
    setNota(String(avaliacao.nota));
    setDescricao(avaliacao.descricao);
    setFilme(String(avaliacao.filme));
    setCliente(String(avaliacao.cliente));
  }, [avaliacao]);  

  useEffect(() => {
        const fetchFilmes = async () => {
          try {
            const res = await fetch('http://localhost:8000/filmes/');
            const data = await res.json();
            setFilmes(data);
            if (data.length > 0) {
              setFilme(String(data[0].id));
            }
          } catch (err) {
            console.log("Erro ao buscar filmes:", err);
          } finally {
            setLoadingFilmes(false);
          }
        };
    
        fetchFilmes();
      }, []);
  
      useEffect(() => {
        const fetchClientes = async () => {
          try {
            const res = await fetch('http://localhost:8000/clientes/');
            const data = await res.json();
            setClientes(data);
            if (data.length > 0) {
              setCliente(String(data[0].id));
            }
          } catch (err) {
            console.log("Erro ao buscar clientes:", err);
          } finally {
            setLoadingClientes(false);
          }
        };
    
        fetchClientes();
      }, []);
  

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(
      `http://localhost:8000/avaliacoes/${avaliacao.id}/`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nota: parseInt(nota), descricao, filme: parseInt(filme), cliente: parseInt(cliente) }),
      }
    );
    navigation.navigate('Avaliacoes');        
    setSaving(false);  
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nota (0 a 10)</Text>
      <TextInput
        value={nota}
        onChangeText={setNota}
        keyboardType = 'numeric'
        style={styles.input}
      />
      <Text style={styles.label}>Descrição: </Text>
      <TextInput
        value={descricao}
        onChangeText={setDescricao}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>Filme:</Text>
      <Picker
        selectedValue={filme}
        onValueChange={setFilme}
        style={styles.input}
        >
        {filmes.map(filme => (
            <Picker.Item key={filme.id} label={filme.titulo} value={String(filme.id)} />
        ))}
      </Picker>
      <Text style={styles.label}>Cliente</Text>
      <Picker
        selectedValue={cliente}
        onValueChange={setCliente}
        style={styles.input}
        >
        {clientes.map(cliente => (
            <Picker.Item key={cliente.id} label={cliente.nome} value={String(cliente.id)} />
        ))}
      </Picker>
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Avaliacoes')} />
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
});

export default EditAvaliacaoScreen;