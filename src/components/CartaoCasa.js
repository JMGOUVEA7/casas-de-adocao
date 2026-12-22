// CartaoCasa: o cartão de uma casa na lista.
// Props:
//   casa     o objeto da casa (nome, bairro, cidade, aceita, foto, capacidade, ocupacao...)
//   onPress  o que fazer quando tocam no cartão
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Cartao } from '@/components/ui';
import { espaco, fonte, raio, useTema } from '@/theme';



export default function CartaoCasa({ casa, onPress }) {
  const { cores } = useTema();
  const livres = casa.capacidade - casa.ocupacao;

  let selo = `${livres} vagas`;
  let tom = 'sucesso';

  if (livres === 0) {
    selo = 'Lotada';
    tom = 'perigo';
  } else if (livres === 1) {
    selo = 'Última vaga';
    tom = 'alerta';
  } else if (livres <= 3) {
    selo = `Últimas ${livres} vagas`;
    tom = 'alerta';
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${casa.nome}, ${casa.bairro}, ${casa.cidade}. ${casa.aceita}. ${selo}`}
      accessibilityHint="Abre os detalhes da casa"
      style={({ pressed }) => (pressed ? estilos.apertado : null)}
    >

      <Cartao style={estilos.cartao}>
        {casa.foto ? (
          <Image source={{ uri: casa.foto }} style={estilos.foto} />
        ) : (
          <View style={[estilos.foto, estilos.semFoto, { backgroundColor: cores.borda }]}>
            <Ionicons name="paw" size={32} color={cores.textoSuave} />
          </View>
        )}
        <View style={estilos.textos}>
          <Text style={[estilos.nome, { color: cores.texto }]}>{casa.nome}</Text>
          <View style={estilos.linha}>
            <Ionicons name="location-outline" size={16} color={cores.textoSuave} />
            <Text style={[estilos.detalhe, { color: cores.textoSuave }]}>
              {casa.bairro}, {casa.cidade}
            </Text>
          </View>
          <View style={estilos.linha}>
            <Ionicons name="paw-outline" size={16} color={cores.textoSuave} />
            <Text style={[estilos.detalhe, { color: cores.textoSuave }]}>{casa.aceita}</Text>
          </View>
          <Badge texto={selo} tom={tom} />
        </View>
      </Cartao>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  cartao: { flexDirection: 'row', alignItems: 'center', gap: espaco.md },
  foto: { width: 72, height: 72, borderRadius: raio.sm },
  textos: { flex: 1, gap: espaco.xs },
  nome: { fontSize: fonte.corpo, fontWeight: 'bold' },
  detalhe: { fontSize: fonte.pequena },
  semFoto: { alignItems: 'center', justifyContent: 'center' },
  linha: { flexDirection: 'row', alignItems: 'center', gap: espaco.xs },
  detalhe: { flex: 1, fontSize: fonte.pequena },
  apertado: { opacity: 0.6 },
});
