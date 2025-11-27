import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';
import { Picker } from '@react-native-picker/picker';

type Props = DrawerScreenProps<DrawerParamList, 'EditPagamento'>;

const EditPagamentoScreen = ({ route, navigation }: Props) => {
  const { pagamento } = route.params;
  const [nome, setNome] = useState(pagamento.nome);
  const [tipo, setTipo] = useState(pagamento.tipo);
  const [desconto, setDesconto] = useState(String(pagamento.desconto)); 
  const [ativo, setAtivo] = useState(pagamento.ativo); 
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(pagamento.nome);
    setTipo(pagamento.tipo);
    setDesconto(String(pagamento.desconto));
    setAtivo(pagamento.ativo);
  }, [pagamento]);  

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(
      `http://localhost:8000/pagamentos/${pagamento.id}/`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, tipo, desconto: parseFloat(desconto).toFixed(2), ativo }),
      }
    );
    navigation.navigate('Pagamentos');        
    setSaving(false);  
  };

  return (
    <View style={styles.container}>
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
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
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

export default EditPagamentoScreen;