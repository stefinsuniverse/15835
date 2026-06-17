import { CssBaseline, ThemeProvider } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import { Layout } from './component/Layout';
import { RouteLogger } from './component/RouteLogger';
import { theme } from './component/theme';
import { AppRoutes } from './routes/AppRoutes';
import { NotificationProvider } from './state/NotificationContext';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NotificationProvider>
        <BrowserRouter>
          <RouteLogger />
          <Layout>
            <AppRoutes />
          </Layout>
        </BrowserRouter>
      </NotificationProvider>
    </ThemeProvider>
  );
}
