import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    * { box-sizing: border-box; }
    body {
        margin: 0;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        background: #0b0c10;
        color: #f5f6fa;
    }
    a { color: inherit; text-decoration: none; }
`;
