import NotFound from "@/components/NotFound";

export default function NotFoundPage() {
  return (
    <NotFound
      title="Page introuvable"
      message="Désolé, la page que vous recherchez n'existe pas ou a été déplacée."
      showBackButton={true}
      showHomeButton={true}
      showSearchButton={false}
      icon="default"
    />
  );
}
