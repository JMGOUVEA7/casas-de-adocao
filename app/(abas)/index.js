// Tela Início: a primeira tela do app (a rota "/", por isso o arquivo se chama index.js).
// Onde cada etapa entra:
//   E33 (etapa 1)  troque a View pela Tela do kit e monte o topo, os números e os cartões
//   E34 (etapa 2)  tokens no StyleSheet, cores do useTema() e o botão de tema
//   E35 (etapa 3)  os cartões viram o seu componente CartaoCasa
//   E36 (etapa 4)  FlatList, busca, lista vazia e puxar para atualizar
//   E37 (etapa 5)  o toque no cartão abre o Detalhe; este arquivo vai para app/(abas)/
//   E38 (etapa 6)  o botão Cadastrar casa
//   E39 (etapa 7)  carregando, erro, acessibilidade e duas colunas em tela larga
import { useState } from 'react';
import { StyleSheet, Text, View, FlatList, useWindowDimensions } from 'react-native';
import { BotaoIcone, Cartao, Tela, Campo, EstadoVazio, Botao, Carregando, EstadoErro } from '@/components/ui';
import { useCasas } from '@/data/CasasContext';
import { paraBusca, resumoDasCasas } from '@/utils';
import { espaco, fonte, useTema } from '@/theme';
import { router } from 'expo-router';
import CartaoCasa from '@/components/CartaoCasa';


export default function Inicio() {
  const { cores, escuro, alternarTema } = useTema();
  const { casas, carregando, atualizando, erro, recarregar } = useCasas();
  const [termo, setTermo] = useState('');
  const { width } = useWindowDimensions();
  const colunas = width >= 700 ? 2 : 1;

  if (carregando) return <Carregando texto="Buscando as casas..." />;
  if (erro) return <EstadoErro mensagem={erro} onTentarDeNovo={recarregar} />;

  const resumo = resumoDasCasas(casas);
  const busca = paraBusca(termo);
  const visiveis = casas.filter((casa) => paraBusca(casa.nome).includes(busca) 
  || paraBusca(casa.bairro).includes(busca) 
  || paraBusca(casa.cidade).includes(busca));

  const topo = (
    <View style={estilos.cabecalho}>
      <View style={estilos.topo}>
        <View style={estilos.titulos}>
          <Text style={[estilos.titulo, { color: cores.texto }]} accessibilityRole="header" >Casas de adoção</Text>
          <Text style={[estilos.subtitulo, { color: cores.textoSuave }]}>Adote perto de você</Text>
        </View>
        <View>
          <Cartao />
        </View>
        <BotaoIcone
          icone={escuro ? 'sunny-outline' : 'moon-outline'}
          rotulo={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
          onPress={alternarTema}
        />
      </View>

      <Botao titulo="Cadastrar casa" icone="add" onPress={() => router.push('/cadastro')} />


      <Campo
          rotulo="Buscar casa"
          icone="search-outline"
          placeholder="Nome, bairro ou cidade"
          value={termo}
          onChangeText={setTermo}
        />
    </View>
    
  );

  const vazio = termo === '' ? 
    <EstadoVazio
      titulo="Nenuma casa cadastrada"
      mensagem="Digite uma casa que existe"
    />
    
    : <EstadoVazio
      titulo="Nenuma casa encontrada"
      mensagem= {`Nada com "${termo}". Tente outro nome, bairro ou cidade.`}
      textoAcao='Limpar busca'
      onAcao={() => setTermo('')}
    /> ;
  

  return (
    <Tela>
      <FlatList
        key={colunas}
        numColumns={colunas}
        columnWrapperStyle={colunas === 2 ? estilos.linha : null}
        renderItem={({ item }) => (
          <View style={colunas === 2 ? estilos.metade : null}>
            <CartaoCasa casa={item} onPress={() => router.push('/casa/' + item.id)} />
          </View>
        )}
        data={visiveis}
        keyExtractor={(casa) => String(casa.id)}
       
        ListHeaderComponent={topo}
        ListEmptyComponent={vazio}
        refreshing={atualizando}
        onRefresh={recarregar}
        contentContainerStyle={estilos.lista}
      />
    </Tela>
  );
}

const estilos = StyleSheet.create({
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: espaco.md },
  titulos: { flex: 1, gap: espaco.xs },
  titulo: { fontSize: fonte.titulo, fontWeight: 'bold' },
  subtitulo: { fontSize: fonte.corpo },

  numeros: {flexDirection: 'row', gap: espaco.sm},
  cartaoResumo: {flex: 1, alignItems: 'center'},
  valor: {fontSize: fonte.destaque, fontWeight: 'bold'},
  rotulo: {fontSize: fonte.pequena},

  lista: { gap: espaco.md, paddingBottom: espaco.xl },
  cabecalho: { gap: espaco.md },

  linha: { gap: espaco.md },
  metade: { flex: 1, maxWidth: '50%' },

});
