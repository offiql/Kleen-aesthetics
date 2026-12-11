import "./style.css";
export const metadata = {
  title: "KLEEN Aesthetics | Dr. Harleen Kaur Chatrath, Dehradun",
  description:
    "Personalised skin, hair, laser and wellness consultations at KLEEN Aesthetics, Dehradun.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
