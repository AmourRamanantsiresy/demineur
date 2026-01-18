import { buttonStyle } from "@/styles/button-styles";
import { Link, LinkProps } from "expo-router";
import { FC } from "react";
import { Pressable, Text } from "react-native";

interface RedirectButtonProps {
  title: string;
  href?: LinkProps["href"];
  onPress?: () => void;
}

interface RedirectButtonBase {
  title: string;
  onPress?: () => void;
}

export const RedirectButton: FC<RedirectButtonProps> = (props) => {
  const { href, title, onPress } = props;

  if (href)
    return (
      <Link href={href} asChild>
        <RedirectButtonBase title={title} onPress={onPress} />
      </Link>
    );

  return <RedirectButtonBase title={title} onPress={onPress} />;
};

const RedirectButtonBase: FC<RedirectButtonBase> = ({ title, onPress }) => {
  return (
    <Pressable style={buttonStyle.container} onPress={onPress}>
      <Text style={buttonStyle.text}>{title}</Text>
    </Pressable>
  );
};
