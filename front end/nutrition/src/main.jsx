import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { BrowserRouter } from "react-router-dom"

function Root() {

    const [mode, setMode] = useState(
        localStorage.getItem("mode") ?? "dark"
    );

    const darkTheme = createTheme({
        palette: {
            mode: mode,
        },
    });

    return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline />
            <BrowserRouter>
                <App mode={mode} setMode={setMode} />
            </BrowserRouter>
        </ThemeProvider>
    );
}

createRoot(document.getElementById('root')).render(<Root />);