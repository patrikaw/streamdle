import Lista, { metaLista } from '../../components/ListaUI';

export const revalidate = 86400;
export const generateMetadata = () => metaLista('kick');

export default function Page() {
  return <Lista slug="kick" />;
}
