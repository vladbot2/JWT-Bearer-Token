import {Image} from 'expo-image';
import {Alert, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import {ThemedView} from '@/components/themed-view';
import {ICategoryResponse} from "@/types/ICategoryResponse";
import {useDeleteCategoryMutation, useGetCategoriesQuery} from "@/store/apis/categoryApi";
import {IMAGES_URL} from "@/constants/urls";
import {useDispatch, useSelector} from "react-redux";
import {logout} from "@/store/slices/authSlice";
import type {AppDispatch, RootState} from "@/store/store";

export default function HomeScreen() {
    const {data, isLoading} = useGetCategoriesQuery()
    const [deleteCategory] = useDeleteCategoryMutation();
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);

    const deleteHandler = (id: string) => {
        try {
            deleteCategory(id).unwrap();
        }
        catch (e) {
            console.log("error", e);
        }
    }



    return (
        <ParallaxScrollView
            headerBackgroundColor={{light: '#A1CEDC', dark: '#1D3D47'}}
            headerImage={
                <Image
                    source={require('@/assets/images/partial-react-logo.png')}
                    style={styles.reactLogo}
                />
            }>



            <ThemedView className="px-5 pt-5 flex-row flex-wrap justify-between">
                <View className="w-full mb-5 rounded-2xl bg-white p-4">
                    <Text className="text-[20px] font-bold text-[#093030]">
                        Привіт, {user?.fullName || user?.email || "користувач"}!
                    </Text>
                    <Text className="mt-1 text-[14px] text-gray-500">
                        Ти вже в системі, тож запити на API можна відправляти з токеном.
                    </Text>
                    <TouchableOpacity
                        className="mt-4 self-start rounded-full bg-[#093030] px-5 py-3"
                        onPress={() => dispatch(logout())}
                    >
                        <Text className="text-white">Вийти</Text>
                    </TouchableOpacity>
                </View>

                {isLoading ? (
                    <Text>Loading...</Text>
                ) : (
                    data?.map((category: ICategoryResponse) => (

                        <View
                            key={category.id}
                            className="bg-white dark:bg-neutral-900 rounded-2xl shadow w-[48%] mb-4 overflow-hidden"
                        >
                            <Image
                                source={{ uri: IMAGES_URL + `/${category.image}` }}
                                contentFit="cover"
                                style={{ width: '100%', height: 128 }}
                                onError={(e) => console.log('Image error:', e)}
                            />

                            <View className="p-3">
                                <Text className="font-bold text-base dark:text-white">
                                    {category.name}
                                </Text>
                                <Text className="text-gray-500 text-sm mt-1" numberOfLines={3}>
                                    {category.description}
                                </Text>
                                <TouchableOpacity className="py-3 rounded-full bg-red-600"
                                    onPress={() => {
                                        Alert.alert(
                                            "Delete Category",
                                            `Delete "${category.name}"?`,
                                            [
                                                { text: "Cancel", style: "cancel" },
                                                {
                                                    text: "Delete",
                                                    style: "destructive",
                                                    onPress: () => deleteHandler(category.id),
                                                },
                                            ]
                                        );
                                    }}
                                >
                                    <Text className={"text-white text-center"}>Видалити</Text>
                                </TouchableOpacity>

                            </View>
                        </View>
                    ))
                )}
            </ThemedView>

        </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    stepContainer: {
        gap: 8,
        marginBottom: 8,
    },
    reactLogo: {
        height: 28,
        width: 290,
        bottom: 0,
        left: 0,
        position: 'absolute',
    },
});
