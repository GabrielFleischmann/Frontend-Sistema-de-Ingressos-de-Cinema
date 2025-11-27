import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';
import { Picker } from '@react-native-picker/picker';

type Props = DrawerScreenProps<DrawerParamList, 'CreatePagamento'>;

const CreatePagamentoScreen = ({ navigation }: Props) => {

  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [desconto, setDesconto] = useState(''); 
  const [ativo, setAtivo] = useState(true); 
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setNome('');
      setTipo('');
      setDesconto('');
      setAtivo(true);
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch('http://localhost:8000/pagamentos/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, tipo, desconto: parseFloat(desconto).toFixed(2), ativo }),
    });
    navigation.navigate('Pagamentos');  
    setSaving(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Pagamento</Text>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />
      <Text style={styles.label}>Tipo</Text>
      <Picker
        selectedValue={tipo}
        onValueChange={(value) => setTipo(value)}
        >
        <Picker.Item label="Selecione o tipo de pagamento..." value="" />
        <Picker.Item label="À Vista" value="a_vista" />
        <Picker.Item label="Parcelado" value="parcelado" />
        <Picker.Item label="Voucher" value="voucher" />
      </Picker>
      <Text style={styles.label}>Desconto (%)</Text>
      <TextInput
        value={desconto}
        onChangeText={setDesconto}
        keyboardType='decimal-pad'
        style={styles.input}
      />
      <Text style={styles.label}>Ativo</Text>
      <Switch
        value={ativo}
        onValueChange={setAtivo}
        trackColor={{ false: '#ff0404ff', true: '#30be14ff' }}
        accessibilityLabel="Ativo"
      />
      {saving
        ? <ActivityIndicator size="large" color="#4B7BE5" />
        : <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Pagamentos')} />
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

export default CreatePagamentoScreen;