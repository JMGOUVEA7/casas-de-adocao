import { Image, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { EstadoVazio, Tela, Cartao, LinhaInfo } from '@/components/ui';
import { useCasas } from '@/data/CasasContext';
import { fonte, raio, useTema, espaco } from '@/theme';

export default function Detalhe() {
    const { id } = useLocalSearchParams();
    const { casas } = useCasas();
    const { cores } = useTema();
    const casa = casas.find((item) => item.id === Number(id));


    if (!casa) {
        return (
            <EstadoVazio
                icone="help-circle-outline"
                titulo="Casa não encontrada"
                mensagem="Volte para a lista e escolha outra casa."
            />
        );
    }

    const livres = casa.capacidade - casa.ocupacao;
    const casasVizinhas = casas.filter ((item) => item.cidade === casa.cidade && item.id !== casa.id );

  return (
    <Tela rolar comCabecalho>
        <Stack.Title>{casa.nome}</Stack.Title>
        {casa.foto ? (
            <Image
                source={{ uri: casa.foto }}
                style={estilos.foto}
                accessible
                accessibilityLabel={`Foto da casa ${casa.nome}`}
            />

        ) : (
            <View style={[estilos.foto, estilos.semFoto, { backgroundColor: cores.borda }]}>
                <Ionicons name="paw" size={64} color={cores.textoSuave} />
            </View>
        )}
        <Text style={[estilos.nome, { color: cores.texto }]}>{casa.nome}</Text>
        <Text style={[estilos.descricao, { color: cores.textoSuave }]}>{casa.descricao}</Text>

        <Cartao titulo={'Vagas e visitas'}>
            <LinhaInfo 
            icone={'paw-outline'} 
            texto={`Aceita ${casa.aceita}; ${livres} vagas de 20; ${casa.visitas}`}/>
        </Cartao>

        <Cartao titulo={'Endereço e Contato'}>
            <LinhaInfo 
            icone={'call-outline'} 
            texto={`${casa.endereco}; ${casa.bairro}, ${casa.cidade}; ${casa.responsavel}; ${casa.telefone}`}/>
        </Cartao>

        <Cartao titulo={`Outras casas em ${casa.cidade}`}>
            { casasVizinhas.map((item) => (
                <Link
                key={item.id} 
                href={{ pathname: '/casa/[id]', params: { id: String(item.id) } }}
                style={estilos.link}
                push
                >
                    {item.nome}
                </Link>
            ))}
        </Cartao>

    </Tela>
  );
}


const estilos = StyleSheet.create({ 
    nome: { fontSize: fonte.titulo, fontWeight: 'bold' },
    foto: { width: '100%', height: 220, borderRadius: raio.md },
    semFoto: { alignItems: 'center', justifyContent: 'center' },
    descricao: { fontSize: fonte.corpo },
    link: { minHeight: 44, fontSize: fonte.corpo, fontWeight: 'bold', paddingVertical: espaco.sm },
});
