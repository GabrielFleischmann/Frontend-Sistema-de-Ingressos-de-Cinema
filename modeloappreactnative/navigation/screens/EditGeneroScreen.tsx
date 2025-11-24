import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditGenero'>;

const EditGeneroScreen = ({ route, navigation }: Props) => {
  const { genero } = route.params;
  const [nome, setNome] = useState(genero.nome);
  const [descricao, setDescricao] = useState(genero.descricao);
  const [classificacao_indicativa, setClassificacaoIndicativa] = useState(genero.classificacao_indicativa); 
  const [pais_de_origem, setPaisDeOrigem] = useState(genero.pais_de_origem); 
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(genero.nome);
    setDescricao(genero.descricao);
    setClassificacaoIndicativa(genero.classificacao_indicativa);
    setPaisDeOrigem(genero.pais_de_origem);
  }, [genero]);  

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(
      `http://localhost:8000/generos/${genero.id}/`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, descricao, classificacao_indicativa, pais_de_origem }),
      }
    );
    navigation.navigate('Generos');        
    setSaving(false);  
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />
      <Text style={styles.label}>Descrição</Text>
      <TextInput
        value={descricao}
        onChangeText={setDescricao}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>Classificação Indicativa</Text>
      <TextInput
        value={classificacao_indicativa}
        onChangeText={setClassificacaoIndicativa}
        style={styles.input}
      />
      <Text style={styles.label}>País de Origem</Text>
      <TextInput
        value={pais_de_origem}
        onChangeText={setPaisDeOrigem}
        style={styles.input}
      />
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Generos')} />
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

export default EditGeneroScreen;