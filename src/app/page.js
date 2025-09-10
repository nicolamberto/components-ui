import ButtonSideFill from "@/components/buttons/ButtonSideFill";
import DrawOutlineButton from "@/components/buttons/DrawOutlineButton";
import EncryptButton from "@/components/buttons/EncryptButton";
import NeoBrutalismButton from "@/components/buttons/NeoBrutalismButton";
import Categories from "@/components/cards/GiantisticCard";
import ProductCard1 from "@/components/cards/ProductCard1";
import SwipeCards from "@/components/cards/SwipeCards";
import CardSnaping from "@/components/scroll-snaping/CardSnaping";
import SectionSnaping from "@/components/scroll-snaping/SectionSnaping";
import OverlappingTitle from "@/components/text-resources/OverlappingTitle";

export default function Home() {
  return (
    <div className=" flex flex-col gap-10">
      {/* botones */}
      <div className="flex justify-start items-center gap-3 p-20">
        <ButtonSideFill />
        <EncryptButton />
        <DrawOutlineButton>Hover me</DrawOutlineButton>
        <NeoBrutalismButton />
      </div>
      {/* recursos de texto */}
      <div className="flex justify-start items-center p-20">
        <OverlappingTitle />
      </div>

      {/* tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full p-20">
        <ProductCard1 item={{ img: '', name: '', slug: '' }} />
        <SwipeCards />
      </div>
      {/* tarjetas gigantescas */}
      <div className="p-20">
        <Categories
          items={[
            { title: 'moda', subtitle: 'tecnología para', accentColor: '#ffffff', textOnImage: true, priority: true },
            { title: 'blanco', subtitle: 'tecnología para', accentColor: '#112737', textOnImage: true },
            // sin imagen ni href -> placeholder gris y no clickeable
            { title: 'hogar', subtitle: 'tecnología para', accentColor: '#112737', textOnImage: true }
          ]}
        />
      </div>

      <div className="w-full h-[300vh] ">
        <SectionSnaping />
      </div>
    </div>
  );
}
