import { GetStartedModalProvider } from "./contexts/GetStartedModalContext";
import { AppRouter } from "./router";

export default function App() {
  return (
    <GetStartedModalProvider>
      <AppRouter />
    </GetStartedModalProvider>
  );
}
