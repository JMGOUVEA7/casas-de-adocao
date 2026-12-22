// Tela Cadastro: o formulário de uma casa nova (a rota "/cadastro").
// E38 (etapa 6): o formulário entra aqui, no lugar do aviso.
import { useState } from 'react';
import { Alert } from 'react-native';
import { Botao, Campo, Tela, Opcoes } from '@/components/ui';
import { router } from 'expo-router';
import { useCasas } from '@/data/CasasContext';


export default function Cadastro() {
  const { adicionarCasa } = useCasas();
  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');
  const [telefone, setTelefone] = useState('');
  const [aceita, setAceita] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [bairro, setBairro] = useState('');
  const [ocupacao, setOcupacao] = useState('');

  const [erros, setErros] = useState({});

  function validar() {
    const novos = {};
    if (nome.trim().length < 3) novos.nome = 'Escreva o nome da casa, com pelo menos 3 letras';
    if (cidade.trim() === '') novos.cidade = 'Informe a cidade';
    if (telefone.trim().length < 10) novos.telefone = 'Telefone com DDD, como 11 91234-5678';
    if (aceita === '') novos.aceita = 'Escolha quem a casa aceita';
    const lugares = Number(capacidade);
    if (!Number.isInteger(lugares) || lugares < 1) {
      novos.capacidade = 'Quantos animais cabem: um número inteiro, a partir de 1';
    }

    if (bairro.trim() === '') novos.bairro = 'Informe o bairro';

    const ocupacaoNumero = Number(ocupacao);
    if (ocupacao === '') {
      novos.ocupacao = 'Informe o campo'
    } else if (!Number.isInteger(ocupacaoNumero) || ocupacaoNumero < 1 ) {
      novos.ocupacao = 'Use um número inteiro, como 12'
    } else if (ocupacaoNumero > lugares) {
      novos.ocupacao = 'Não pode passar da capacidade';
    }
    
    return novos;
  }

  function salvar() {
    const novos = validar();
    setErros(novos);
    if (Object.keys(novos).length > 0) {
      Alert.alert('Confira o formulário', 'Os campos em vermelho precisam de ajuste.');
      return;
    }
    adicionarCasa({
      nome: nome.trim(),
      cidade: cidade.trim(),
      telefone: telefone.trim(),
      aceita,
      capacidade: Number(capacidade),
      bairro: bairro.trim(),
      ocupacao: Number(ocupacao)
    });
    Alert.alert('Casa cadastrada', `${nome.trim()} já aparece na lista.`);
    router.back();

  }


  return (
    <Tela rolar comCabecalho>
      <Campo rotulo="Nome da casa" placeholder="Lar da Mel"
        value={nome} onChangeText={setNome} autoCapitalize="words" erro={erros.nome} />

      <Campo rotulo="Bairro" placeholder="Volta Redonda"
        value={bairro} onChangeText={setBairro} autoCapitalize="words" erro={erros.bairro} />

      <Campo rotulo="Cidade" placeholder="São Paulo"
        value={cidade} onChangeText={setCidade} autoCapitalize="words" erro={erros.cidade} />
      <Campo rotulo="Telefone" placeholder="(11) 91234-5678"
        value={telefone} onChangeText={setTelefone} keyboardType="phone-pad" erro={erros.telefone} />
      <Opcoes rotulo="A casa aceita" opcoes={['Cães', 'Gatos', 'Cães e gatos']}
        valor={aceita} onMudar={setAceita} erro={erros.aceita} />
      <Campo rotulo="Capacidade (quantos animais cabem)" placeholder="20"
        value={capacidade} onChangeText={setCapacidade} keyboardType="number-pad" erro={erros.capacidade} />

      <Campo rotulo="Animais la hoje" placeholder="12" keyboardType="number-pad"
        value={ocupacao} onChangeText={setOcupacao} autoCapitalize="words" erro={erros.ocupacao} />

      <Botao titulo="Cadastrar casa" icone="checkmark" onPress={salvar} />
    </Tela>
  );
}
