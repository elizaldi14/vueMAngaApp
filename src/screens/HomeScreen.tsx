import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from "react-i18next";

export function HomeScreen() {
  const { t } = useTranslation();
  return (
    <SafeAreaView className='flex-1 bg-gray-100'>
      
      <View className='p-4 bg-white'>
        <Text className='text-2xl font-bold'>
          {t('library.title')}
        </Text>
      </View>

      <ScrollView className='flex-1 border-t border-black'>
        <View className='p-4'>
          
        </View>
        <View className='p-4'>
          <Text>
            Contenido que puede ser largo...
          </Text>
          <TouchableOpacity className='mt-5 border border-black p-2 rounded bg-gray-200'>
            <Text>Un botón</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}
