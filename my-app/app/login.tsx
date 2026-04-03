import PrimaryButton from "@/components/form/buttons/PrimaryButton";
import CustomInput from "@/components/form/inputs/CustomInput";
import FormLayout from "@/components/layouts/FormLayout";
import {loginSchema, LoginFormData} from "@/schemas/loginSchema";
import {useLoginMutation} from "@/store/apis/authApi";
import {setCredentials} from "@/store/slices/authSlice";
import type {AppDispatch, RootState} from "@/store/store";
import {zodResolver} from "@hookform/resolvers/zod";
import {Redirect, useRouter} from "expo-router";
import {Controller, useForm} from "react-hook-form";
import {useDispatch, useSelector} from "react-redux";
import {Text, View} from "react-native";

const LoginScreen = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);
    const [login, {isLoading}] = useLoginMutation();

    const {
        control,
        handleSubmit,
        setError,
        formState: {errors},
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "admin@example.com",
            password: "Admin123!",
        },
    });

    if (user?.accessToken) {
        return <Redirect href="/(tabs)"/>;
    }

    const onSubmit = async (data: LoginFormData) => {
        try {
            const response = await login(data).unwrap();
            dispatch(setCredentials(response));
            router.replace("/(tabs)");
        } catch (error: any) {
            const message = error?.data?.message || "Не вдалося увійти. Перевір email і пароль.";
            setError("root", {message});
        }
    };

    return (
        <FormLayout title="Вхід">
            <Text className="mb-6 text-center text-[14px] text-[#4B5D5D]">
                Увійди в акаунт, і всі запити підуть через сервер як треба.
            </Text>

            <Controller
                control={control}
                name="email"
                render={({field: {onChange, onBlur, value}}) => (
                    <CustomInput
                        label="Email"
                        placeholder="admin@example.com"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        error={errors.email?.message}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                )}
            />

            <Controller
                control={control}
                name="password"
                render={({field: {onChange, onBlur, value}}) => (
                    <CustomInput
                        label="Пароль"
                        placeholder="Введи пароль"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        error={errors.password?.message}
                        isPassword
                        autoCapitalize="none"
                    />
                )}
            />

            <Text className="mb-4 text-center text-[12px] text-red-500">
                {errors.root?.message}
            </Text>

            <View className="items-center w-full mt-4">
                <PrimaryButton
                    onPress={handleSubmit(onSubmit)}
                    title={isLoading ? "Входимо..." : "Увійти"}
                    disabled={isLoading}
                />
            </View>
        </FormLayout>
    );
};

export default LoginScreen;
