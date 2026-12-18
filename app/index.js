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
import { Badge, BotaoIcone, Cartao, Tela } from '@/components/ui';
import { casas } from '@/data/casas';
import { resumoDasCasas } from '@/utils';
import { espaco, fonte, raio, useTema } from '@/theme';


export default function Inicio() {
  const { cores, escuro, alternarTema } = useTema();
  const resumo = resumoDasCasas(casas);
  return (
    <Tela rolar>
    <View style={estilos.topo}>
      <View style={estilos.titulos}>
        <Text style={[estilos.titulo, { color: cores.texto }]}>Casas de adoção</Text>
        <Text style={[estilos.subtitulo, { color: cores.textoSuave }]}>Adote perto de você</Text>
      </View>
      <View>
        <Cartao/>
      </View>
    <BotaoIcone
      icone={escuro ? 'sunny-outline' : 'moon-outline'}
      rotulo={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
      onPress={alternarTema}
    />
    </View>


    <View style={estilos.numeros}>
      <Cartao style={estilos.cartaoResumo}>
        <Text style={[estilos.valor, { color: cores.primaria }]}>
          {resumo.casas}
        </Text>  
        <Text style={[estilos.rotulo, { color: cores.textoSuave }]}>
          casas
        </Text> 
      </Cartao>

      <Cartao style={estilos.cartaoResumo}>
        <Text style={[estilos.valor, { color: cores.primaria }]}>
          {resumo.cidades}
        </Text>  
        <Text style={[estilos.rotulo, { color: cores.textoSuave }]}>
          cidades
        </Text> 
      </Cartao>


      <Cartao style={estilos.cartaoResumo}>
        <Text style={[estilos.valor, { color: cores.primaria }]}>
          {resumo.vagas}
        </Text>  
        <Text style={[estilos.rotulo, { color: cores.textoSuave }]}>
          vagas
        </Text> 
      </Cartao>
    </View>


    {casas.map((casa) => (
      <Cartao key={casa.id} style={estilos.cartao}>
        <View style={[estilos.foto, { backgroundColor: cores.borda }]} />
        <View style={estilos.textos}>
          <Text style={[estilos.nome, { color: cores.texto }]}>{casa.nome}</Text>
          <Text style={[estilos.detalhe, { color: cores.textoSuave }]}>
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
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: espaco.md },
  titulos: { flex: 1, gap: espaco.xs },
  titulo: { fontSize: fonte.titulo, fontWeight: 'bold' },
  subtitulo: { fontSize: fonte.corpo },
  cartao: { flexDirection: 'row', alignItems: 'center', gap: espaco.md },
  foto: { width: 72, height: 72, borderRadius: raio.sm, backgroundColor: '#e2dbd1' },
  textos: { flex: 1, gap: espaco.xs },
  nome: { fontSize: fonte.corpo, fontWeight: 'bold' },
  detalhe: { fontSize: fonte.pequena },

  numeros: {flexDirection: 'row', gap: espaco.sm},
  cartaoResumo: {flex: 1, alignItems: 'center'},
  valor: {fontSize: fonte.destaque, fontWeight: 'bold'},
  rotulo: {fontSize: fonte.pequena},
});
