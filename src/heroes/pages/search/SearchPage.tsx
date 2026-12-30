import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';

export const SearchPage = () => {
  return (
    <>
      <CustomJumbotron
        title="Busqueda de Superhéroes"
        description="Descubre, explora y administra Super héroes y villanos"
      />
      <HeroStats />
    </>
  );
};
