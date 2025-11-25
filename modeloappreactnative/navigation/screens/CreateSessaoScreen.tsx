import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';
import { Picker } from '@react-native-picker/picker';

type Props = DrawerScreenProps<DrawerParamList, 'CreateSessao'>;

const CreateSessaoScreen = ({ navigation }: Props) => {

  const [horario_de_inicio, setHorarioDeInicio] = useState('');
  const [tipo_de_exibicao, setTipoDeExibicao] = useState('');
  const [sala, setSala] = useState(''); 
  const [filme, setFilme] = useState(''); 
  const [saving, setSaving] = useState(false);

  const [salas, setSalas] = useState<any[]>([]);
  const [loadingSalas, setLoadingSalas] = useState(true);
  
  const [filmes, setFilmes] = useState<any[]>([]);
  const [loadingFilmes, setLoadingFilmes] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setHorarioDeInicio('');
      setTipoDeExibicao('');
    }, [])
  );

  useEffect(() => {
      const fetchSalas = async () => {
        try {
          const res = await fetch('http://localhost:8000/salas/');
          const data = await res.json();
          setSalas(data);
          if (data.length > 0) {
            setSala(String(data[0].id));
          }
        } catch (err) {
          console.log("Erro ao buscar salas:", err);
        } finally {
          setLoadingSalas(false);
        }
      };
  
      fetchSalas();
    }, []);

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
  

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch('http://localhost:8000/sessoes/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ horario_de_inicio, tipo_de_exibicao, sala: parseInt(sala), filme: parseInt(filme) }),
    });
    navigation.navigate('Sessoes');  
    setSaving(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nova Sessão</Text>
      <Text style={styles.label}>Horário de Início (HH:MM:SS)</Text>
      <TextInput
        value={horario_de_inicio}
        onChangeText={setHorarioDeInicio}
        style={styles.input}
      />
      <Text style={styles.label}>Tipo de Exibição: </Text>
      <Picker
        selectedValue={tipo_de_exibicao}
        onValueChange={(value) => setTipoDeExibicao(value)}
        >
        <Picker.Item label="Selecione o tipo de exibição..." value="" />
        <Picker.Item label="Dublada" value="dublada" />
        <Picker.Item label="Legendada" value="legendada" />
        <Picker.Item label="Áudio Original (Sem Legendas)" value="original" />
        <Picker.Item label="3D Dublada" value="3d_dublada" />
        <Picker.Item label="3D Legendada" value="3d_legendada" />
        <Picker.Item label="IMAX Dublada" value="imax_dublada" />
        <Picker.Item label="IMAX Legendada" value="imax_legendada" />
      </Picker>
      <Text style={styles.label}>Sala</Text>
      <Picker
        selectedValue={sala}
        onValueChange={setSala}
        style={styles.input}
        >
        {salas.map(sala => (
            <Picker.Item key={sala.id} label={sala.id} value={String(sala.id)} />
        ))}
      </Picker>
      <Text style={styles.label}>Filme</Text>
      <Picker
        selectedValue={filme}
        onValueChange={setFilme}
        style={styles.input}
        >
        {filmes.map(filme => (
            <Picker.Item key={filme.id} label={filme.titulo} value={String(filme.id)} />
        ))}
      </Picker>
      {saving
        ? <ActivityIndicator size="large" color="#4B7BE5" />
        : <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Sessoes')} />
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

export default CreateSessaoScreen;