import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "../shared/styles/GlobalStyle";
import { theme } from "../shared/styles/theme";

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider theme={theme}>
        <GlobalStyle />
        {children}
        </ThemeProvider>
    );
}
