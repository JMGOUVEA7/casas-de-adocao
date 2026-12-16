// Tela Início: a primeira tela do app (a rota "/", por isso o arquivo se chama index.js).
// Onde cada etapa entra:
//   E33 (etapa 1)  troque a View pela Tela do kit e monte o topo, os números e os cartões
//   E34 (etapa 2)  tokens no StyleSheet, cores do useTema() e o botão de tema
//   E35 (etapa 3)  os cartões viram o seu componente CartaoCasa
//   E36 (etapa 4)  FlatList, busca, lista vazia e puxar para atualizar
//   E37 (etapa 5)  o toque no cartão abre o Detalhe; este arquivo vai para app/(abas)/
//   E38 (etapa 6)  o botão Cadastrar casa
//   E39 (etapa 7)  carregando, erro, acessibilidade e duas colunas em tela larga
import { StyleSheet, Text, View } from 'react-native';
import { Badge, Cartao, Tela } from '@/components/ui';
import { casas } from '@/data/casas';
import { resumoDasCasas } from '@/utils';

export default function Inicio() {
  const resumo = resumoDasCasas(casas);
  return (
    <Tela rolar>
    <View style={estilos.topo}>
      <View style={estilos.titulos}>
        <Text style={estilos.titulo}>Casas de adoção</Text>
        <Text style={estilos.subtitulo}>Adote perto de você</Text>
      </View>
      <View>
        <Cartao/>
      </View>
      <View style={estilos.reserva} />
    </View>


    <View style={estilos.viewCartao}>
      <Cartao style={estilos.cartaoResumo}>
        <Text style={estilos.numero}>
          {resumo.casas}
        </Text>  
        <Text style={estilos.rotulo}>
          casas
        </Text> 
      </Cartao>

      <Cartao style={estilos.cartaoResumo}>
        <Text style={estilos.numero}>
          {resumo.cidades}
        </Text>  
        <Text style={estilos.rotulo}>
          cidades
        </Text> 
      </Cartao>


      <Cartao style={estilos.cartaoResumo}>
        <Text style={estilos.numero}>
          {resumo.vagas}
        </Text>  
        <Text style={estilos.rotulo}>
          vagas
        </Text> 
      </Cartao>
    </View>


    {casas.map((casa) => (
      <Cartao key={casa.id} style={estilos.cartao}>
        <View style={estilos.foto} />
        <View style={estilos.textos}>
          <Text style={estilos.nome}>{casa.nome}</Text>
          <Text style={estilos.detalhe}>
            {casa.bairro}, {casa.cidade}
          </Text>
          <Badge texto={`${casa.capacidade - casa.ocupacao} vagas`} />
        </View>
      </Cartao>
    ))}

  </Tela>
  );
}

const estilos = StyleSheet.create({
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 16 },
  titulos: { flex: 1, gap: 4 },
  titulo: { fontSize: 24, fontWeight: 'bold' },
  subtitulo: { fontSize: 16 },
  reserva: { width: 48, height: 48, borderRadius: 24, borderWidth: 1 },
  cartao: { flexDirection: 'row', alignItems: 'center', gap: 16 },

  foto: { width: 72, height: 72, borderRadius: 8, backgroundColor: '#e2dbd1' },
  textos: { flex: 1, gap: 4 },
  nome: { fontSize: 16, fontWeight: 'bold' },
  detalhe: { fontSize: 13 },

  viewCartao: {flexDirection: 'row', gap: 8},
  cartaoResumo: {flex: 1, alignItems: 'center'},
  numero: {fontSize: 28, fontWeight: 'bold'},
  rotulo: {fontSize: 13},
});
