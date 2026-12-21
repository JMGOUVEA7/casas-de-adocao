import { Tabs } from 'expo-router/js-tabs';
import { iconeDaAba, opcoesDasAbas, useTema } from '@/theme';

export default function LayoutAbas() {
  const { cores } = useTema();
  return (
    <Tabs screenOptions={opcoesDasAbas(cores)}>
      <Tabs.Screen name="index" options={{ title: 'Casas', tabBarIcon: iconeDaAba('paw-outline') }} />
      <Tabs.Screen
        name="sobre"
        options={{ title: 'Sobre', tabBarIcon: iconeDaAba('information-circle-outline') }}
      />
    </Tabs>
  );
}
