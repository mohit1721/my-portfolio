import "./globals.css";
import TransitionProvider from "./components/transitionProvider";

export const metadata = {
  title: "Mohit Kumar Mandal — Full-stack engineer",
  description: "A product-minded full-stack engineer building thoughtful digital experiences.",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
      
      {/*qki AnimatePressent client m hi ho skta  h and isko[layout] client nhi kr skte..so sbko rk component m wrap krke us component ko yehaan show kr de rhe* */}
      <TransitionProvider>{children}</TransitionProvider>
      
      
      </body>
    </html>
  );
}
