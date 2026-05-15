import Header from "../header/Header";
import Hero from "./Hero";
import Card from "./Card";

const page = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-gradient-to-r from-pink-200 via-white to-purple-200">
      {/* Soft Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-pink-400/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-400/20 blur-[140px] rounded-full" />

      {/* Content Wrapper */}
      <section className=" py-8  flex flex-col gap-10">
        <Header />
        <div className="justify-center items-center flex flex-col">
          <Hero />
        </div>

        <div className="w-full px-5 md:px-16">
          <Card />
        </div>
      </section>
    </main>
  );
};

export default page;
