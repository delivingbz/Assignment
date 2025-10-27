import React from "react";
import Header from "../shared/Header";
import Hero from "../shared/Heros";
import Bottom from "../shared/Bottom";

const Home = () => {
  return (
    <section className="">
      {/*HEADER SECTION*/}
      <div>
        <Header />
      </div>

      {/*HERO SECTION*/}

      <div>
        <Hero />
      </div>

      {/*BOTTOM SECTION*/}
      <div>
        <Bottom />
      </div>
    </section>
    //
  );
};

export default Home;
