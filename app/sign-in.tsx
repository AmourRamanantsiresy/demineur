import { AuthApi, Configuration, LabelApi } from "@/clients";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import { Button, Text, TextInput, View } from "react-native";
import { z } from "zod";

const securityApi = () =>
  new AuthApi(new Configuration({ basePath: "http://localhost:8080" }));
const labelApi = () =>
  new LabelApi(new Configuration({ basePath: "http://localhost:8080" }));

const schema = z.object({
  username: z.string().min(4).max(30),
  password: z.string().min(8).max(30),
});

type LoginValue = z.infer<typeof schema>;

const defaultLoginValues: LoginValue = {
  password: "",
  username: "",
};

const useSignInForm = () => {
  const {
    watch,
    setValue,
    formState: { errors },
    handleSubmit,
  } = useForm<LoginValue>({
    resolver: zodResolver(schema),
    defaultValues: defaultLoginValues,
    mode: "all",
  });

  const { password, username } = watch();

  const handleChange = (key: keyof LoginValue) => (e: string) => {
    setValue(key, e || "");
  };

  return { password, username, handleChange, errors, handleSubmit };
};

const useLoginMutations = () => {
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: (credentials: LoginValue) => {
      return securityApi().signIn({ credentials });
    },
    onSuccess: () => router.push("/game"),
    onError: (err) => console.log(err),
  });

  return { login: mutate, isLoginPending: isPending };
};

const SignIn = () => {
  const { isLoginPending, login } = useLoginMutations();
  const { handleChange, password, username, errors, handleSubmit } =
    useSignInForm();

  const handleLogin = handleSubmit((data) => login(data));
  return (
    <View>
      <Text className="mt-10 w-full text-2xl text-center">Sign In</Text>
      <View className="p-4">
        {isLoginPending && <Text>loading</Text>}
        <Text>Username</Text>
        <View className="border border-black">
          <TextInput value={username} onChangeText={handleChange("username")} />
          <Text>{errors["username"]?.message}</Text>
        </View>
        <Text>Password</Text>
        <View className="border border-black">
          <TextInput value={password} onChangeText={handleChange("password")} />
          <Text>{errors["password"]?.message}</Text>
        </View>
        <Button title="Login" onPress={handleLogin} />
      </View>
    </View>
  );
};

export default SignIn;
