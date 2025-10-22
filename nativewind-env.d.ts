// Ambient typings to allow `className` prop on React Native components
import 'react-native';

declare module 'react-native' {
	interface ViewProps {
		className?: string;
	}

	interface TextProps {
		className?: string;
	}

	interface TextInputProps {
		className?: string;
	}
}

export {};
